import { Router } from '@angular/router';
import { observable, action, computed, toJS, } from 'mobx';
import { Injectable, NgZone } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { DeviceDetectorService, DeviceInfo } from 'ngx-device-detector';
import { DataService } from '../services/data.service';
import { lastValueFrom, Subscription } from 'rxjs';
import { pushToArray, pushToObject, toNumber } from 'src/app/services/mapping.service';
import { User } from 'firebase/auth';
import firebase from 'firebase/compat/app';
import { PresenceService } from '../services/presence.service';
import { IUserGate } from '../interfaces/user';
import { formTypeArray, formTypeArrayGuest, phoneList, userTypeObj } from '../dummys/status';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  @observable loading: boolean = false;

  @observable user: User = null;
  @observable uid: string = null;
  @observable profile: any = null;
  @observable contact: any = null;
  @observable formTypeArray: any = [];

  deviceInfo: DeviceInfo = null;
  serverDateTime: Date = null;

  emailVerified: boolean = true;
  constructor(
    private router: Router,
    private auth: AuthService,
    private deviceService: DeviceDetectorService,
    private ds: DataService,
    private ngZone: NgZone,
    private presence: PresenceService,
  ) {
    this.deviceInfo = this.deviceService.getDeviceInfo();
  }

  @action
  checkExistPhone(field: string, value: string) {
    return this.ds.usersRef(ref => ref
      .where(field, '==', value)
      .where("user_type.key", '==', userTypeObj.secretariat.key)
    )
  }

  fetchCanActiveRef: Subscription = null;
  @action
  onUnsubscribeCanActiveRef = () => {
    if (this.fetchCanActiveRef) this.fetchCanActiveRef.unsubscribe()
    return Promise.resolve()
  }


  @action
  fetchCanActive = async (callback: (profile: any) => void) => {
    this.loading = true;
    let _flag = "";
    await this.onUnsubscribeCanActiveRef();
    this.fetchCanActiveRef = this.auth.canActiveRef().subscribe(async user => {
      this.loading = true;
      this.user = user || null;
      this.uid =  '1wpnJSlDuFgIl9STEYisKpkQ3at1' //user?.uid || null;
      if (user) {
        const { emailVerified, providerData } = user;
        const isOTP = providerData?.find(m => m?.providerId === 'phone') ? true : false;
        this.emailVerified = isOTP || emailVerified || false;
        this.presence.getPresence(this.uid).subscribe((doc: any) => {
          this.serverDateTime = new Date(doc.timestamp)
        })
        if (_flag !== user?.uid) {
          const users = await lastValueFrom(this.ds.usersRef().doc(this.uid).get())
          this.profile = pushToObject(users) || null;
        }
      }
      this.loading = false;
      _flag = user ? user.uid : null;
      callback(this.profile || null)
    })
  }

  @observable fetchUserEnvRef: Subscription = null;
  @action
  fetchUserEnv = () => {
    this.fetchUserEnvRef && this.fetchUserEnvRef.unsubscribe()
    if (this.uid) {
      this.fetchUserEnvRef = this.ds.usersRef().doc(this.uid).valueChanges().subscribe(async doc => {
        this.profile = doc;
        if (this.profile && this.profile.role && (this.profile.role.key === 0 || this.profile.role.key === -2) && this.profile.member) {
          const { member } = this.profile;

          if (member && member.type) {
            this.getFormRegister(member.type)
          }
          const contactDoc = await this.ds.contactsRef(ref => ref.where("country_members", "array-contains", member.key)).get().toPromise()
          const contactData = pushToArray(contactDoc)
          this.contact = contactData && contactData.length > 0 ? contactData[0] : null
        }
      })
    }
  }

  getFormRegister(type) {
    switch (type.key) {
      case 2:
        this.formTypeArray = formTypeArray.filter(m => m.key === 1 || m.key === 3)
        break;
      case 3:
        this.formTypeArray = formTypeArray.filter(m => m.key === 1 || m.key === 3)
        break;
      case 4:
        this.formTypeArray = formTypeArrayGuest.filter(m => m.key === 5)
        break;
      case 5:
        this.formTypeArray = formTypeArrayGuest.filter(m => m.key === 6)
        break;
      default:
        this.formTypeArray = formTypeArray
        break;
    }
  }

  @action
  fetchCountryCode = async () => {
    const items = await lastValueFrom(this.ds.countryRef(ref => ref.orderBy('order')).get());
    return pushToArray(items)
  }

  @action
  loginWithPhoneNumber(phone: string, appVerifier: any) {
    return this.auth.authRef().signInWithPhoneNumber(phone, appVerifier)
  }

  @action
  createAccountProfile(item: IUserGate) {
    return this.ds.usersRef().doc(item.key).set(item, { merge: true })
  }



  @action
  async loginWithUser(user: any, form: any, callback: (status: boolean, error: string) => void) {
    this.user = user || null;
    this.uid = user?.uid || null;

    if (user) {
      const { phone, countryCode } = form;
      const phoneNumber = `${countryCode?.dial_code}${toNumber(phone)}`
      const isAdmin = phoneList.includes(phoneNumber);
      const roleData = phoneList.find(m => m === phoneNumber) ? { key: -2, text: "Admin Panel" } : { key: 0, text: "Guest" }

      let item: IUserGate = null
      if (isAdmin) {

        item = {
          key: this.uid,
          created_at: this.ds.serverTimestamp(),
          created_by: this.uid,
          updated_at: this.ds.serverTimestamp(),
          updated_by: this.uid,
          role: roleData,
          displayName: null,
          user_type: userTypeObj.countryNInstitute,
          pinCode: null,
          member: null,
          phoneNumber: phoneNumber,
        }
      } else {

        item = {
          key: this.uid,
          created_at: this.ds.serverTimestamp(),
          created_by: this.uid,
          updated_at: this.ds.serverTimestamp(),
          updated_by: this.uid,
          role: roleData,
          displayName: null,
          user_type: userTypeObj.countryNInstitute,
          // pinCode: null,
          // member: null,
          phoneNumber: phoneNumber,
        }
      }

      this.ds.usersRef().doc(this.uid).set(item, { merge: true }).then(() => {
        callback(true, null);
      }).catch((error) => {
        return callback(false, error);
      })
    } else {
      return callback(false, null);
    }
  }

  @action
  async googleAuth(callback: (success: boolean, result: any) => void) {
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
  async authLogin(provider: any): Promise<any> {
    return this.auth.authRef().signInWithPopup(provider)
      .then(async (result) => {
        return result.user
      }).catch((error) => {
        return error
      })
  }

  @action
  signOut = () => {
    this.fetchUserEnvRef && this.fetchUserEnvRef.unsubscribe()
    return this.auth.signOut()
  }

  @action
  createWithEmailAndPassword = (email: string, password: string) => {
    return this.auth.authRef().createUserWithEmailAndPassword(email, password)
  }

  @action
  forgotPassword = (email: string) => {
    return this.auth.authRef().sendPasswordResetEmail(email)
  }

  @action
  signInWithEmailAndPassword = (email: string, password: string) => {
    return this.auth.authRef().signInWithEmailAndPassword(email, password)
  }

  @action
  async verifyPinCode(pinCode: string) {
    // const { member } = this.profile;
    // if (!member) {
    //   alert('Invalid your account in current member profile.')
    //   return null;
    // };
    const item = await lastValueFrom(this.ds.pinCodeRef(ref => ref.where('pinCode', '==', pinCode)).get());
    if (item.empty) {
      alert('Invalid your code. Please try anther!')
      return null;
    }
    const pinDoc = pushToArray(item)[0];
    return this.ds.usersRef().doc(this.uid).set({
      pinCode: "123456",
      member: pinDoc?.member,
      updated_at: this.ds.serverTimestamp(),
      updated_by: this.uid,
    }, { merge: true })
  }

}
