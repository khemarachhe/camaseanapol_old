import { Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { lastValueFrom, Observable } from 'rxjs';
import { AuthStore } from 'src/app/core';
import { MEMBER_TYPE, PHOTO_LIB, StatusObj } from 'src/app/core/dummys/status';
import { IMember } from 'src/app/core/interfaces/user';
import { ConvertService } from 'src/app/core/services/convert.service';
import { DataService } from 'src/app/core/services/data.service';
import { MemberStore } from 'src/app/core/stores/member.store';
import { FireStorageService } from 'src/app/services/fireStorage.service';
import { generateKeywords, MappingService, toNameKey } from 'src/app/services/mapping.service';

@Component({
  selector: 'app-member-form',
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.scss']
})
export class MemberFormComponent implements OnInit, OnDestroy {
  @ViewChild('inputRef') inputRef: ElementRef;
  @ViewChild('photoFile') photoFile: ElementRef;

  title: string = "Create new member";
  form: FormGroup;
  SELECTED_PHOTO: any = null;
  URL: any = PHOTO_LIB.EMPTY_PHOTO;
  country: AbstractControl;
  filteredOptionCountry: Observable<any[]>;

  MEMBER_TYPE = MEMBER_TYPE;
  constructor(
    public dialogRef: MatDialogRef<MemberFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    public store: MemberStore,
    public ds: DataService,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
    public storage: FireStorageService,
  ) { }

  async ngOnInit(): Promise<void> {
    this.form = this.fb.group({
      name: [null, [Validators.required], this.checkExistRef.bind(this)],
      order: [null, [Validators.required]],
      type: [MEMBER_TYPE[0], [Validators.required]],
      country: [null, [Validators.required, MappingService.validSelected.bind(this)]],
    })
    this.country = this.form.controls['country']

    if (this.data?.item) {
      this.title = `Edit member`
      const item = this.data.item as IMember;
      const { file, name, order, country, type, } = item;
      this.form.patchValue({
        name, order, type, country
      })
      this.URL = file?.downloadUrl || PHOTO_LIB.EMPTY_PHOTO;
    }
    const countries = await this.store.fetchCountry()
    this.filteredOptionCountry = MappingService.autoComplete(this.country, countries, 'name')
  }

  ngOnDestroy() {

  }


  async checkExistRef(control: AbstractControl) {
    if (control) {
      const item = (this.data?.item || null) as IMember;
      const { value } = control
      if (!value) return null;
      if (item) {
        const { nameKey } = item;
        if (nameKey !== toNameKey(value)) {
          const doc = await lastValueFrom(this.store.checkExist('nameKey', toNameKey(value)).get());
          if (doc.empty) return null;
          return { nameAvailable: true }
        }
        return null;
      }
      else {
        const doc = await lastValueFrom(this.store.checkExist("nameKey", toNameKey(value)).get());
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
        this.URL = event.target.result;
      }
      this.photoFile.nativeElement.value = "";
    }
  }

  async _onSave(f: any) {
    if (this.form.valid) {
      this.form.disable();
      const { order, name, country, type } = f;
      const item: IMember = (this.data && this.data.item) || null;
      const { uid } = this.auth;
      let keyword = generateKeywords([`${name}`, `${country?.name}`]);
      const data: IMember = {
        key: item?.key || this.ds.createId(),
        created_at: item?.created_at || this.ds.serverTimestamp(),
        created_by: item?.created_by || uid,
        updated_by: uid,
        status: StatusObj.ACTIVE,
        updated_at: this.ds.serverTimestamp(),
        date_key: item?.date_key || ConvertService.dateKey(),
        page_key: item?.page_key || ConvertService.pageKey(),
        keyword: keyword,
        //==field
        name: name,
        nameKey: toNameKey(name),
        order: order,
        file: item?.file || null,
        country: country || null,
        type: type,
      }
      if (this.SELECTED_PHOTO) {
        const file = await this.storage.upload([this.SELECTED_PHOTO])
        data.file = file[0]
      }
      this.store.save(data, (success, res) => {
        this.form.enable();
        if (success) {
          this.snackBar.open(`Member has been saved successful.`, "Done", { duration: 3000 });
          this.form.reset();
          this.SELECTED_PHOTO = null;
          this.URL = PHOTO_LIB.EMPTY_AVATAR;
          this.inputRef.nativeElement.focus();
          if (this.data.item) {
            this.dialogRef.close(data);
          }
        } else {
          alert(res);
        }
      })
    }
  }

}
