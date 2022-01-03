import { Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthStore } from 'src/app/core';
@Component({
  selector: 'app-forgot-password-form',
  templateUrl: './forgot-password-form.component.html',
  styleUrls: ['./forgot-password-form.component.scss']
})
export class ForgotPasswordFormComponent implements OnInit {
  @ViewChild('inputRef') inputRef: ElementRef;
  title: string = "Forgot password";

  form: FormGroup;
  success:boolean=false;
  constructor(
    public dialogRef: MatDialogRef<ForgotPasswordFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
  ) { }

  async ngOnInit(): Promise<void> {
    this.form = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
    })
  }


  async _onSave(f: any) {
    if (this.form.valid) {
      this.form.disable();
      const {email}=f;
      this.auth.forgotPassword(email).then(user => {
        this.snackBar.open('Link reset password has been send to your email successful.', 'Done');
        this.success=true;
      }).catch((error) => {
        alert(error)
        this.form.enable()
      })
    }
  }

}
