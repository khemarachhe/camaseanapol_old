import { AfterViewChecked, AfterViewInit, ChangeDetectorRef, Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PHOTO_LIB, STATUS_OBJ } from 'src/app/core/dummys/appinfo';
import { ConvertService } from 'src/app/services/convert.service';
import { DataService } from 'src/app/core/services/data.service';
// import { FireStorageService } from 'src/app/shared/services/fireStorage.service';
import { generateKeywords, getYoutubeId, MappingService, toCapitalize, toGenres, toLibraryCategory, toNameKey, toWorkplace } from 'src/app/services/mapping.service';
import { AuthStore } from 'src/app/core/stores/auth.store';
import { IArticles, IGenres } from 'src/app/core/interfaces/library.interface';
import { ArticleStore } from 'src/app/core/stores/article.store';
import { ARTICLE_OBJECT, CATEGORY_OBJECT } from 'src/app/core/dummys/config';
import { Observable } from 'rxjs';
import { NgxY2PlayerOptions } from 'ngx-y2-player';
// import { GetAverageColorFromImageService } from 'src/app/shared/services/get-average-color-from-image.service';
// import { GetAvgColorYoutubeThumbnailService } from 'src/app/shared/services/get-avg-color-youtube-thumbnail.service';
import { FireStorageService } from 'src/app/services/fireStorage.service';
import { GetAverageColorFromImageService } from 'src/app/services/get-average-color-from-image.service';
import { GetAvgColorYoutubeThumbnailService } from 'src/app/services/get-avg-color-youtube-thumbnail.service';

@Component({
  selector: 'app-news-video-form',
  templateUrl: './news-video-form.component.html',
  styleUrls: ['./news-video-form.component.scss']
})
export class NewsVideoFormComponent implements OnInit, OnDestroy, AfterViewInit, AfterViewChecked {

  @ViewChild('inputRef') inputRef: ElementRef;
  @ViewChild('photoFile') photoFile: ElementRef;

  selectedArticleType: any = null;
  selectedCategoryType: any = null;

  titleForm: any = "បង្កើតវីដេអូ";
  form: FormGroup;
  chanel: AbstractControl;
  category: AbstractControl;
  playlist: AbstractControl;
  department: AbstractControl;

  filteredPlaylistOptions: Observable<IGenres[]>;
  filteredDepartmentOptions: Observable<IGenres[]>;
  filteredChanelOptions: Observable<IGenres[]>;
  filteredCategoryOptions: Observable<IGenres[]>;

  SELECTED_PHOTO: any = null;
  PHOTO_URL: any = PHOTO_LIB.EMPTY_PHOTO;
  hashtagItems: string[] = [];
  YOUTUBE_ID: string = null;
  playerOptions: NgxY2PlayerOptions = {
    height: "auto", // you can set 'auto', it will use container width to set size
    width: "auto",
    host: 'https://www.youtube.com',
    resizeDebounceTime: 0,
    playerVars: {
      autoplay: 0,
    },
  };

  constructor(
    public dialogRef: MatDialogRef<NewsVideoFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,

    private fb: FormBuilder,
    public store: ArticleStore,
    public ds: DataService,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
    public storage: FireStorageService,
    private changeRef: ChangeDetectorRef,
    private avgColorService: GetAverageColorFromImageService,
    private avgColorYouTubeService: GetAvgColorYoutubeThumbnailService
  ) { }

  async ngOnInit(): Promise<void> {
    this.titleForm = `បង្កើត${this?.data?.article_type?.name}`;

    this.selectedArticleType = this.data?.article_type || ARTICLE_OBJECT.videos;
    this.selectedCategoryType = this.data?.category_type || CATEGORY_OBJECT.video;

    this.form = this.fb.group({
      name: [null, [Validators.required], this.checkExistRef.bind(this)],
      description: [null],
      youtube: [null, [Validators.compose([this.youtubeControl.bind(this)])]],
      chanel: [null, [MappingService.validSelected.bind(this)]],
      category: [null, [Validators.required, MappingService.validSelected.bind(this)]],
      department: [null, [Validators.required, MappingService.validSelected.bind(this)]],
      playlist: [null, [MappingService.validSelected.bind(this)]],
      hashtag: [null],
    });

    this.category = this.form.controls['category']
    this.chanel = this.form.controls['chanel']
    this.playlist = this.form.controls['playlist']
    this.department = this.form.controls['department']

    const categoryData = await this.store.fetchCategory(this.selectedCategoryType?.key)
    const playlistData = await this.store.fetchPlaylist(this.selectedCategoryType?.key)
    const chanelData = await this.store.fetchChanel(this.selectedCategoryType?.key)

    const departmentItems = categoryData?.filter(m => !m?.subOfWorkplace)
    this.filteredDepartmentOptions = MappingService.autoComplete(this.department, departmentItems, 'name')
    this.filteredCategoryOptions = MappingService.autoComplete(this.category, categoryData?.filter(m => m?.subOfWorkplace), 'name')
    this.filteredChanelOptions = MappingService.autoComplete(this.chanel, chanelData, 'name')
    this.filteredPlaylistOptions = MappingService.autoComplete(this.playlist, playlistData, 'name')

    if (this.data?.item) {
      this.titleForm = `កែប្រែ${this?.data?.article_type?.name}`;
      const item = this.data.item as IArticles;
      const { name, description, youtube, chanel, category, playlist, cover, hashtag, department } = item;
      this.hashtagItems = hashtag || [];
      this.form.patchValue({
        name, description, youtube, chanel, category, playlist, department
      })
      this.PHOTO_URL = cover?.downloadUrl || PHOTO_LIB.EMPTY_PHOTO;
      this.inputRef?.nativeElement?.focus()
    }
  }

  ngAfterViewInit() {
    this.inputRef?.nativeElement?.focus()
  }

  ngAfterViewChecked(): void {
    this.changeRef.detectChanges();
  }

  ngOnDestroy() {

  }

  youtubeControl(control: AbstractControl) {
    if (control) {
      const { value } = control;
      this.YOUTUBE_ID = value ? getYoutubeId(value) : null;
    }
  }

  removeTag(tag: string, type: string) {
    switch (type) {
      case 'tag':
        this.hashtagItems = this.hashtagItems.filter(m => m !== tag.trim())
        break;
      default:
        break;
    }
  }

  addTag(tag: string, type: string) {
    switch (type) {
      case 'tag':
        const find = this.hashtagItems.find(m => m === tag.trim())
        if (!find) {
          this.hashtagItems.push(tag.trim())
          this.form.controls['hashtag'].reset()
        }
        break;
      default:
        break;
    }
  }

  async checkExistRef(control: AbstractControl) {
    if (control) {
      const { item } = this.data;
      const { value } = control
      if (!value) return null;
      if (item) {
        const { nameKey } = item;
        if (nameKey !== value) {
          const doc = await this.store.checkExist(this.selectedArticleType?.key, `${value}`, 'nameKey').get().toPromise();
          if (doc.empty) return null;
          return { nameAvailable: true }
        }
        return null;
      }
      else {
        const doc = await this.store.checkExist(this.selectedArticleType?.key, `${value}`, "nameKey").get().toPromise();
        if (doc.empty) return null;
        return { nameAvailable: true }
      }
    }
  }

  onSelectedFile(event) {
    if (event && event.target.files.length > 0) {
      this.SELECTED_PHOTO = event.target.files[0];
      const reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (event) => {
        this.PHOTO_URL = event.target.result;
      }
      this.photoFile.nativeElement.value = "";
    }
  }

  async _onSave(f: any) {
    if (this.form.valid) {
      this.form.disable();
      const { name, description, chanel, playlist, category, youtube, department } = f;
      const item: IArticles = (this.data && this.data.item) || null;
      const { uid } = this.auth;
      const youtubeId = youtube ? getYoutubeId(youtube) : null;
      let keyword = generateKeywords([`${name}`]).concat((category?.path || []).concat([category.key]));

      if (chanel) {
        keyword.push(chanel.key)
      }

      if (playlist) {
        keyword.push(playlist.key)
      }

      if (this.hashtagItems.length > 0) {
        keyword = keyword.concat(this.hashtagItems?.map(m => toCapitalize(m)))
      }

      const data: IArticles = {
        key: item?.key || this.ds.createId(),
        status: item?.status || STATUS_OBJ.ACTIVE,
        created_at: item?.created_at || this.ds.serverTimestamp(),
        created_by: item?.created_by || uid,
        updated_by: uid,
        updated_at: this.ds.serverTimestamp(),
        date_key: item?.date_key || ConvertService.dateKey(),
        page_key: item?.page_key || ConvertService.pageKey(),
        keyword: keyword,
        isDelete: item?.isDelete || false,

        //fields
        name,
        description: description || null,
        nameKey: toNameKey(name),
        cover: item?.cover ?? null,
        youtube: youtube,
        youtubeId: youtubeId,
        youtubeThumbnail: youtubeId ? await this.avgColorYouTubeService.generateYoutubeThumbnail(youtubeId) : '',
        chanel: chanel ? toGenres(chanel) : null,
        playlist: playlist ? toGenres(playlist) : null,
        category: category ? toLibraryCategory(category) : null,
        category_type: this.selectedCategoryType,
        article_type: this.selectedArticleType,
        hashtag: this.hashtagItems || [],
        department: department ? toLibraryCategory(department) : null,
      }

      if (this.SELECTED_PHOTO) {
        if (item?.cover) {
          await this.storage.deleteFile(item?.cover);
        }

        const avgColor = await this.avgColorService.getAvgRGB(this.PHOTO_URL);
        const file = await this.storage.upload([this.SELECTED_PHOTO])
        data.cover = { ...file[0], avgColor };
      }

      await this.store.save(data, (success, res) => {
        this.form.enable();
        if (success) {
          this.snackBar.open(`Article has been created successful.`, "Done", { duration: 3000 });
          this.form.reset();
          this.SELECTED_PHOTO = null;
          this.inputRef.nativeElement.focus();
          if (this.data.req || this.data.item) {
            this.dialogRef.close(data);
          }
          console.log('data',data);
          
        } else {
          alert(res);
        }
      })
    }
  }

}
