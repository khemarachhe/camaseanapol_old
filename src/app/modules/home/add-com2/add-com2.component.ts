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
  selector: 'app-add-com2',
  templateUrl: './add-com2.component.html',
  styleUrls: ['./add-com2.component.scss']
})
export class AddCom2Component implements OnInit {
  @ViewChild('inputRef') inputRef: ElementRef;

  title: string = "Add arrival hotel";
  form: FormGroup;
  confirmation_hotel: AbstractControl;
  confirmation_hotel_room: AbstractControl;

  filteredStatesHotels: any
  constructor(
    public dialogRef: MatDialogRef<AddCom2Component>,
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
      confirmation_hotel: [null, [Validators.required, MappingService.validSelected.bind(this)]],
      confirmation_hotel_room: [null,[Validators.required]],
    })
    this.confirmation_hotel = this.form.controls['confirmation_hotel']
    this.confirmation_hotel_room = this.form.controls['confirmation_hotel_room']

    const hotelsItems = await this.baseStore.fetchList(this.ds.hotelRef(ref => ref.where("status.key", "==", 1)))
    this.filteredStatesHotels = MappingService.autoComplete(this.confirmation_hotel, MappingService.orderBy(hotelsItems, "name"), "name");

    if (this.data?.item) {
      const item = this.data.item as any;
      const { confirmation_hotel, confirmation_hotel_room } = item;
      this.form.patchValue({
        confirmation_hotel: confirmation_hotel || null,
        confirmation_hotel_room: confirmation_hotel_room || null,

      })
    }
  }

  async _onSave(f: any) {
    if (this.form.valid) {
      this.form.disable();
      const { confirmation_hotel, confirmation_hotel_room } = f;
      const { uid } = this.auth;
      const item = this.data.item as any;
      const data = {
        key: item?.key,
        confirmation_hotel,
        confirmation_hotel_room,

        confirmation_hotel_date: new Date(),
        confirmation_hotel_date_key: ConvertService.dateKey(),
        confirmation_hotel_by: uid,
      }
      this.store.addMoreInformation(data, (success, res) => {
        this.form.enable();
        if (success) {
          this.snackBar.open(`Arrival hotel has been saved successful.`, "Done", { duration: 3000 });
          this.form.reset();
          this.dialogRef.close(data);
        } else {
          alert(res);
        }
      })
    }
  }

}
