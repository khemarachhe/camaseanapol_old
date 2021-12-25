import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';
import { Subscription, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthStore } from 'src/app/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  options: AnimationOptions = {
    path: 'https://assets2.lottiefiles.com/packages/lf20_ce4kkksv.json',
  };

  animationCreated(animationItem: AnimationItem): void {
    console.log(animationItem);
  }
  form: FormGroup
  hide: boolean = true;
  errorMessage:string = null;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    public auth: AuthStore,
  ) {
    this.form = this.fb.group({
      email: ['', Validators.compose([Validators.email, Validators.required])],
      password: ['', Validators.compose([Validators.required])]
    })
  }


  ngOnInit() {
  }
  onSingIn(f: { email: any; password: any; }) {
    if (this.form.valid) {
      const { email, password } = f
      this.auth.signIn(email, password, (success: any, result: { message: string; }) => {
        if (success) {
          this.router.navigate(['/dashboard'])
          console.info('You have successfully login!')
        } else {
          this.errorMessage = result.message
        }
      })
    }
  }

  onGoogleAuth() {
    this.auth.googleAuth((success: any, result: any) => {
      if (success) {
        console.info('You have successfully login!')
      }
    })
  }
  ngOnDestroy(): void {
    // this.sub.unsubscribe();
  }


}
