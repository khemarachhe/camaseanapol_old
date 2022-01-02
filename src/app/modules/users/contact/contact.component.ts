import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PHOTO_LIB } from 'src/app/core/dummys/status';
import { Tabs } from 'src/app/core/dummys/tabs';
import { IContact } from 'src/app/core/interfaces/user';
import { ContactStore } from 'src/app/core/stores/contact.store';
import { ContactFormComponent } from './contact-form/contact-form.component';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  URL: any = PHOTO_LIB.EMPTY;
  tabs = Tabs.contacts

  constructor(public store: ContactStore,
    private dialog:MatDialog) { }

  ngOnInit(): void {
    this.store.fetchData()
  }

  create(item?:IContact) {
    const dialogRef = this.dialog.open(ContactFormComponent, {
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
