import { Injectable } from '@angular/core';
import { AngularFireAuth } from "@angular/fire/compat/auth";
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Router } from "@angular/router";
import * as moment from 'moment'
import { first } from 'rxjs/operators';
import { pushToArray, pushToObject } from './mapping.service';

@Injectable({
  providedIn: 'root'
})

export class AuthService {
  constructor(
    public afs: AngularFirestore,
    public afAuth: AngularFireAuth,
    public router: Router,
  ) { }

  async isLoggedIn() {
    const auth = await this.afAuth.authState.pipe(first()).toPromise();
    return auth;
  }

  signOut() {
    return this.afAuth.signOut();
  }

  canActiveRef() {
    return this.afAuth.authState
  }

  authRef() {
    return this.afAuth;
  }

  userRef() {
    return this.afs.collection('users');
  }
  userFireRef() {
    return this.afs.firestore.collection('users');
  }


  lazyRegisterDataRef(collectionName: string, lastVisible: any, formFilter: any, registerStatus: any, orderBy: string, companyKey: any) {
    return this.afs.collection('company').doc(companyKey).collection(`${collectionName}`, ref => {
      let keyword: any = "~N/A~"
      let fromDateKey = new Date('100-01-01');
      let toDateKey = moment(new Date).add('years', 5).toDate()
      if (formFilter) {
        const { search, filterOption, fromDate, toDate } = formFilter;
        const { type } = filterOption
        if (fromDate && toDate) {
          fromDateKey = moment(fromDate).startOf('day').toDate();
          toDateKey = moment(toDate).endOf('day').toDate();
        }
        // switch (type) {
        //   case DATA_TYPE.date:
        //     keyword = ConvertService.toDateKey(search);
        //     break;
        //   case DATA_TYPE.number:
        //     keyword = ConvertService.toNumber(search);
        //     break;
        //   default:
        //     keyword = search ? search.key : keyword;
        //     break;
        // }
      }
      let condition = ref
        .where("companyKey", "==", companyKey)
        .where("status.key", "==", 1)
        .where("register_status.key", "==", registerStatus)
        .where("tag", "array-contains", keyword)
        .where(orderBy, ">=", fromDateKey)
        .where(orderBy, "<=", toDateKey)
        .orderBy(orderBy, "desc")
        .limit(20)
      if (lastVisible) {
        condition = condition.startAfter(lastVisible)
      }
      return condition
    })

  }

}