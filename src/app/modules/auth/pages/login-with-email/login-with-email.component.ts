import { Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthStore } from 'src/app/core';
import { IUserGate } from 'src/app/core/interfaces/user';
import { DataService } from 'src/app/core/services/data.service';
import { sortBy } from 'src/app/core/services/mapping.service';
import { BaseStore } from 'src/app/core/stores/base.store';
import { MappingService } from 'src/app/services/mapping.service';


@Component({
  selector: 'app-login-with-email',
  templateUrl: './login-with-email.component.html',
  styleUrls: ['./login-with-email.component.scss']
})
export class LoginWithEmailComponent implements OnInit, OnDestroy {
  @ViewChild('inputRef') inputRef: ElementRef;
  title: string = "Create";

  form: FormGroup;
  success: boolean = false;
  filteredOptionsMember: Observable<any[]>;
  member: AbstractControl;

  constructor(
    public dialogRef: MatDialogRef<LoginWithEmailComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
    private router: Router,
    private baseStore: BaseStore,
    public ds: DataService,
  ) { }

  async ngOnInit(): Promise<void> {
    const { isLogin } = this.data;
    this.title = isLogin ? `Sign in with email` : `Create account`;
    this.form = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required, Validators.minLength(6)]],
      member: [null, [Validators.required, MappingService.validSelected.bind(this)]]
    })
    this.member = this.form.controls['member'];
    let memberItems = await this.baseStore.fetchList(this.ds.memberCountriesInstitutionsRef(ref => ref.where("status.key", "==", 1)))
    memberItems = sortBy(memberItems, ["order", "name"])
    this.filteredOptionsMember = MappingService.autoComplete(this.member, memberItems, 'name')

  }

  ngOnDestroy() {

  }
  displayFnName(item: any): string {
    return item?.name || '';
  }
  async _onSave(f: any) {
    if (this.form.valid) {
      this.form.disable();
      const { email, password, member } = f;
      const { isLogin } = this.data;
      if (isLogin) {
        this.auth.signInWithEmailAndPassword(email, password).then(user => {
          const { emailVerified, uid } = user?.user;
          const item: IUserGate = {
            key: uid,
            updated_at: this.ds.serverTimestamp(),
            updated_by: uid,
            role: { key: 0, text: "Guest" },
            member,
          }
          this.auth.createAccountProfile(item).then(() => {
            if (!emailVerified) {
              user.user.sendEmailVerification().then(() => {
                this.success = true;
                this.snackBar.open('Please check your email and click on link to verify.', 'Done', { duration: 4000 });
                this.router.navigate([`/`])
                this.dialogRef.close()
              })
            } else {
              this.router.navigate([`/`])
              this.dialogRef.close()
            }
          })
        }).catch((error) => {
          alert('Invalid your email and password.')
          this.form.enable()
        })
      } else {
        this.auth.createWithEmailAndPassword(email, password).then(user => {
          const { emailVerified, uid } = user?.user;
          const item: IUserGate = {
            key: uid,
            created_at: this.ds.serverTimestamp(),
            created_by: uid,
            updated_at: this.ds.serverTimestamp(),
            updated_by: uid,
            role: { key: 0, text: "Guest" },
            member,
          }
          this.auth.createAccountProfile(item).then(() => {
            if (!emailVerified) {
              user.user.sendEmailVerification().then(() => {
                this.success = true;
                this.snackBar.open('Please check your email and click on link to verify.', 'Done', { duration: 4000 });
                this.router.navigate([`/`])
                this.dialogRef.close()
              })
            } else {
              this.snackBar.open('Account has been created successful.', 'Done');
            }
          })
        }).catch((error) => {
          alert('The email address is already in use by another account')
          this.form.enable()
        })
      }
    }
  }

}
