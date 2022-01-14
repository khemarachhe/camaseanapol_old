import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PHOTO_LIB } from 'src/app/core/dummys/status';
import { Tabs } from 'src/app/core/dummys/tabs';
import { IAccountPinCode } from 'src/app/core/interfaces/user';
import { PinCodeStore } from 'src/app/core/stores/pinCode.store';
import { PinCodeKhmerStore } from 'src/app/core/stores/pinCodeKhmer.store';
import { KhmerPinAccountFormComponent } from './khmer-pin-account-form/khmer-pin-account-form.component';

@Component({
  selector: 'app-khmer-pin-account',
  templateUrl: './khmer-pin-account.component.html',
  styleUrls: ['./khmer-pin-account.component.scss']
})
export class KhmerPinAccountComponent implements OnInit {
  URL: any = PHOTO_LIB.EMPTY;
  tabs = Tabs.accountPinCodesKhmer

  constructor(
    public store: PinCodeKhmerStore,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.store.fetchData()
  }

  create(item?: IAccountPinCode) {
    const dialogRef = this.dialog.open(KhmerPinAccountFormComponent, {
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
