import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthStore } from 'src/app/core';
import { CON_ARRIVAL } from 'src/app/core/dummys/status';
import { ConvertService } from 'src/app/core/services/convert.service';
import { DataService } from 'src/app/core/services/data.service';
import { BaseStore } from 'src/app/core/stores/base.store';
import { FormStore } from 'src/app/core/stores/form.store';
import { FireStorageService } from 'src/app/services/fireStorage.service';
import { MappingService } from 'src/app/services/mapping.service';

@Component({
  selector: 'app-add-com1',
  templateUrl: './add-com1.component.html',
  styleUrls: ['./add-com1.component.scss']
})
export class AddCom1Component implements OnInit {
  @ViewChild('inputRef') inputRef: ElementRef;

  title: string = "Add arrival confirmation";
  form: FormGroup;
  confirmation_arrival: AbstractControl;

  CON_ARRIVAL = CON_ARRIVAL
  filteredStatesHotels: any
  constructor(
    public dialogRef: MatDialogRef<AddCom1Component>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    public store: FormStore,
    public ds: DataService,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
    public storage: FireStorageService,
    public baseStore: BaseStore
  ) { }

  async ngOnInit(): Promise<void> {
    this.form = this.fb.group({
      confirmation_arrival: [null, [Validators.required,MappingService.validSelected.bind(this)]],
    })
    this.confirmation_arrival = this.form.controls['confirmation_arrival']

    if (this.data?.item) {
      const item = this.data.item as any;
      const { confirmation_arrival } = item;
      this.form.patchValue({
        confirmation_arrival: confirmation_arrival || null,
      })
    }
  }

  async _onSave(f: any) {
    if (this.form.valid) {
      this.form.disable();
      const { confirmation_arrival } = f;
      const { uid } = this.auth;
      const item = this.data.item as any;
      const data = {
        key: item?.key,
        confirmation_arrival,

        confirmation_arrival_date: new Date(),
        confirmation_arrival_date_key: ConvertService.dateKey(),
        confirmation_arrival_by: uid,
      }
      this.store.addMoreInformation(data, (success, res) => {
        this.form.enable();
        if (success) {
          this.snackBar.open(`Arrival confirmation has been saved successful.`, "Done", { duration: 3000 });
          this.form.reset();
          this.dialogRef.close(data);
        } else {
          alert(res);
        }
      })
    }
  }

}
