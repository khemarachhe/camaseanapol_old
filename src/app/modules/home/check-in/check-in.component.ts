import { Component, OnInit } from '@angular/core';
import { AnimationOptions } from 'ngx-lottie';

@Component({
  selector: 'app-check-in',
  templateUrl: './check-in.component.html',
  styleUrls: ['./check-in.component.scss']
})
export class CheckInComponent implements OnInit {
  options: AnimationOptions = {
    path: '../../../../assets/bgsty.json',
  };

  constructor() { }

  ngOnInit(): void {
  }

}
