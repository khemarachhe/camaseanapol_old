import { Component, OnInit } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { AngularFireFunctions } from '@angular/fire/compat/functions';
import firebase from 'firebase/compat/app';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  public someData: Observable<any>
  constructor(
    // private ngxAgoraService: NgxAgoraService,
    public readonly fbAuth: AngularFireAuth,
    public readonly firestore: AngularFirestore,
    private readonly aff: AngularFireFunctions
  ) {
  }

  ngOnInit() {
    // this.someData = this.firestore.collection('buttonPresser').valueChanges();
    // if (environment.emulator) {
    //   this.aff.useFunctionsEmulator('http://localhost:5001').then(() => console.log('Using functions emulator'))
    // }
  }


  clickClack() {
    this.firestore.collection('buttonPresser').doc(this.firestore.createId()).set({timeHit: firebase.firestore.FieldValue.serverTimestamp()})
  }

  async deleteAll() {
    const ref = this.aff.httpsCallable('deleteAll')
    await ref({}).pipe(take(1)).toPromise();
  }
  

}
