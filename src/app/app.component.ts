import { isPlatformBrowser } from '@angular/common';
import { APP_ID, Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { AuthStore } from './core';
import { AutoLogoutService } from './services/autoLogout.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  loading: boolean = true;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    @Inject(APP_ID) private appId: string,
    public auth: AuthStore,
    private autoLogout: AutoLogoutService
  ) { }

  ngOnInit(): void {
    this.auth.fetchCanActive(profile => {
      if (profile) {
        this.auth.fetchUserEnv()
      }
      this.loading = false;
    })
  }

  onActivate = (event: any) => {
    if (isPlatformBrowser(this.platformId)) {
      let scrollToTop = window.setInterval(() => {
        let pos = window.pageYOffset;
        if (pos > 0) {
          window.scrollTo(0, pos - 50);
        } else {
          window.clearInterval(scrollToTop);
        }
      }, 16);
    }
  }

}
