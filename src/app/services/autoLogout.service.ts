import { Router } from '@angular/router';
import { Injectable, NgZone } from '@angular/core';
import * as store from 'store';
import { Auth } from 'firebase/auth';
import { AuthService, AuthStore } from '../core';
import { DataService } from '../core/services/data.service';

const MINUTES_UNITL_AUTO_LOGOUT = 30 // in Minutes
const CHECK_INTERVALL = 1000 // in ms
const STORE_KEY = 'lastAction';

@Injectable({ providedIn: 'root' })
export class AutoLogoutService {

    constructor(
        private authStore: AuthStore,
        private auth: AuthService,
        private router: Router,
        private ngZone: NgZone,
        private ds: DataService
    ) {
        this.check();
        this.initListener();
        this.initInterval();
    }

    get lastAction() {
        return parseInt(store.get(STORE_KEY));
    }
    set lastAction(value) {
        store.set(STORE_KEY, value);
    }

    initListener() {
        this.ngZone.runOutsideAngular(() => {
            document.body.addEventListener('click', () => this.reset());
        });
    }

    initInterval() {
        this.ngZone.runOutsideAngular(() => {
            setInterval(() => {
                this.check();
            }, CHECK_INTERVALL);
        })
    }

    reset() {
        this.lastAction = Date.now();
    }

    check() {
        const now = Date.now();
        const timeleft = this.lastAction + MINUTES_UNITL_AUTO_LOGOUT * 60 * 1000;
        const diff = timeleft - now;
        const isTimeout = diff < 0;

        this.ngZone.run(() => {
            
            if (isTimeout && this.authStore?.user) {
                // const batch = this.ds.batch();
                // const uref = this.ds.userFireRef().doc(this.store.user.uid);
                // batch.update(uref, { selected_company: null })
                // batch.commit().then(() => {
                //   this.store.signOut(() => {
                //     this.router.navigate(['/login'])
                //   });
                // })

                const { fetchUserEnvRef } = this.authStore;
                fetchUserEnvRef && fetchUserEnvRef.unsubscribe()
                this.authStore.signOut().then(() => {
                    this.router.navigate([`/login`])
                })
            }
        });
    }
}

