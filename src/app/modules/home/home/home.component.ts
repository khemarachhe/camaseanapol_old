import { Component, OnInit } from '@angular/core';
import { AnimationOptions } from 'ngx-lottie';
import { AuthStore } from 'src/app/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  options: AnimationOptions = {
    path: '../../../../assets/bgsty.json',
  };

  constructor(private auth:AuthStore) { }

  ngOnInit(): void {
  }

  _onSignOut=()=>{
    this.auth.signOut()
  }

}
