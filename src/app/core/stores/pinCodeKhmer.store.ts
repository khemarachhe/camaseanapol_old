import { Injectable } from '@angular/core';
import { action, observable } from 'mobx';
import { lastValueFrom, Subscription } from 'rxjs';
import { IAccountPinCode } from '../interfaces/user';
import { DataService } from '../services/data.service';
import { pushToArray } from '../services/mapping.service';

@Injectable({
    providedIn: 'root'
})
export class PinCodeKhmerStore {
    @observable data: IAccountPinCode[] = [];
    @observable loading: boolean = true;
    @observable empty: boolean = false;
    @observable process: boolean = false;

    @observable fetchDataRef: Subscription = null;

    constructor(private ds: DataService) { }

    @action
    checkExist(field: string, value: string) {
        return this.ds.pinCodeKhmerRef(ref => ref.where(field, '==', value))
    }

    @action
    fetchMember = async () => {
        const items = await lastValueFrom(this.ds.memberCountriesInstitutionsRef(ref => ref.orderBy("order")).get());
        return pushToArray(items)
    }

    @action
    save(item: IAccountPinCode, callback: (success: boolean, error: string) => void) {
        this.process = true;
        this.ds.pinCodeKhmerRef()
            .doc(item.key)
            .set(item, { merge: true })
            .then(() => {
                callback(true, null)
            }).catch(error => {
                callback(false, error)
            }).finally(() => {
                this.process = false;
            })
    }

    @action
    unsubscribe() {
        this.fetchDataRef && this.fetchDataRef.unsubscribe();
        this.data = [];
        this.loading = true;
    }

    @action
    fetchData() {
        this.loading = true;
        this.fetchDataRef && this.fetchDataRef.unsubscribe()
        this.fetchDataRef = this.ds.pinCodeKhmerRef(ref => ref.orderBy('name')).valueChanges().subscribe((docs: IAccountPinCode[]) => {
            this.data = docs;
            this.loading = false;
            this.empty = docs.length === 0;
        })
    }

}
