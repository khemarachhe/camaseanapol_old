import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { lastValueFrom, Observable } from 'rxjs';
import { AuthStore } from 'src/app/core';
import { StatusObj } from 'src/app/core/dummys/status';
import { IAccountPinCode, IContact } from 'src/app/core/interfaces/user';
import { ConvertService } from 'src/app/core/services/convert.service';
import { DataService } from 'src/app/core/services/data.service';
import { HotelStore } from 'src/app/core/stores/hotels.store';
import { PinCodeStore } from 'src/app/core/stores/pinCode.store';
import { FireStorageService } from 'src/app/services/fireStorage.service';
import { generateKeywords, MappingService, toNameKey } from 'src/app/services/mapping.service';

@Component({
  selector: 'app-hotel-form',
  templateUrl: './hotel-form.component.html',
  styleUrls: ['./hotel-form.component.scss']
})
export class HotelFormComponent implements OnInit {
  @ViewChild('inputRef') inputRef: ElementRef;

  title: string = "Create new hotel";
  form: FormGroup;
  name: AbstractControl;

  constructor(
    public dialogRef: MatDialogRef<HotelFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    public store: HotelStore,
    public ds: DataService,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
    public storage: FireStorageService,
  ) { }

  async ngOnInit(): Promise<void> {
    this.form = this.fb.group({
      name: [null, [Validators.required]],
    })
    this.name = this.form.controls['name']
    if (this.data?.item) {
      this.title = `Edit hotel`
      const item = this.data.item as any;
      const { name } = item;
      this.form.patchValue({
        name,
      })
    } 
  }

  async _onSave(f: any) {
    if (this.form.valid) {
      this.form.disable();
      const { name } = f;
      const item: IAccountPinCode = (this.data && this.data.item) || null;
      const { uid } = this.auth;
      const data: IAccountPinCode = {
        key: item?.key || this.ds.createId(),
        created_at: item?.created_at || this.ds.serverTimestamp(),
        created_by: item?.created_by || uid,
        updated_by: uid,
        status: StatusObj.ACTIVE,
        updated_at: this.ds.serverTimestamp(),
        date_key: item?.date_key || ConvertService.dateKey(),
        page_key: item?.page_key || ConvertService.pageKey(),
        //==field
        name: name || null,
      }
      this.store.save(data, (success, res) => {
        this.form.enable();
        if (success) {
          this.snackBar.open(`Hotels has been saved successful.`, "Done", { duration: 3000 });
          this.form.reset();
          this.dialogRef.close(data);
        } else {
          alert(res);
        }
      })
    }
  }

}
