import { observable, action, computed, toJS, } from 'mobx';
import { Injectable } from '@angular/core';
import { DataService } from '../services/data.service';
import { pushToArray } from 'src/app/services/mapping.service';
import { lastValueFrom } from 'rxjs';
import { IUserGate } from '../interfaces/user';

@Injectable({ providedIn: 'root' })
export class GateStore {

    constructor(private ds: DataService,
    ) { }

    @action
    fetchUsers = async () => {
        const items = await lastValueFrom(this.ds.usersRef(ref => ref.where('role.key', '==', 2)).get())
        return pushToArray(items)
    }

    @action
    save(item: IUserGate) {
        return this.ds.usersRef().doc(item.key).set(item, { merge: true })
    }
}
