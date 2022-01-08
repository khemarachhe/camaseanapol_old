import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { lastValueFrom, Observable } from 'rxjs';
import { AuthStore } from 'src/app/core';
import { StatusObj } from 'src/app/core/dummys/status';
import { IAccountPinCode, IContact } from 'src/app/core/interfaces/user';
import { ConvertService } from 'src/app/core/services/convert.service';
import { DataService } from 'src/app/core/services/data.service';
import { PinCodeStore } from 'src/app/core/stores/pinCode.store';
import { FireStorageService } from 'src/app/services/fireStorage.service';
import { generateKeywords, MappingService, toNameKey } from 'src/app/services/mapping.service';

@Component({
  selector: 'app-pin-account-form',
  templateUrl: './pin-account-form.component.html',
  styleUrls: ['./pin-account-form.component.scss']
})
export class PinAccountFormComponent implements OnInit {
  @ViewChild('inputRef') inputRef: ElementRef;

  title: string = "Create new pin code";
  form: FormGroup;
  member: AbstractControl;
  filteredOptionMember: Observable<any[]>;

  constructor(
    public dialogRef: MatDialogRef<PinAccountFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    public store: PinCodeStore,
    public ds: DataService,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
    public storage: FireStorageService,
  ) { }

  async ngOnInit(): Promise<void> {
    this.form = this.fb.group({
      pinCode: [null, [Validators.required], this.checkExistRef.bind(this)],
      member: [null, [Validators.required, MappingService.validSelected.bind(this)]],
    })
    this.member = this.form.controls['member']
    if (this.data?.item) {
      this.title = `Edit pin code`
      const item = this.data.item as IAccountPinCode;
      const { pinCode, member } = item;
      this.form.patchValue({
        pinCode,
        member: member
      })
    } else {
      const pinCode = Math.random().toString(36).slice(-8)
      this.form.patchValue({
        pinCode: pinCode
      })
    }
    const countries = await this.store.fetchMember()
    this.filteredOptionMember = MappingService.autoComplete(this.member, countries, 'name')
  }

  async checkExistRef(control: AbstractControl) {
    if (control) {
      const item = (this.data?.item || null) as IContact;
      const { value } = control
      if (!value) return null;
      if (item) {
        const { nameKey } = item;
        if (nameKey !== toNameKey(value)) {
          const doc = await lastValueFrom(this.store.checkExist('pinCode', `${value}`?.trim()).get());
          if (doc.empty) return null;
          return { nameAvailable: true }
        }
        return null;
      }
      else {
        const doc = await lastValueFrom(this.store.checkExist("pinCode", `${value}`?.trim()).get());
        if (doc.empty) return null;
        return { nameAvailable: true }
      }
    }
  }

  async _onSave(f: any) {
    if (this.form.valid) {
      this.form.disable();
      const { member, pinCode } = f;
      const item: IAccountPinCode = (this.data && this.data.item) || null;
      const { uid } = this.auth;
      let keyword = generateKeywords([`${name}`]);
      const data: IAccountPinCode = {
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
        member: member || null,
        pinCode: `${pinCode}`?.trim()
      }
      this.store.save(data, (success, res) => {
        this.form.enable();
        if (success) {
          this.snackBar.open(`Pin code has been saved successful.`, "Done", { duration: 3000 });
          this.form.reset();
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
