import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AnimationOptions } from 'ngx-lottie';
import { AuthStore } from 'src/app/core';
import { formTypeArray } from 'src/app/core/dummys/status';
import { FormStore } from 'src/app/core/stores/form.store';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  options: AnimationOptions = {
    path: 'https://assets2.lottiefiles.com/packages/lf20_ce4kkksv.json',
  };

  formTypeArray = formTypeArray
  constructor(
    private auth: AuthStore,
    private router: Router,
    private store: FormStore,
  ) { }

  ngOnInit(): void {
  }

  _onSignOut = () => {
    this.auth.signOut()
  }

  async onLink(item) {
    const { uid } = this.auth
    const data = await this.store.fetchFormArray(item, uid)
    this.router.navigate([`${item?.link}/${data && data.length > 0 ? data[0]?.key : 'draft'}`])
  }

}
