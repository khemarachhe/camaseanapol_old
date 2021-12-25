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
   
  }
  ngAfterViewInit(): void {}
  ngAfterViewChecked(): void { this.changeRef.detectChanges(); }
  ngOnDestroy(): void {
    this.resizeSubscription$.unsubscribe();
    this.userSubscription$.unsubscribe();
    this.userDataSubscription$.unsubscribe();
  }

}
