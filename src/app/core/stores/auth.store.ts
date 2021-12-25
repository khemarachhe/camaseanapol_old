import { Router } from '@angular/router';
import { observable, action, computed, } from 'mobx';
import { Injectable, NgZone } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { DeviceDetectorService, DeviceInfo } from 'ngx-device-detector';
import { DataService } from '../services/data.service';
import { lastValueFrom } from 'rxjs';
import { pushToArray } from 'src/app/services/mapping.service';
import { User } from 'firebase/auth';
import firebase from 'firebase/compat/app';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  @observable loading: boolean = false;

  @observable user:User=null;
  @observable uid:string=null;

  deviceInfo: DeviceInfo = null;

  constructor(
    private router: Router,
    private auth: AuthService,
    private deviceService: DeviceDetectorService,
    private ds:DataService,
    private ngZone: NgZone,
  ) {
    this.deviceInfo = this.deviceService.getDeviceInfo();
  }

  @action
  async fetchCountryCode():Promise<any[]>{
    const items=await lastValueFrom(this.ds.countryRef(ref=>ref.orderBy('order')).get());
    return pushToArray(items)
  }
  
  @action
  loginWithPhoneNumber(phone: string, appVerifier: any) {
    return this.auth.authRef().signInWithPhoneNumber(phone, appVerifier)
  }

  @action
  async loginWithUser(user: any, callback: (status: boolean, error: string) => void) {
    this.user = user || null;
    this.uid = user?.uid || null;
    if (user) {
      // await this.fetchUserEnv()
      this.router.navigate(['/'])
      callback && callback(true, null);
    } else {
      return callback(false, null);
    }
  }

  @action
  async googleAuth(callback:(success:boolean,result:any)=>void) {
    return this.authLogin(new firebase.auth.GoogleAuthProvider()).then((result) => {
      this.ngZone.run(() => {
        if (result && result.uid) {
          setTimeout(async () => {
           
          }, 300);
          callback(true, result)
        } else {
          callback(false, result)
        }
      })
    });
  }

  @action
  async authLogin(provider: any):Promise<any> {
    return this.auth.authRef().signInWithPopup(provider)
      .then(async (result) => {
        return result.user
      }).catch((error) => {
        console.error(error)
        return error
      })
  }

}
