import { Injectable } from '@angular/core';
import { action, observable, } from 'mobx';
import { Subscription } from 'rxjs';
import { APPS } from 'src/app/core/dummys/config';
import { IGenres } from 'src/app/core/interfaces/library.interface';
import { pushToArray } from 'src/app/services/convert.service';
import { DatabaseService } from 'src/app/core/services/database.service';

@Injectable({ providedIn: 'root' })
export class ChanelStore {

    @observable data: IGenres[] = [];
    @observable currentData: IGenres = null;
    @observable process: boolean = false;
    @observable loading: boolean = true;
    @observable empty: boolean = false;
    @observable lastVisible: IGenres = null;
    @observable done: boolean = false;
    @observable fetching: boolean = false;

    @observable fetchDataRef: Subscription = null;
    @observable officers: IGenres[] = [];

    constructor(
        private ds: DatabaseService,
    ) { }

    @action
    checkExist(categoryKey:number,nameKey: any, field: string) {
        return this.ds.chanelCollectionRef(ref => ref.where('isDelete', '==', false).where('category_type.key','==',categoryKey).where(field, '==', nameKey));
    }

    @action
    async save(item: IGenres, callback: (status: boolean, error: string) => void) {
        this.process = true;
        const batch = this.ds.batch();
        batch.set(this.ds.chanelCollectionRef().doc(item.key).ref, item, { merge: true })
        batch.commit().then(() => {
            callback(true, null)
        }).catch(error => {
            callback(false, error)
        }).finally(() => {
            this.process = false;
        })
    }

    @action
    unsubscribe(): void {
        this.fetchDataRef && this.fetchDataRef.unsubscribe();
    }

    @action
    fetchData(chanelTypeKey:number) {
        this.loading = true;
        this.lastVisible = null;
        this.fetchDataRef = this.ds.chanelRef(chanelTypeKey,this.lastVisible).valueChanges().subscribe((docs) => {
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
        })
    }

    @action
    async fetchMore(chanelTypeKey:number): Promise<void> {
        if (!this.lastVisible || this.fetching || this.done) return;
        this.fetching = true;
        const data = await this.ds
            .chanelRef(chanelTypeKey,this.lastVisible)
            .get()
            .toPromise();
        const items = pushToArray(data) as IGenres[];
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


}
