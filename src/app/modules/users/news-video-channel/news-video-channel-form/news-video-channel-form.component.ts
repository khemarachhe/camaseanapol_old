
import { AfterViewChecked, AfterViewInit, ChangeDetectorRef, Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PHOTO_LIB, STATUS_OBJ } from 'src/app/core/dummys/appinfo';
import { ConvertService } from 'src/app/services/convert.service';
import { DataService } from 'src/app/core/services/data.service';
import { FireStorageService, transformImageSameTokenNo } from 'src/app/services/fireStorage.service';
import { generateKeywords, toNameKey } from 'src/app/services/mapping.service';
import { AuthStore } from 'src/app/core/stores/auth.store';
import { IGenres } from 'src/app/core/interfaces/library.interface';

import { ARTICLE_OBJECT } from 'src/app/core/dummys/config';
import { ChanelStore } from 'src/app/core/stores/chanel.store';

@Component({
  selector: 'app-news-video-channel-form',
  templateUrl: './news-video-channel-form.component.html',
  styleUrls: ['./news-video-channel-form.component.scss']
})
export class NewsVideoChannelFormComponent implements OnInit, OnDestroy, AfterViewInit, AfterViewChecked {

  @ViewChild('inputRef') inputRef: ElementRef;
  @ViewChild('photoFile') photoFile: ElementRef;
  @ViewChild('coverFile') coverFile: ElementRef;

  titleForm: any = "បង្កើតប្រភព";
  form: FormGroup;

  SELECTED_PHOTO: any = null;
  SELECTED_COVER: any = null;
  PHOTO_URL: any = PHOTO_LIB.EMPTY_PHOTO;
  COVER_URL: any = PHOTO_LIB.EMPTY_PHOTO;

  constructor(
    public dialogRef: MatDialogRef<NewsVideoChannelFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    public store: ChanelStore,
    public ds: DataService,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
    public storage: FireStorageService,
    private changeRef: ChangeDetectorRef
  ) { }

  async ngOnInit(): Promise<void> {
    this.form = this.fb.group({
      name: [null, [Validators.required], this.checkExistRef.bind(this)],
      name_en: [null, [Validators.required], this.checkExistRef.bind(this)],
      description: [null],
    });

    this.titleForm = `បង្កើតប្រភព${this?.data?.category_type?.name}`;

    if (this.data?.item) {
      this.titleForm = `កែប្រែប្រភព${this?.data?.category_type?.name}`;
      const item = this.data.item as IGenres;
      const { name, name_en, description, file, cover } = item;
      this.form.patchValue({ name, name_en, description });

      this.PHOTO_URL = file?.downloadUrl ? transformImageSameTokenNo(file?.downloadUrl,'400').uri : PHOTO_LIB.EMPTY_PHOTO;
      this.COVER_URL = cover?.downloadUrl ? transformImageSameTokenNo(cover?.downloadUrl,'400').uri : PHOTO_LIB.EMPTY_PHOTO;

      this.inputRef?.nativeElement?.focus();
    }
  }

  ngAfterViewInit() {
    this.inputRef?.nativeElement?.focus()
  }

  ngAfterViewChecked(): void {
    this.changeRef.detectChanges();
  }

  ngOnDestroy() { }

  async checkExistRef(control: AbstractControl) {
    if (control) {
      const { item, category_type } = this.data;
      const { value } = control
      if (!value) return null;
      if (item) {
        const { nameKey } = item;
        if (nameKey !== value) {
          const doc = await this.store.checkExist(category_type?.key, `${value}`, 'nameKey').get().toPromise();
          if (doc.empty) return null;
          return { nameAvailable: true }
        }
        return null;
      }
      else {
        const doc = await this.store.checkExist(category_type?.key, `${value}`, "nameKey").get().toPromise();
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

  onSelectedFile_cover(event) {
    if (event && event.target.files.length > 0) {
      this.SELECTED_COVER = event.target.files[0];
      const reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (event) => {
        this.COVER_URL = event.target.result;
      }
      this.coverFile.nativeElement.value = "";
    }
  }

  async _onSave(f: any) {
    if (this.form.valid) {
      this.form.disable();
      const { name, name_en, description } = f;
      const item: IGenres = (this.data && this.data.item) || null;
      const { uid } = this.auth;
      const category_type = this.data?.category_type || ARTICLE_OBJECT.videos;

      const data: IGenres = {
        key: item?.key || this.ds.createId(),
        status: item?.status || STATUS_OBJ.ACTIVE,
        created_at: item?.created_at || this.ds.serverTimestamp(),
        created_by: item?.created_by || uid,
        updated_by: uid,
        updated_at: this.ds.serverTimestamp(),
        date_key: item?.date_key || ConvertService.dateKey(),
        page_key: item?.page_key || ConvertService.pageKey(),
        keyword: generateKeywords([`${name}`, name_en]),
        isDelete: item?.isDelete || false,

        //fields
        name,
        name_en,
        description: description || null,
        nameKey: toNameKey(name),
        file: item?.file ?? null,
        cover: item?.cover ?? null,
        category_type: category_type,
      }

      if (this.SELECTED_PHOTO) {
        if (item?.file) await this.storage.deleteFile(item?.file);
        const file = await this.storage.upload([this.SELECTED_PHOTO])
        data.file = file[0];
      }

      if (this.SELECTED_COVER) {
        if (item?.cover) await this.storage.deleteFile(item?.cover);
        const cover = await this.storage.upload([this.SELECTED_COVER])
        data.cover = cover[0];
      }

      await this.store.save(data, (success, res) => {
        this.form.enable();
        if (success) {
          this.snackBar.open(`Channel has been created successful.`, "Done", { duration: 3000 });
          this.form.reset();
          this.SELECTED_PHOTO = null;
          this.inputRef.nativeElement.focus();
          if (this.data.req || this.data.item) {
            this.dialogRef.close(data);
          }
        } else {
          alert(res);
        }
      })
    }
  }

}
