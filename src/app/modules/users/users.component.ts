import { Component, OnInit } from '@angular/core';
import { PHOTO_LIB } from 'src/app/core/dummys/status';
import { Tabs } from 'src/app/core/dummys/tabs';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
  URL: any = PHOTO_LIB.EMPTY;
  tabs = Tabs.officer
  constructor() { }

  ngOnInit(): void {
  }
  create(item){

  }
}
