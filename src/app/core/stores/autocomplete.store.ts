
import { observable, action, } from 'mobx';
import { Injectable } from '@angular/core';
import { DataService } from '../services/data.service';
import { MappingService } from '../services/mapping.service';

@Injectable({ providedIn: 'root' })
export class AutoCompleteStore {
    @observable data: Array<any> = [];
    @observable filterdata: Array<any> = [];
    @observable filter: Array<any> = [];
    @observable filterdatas: Array<any> = [];
    @observable collectionData: Array<any> = [];
    @observable singleData: any;
    @observable process: boolean = false;
    @observable deleteProcess: boolean = false;
    @observable loading: boolean = true;
    @observable empty: boolean = false;
    constructor(private ds: DataService) { }


    @action
    async onUpdateCountry() {
        const docs = await this.ds.countriesRef().get().toPromise();
        const data = MappingService.pushToArray(docs)
        // data.map(m => {
        //     this.ds.countriesRef().doc(m.key).update({
        //         country_keyword: m.en_short_name.toUpperCase(),
        //         nationality_keyword: m.nationality.toUpperCase(),
        //     }).then(()=> {
        //         console.log('done');
        //     })
        // })
    }

    @action
    fetchAutoDataByProvince(provinceKey, collection, callback) {
        this.ds.autoColelctionByProvinceRef(provinceKey, collection).valueChanges().subscribe(data => {
            this.filterdata = data;
            callback(data)
        })
    }

    @action
    fetchAutoData(collection, callback) {
        this.ds.autoColelctionRef(collection).valueChanges().subscribe(data => {
            this.filterdata = data;
            callback(data)
        })
    }

    @action
    async fetchAutoSearch(collectionName: string, field: string, search: any, callback) {
        return this.ds.autofilterRef(collectionName, field, search).valueChanges().subscribe(docs => {
            this.filterdata = docs;
            callback(docs)
        });
    }

    @action
    async fetchAutoSearchByProvince(provinceKey, collectionName: string, field: string, search: any, callback) {
        return this.ds.autofilterByProvinceRef(provinceKey, collectionName, field, search).valueChanges().subscribe(docs => {
            this.filterdata = docs;
            callback(docs)
        });
    }

    @action
    fetchAutoCountry(callback) {
        this.ds.autoCollectionCountryRef().valueChanges().subscribe(docs => {
            callback(docs)
        })
    }

    @action
    async fetchAutoSearchCountry(field: string, search: any, callback) {
        return this.ds.autoFilterCountryRef(field, search).valueChanges().subscribe(docs => {
            callback(docs)
        });
    }

    @action
    fetchAutoDataDaika(provinceKey: string, callback) {
        this.ds.autoColelctionDaikaRef(provinceKey).valueChanges().subscribe(data => {
            this.filterdata = data;
            callback(data)
        })
    }

    @action
    async fetchAutoSearchDaika(provinceKey: string, field: string, search: any, callback) {
        return this.ds.autofilterDailkaRef(provinceKey, field, search).valueChanges().subscribe(docs => {
            this.filterdata = docs;
            callback(docs)
        });
    }

    @action
    fetchAutoDataCrime(provinceKey: string, callback) {
        this.ds.autoCollectionCrimeRef(provinceKey).valueChanges().subscribe(data => {
            callback(data)
        })
    }

    @action
    async fetchAutoSearchCrime(field: string, search: any, provinceKey: string, callback) {
        return this.ds.autoFilterCrimeRef(field, search, provinceKey).valueChanges().subscribe(docs => {
            callback(docs)
        });
    }

}
