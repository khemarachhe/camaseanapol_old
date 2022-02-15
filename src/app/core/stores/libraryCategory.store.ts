import { observable, action, } from 'mobx';
import { Injectable } from '@angular/core';
import { ICategoryLevel } from 'src/app/core/interfaces/document/document.interface';
import { DatabaseService } from 'src/app/core/services/database.service';
import { Subscription } from 'rxjs';
import { APPS } from 'src/app/core/dummys/config';
import { pushToArray } from 'src/app/services/convert.service';

@Injectable({ providedIn: 'root' })
export class LibraryCategoryStore {

    @observable data: ICategoryLevel[] = [];
    @observable process: boolean = false;
    @observable loading: boolean = true;
    @observable empty: boolean = false;

    @observable lastVisible: ICategoryLevel = null;
    @observable done: boolean = false;
    @observable fetching: boolean = false;

    constructor(
        private ds: DatabaseService,
    ) { }

    @action
    unsubscribe(): void {
        this.fetchDataRef && this.fetchDataRef.unsubscribe();
    }

    @action
    checkExist(nameKey: any, field: string) {
        return this.ds.categoryCollectionRef(ref => ref.where(field, '==', nameKey));
    }

    @observable fetchManagementLevelsRef: Subscription = null;
    @action
    fetchCategory(categoryTypeKey:number,callback: (items: Array<ICategoryLevel>) => void): void {
        this.fetchManagementLevelsRef && this.fetchManagementLevelsRef.unsubscribe();
        this.fetchManagementLevelsRef = this.ds.categoryDataRef(categoryTypeKey).valueChanges().subscribe((docs) => {
            const items = docs.map((m, index) => ({ ...m, index: index + 1 }));
            callback && callback(items);
        });
    }

    @observable fetchDataRef: Subscription = null;
    @action
    fetchData(categoryTypeKey: number, callback?: (businessOwners: Array<ICategoryLevel>) => void): void {
        this.loading = true;
        this.fetchDataRef && this.fetchDataRef.unsubscribe();
        this.fetchDataRef = this.ds.categoryListingRef(categoryTypeKey, null).valueChanges().subscribe((docs) => {
            this.data = docs.map((m, index) => ({ ...m, index: index + 1 }));
            this.loading = false;
            this.empty = docs.length === 0;
            if (docs.length >= APPS.size) {
                this.lastVisible = docs[docs.length - 1];
                this.done = false;
            } else {
                this.done = true;
                this.lastVisible = null;
            }
            this.empty = docs.length === 0;
            this.fetching = false;
            callback && callback(this.data);
        });
    }

    @action
    async fetchMore(categoryTypeKey: number): Promise<void> {
        if (!this.lastVisible || this.fetching || this.done) return;
        this.fetching = true;
        const data = await this.ds
            .categoryListingRef(categoryTypeKey, this.lastVisible)
            .get()
            .toPromise();
        const items = pushToArray(data) as ICategoryLevel[];
        if (items.length >= APPS.size) {
            this.lastVisible = items[items.length - 1];
            this.done = false;
        } else {
            this.done = true;
            this.lastVisible = null;
        }
        this.data = this.data.concat(
            items.map((m, index) => ({ ...m, index: index + 1 }))
        );
        this.fetching = false;
    }

    @action
    save(item: ICategoryLevel, callback: (status: boolean, error: string) => void) {
        this.process = true;
        this.ds.categoryCollectionRef()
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
}
