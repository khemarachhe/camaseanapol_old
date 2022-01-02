import { Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { lastValueFrom, Observable } from 'rxjs';
import { AuthStore } from 'src/app/core';
import { PHOTO_LIB, StatusObj } from 'src/app/core/dummys/status';
import { IContact, IMember } from 'src/app/core/interfaces/user';
import { ConvertService } from 'src/app/core/services/convert.service';
import { DataService } from 'src/app/core/services/data.service';
import { ContactStore } from 'src/app/core/stores/contact.store';
import { FireStorageService } from 'src/app/services/fireStorage.service';
import { generateKeywords, MappingService, toNameKey } from 'src/app/services/mapping.service';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss']
})
export class ContactFormComponent implements OnInit, OnDestroy {
  @ViewChild('inputRef') inputRef: ElementRef;
  @ViewChild('photoFile') photoFile: ElementRef;

  title: string = "Create new member";
  form: FormGroup;
  SELECTED_PHOTO: any = null;
  URL: any = PHOTO_LIB.EMPTY_PHOTO;
  member: AbstractControl;
  filteredOptionMember: Observable<any[]>;

  constructor(
    public dialogRef: MatDialogRef<ContactFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    public store: ContactStore,
    public ds: DataService,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
    public storage: FireStorageService,
  ) { }

  async ngOnInit(): Promise<void> {
    this.form = this.fb.group({
      name: [null, [Validators.required], this.checkExistRef.bind(this)],
      email: [null, [Validators.required]],
      phone: [null, [Validators.required]],
      member: [null, [MappingService.validSelected.bind(this)]],
      designation: [null, [Validators.required]]
    })
    this.member = this.form.controls['member']
    this.store.country_members = [];
    if (this.data?.item) {
      this.title = `Edit member`
      const item = this.data.item as IContact;
      const { file, name, email, phone, designation } = item;
      this.form.patchValue({
        name, email, phone, designation
      })
      this.URL = file?.downloadUrl || PHOTO_LIB.EMPTY_PHOTO;
    }
    const countries = await this.store.fetchMember()
    this.filteredOptionMember = MappingService.autoComplete(this.member, countries, 'name')
    if (this.data?.item) {
      this.store.country_members = countries?.filter(m => this.data.item?.country_members?.includes(m?.key));
    }
  }

  ngOnDestroy() {
    this.store.country_members = [];
  }

  removeTag(tag: any) {
    this.store.country_members = this.store.country_members.filter(m => m?.key !== tag?.key)
  }

  addTag(tag: any) {
    const find = this.store?.country_members.find(m => m?.key === tag?.key)
    if (!find) {
      this.store.country_members.push(tag)
      this.form.controls['member'].reset()
    }
  }


  async checkExistRef(control: AbstractControl) {
    if (control) {
      const item = (this.data?.item || null) as IContact;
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
      if (this.store.country_members?.length === 0) {
        alert('Please select member!');
        return;
      }
      this.form.disable();
      const { email, phone, name, designation } = f;
      const item: IMember = (this.data && this.data.item) || null;
      const { uid } = this.auth;
      const { country_members } = this.store;
      let keyword = generateKeywords([`${name}`]);
      const data: IContact = {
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
        file: item?.file || null,
        email, phone, designation,
        country_members: country_members?.map(m => m?.key),
        country_members_obj: country_members?.map(m => ({key:m?.key,name:m?.name}))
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
          this.store.country_members = [];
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
