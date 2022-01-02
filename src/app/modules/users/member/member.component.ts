import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PHOTO_LIB } from 'src/app/core/dummys/status';
import { Tabs } from 'src/app/core/dummys/tabs';
import { IMember } from 'src/app/core/interfaces/user';
import { MemberStore } from 'src/app/core/stores/member.store';
import { MemberFormComponent } from './member-form/member-form.component';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.scss']
})
export class MemberComponent implements OnInit {
  URL: any = PHOTO_LIB.EMPTY;
  tabs = Tabs.members

  constructor(public store: MemberStore,
    private dialog:MatDialog) { }

  ngOnInit(): void {
    this.store.fetchData()
  }

  create(item?:IMember) {
    const dialogRef = this.dialog.open(MemberFormComponent, {
      data: { item: item || null },
      panelClass: 'cs-dialog-wrapper',
      width: '580px',
      height: '96vh',
      disableClose: true,
      role: 'dialog',
    });
    dialogRef.updatePosition({ top: '16px', right: '16px', bottom: '16px' });
  }
}
