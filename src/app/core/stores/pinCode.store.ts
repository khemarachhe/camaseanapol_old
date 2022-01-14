import { Injectable } from '@angular/core';
import { action, observable } from 'mobx';
import { lastValueFrom, Subscription } from 'rxjs';
import { IAccountPinCode } from '../interfaces/user';
import { DataService } from '../services/data.service';
import { pushToArray, pushToObject } from '../services/mapping.service';

@Injectable({
    providedIn: 'root'
})
export class PinCodeStore {
    @observable data: IAccountPinCode[] = [];
    @observable loading: boolean = true;
    @observable empty: boolean = false;
    @observable process: boolean = false;

    @observable fetchDataRef: Subscription = null;

    constructor(private ds: DataService) { }

    @action
    checkExist(field: string, value: string) {
        return this.ds.pinCodeRef(ref => ref.where(field, '==', value))
    }

    @action
    fetchMember = async () => {
        const items = await lastValueFrom(this.ds.memberCountriesInstitutionsRef(ref => ref.orderBy("order")).get());
        return pushToArray(items)
    }

    @action
    fetchMemberCode = async () => {
        const items = await lastValueFrom(this.ds.pinCodeRef(ref => ref.orderBy("member.order")).get());
        return pushToArray(items)
    }

    @action
    fetchMemberCodeItem = async (key) => {
        const items = await lastValueFrom(this.ds.pinCodeRef(ref => ref.where("member.key", "==", key)).get());
        return pushToArray(items)
    }

    @action
    save(item: IAccountPinCode, callback: (success: boolean, error: string) => void) {
        this.process = true;
        this.ds.pinCodeRef()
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
    updateUserMember(item, uid, callback: (success: boolean, error: string) => void) {
        this.process = true;
        this.ds.usersRef()
            .doc(uid)
            .update({
                ...item
            })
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
        this.fetchDataRef = this.ds.pinCodeRef(ref => ref.orderBy('member.order')).valueChanges().subscribe((docs: IAccountPinCode[]) => {
            this.data = docs;
            this.loading = false;
            this.empty = docs.length === 0;
        })
    }

}
