import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AnimationOptions } from 'ngx-lottie';
import { AuthStore } from 'src/app/core';
import { formTypeArray } from 'src/app/core/dummys/status';
import { FormStore } from 'src/app/core/stores/form.store';
import { MatDialog } from '@angular/material/dialog';
import { SetupGateComponent } from '../setup-gate/setup-gate.component';
import { EncrDecrService } from 'src/app/core/services/encr-decr.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  options: AnimationOptions = {
    path: '../../../../assets/bgsty.json',
  };

  formTypeArray = formTypeArray
  constructor(
    public auth: AuthStore,
    private router: Router,
    private store: FormStore,
    private dialog: MatDialog,
    private EncrDecr: EncrDecrService
  ) { }

  ngOnInit(): void {

    var encrypted = this.EncrDecr.set('123456$#@$^@1ERF', 'password@123456777');
    var decrypted = this.EncrDecr.get('123456$#@$^@1ERF', encrypted);

    console.log('Encrypted :' + encrypted);
    console.log('Decrypted :' + decrypted);

  }

  _onSignOut = () => {
    this.auth.signOut().then(() => {
      this.router.navigate([`/login`])
    })
  }

  _onSetupGate() {
    const dialogRef = this.dialog.open(SetupGateComponent, {
      data: { item: null },
      panelClass: 'cs-dialog-wrapper',
      width: '480px',
      height: '96vh',
      disableClose: true,
      role: 'dialog',
    });
    dialogRef.updatePosition({ top: '16px', right: '16px', bottom: '16px' });
  }

  async onLink(item) {
    const { uid } = this.auth
    const data = await this.store.fetchFormArray(item, uid)
    this.router.navigate([`${item?.link}/${data && data.length > 0 ? data[0]?.key : 'draft'}`])
  }

}
