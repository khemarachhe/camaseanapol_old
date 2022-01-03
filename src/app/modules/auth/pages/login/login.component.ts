import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AnimationOptions } from 'ngx-lottie';
import { AuthStore } from 'src/app/core';
import { MappingService, toNumber } from 'src/app/services/mapping.service';
import { WindowService } from 'src/app/services/window.service';
import firebase from 'firebase/compat/app';
import { DataService } from 'src/app/core/services/data.service';
import { Observable } from 'rxjs';
import { BaseStore } from 'src/app/core/stores/base.store';
import { sortBy } from 'src/app/core/services/mapping.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  @ViewChild('phone') phone: ElementRef;
  @ViewChild('code1') code1: ElementRef;
  @ViewChild('code2') code2: ElementRef;
  @ViewChild('code3') code3: ElementRef;
  @ViewChild('code4') code4: ElementRef;
  @ViewChild('code5') code5: ElementRef;
  @ViewChild('code6') code6: ElementRef;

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
  filteredOptionsMember: Observable<any[]>;
  loading: boolean = true;
  
  constructor(
    private fb: FormBuilder,
    private router: Router,
    public auth: AuthStore,
    private win: WindowService,
    private changeRef: ChangeDetectorRef,
    public ds: DataService,
    private baseStore: BaseStore,

  ) { }

  async ngOnInit(): Promise<void> {
    this.form = this.fb.group({
      countryCode: [null, [Validators.required, MappingService.validSelected.bind(this)]],
      member: [null, [Validators.required, MappingService.validSelected.bind(this)]],
      phone: [null, [Validators.required]]
    })
    this.countryCode = this.form.controls['countryCode'];
    this.member = this.form.controls['member'];

    this.form.disable();
    this.formCode = this.fb.group({
      code1: [null, [Validators.required], this.onCode1.bind(this)],
      code2: [null, [Validators.required], this.onCode2.bind(this)],
      code3: [null, [Validators.required], this.onCode3.bind(this)],
      code4: [null, [Validators.required], this.onCode4.bind(this)],
      code5: [null, [Validators.required], this.onCode5.bind(this)],
      code6: [null, [Validators.required], this.onCode6.bind(this)],
    })

    let memberItems = await this.baseStore.fetchList(this.ds.memberCountriesInstitutionsRef(ref => ref.where("status.key", "==", 1)))
    memberItems = sortBy(memberItems, ["order", "name"])

    this.filteredOptionsMember = MappingService.autoComplete(this.member, memberItems, 'name')

    const countryItems = await this.auth.fetchCountryCode();
    this.filteredOptionsCountry = MappingService.autoComplete(this.countryCode, countryItems, 'name', 'dial_code')
    this.form.patchValue({
      countryCode: countryItems?.find((m, index) => index === 0) || null,
    })
    this.loading = false;
    this.form.enable()
  }

  async selectedMember(event) {
    const { value } = event.option
    if (value) {
      this.form.patchValue({
        countryCode: value?.country || null,
      })
    }else{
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
    if (this.isSendCode) {
      this.code1?.nativeElement.focus()
    } else {
      this.phone.nativeElement.focus()
    }
  }
  ngAfterViewChecked() {
    this.changeRef.detectChanges();
  }

  onKeydown(event, code) {
    switch (code) {
      case 1:
        break;
      case 2:
        this.code1.nativeElement.focus()
        this.code1.nativeElement.select()
        break;
      case 3:
        this.code2.nativeElement.focus()
        this.code2.nativeElement.select()
        break;
      case 4:
        this.code3.nativeElement.focus()
        this.code3.nativeElement.select()
        break;
      case 5:
        this.code4.nativeElement.focus()
        this.code4.nativeElement.select()
        break;
      case 6:
        this.code5.nativeElement.focus()
        this.code5.nativeElement.select()
        break;
      default:
        break;
    }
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
      const { code1, code2, code3, code4, code5, code6 } = f;
      const code = `${code1}${code2}${code3}${code4}${code5}${code6}`;
      this.windowRef.confirmationResult.confirm(code).then(p => {
        const { user } = p;
        this.auth.loginWithUser(user, this.form.value, res => { })
      }).catch(err => {
        this.errorMessage = err;
      });
    }
  }

  async onCode1(control: AbstractControl) {
    if (control) {
      const { value } = control;
      if (value) {
        this.code2?.nativeElement?.focus()
        this.code2?.nativeElement?.select()
      } else {

      }
      return null;
    }
  }
  async onCode2(control: AbstractControl) {
    if (control) {
      const { value } = control;
      if (value) {
        this.code3.nativeElement.focus()
        this.code3.nativeElement.select()
      } else {
        this.code1.nativeElement.focus()
        this.code1.nativeElement.select()
      }
      return null;
    }
  }
  async onCode3(control: AbstractControl) {
    if (control) {
      const { value } = control;
      if (value) {
        this.code4.nativeElement.focus()
        this.code4.nativeElement.select()
      } else {
        this.code2.nativeElement.focus()
        this.code2.nativeElement.select()
      }
      return null;
    }
  }
  async onCode4(control: AbstractControl) {
    if (control) {
      const { value } = control;
      if (value) {
        this.code5.nativeElement.focus()
        this.code5.nativeElement.select()
      } else {
        this.code3.nativeElement.focus()
        this.code3.nativeElement.select()
      }
      return null;
    }
  }
  async onCode5(control: AbstractControl) {
    if (control) {
      const { value } = control;
      if (value) {
        this.code6.nativeElement.focus()
        this.code6.nativeElement.select()
      } else {
        this.code4.nativeElement.focus()
        this.code4.nativeElement.select()
      }
      return null;
    }
  }
  async onCode6(control: AbstractControl) {
    if (control) {
      const { value } = control;
      if (value) {
      } else {
        this.code5.nativeElement.focus()
        this.code5.nativeElement.select()
      }
      return null;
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
}
