import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AnimationOptions } from 'ngx-lottie';
import { AuthStore } from 'src/app/core';
import { MappingService, toNumber } from 'src/app/services/mapping.service';
import { WindowService } from 'src/app/services/window.service';
import firebase from 'firebase/compat/app';
import { DataService } from 'src/app/core/services/data.service';
import { lastValueFrom, Observable } from 'rxjs';
import { BaseStore } from 'src/app/core/stores/base.store';
import { sortBy } from 'src/app/core/services/mapping.service';
import { MatDialog } from '@angular/material/dialog';
import { LoginWithEmailComponent } from '../login-with-email/login-with-email.component';
import { ForgotPasswordFormComponent } from '../forgot-password-form/forgot-password-form.component';
import { emailList, phoneList, userTypeObj } from 'src/app/core/dummys/status';
import { IUserGate } from 'src/app/core/interfaces/user';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  @ViewChild('phone') phone: ElementRef;
  @ViewChild('code1') code1: ElementRef;


  options: AnimationOptions = {
    path: '../../../../../assets/bgsty.json',
  };

  form: FormGroup;
  countryCode: AbstractControl;
  member: AbstractControl;

  formCode: FormGroup;
  hide: boolean = true;
  errorMessage: string = null;
  windowRef: any;
  phoneNumber: string;
  process: boolean = false;
  isSendCode: boolean;

  filteredOptionsCountry: Observable<any[]>;
  loading: boolean = true;
  success: boolean = false;

  constructor(
    private fb: FormBuilder,
    private dialog: MatDialog,
    public auth: AuthStore,
    private win: WindowService,
    private changeRef: ChangeDetectorRef,
    public ds: DataService,
    private baseStore: BaseStore,
    private router: Router,
    private snackBar: MatSnackBar,

  ) { }

  async ngOnInit(): Promise<void> {
    // this.form = this.fb.group({
    //   countryCode: [null, [Validators.required, MappingService.validSelected.bind(this)]],
    //   phone: [null, [Validators.required], this.checkExistRef.bind(this)],
    // })
    // this.countryCode = this.form.controls['countryCode'];
    // this.member = this.form.controls['member'];

    this.form = this.fb.group({
      email: [null, [Validators.required, Validators.email], this.checkExistRef.bind(this)],
      password: [null, [Validators.required, Validators.minLength(6)]],
    })

    // this.form.disable();
    // this.formCode = this.fb.group({
    //   code1: [null, [Validators.required]],
    // })

    // const countryItems = await this.auth.fetchCountryCode();
    // this.filteredOptionsCountry = MappingService.autoComplete(this.countryCode, countryItems, 'name', 'dial_code')
    // this.form.patchValue({
    //   countryCode: countryItems?.find((m, index) => index === 0) || null,
    // })
    this.loading = false;
    // this.form.enable()
  }

  async checkExistRef(control: AbstractControl) {
    if (control) {
      const { value } = control
      if (!value) return null;
      const phoneNumber = `${this.countryCode?.value?.dial_code}${toNumber(value)}`
      const isAdmin = phoneList.includes(phoneNumber);
      if (isAdmin) return null;
      const doc = await lastValueFrom(this.auth.checkExistPhone("phoneNumber", `${phoneNumber}`?.trim()).get());
      if (doc.empty) return null;
      return { nameAvailable: true }
    }
  }

  async selectedMember(event) {
    const { value } = event.option
    if (value) {
      this.form.patchValue({
        countryCode: value?.country || null,
      })
    } else {
      this.form.patchValue({
        countryCode: null,
      })
    }
  }

  ngAfterViewInit() {
    this.windowRef = this.win.windowRef;
    this.windowRef.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
      'size': 'invisible',
    });
    // if (this.isSendCode) {
    //   this.code1?.nativeElement.focus()
    // } else {
    //   this.phone.nativeElement.focus()
    // }
  }
  ngAfterViewChecked() {
    this.changeRef.detectChanges();
  }


  displayFn(item: any): string {
    return item?.dial_code || '';
  }

  displayFnName(item: any): string {
    return item?.name || '';
  }

  onKeydownCode(event, index) {
    let value = this.formCode?.value;
    value[index] = event?.key;
    const { code1, code2, code3, code4, code5, code6 } = value;
    if (code1 && code2 && code3 && code4 && code5 && code6) {
      const { code1, code2, code3, code4, code5, code6 } = value;
      const code = `${code1}${code2}${code3}${code4}${code5}${code6}`;
      this.windowRef.confirmationResult.confirm(code).then(p => {
        const { user } = p;
        this.auth.loginWithUser(user, this.form.value, res => { })
      }).catch(err => {
        this.errorMessage = err;
      });
    }
  }

  _signInWithPhone(f: any) {
    if (this.form.valid) {
      this.errorMessage = null;
      this.form.disable();
      this.process = true;
      const { phone, countryCode } = f;
      var appVerifier = this.windowRef.recaptchaVerifier;
      this.phoneNumber = `${countryCode?.dial_code}${toNumber(phone)}`
      this.auth.loginWithPhoneNumber(this.phoneNumber, appVerifier).then(res => {
        this.windowRef.confirmationResult = res;
        this.isSendCode = true;
        this.process = false;
        this.form.enable()
      }).catch(err => {
        this.errorMessage = err;
        this.process = false;
        this.form.enable()
      })
    }
  }

  _signInVerifyCode(f: any) {
    if (this.formCode.valid) {
      this.errorMessage = null;
      this.form.disable();
      this.process = true;
      const { code1 } = f;
      const code = `${code1}`;
      this.windowRef.confirmationResult.confirm(code).then(p => {
        const { user } = p;
        this.auth.loginWithUser(user, this.form.value, (res, error) => {
          if (res) {
            this.router.navigate(['/'])
          }
        })
      }).catch(err => {
        this.process = false;
        this.errorMessage = err;
      });
    }
  }

  _onGoogleLogin() {
    this.auth.googleAuth((success, user) => {
      if (!success) {
        this.errorMessage = "Invalid your email and password. Please try again!";
        this.form.enable();
        this.process = false;
      }
    })
  }

  _onSignInWithEmail = (isLogin: boolean) => {
    const dialogRef = this.dialog.open(LoginWithEmailComponent, {
      data: { isLogin },
      panelClass: 'cs-dialog-wrapper',
      width: '480px',
      height: '96vh',
      disableClose: true,
      role: 'dialog',
    });
    dialogRef.updatePosition({ top: '16px', right: '16px', bottom: '16px' });
  }

  _onForgotPassword = () => {
    const dialogRef = this.dialog.open(ForgotPasswordFormComponent, {
      data: null,
      panelClass: 'cs-dialog-wrapper',
      width: '480px',
      height: '96vh',
      disableClose: true,
      role: 'dialog',
    });
    dialogRef.updatePosition({ top: '16px', right: '16px', bottom: '16px' });
  }

  async _onSave(f: any) {

    console.log('1234');

    if (this.form.valid) {
      this.form.disable();
      const { email, password } = f;
      const isLogin = false
      this.process = true;
      if (isLogin) {
        console.log('1');

        this.auth.signInWithEmailAndPassword(email, password).then(user => {

          console.log('user', user);

          const { emailVerified, uid } = user?.user;

          const isAdmin = emailList.includes(email);
          const roleData = emailList.find(m => m === email) ? { key: -2, text: "Admin Panel" } : { key: 0, text: "Guest" }

          let item: IUserGate = null
          if (isAdmin) {
            item = {
              key: uid,
              created_at: this.ds.serverTimestamp(),
              created_by: uid,
              updated_at: this.ds.serverTimestamp(),
              updated_by: uid,
              role: roleData,
              user_type: userTypeObj.countryNInstitute,
              pinCode: null,
              member: null,
              email,
              is_email: true,
            }
          } else {
            item = {
              key: uid,
              created_at: this.ds.serverTimestamp(),
              created_by: uid,
              updated_at: this.ds.serverTimestamp(),
              updated_by: uid,
              role: roleData,
              user_type: userTypeObj.countryNInstitute,
              // pinCode: null,
              // member: null,
              email,
              is_email: true,
            }
          }

          this.auth.createAccountProfile(item).then(() => {
            if (!emailVerified) {
              user.user.sendEmailVerification().then(() => {
                this.success = true;
                this.snackBar.open('Please check your email and click on link to verify.', 'Done', { duration: 4000 });
                this.process = false;
                this.router.navigate([`/`])
              })
            } else {
              this.process = false;
              this.router.navigate([`/`])
            }
          })
        }).catch((error) => {
          alert('Invalid your email and password.')
          this.form.enable()
          this.process = false;
        })
      } else {

        console.log('2');

        this.auth.createWithEmailAndPassword(email, password).then(user => {
          const { emailVerified, uid } = user?.user;
          const item: IUserGate = {
            key: uid,
            created_at: this.ds.serverTimestamp(),
            created_by: uid,
            updated_at: this.ds.serverTimestamp(),
            updated_by: uid,
            role: { key: 0, text: "Guest" },
          }
          this.auth.createAccountProfile(item).then(() => {
            if (!emailVerified) {
              user.user.sendEmailVerification().then(() => {
                this.success = true;
                this.snackBar.open('Please check your email and click on link to verify.', 'Done', { duration: 4000 });
                this.process = false;
                this.router.navigate([`/`])
              })
            } else {
              this.process = false;
              this.snackBar.open('Account has been created successful.', 'Done');
            }
          })
        }).catch((error) => {
          alert('The email address is already in use by another account')
          this.process = false;
          this.form.enable()
        })
      }
    }
  }

}
