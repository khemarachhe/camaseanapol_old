import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AnimationOptions } from 'ngx-lottie';
import { AuthStore } from 'src/app/core';
import { SetupGateComponent } from '../setup-gate/setup-gate.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  options: AnimationOptions = {
    path: 'https://assets2.lottiefiles.com/packages/lf20_ce4kkksv.json',
  }

  constructor(public auth: AuthStore,
    private dialog: MatDialog,
    private router: Router) { }

  ngOnInit(): void {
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

}
