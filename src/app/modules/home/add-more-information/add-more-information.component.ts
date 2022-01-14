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
  selector: 'app-add-more-information',
  templateUrl: './add-more-information.component.html',
  styleUrls: ['./add-more-information.component.scss']
})
export class AddMoreInformationComponent implements OnInit {
  @ViewChild('inputRef') inputRef: ElementRef;

  title: string = "Add confirmation information";
  form: FormGroup;
  confirmation_arrival: AbstractControl;
  confirmation_hotel: AbstractControl;
  confirmation_arrival_hotel: AbstractControl;
  confirmation_hotel_room: AbstractControl;
  information_package_collect_person: AbstractControl;
  information_package_received: AbstractControl;

  CON_ARRIVAL = CON_ARRIVAL
  filteredStatesHotels: any
  constructor(
    public dialogRef: MatDialogRef<AddMoreInformationComponent>,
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
      confirmation_arrival: [null, [MappingService.validSelected.bind(this)]],
      confirmation_hotel: [null, [MappingService.validSelected.bind(this)]],
      confirmation_hotel_room: [null,],
      information_package_collect_person: [null,],
      confirmation_arrival_hotel: [false,],
      information_package_received: [false,],
    })
    this.confirmation_arrival = this.form.controls['confirmation_arrival']
    this.confirmation_hotel = this.form.controls['confirmation_hotel']
    this.confirmation_hotel_room = this.form.controls['confirmation_hotel_room']
    this.information_package_collect_person = this.form.controls['information_package_collect_person']
    this.confirmation_arrival_hotel = this.form.controls['confirmation_arrival_hotel']
    this.information_package_received = this.form.controls['information_package_received']

    const hotelsItems = await this.baseStore.fetchList(this.ds.hotelRef(ref => ref.where("status.key", "==", 1)))
    this.filteredStatesHotels = MappingService.autoComplete(this.confirmation_hotel, MappingService.orderBy(hotelsItems, "name"), "name");

    if (this.data?.item) {
      const item = this.data.item as any;
      const { confirmation_arrival, confirmation_hotel, confirmation_hotel_room, information_package_collect_person, confirmation_arrival_hotel, information_package_received } = item;
      this.form.patchValue({
        confirmation_arrival: confirmation_arrival || null,
        confirmation_hotel: confirmation_hotel || null,
        confirmation_hotel_room: confirmation_hotel_room || null,
        information_package_collect_person: information_package_collect_person || null,

        confirmation_arrival_hotel: confirmation_arrival_hotel || false,
        information_package_received: information_package_received || false
      })
    }
  }

  displayItemText(item: any): string {
    return item ? item.text : item;
  }

  showOptions(event: MatCheckboxChange): void {
    // console.log(event.checked);
  }
  
  async _onSave(f: any) {
    if (this.form.valid) {
      this.form.disable();
      const { confirmation_arrival, confirmation_hotel, confirmation_hotel_room, information_package_collect_person, confirmation_arrival_hotel, information_package_received } = f;
      const { uid } = this.auth;
      const item = this.data.item as any;
      const data = {
        key: item?.key,
        confirmation_arrival, confirmation_hotel, confirmation_hotel_room, information_package_collect_person,
        confirmation_arrival_hotel, information_package_received,

        confirmation_date: new Date(),
        confirmation_date_key: ConvertService.dateKey(),
        confirmation_by: uid,
      }
      this.store.addMoreInformation(data, (success, res) => {
        this.form.enable();
        if (success) {
          this.snackBar.open(`Information has been saved successful.`, "Done", { duration: 3000 });
          this.form.reset();
          this.dialogRef.close(data);
        } else {
          alert(res);
        }
      })
    }
  }

}
