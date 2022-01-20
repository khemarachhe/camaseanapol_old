import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationOptions } from 'ngx-lottie';
import { AuthService, AuthStore } from 'src/app/core';
import { formTypeArray, formTypeArrayGuest } from 'src/app/core/dummys/status';
import { MatDialog } from '@angular/material/dialog';
import { SetupGateComponent } from '../setup-gate/setup-gate.component';
import { AudiencesStore } from 'src/app/core/stores/audiences.store';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AddCom1Component } from '../add-com1/add-com1.component';
import { AddCom2Component } from '../add-com2/add-com2.component';
import { AddCom3Component } from '../add-com3/add-com3.component';
import { SwitchMemberComponent } from '../switch-member/switch-member.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {

  options: AnimationOptions = {
    path: '../../../../assets/bgsty.json',
  };

  formTypeArray = []
  mailText;

  form: FormGroup;
  isAdmin = false
  constructor(
    public auth: AuthStore,
    public authService: AuthService,
    private router: Router,
    public adStore: AudiencesStore,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute,

  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      pinCode: [null, [Validators.required]]
    })
    const { profile } = this.auth;
    if (profile && profile.role && profile.role.key === -2) this.isAdmin = true
    this.mailText = `mailto:${this.auth?.contact?.email}`

    this.route.queryParams.subscribe(async queryParams => {
      // this.ITEM = await this.store.fetchReport2(queryParams)
      if (!profile) return

      const { member } = profile
      if (member && member.type) {
        this.getFormRegister(member.type)
      }

      this.adStore.fetchData(profile, queryParams)

    })

  }

  getFormRegister(type) {
    switch (type.key) {
      case 2:
        this.formTypeArray = formTypeArray.filter(m => m.key === 1 || m.key === 2)
        break;
      case 3:
        this.formTypeArray = formTypeArray.filter(m => m.key === 1 || m.key === 2)
        break;
      case 4:
        this.formTypeArray = formTypeArrayGuest.filter(m => m.key === 5)
        break;
      case 5:
        this.formTypeArray = formTypeArrayGuest.filter(m => m.key === 6)
        break;
      default:
        this.formTypeArray = formTypeArray
        break;
    }
  }

  ngOnDestroy(): void {
    this.adStore.unsubscribe()
  }

  async _onConfirm(f: any) {
    if (this.form.valid) {
      const { pinCode } = f;
      this.form.disable()
      await this.auth.verifyPinCode(pinCode).then(() => {

      }).catch((error) => {
        alert(error)
      }).finally(() => {
        this.form.enable();
      })
    }
  }

  _onSignOut = () => {
    const { fetchUserEnvRef } = this.auth;
    fetchUserEnvRef && fetchUserEnvRef.unsubscribe()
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
    const { profile } = this.auth
    // const data = await this.store.fetchFormArray(item, uid)
    // this.router.navigate([`${item?.link}/${data && data.length > 0 ? data[0]?.key : 'draft'}`])

    let data = []
    if (item.key === 1 || item.key === 2)
      data = await this.adStore.checkExistForm(profile?.member, item)

    if (data && data.length > 0) {
      alert(`You have already register this ${item.key === 1 ? 'Head of Delegation' : 'Deputy Head of Delegation'} form.`)
    } else {
      this.router.navigate([`${item?.link}/draft`])
    }

    // this.router.navigate([`${item?.link}/draft`])

  }

  create(item: any) {
    const { form_type } = item
    switch (form_type.key) {
      case 1:
        this.router.navigate([`/head-of-delegation/${item?.key}`]);
        break;
      case 1.5:
        this.router.navigate([`head-of-delegation/${item?.ref}/spouse/${item?.key}/home`]);
        break;
      case 2:
        this.router.navigate([`/deputy-head-of-delegation/${item?.key}`]);
        break;
      case 2.5:
        this.router.navigate([`deputy-head-of-delegation/${item?.ref}/spouse/${item?.key}/home`]);
        break;
      case 3:
        this.router.navigate([`/delegates/${item?.key}`]);
        break;
      case 3.5:
        this.router.navigate([`delegates/${item?.ref}/spouse/${item?.key}/home`]);
        break;
      case 4:
        this.router.navigate([`/golfer/${item?.key}`]);
        break;
      case 4.5:
        this.router.navigate([`golfer/${item?.ref}/spouse/${item?.key}/home`]);
        break;
      case 5:
        this.router.navigate([`/guest-abroad/${item?.key}`]);
        break;
      case 5.5:
        this.router.navigate([`guest-abroad/${item?.ref}/spouse/${item?.key}/home`]);
        break;
      case 6:
        this.router.navigate([`/guest-local/${item?.key}`]);
        break;
      case 6.5:
        this.router.navigate([`guest-local/${item?.ref}/spouse/${item?.key}/home`]);
        break;
      default:
        break;
    }
  }

  delete(item: any) {
    // this.adStore.delete(item)
  }

  addCOM1(item?: any) {
    const dialogRef = this.dialog.open(AddCom1Component, {
      data: { item: item || null },
      panelClass: 'cs-dialog-wrapper',
      width: '580px',
      height: '96vh',
      disableClose: true,
      role: 'dialog',
      autoFocus: false,
    });
    dialogRef.updatePosition({ top: '16px', right: '16px', bottom: '16px' });
  }

  addCOM2(item?: any) {
    const dialogRef = this.dialog.open(AddCom2Component, {
      data: { item: item || null },
      panelClass: 'cs-dialog-wrapper',
      width: '580px',
      height: '96vh',
      disableClose: true,
      role: 'dialog',
      autoFocus: false,
    });
    dialogRef.updatePosition({ top: '16px', right: '16px', bottom: '16px' });
  }

  addCOM3(item?: any) {
    const dialogRef = this.dialog.open(AddCom3Component, {
      data: { item: item || null },
      panelClass: 'cs-dialog-wrapper',
      width: '580px',
      height: '96vh',
      disableClose: true,
      role: 'dialog',
      autoFocus: false,
    });
    dialogRef.updatePosition({ top: '16px', right: '16px', bottom: '16px' });
  }

  switchMember() {
    if (!this.isAdmin) return
    const dialogRef = this.dialog.open(SwitchMemberComponent, {
      data: null,
      panelClass: 'cs-dialog-wrapper',
      width: '580px',
      height: '96vh',
      disableClose: true,
      role: 'dialog',
      autoFocus: false,
    });
    dialogRef.updatePosition({ top: '16px', right: '16px', bottom: '16px' });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'yes') {
        const { profile } = this.auth
        const { member } = profile
        if (member && member.type) {
          this.getFormRegister(member.type)
        }
      }
    });
  }

}
