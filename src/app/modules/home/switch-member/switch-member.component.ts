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
  selector: 'app-switch-member',
  templateUrl: './switch-member.component.html',
  styleUrls: ['./switch-member.component.scss']
})
export class SwitchMemberComponent implements OnInit {
  @ViewChild('inputRef') inputRef: ElementRef;

  title: string = "Switch Member";
  form: FormGroup;
  member: AbstractControl;
  filteredOptionMember: Observable<any[]>;

  constructor(
    public dialogRef: MatDialogRef<SwitchMemberComponent>,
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
      member: [null, [Validators.required, MappingService.validSelected.bind(this)]],
    })
    this.member = this.form.controls['member']
    const { profile } = this.auth
    const { member } = profile;

    const memberData = await this.store.fetchMemberCodeItem(member.key)

    this.form.patchValue({
      member: memberData && memberData.length > 0 ? memberData[0] : null,
    })

    const countries = await this.store.fetchMemberCode()
    this.filteredOptionMember = MappingService.autoComplete(this.member, countries, 'member.name')
  }

  async _onConfirm(f: any) {
    if (this.form.valid) {
      const { pinCode } = f;
      this.form.disable()
      await this.auth.verifyPinCode(pinCode).then(() => {

      }).catch((error) => {
        alert(error)
      }).finally(() => {
        this.form.enable();
      })
    }
  }

  async _onSave(f: any) {
    if (this.form.valid) {
      this.form.disable();
      const { member } = f;
      const { uid } = this.auth;
      const data = {
        updated_by: uid,
        updated_at: this.ds.serverTimestamp(),
        member: member.member || null,
        pinCode: member.pinCode
      }

      this.store.updateUserMember(data, uid, (success, res) => {
        this.form.enable();
        if (success) {
          this.snackBar.open(`User member has been updated successful.`, "Done", { duration: 3000 });
          this.form.reset();
          this.dialogRef.close("yes");
        } else {
          alert(res);
        }
      })
    }
  }

}
