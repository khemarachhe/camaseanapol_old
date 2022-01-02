import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { debounceTime, switchMap, tap } from 'rxjs/operators';
import { PHOTO_LIB } from 'src/app/core/dummys/status';
import { AuthStore } from 'src/app/core/stores/auth.store';

@Component({
  selector: 'dashboard-nav',
  templateUrl: './dashboard-nav.component.html',
  styleUrls: ['./dashboard-nav.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class DashboardNavComponent implements OnInit {
  uploadPercent: any;
  form: FormGroup;
  search: AbstractControl;
  NO_AVATAR = PHOTO_LIB.EMPTY

  constructor(
    public auth: AuthStore,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      search: [null, [Validators.required]]
    })
    this.search = this.form.controls['search'];
    this.route.queryParams.subscribe(sParams=>{
      this.form.patchValue({
        search:sParams.search||null,
      })
    })
  }


  changePassword() {
    // let dialogRef = this.dialog.open(ChangePasswordComponent, {
    //   data: null,
    //   panelClass: 'cs-dialog-wrapper',
    //   width: '680px',
    //   height: '96vh',
    //   disableClose: true,
    //   role: 'dialog',
    // });
    // dialogRef.updatePosition({ top: '16px', right: '16px', bottom: '16px' });
    // dialogRef.afterClosed().subscribe(result => { });
  }

  async onSelectedFile(event) {
    // if (event) {
    //   const soundPath = `avatar/${event.target.files[0].name}`;
    //   const soundTask = this.storage.uploadFile(event, soundPath);
    //   this.uploadPercent = soundTask.percentageChanges();
    //   const downloadURLSound = (await soundTask).ref.getDownloadURL();
    //   downloadURLSound.then(downloadURL => {
    //     this.auth.changeAvatar(downloadURL, event.target.files[0].name, this.auth.user)
    //   })
    // }
  }

  ngOnDestroy() {
    // const { userProfile } = this.auth;
    // userProfile && userProfile.unsubscribe();
  }

}
