import { Component, Inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { IUserGate } from 'src/app/core/interfaces/user';
import { DataService } from 'src/app/core/services/data.service';
import { GateStore } from 'src/app/core/stores/gate.store';
import { MappingService, toNameKey } from 'src/app/services/mapping.service';
import { map, take, debounceTime, } from "rxjs/operators";
import { AuthStore } from 'src/app/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';

@Component({
  selector: 'app-setup-gate',
  templateUrl: './setup-gate.component.html',
  styleUrls: ['./setup-gate.component.scss']
})
export class SetupGateComponent implements OnInit {

  form: FormGroup;
  user: AbstractControl;

  filteredOptionUsers: Observable<IUserGate[]>;

  constructor(public dialogRef: MatDialogRef<SetupGateComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    public db: DataService,
    private auth: AuthStore,
    private snackBar: MatSnackBar,
    public store: GateStore) { }

  async ngOnInit(): Promise<void> {
    this.form = this.fb.group({
      user: [null, [Validators.required, MappingService.validSelected.bind(this)]],
      gate: [null, [Validators.required], this.checkExistRef()],
      deviceName: [null, [Validators.required], this.checkExistDeviceRef()]
    })
    this.user = this.form.controls['user']
    const users = await this.store.fetchUsers();
    this.filteredOptionUsers = MappingService.autoComplete(this.user, users, 'displayName')
  }

  private checkExistRef() {
    return (control: AbstractControl) => {
      const value = control?.value;
      const item: IUserGate = this.form?.value?.user || null;
      if (typeof value === 'string') {
        return this.db.usersRef(ref => ref.where('gateNameKey', '==', toNameKey(value)).limit(1))
          .get()
          .pipe(
            debounceTime(1000),
            take(1),
            map(arr => {
              if (item?.gateNameKey !== toNameKey(value)) {
                const val = !arr.empty ? { nameAvailable: true } : null;
                return val;
              }
              return null;
            })
          )
      }
    }
  }


  private checkExistDeviceRef() {
    return (control: AbstractControl) => {
      const value = control?.value;
      const item: IUserGate = this.form?.value?.user || null;
      if (typeof value === 'string') {
        return this.db.usersRef(ref => ref.where('deviceNameKey', '==', toNameKey(value)).limit(1))
          .get()
          .pipe(
            debounceTime(1000),
            take(1),
            map(arr => {
              if (item?.deviceNameKey !== toNameKey(value)) {
                const val = !arr.empty ? { nameAvailable: true } : null;
                return val;
              }
              return null;
            })
          )
      }
    }
  }

  _optionSelected(event: MatAutocompleteSelectedEvent) {
    const { value } = event?.option;
    this.form.patchValue({
      gate: value?.gateName,
      deviceName:value?.deviceName
    })
  }

  _onSave(f: any) {
    if (this.form.valid) {
      this.form.disable()
      const { user, gate, deviceName } = f;
      const { uid } = this.auth
      const item: IUserGate = {
        ...user,
        updated_at: this.db.serverTimestamp(),
        updated_by: uid,
        gateName: gate,
        gateNameKey: toNameKey(gate),
        deviceName: deviceName,
        deviceNameKey: toNameKey(deviceName)
      }
      this.store.save(item).then(() => {
        this.snackBar.open(`Gate has been connect with this account successful.`, "Done", { duration: 3000 });
        this.dialogRef.close()
      }).catch(error => {
        alert(error)
      })
    }
  }


}
