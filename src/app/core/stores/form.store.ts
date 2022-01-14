import { Router } from '@angular/router';
import { observable, action, computed, } from 'mobx';
import { Injectable, NgZone } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { DeviceDetectorService, DeviceInfo } from 'ngx-device-detector';
import { DataService } from '../services/data.service';
import { lastValueFrom, Subscription } from 'rxjs';
import { MappingService, pushToArray } from 'src/app/services/mapping.service';
import { User } from 'firebase/auth';
import firebase from 'firebase/compat/app';
import { PresenceService } from '../services/presence.service';
import { recordStatus } from '../dummys/status';

@Injectable({ providedIn: 'root' })
export class FormStore {
  @observable loading: boolean = false;

  @observable user: User = null;
  @observable uid: string = null;
  @observable profile: any = null;
  @observable process: any = null;

  deviceInfo: DeviceInfo = null;
  serverDateTime: Date = null;

  constructor(
    private router: Router,
    private auth: AuthService,
    private deviceService: DeviceDetectorService,
    private ds: DataService,
    private ngZone: NgZone,
    private presence: PresenceService,
  ) { }

  async fetchFormArray(item, uid) {
    const docs = await this.ds.dbRef().collection("audiences", ref => ref
      .where("create_by", "==", uid)
      .where("form_type.key", "==", item.key)
      .where("status.key", "==", recordStatus.active.key)
    ).get().toPromise()
    return MappingService.orderByDesc(pushToArray(docs), "update_date")
  }

  formDoc(key, callback) {
    this.ds.dbRef().collection("audiences").doc(key).valueChanges().subscribe(doc => {
      callback(doc)
    })
  }

  addMoreInformation(item: any, callback) {
    this.process = true
    this.ds.dbRef().collection("audiences").doc(item.key).update({ ...item }).then(() => {
      this.process = false
      callback(true, null)
    }).catch(error => {
      this.process = false
      callback(false, error)
    })
  }

  addForm1(item: any, callback) {
    this.process = true
    this.ds.dbRef().collection("audiences").doc(item.key).set(item, { merge: true }).then(() => {
      this.process = false
      callback(true, null)
    }).catch(error => {
      this.process = false
      callback(false, error)
    })
  }

  addSpouse(item: any, callback) {
    this.process = true
    const batch = this.ds.batch()
    const ref = this.ds.firestore().collection("audiences")

    batch.set(ref.doc(item.key), item, { merge: true })
    batch.update(ref.doc(item.ref), {
      ref: item.key,
      isHeader: true
    })

    batch.commit().then(() => {
      this.process = false
      callback(true, null)
    }).catch(error => {
      this.process = false
      callback(false, error)
    })
  }

  removePhoto(item: any, callback) {
    this.process = true
    this.ds.dbRef().collection("audiences").doc(item.key).update({
      photo: null
    }).then(() => {
      this.process = false
      callback(true, null)
    }).catch(error => {
      this.process = false
      callback(false, error)
    })
  }

  removePhotoCP(item: any, callback) {
    this.process = true
    this.ds.dbRef().collection("audiences").doc(item.key).update({
      photo_cp: null
    }).then(() => {
      this.process = false
      callback(true, null)
    }).catch(error => {
      this.process = false
      callback(false, error)
    })
  }

  removePhotoH(item: any, callback) {
    this.process = true
    this.ds.dbRef().collection("audiences").doc(item.key).update({
      photo_booking: null
    }).then(() => {
      this.process = false
      callback(true, null)
    }).catch(error => {
      this.process = false
      callback(false, error)
    })
  }

}
