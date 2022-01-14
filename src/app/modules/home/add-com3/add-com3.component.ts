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
  selector: 'app-add-com3',
  templateUrl: './add-com3.component.html',
  styleUrls: ['./add-com3.component.scss']
})
export class AddCom3Component implements OnInit {
  @ViewChild('inputRef') inputRef: ElementRef;

  title: string = "Add information package";
  form: FormGroup;
  information_package_collect_person: AbstractControl;
  information_package_received: AbstractControl;

  CON_ARRIVAL = CON_ARRIVAL
  filteredStatesHotels: any
  constructor(
    public dialogRef: MatDialogRef<AddCom3Component>,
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
      information_package_collect_person: [null,Validators.required],
      information_package_received: [false,],
    })
    this.information_package_collect_person = this.form.controls['information_package_collect_person']
    this.information_package_received = this.form.controls['information_package_received']

    if (this.data?.item) {
      const item = this.data.item as any;
      const { information_package_collect_person, information_package_received } = item;
      this.form.patchValue({
        information_package_collect_person: information_package_collect_person || null,
        information_package_received: information_package_received || false
      })
    }
  }
  
  async _onSave(f: any) {
    if (this.form.valid) {
      this.form.disable();
      const { information_package_collect_person, information_package_received } = f;
      const { uid } = this.auth;
      const item = this.data.item as any;
      const data = {
        key: item?.key,
        information_package_collect_person,
        information_package_received,

        information_package_date: new Date(),
        information_package_date_key: ConvertService.dateKey(),
        information_package_by: uid,
      }
      this.store.addMoreInformation(data, (success, res) => {
        this.form.enable();
        if (success) {
          this.snackBar.open(`Information package has been saved successful.`, "Done", { duration: 3000 });
          this.form.reset();
          this.dialogRef.close(data);
        } else {
          alert(res);
        }
      })
    }
  }

}
