import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Router } from '@angular/router';
import { fromEvent, Observable, Subscription } from 'rxjs';
import { AuthService, AuthStore } from 'src/app/core';

@Component({
  selector: 'dashboard',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.scss'],
})
export class DashboardLayoutComponent implements OnInit{
  resizeObservable$: Observable<Event>
  resizeSubscription$: Subscription;
  userSubscription$: Subscription;
  userDataSubscription$: Subscription;
  @ViewChild('mainScreen') elementView: ElementRef;
  constructor(
    private changeRef: ChangeDetectorRef,
    private afs:AngularFireAuth,
    private authService:AuthService,
    private auth:AuthStore,
    private router:Router,
  ) { }

  ngOnInit(): void {
    this.resizeObservable$ = fromEvent(window, 'resize');
    this.resizeSubscription$ = this.resizeObservable$.subscribe(evt => {});
    this.userSubscription$ = this.afs.authState.subscribe(user=>{
      // console.log('user',user);
      if(user){
        this.userDataSubscription$ = this.authService.userRef().doc(user.uid).valueChanges().subscribe((doc:any)=>{
          console.log('doc',doc);
          if (doc.session.refreshToken !== user.refreshToken) {
            alert('your account have sign in by another device')
            this.auth.isLoginByOtherDevice = true;
          } else {
            this.auth.isLoginByOtherDevice = false;
          }
        })
      }
    })
  }
  ngAfterViewInit(): void {}
  ngAfterViewChecked(): void { this.changeRef.detectChanges(); }
  ngOnDestroy(): void {
    this.resizeSubscription$.unsubscribe();
    this.userSubscription$.unsubscribe();
    this.userDataSubscription$.unsubscribe();
  }

}
