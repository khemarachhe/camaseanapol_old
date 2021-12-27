import { Injectable } from '@angular/core';
import { AngularFirestore, QueryFn } from '@angular/fire/compat/firestore';
import firebase from 'firebase/compat/app';

@Injectable({
  providedIn: 'root'
})

export class DataService {
  constructor(
    public db: AngularFirestore,
  ) {}


  usersRef(ref?:QueryFn){
    return this.db.collection('users',ref)
  }

  countryRef(ref?:QueryFn){
      return this.db.collection('countries_dial_code',ref)
  }
  serverTimestamp() {
    return firebase.firestore.FieldValue.serverTimestamp();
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

  dbRef() {
    return this.db;
  }

  createId() {
    return this.db.createId();
  }
  
  displayNameFn(user: any): string {
    return user && user.displayName ? user.displayName : '';
  }

  
}