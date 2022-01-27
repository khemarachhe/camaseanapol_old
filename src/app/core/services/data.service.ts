import { Injectable } from '@angular/core';
import { AngularFirestore, QueryFn } from '@angular/fire/compat/firestore';
import firebase from 'firebase/compat/app';
import { Pages } from '../dummys/pages';

@Injectable({
  providedIn: 'root'
})

export class DataService {
  constructor(
    public db: AngularFirestore,
  ) { }

  autoColelctionRef(collection) {
    return this.db.collection(collection, ref => ref.where('status.key', '==', 1).limit(Pages.size));
  }
  autoColelctionByProvinceRef(provinceKey: string, collection) {
    return this.db.collection(collection, ref => ref
      .where('province.key', '==', provinceKey)
      .where('status.key', '==', 1)
      .limit(Pages.size));
  }

  audiencesRef(userKey) {
    return this.db.collection("audiences", ref => ref
    .where("status.key", "==", 1)
    .where('create_by','==', userKey)
    );
  }
  
  autoColelctionDaikaRef(provinceKey: string) {
    return this.db.collection('judgments', ref => ref
      .where('status.key', '==', 1)
      .where('province.key', '==', provinceKey)
      .where('DaikaStatus.key', '==', 2)
      .where('isImplementCrime', '==', false)
      .limit(Pages.size));
  }

  autoCollectionCountryRef() {
    return this.db.collection('countries', ref => ref
      .orderBy("nationality")
      .limit(Pages.sizeSmall));
  }

  autoCollectionCrimeRef(provinceKey: string) {
    return this.db.collection('crimes', ref => ref
      .where('status.key', '==', 1)
      .where('province.key', '==', provinceKey)
      .orderBy("caseNr", "desc")
      .limit(Pages.size));
  }

  autofilterRef(collectionName: string, field: string, text: any) {
    if (text && !text.key) {
      const search = text.toUpperCase();
      const end = search.replace(/.$/, c => String.fromCharCode(c.charCodeAt(0) + 1));
      return this.db.collection(collectionName, ref =>
        ref
          .where("status.key", "==", 1)
          .where(field, ">=", search)
          .where(field, '<', end)
          .orderBy(field, "desc")
          .limit(Pages.size)
      );
    }
    return this.db.collection(collectionName, ref =>
      ref
        .where("status.key", "==", 1)
        .orderBy(field)
        .limit(Pages.size)
    );

  }

  autofilterByProvinceRef(provinceKey, collectionName: string, field: string, text: any) {
    if (text && !text.key) {
      const search = text.toUpperCase();
      const end = search.replace(/.$/, c => String.fromCharCode(c.charCodeAt(0) + 1));
      return this.db.collection(collectionName, ref =>
        ref
          .where("status.key", "==", 1)
          .where("province.key", "==", provinceKey)
          .where(field, ">=", search)
          .where(field, '<', end)
          .orderBy(field, "desc")
          .limit(Pages.size)
      );
    }
    return this.db.collection(collectionName, ref =>
      ref
        .where("status.key", "==", 1)
        .where("province.key", "==", provinceKey)
        .orderBy(field, "desc")
        .limit(Pages.size)
    );

  }

  autoFilterCountryRef(field: string, text: any) {
    if (text && !text.key) {
      const search = text.toUpperCase();
      const end = search.replace(/.$/, c => String.fromCharCode(c.charCodeAt(0) + 1));
      return this.db.collection('countries', ref =>
        ref
          .where(field, ">=", search)
          // .where(field, '<', end)
          .orderBy(field)
          .limit(Pages.sizeSmall)
      );
    }
    return this.db.collection('countries', ref =>
      ref
        .orderBy(field)
        .limit(Pages.sizeSmall)
    );

  }

  autofilterDailkaRef(provinceKey: string, field: string, text: any) {
    if (text && !text.key) {
      const search = text.toUpperCase();
      const end = search.replace(/.$/, c => String.fromCharCode(c.charCodeAt(0) + 1));
      return this.db.collection('judgments', ref =>
        ref
          .where("status.key", "==", 1)
          .where("provinceKey.key", "==", provinceKey)
          .where('DaikaStatus.key', '==', 2)
          .where('isImplementCrime', '==', false)
          .where(field, ">=", search)
          .where(field, '<', end)
          .orderBy(field)
          .limit(Pages.size)
      );
    }
    return this.db.collection('judgments', ref =>
      ref
        .where("status.key", "==", 1)
        .where("provinceKey.key", "==", provinceKey)
        .where('DaikaStatus.key', '==', 2)
        .where('isImplementCrime', '==', false)
        .orderBy(field)
        .limit(Pages.size)
    );

  }

  autoFilterCrimeRef(field: string, text: any, provinceKey: string) {
    if (text && !text.key) {
      const search = text.toUpperCase();
      const end = search.replace(/.$/, c => String.fromCharCode(c.charCodeAt(0) + 1));
      return this.db.collection('crimes', ref =>
        ref
          .where("status.key", "==", 1)
          .where('province.key', '==', provinceKey)
          .where(field, ">=", search)
          .where(field, '<', end)
          .orderBy(field)
          .limit(Pages.size)
      );
    }
    return this.db.collection('crimes', ref =>
      ref
        .where("status.key", "==", 1)
        .where('province.key', '==', provinceKey)
        .orderBy(field)
        .limit(Pages.size)
    );

  }
  
  usersRef(ref?: QueryFn) {
    return this.db.collection('users', ref)
  }

  contactRef(ref?: QueryFn) {
    return this.db.collection('contacts', ref)
  }

  countriesRef(ref?: QueryFn) {
    return this.db.collection('countries', ref)
  }
  countryRef(ref?: QueryFn) {
    return this.db.collection('countries_dial_code', ref)
  }
  serverTimestamp() {
    return firebase.firestore.FieldValue.serverTimestamp();
  }

  compareWith(o1: any, o2: any): boolean {
    if (o2) return o1?.key === o2?.key;
  }
  displayName(item: any): string {
    return item ? item.name : item;
  }

  displayMemberName(item: any): string {
    return item && item.member ? item.member.name : item;
  }
  displayText(item: any): string {
    return item ? item.text : item;
  }

  fireFieldValue() {
    return firebase.firestore.FieldValue;
  }
  compareWithObj(a: any, b: any): boolean {
    if (b) return a?.key === b?.key;
  }

  displayFn(user: any): string {
    return user && user.name ? user.name : '';
  }

  batch() {
    return this.db.firestore.batch();
  }

  firestore() {
    return this.db.firestore;
  }

  designationRef(ref?: QueryFn) {
    return this.db.collection('designation', ref)
  }

  hotelRef(ref?: QueryFn) {
    return this.db.collection('hotels', ref)
  }

  memberCountriesInstitutionsRef(ref?: QueryFn) {
    return this.db.collection('member_countries_institutions', ref)
  }
  contactsRef(ref?: QueryFn) {
    return this.db.collection('contacts', ref)
  }

  audiencesDBRef(ref?: QueryFn) {
    return this.db.collection('audiences', ref)
  }
  audiencesKhmerDBRef(ref?: QueryFn){
    return this.db.collection('audiences_khmer',ref)
  }
  dbRef() {
    return this.db;
  }

  createId() {
    return this.db.createId();
  }

  displayNameFn(user: any): string {
    return user && user.displayName ? user.displayName : '';
  }

  pinCodeRef(ref?: QueryFn) {
    return this.db.collection('account_pin_codes', ref)
  }

  pinCodeKhmerRef(ref?: QueryFn) {
    return this.db.collection('account_pin_codes_khmer', ref)
  }

}