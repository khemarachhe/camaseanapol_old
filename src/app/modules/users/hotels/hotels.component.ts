import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PHOTO_LIB } from 'src/app/core/dummys/status';
import { Tabs } from 'src/app/core/dummys/tabs';
import { IAccountPinCode } from 'src/app/core/interfaces/user';
import { HotelStore } from 'src/app/core/stores/hotels.store';
import { HotelFormComponent } from './hotel-form/hotel-form.component';

@Component({
  selector: 'app-hotels',
  templateUrl: './hotels.component.html',
  styleUrls: ['./hotels.component.scss']
})
export class HotelsComponent implements OnInit {
  URL: any = PHOTO_LIB.EMPTY;
  tabs = Tabs.hotels

  constructor(
    public store: HotelStore,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.store.fetchData()
  }

  create(item?: IAccountPinCode) {
    const dialogRef = this.dialog.open(HotelFormComponent, {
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
