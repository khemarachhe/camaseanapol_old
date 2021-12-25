import { Router } from '@angular/router';
import { observable, action, computed, } from 'mobx';
import { Injectable, NgZone } from '@angular/core';
import { AuthService } from '../services/auth.service';
import firebase from 'firebase/compat/app'
import { DeviceDetectorService, DeviceInfo } from 'ngx-device-detector';
import { IpServiceService } from '../services/ip.service';
@Injectable({ providedIn: 'root' })
export class AuthStore {
  @observable remember: boolean = false;
  @observable isLogged: boolean = false;
  @observable process: boolean = false;
  @observable loading: boolean = false;
  @observable isLoginByOtherDevice: boolean = false;
  @observable userData: object = {};
  deviceInfo: DeviceInfo = null;
  constructor(
    private router: Router,
    public authService: AuthService,
    public ngZone: NgZone,
    private deviceService: DeviceDetectorService,
    private ip: IpServiceService,

  ) {
    // this.deviceInfo = this.deviceService.getDeviceInfo();
    this.fetchCanActive();
  }
  @action
  fetchCanActive() {
    this.loading = true;
    this.authService.authRef().authState.subscribe(user => {
      if (user) {
        this.ngZone.run(() => {
          this.userData = {
            key: user.uid,
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            emailVerified: user.emailVerified
          };
          localStorage.setItem('user', JSON.stringify(this.userData));
          this.loading = false;
        })
      } else {
        localStorage.setItem('user', null);
        this.loading = false;
      }
    })
  }

  @action
  signIn(email: string, password: string, callback: { (success: any, result: { message: string; }): void; (arg0: boolean, arg1: any): void; }) {
    this.process = true;
    return this.authService.authRef().signInWithEmailAndPassword(email, password)
      .then((result) => {
        this.ngZone.run(() => {
          this.userData = {
            key: result.user.uid,
            uid: result.user.uid,
            email: result.user.email,
            displayName: result.user.displayName,
            photoURL: result.user.photoURL,
            emailVerified: result.user.emailVerified
          };
          this.ip.getIPAddress().subscribe((res: any) => {
            this.authService.userRef().doc(result.user.uid).update({
              session: {
                refreshToken: result.user.refreshToken,
                ip: res.ip,
                ...this.deviceInfo,
              }
            })
          })
          localStorage.setItem('user', JSON.stringify(this.userData));
          callback(true, result.user);
          this.process = false;
        });
      }).catch((error) => {
        callback(false, error)
        this.process = false;
        console.error(error.message)
      })
  }

  // Sign up with email/password
  @action
  signUp(email: string, password: string, callback: (arg0: boolean, arg1: any) => void) {
    return this.authService.authRef().createUserWithEmailAndPassword(email, password)
      .then((result) => {
        this.setUserData(result.user);
        callback(true, result.user)
        // this.sendVerificationMail();
      }).catch((error) => {
        callback(false, error)
        console.error(error.message)
      })
  }

  // Send email versification when new user sign up
  @action
  async sendVerificationMail() {
    return firebase.auth().currentUser.sendEmailVerification()
      .then(() => {
        this.router.navigate(['verify-email-address']);
      })
  }

  // Reset Forgot password
  @action
  forgotPassword(passwordResetEmail: string) {
    return this.authService.authRef().sendPasswordResetEmail(passwordResetEmail)
      .then(() => {
        console.log('Password reset email sent, check your inbox.');
      }).catch((error) => {
        console.error(error)
      })
  }

  // Returns true when user is looked in and email is verified
  @computed
  get isLoggedIn(): boolean {
    const user = JSON.parse(localStorage.getItem('user'));
    // return (user !== null && user.emailVerified !== false) ? true : false;
    return user !== null ? true : false;
  }

  // Sign in with Google
  @action
  googleAuth(callback: { (success: any, result: any): void; (arg0: boolean, arg1: any): void; }) {
    return this.authLogin(new firebase.auth.GoogleAuthProvider()).then((result) => {
      this.ngZone.run(() => {
        if (result && result.uid) {
          setTimeout(() => {
            this.router.navigate(['dashboard']).then(() => {
              this.setUserData(result)
            });
          }, 300);
          callback(true, result)
        } else {
          callback(false, result)
        }
      })
    });
  }

  // Auth logic to run auth providers
  @action
  authLogin(provider: any) {
    return this.authService.authRef().signInWithPopup(provider)
      .then((result) => {
        return result.user
      }).catch((error) => {
        console.error(error)
        return error
      })
  }

  @action
  setUserData(user: any): void {
    const userRef = this.authService.userRef().doc(user.uid);
    const userData: any = {
      key: user.uid,
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      emailVerified: user.emailVerified
    }
    userRef.set(userData, { merge: true })
    // this.authService.authRef().authState.subscribe(user => {
    //   console.log('authState',user)
    //   if(user){
    //   }
    // })
  }

  // Sign out
  @action
  signOut(callback: { (success: any, result: any): void; (arg0: boolean, arg1: any): void; }) {
    return this.authService.authRef().signOut().then((result: any) => {
      this.ngZone.run(() => {
        if (result) {
          localStorage.removeItem('user');
          this.router.navigate(['auth']);
          callback(true, result)
        } else {
          callback(false, result)
        }
      })
    })
  }


}
