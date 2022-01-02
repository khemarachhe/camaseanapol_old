import { Injectable } from '@angular/core';
import { action, observable } from 'mobx';
import { lastValueFrom, Subscription } from 'rxjs';
import { IMember } from '../interfaces/user';
import { DataService } from '../services/data.service';
import { pushToArray } from '../services/mapping.service';

@Injectable({
    providedIn: 'root'
})
export class MemberStore {
    @observable data: IMember[] = [];
    @observable loading: boolean = true;
    @observable empty: boolean = false;
    @observable process: boolean = false;

    @observable fetchDataRef: Subscription = null;

    constructor(private ds: DataService) { }

    @action
    checkExist(field: string, value: string) {
        return this.ds.memberCountriesInstitutionsRef(ref => ref.where(field, '==', value))
    }

    @action
    fetchCountry = async () => {
        const items = await lastValueFrom(this.ds.countryRef().get());
        return pushToArray(items)
    }

    @action
    save(item: IMember, callback: (success: boolean, error: string) => void) {
        this.process = true;
        this.ds.memberCountriesInstitutionsRef()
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
        this.fetchDataRef = this.ds.memberCountriesInstitutionsRef(ref => ref.orderBy('order')).valueChanges().subscribe((docs: IMember[]) => {
            this.data = docs?.map((m, index) => ({ ...m, indexNo: index }));
            this.loading = false;
            this.empty = docs.length === 0;
        })
    }

}
