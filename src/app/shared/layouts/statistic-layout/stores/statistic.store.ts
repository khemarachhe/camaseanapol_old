import { observable, action, computed, toJS, } from 'mobx';
import { Injectable } from '@angular/core';

import { MappingService, pushToArray, pushToObject,  } from '../../../../services/mapping.service';

import { toKhmerNumber } from 'src/app/services/mapping.service';
import { DataService } from 'src/app/core/services/data.service';
import { orderBy, sortBy } from 'src/app/core/services/mapping.service';
import { formType } from 'src/app/core/dummys/status';


@Injectable({ providedIn: 'root' })
export class StatisticStore {

    @observable public loading = false;
    @observable public memberStatistic = null;
    // @observable public memberCountries : number = null;
    // @observable public dialoguePartners : number = null;
    // @observable public observer : number = null;

    constructor(private ds: DataService) {}
    @action
    fetchNumberOfMemberEachType(callback?){
        this.loading = true;
        this.ds.audiencesDBRef(ref=>{
            let condition = ref.where("status.key", "==", 1)
                            
            return condition;
        }).valueChanges().subscribe((docs:any)=>{
            console.log('docs',docs)

            const temp1 = docs.filter((e)=>{
                return e.member.type.key===1
            })
            console.log("temp1",temp1);
            const temp2 = docs.filter((e)=>{
                return e.member.type.key===2
            })
            console.log("temp2",temp2);

            const temp3 = docs.filter((e)=>{
                return e.member.type.key===3
            })
            console.log("temp3",temp3);

            if(callback){
                callback(
                    {
                        'memberCountries':temp1.length,
                        'dialoguePartners':temp2.length,
                        'observer': temp3.length,
                    }
                );
            }
            this.loading=false;
        })
    }

    async fetchMembers() {
        const memberDocs = await this.ds.memberCountriesInstitutionsRef(ref => ref.where("status.key", "==", 1)).get().toPromise();
        let memberData = memberDocs.docs.map((m: any) => ({
            key: m.data().key,
            name: m.data().name,
            type: m.data().type,
        }));
        memberData = sortBy(memberData, ["order", "name"])

        return memberData
    }

    @action
    async fetchReport1(callback?) {
        this.loading = true;
        
        
        const memberDocs = await this.ds.memberCountriesInstitutionsRef(ref => ref.where("status.key", "==", 1)).get().toPromise();
       
        
        let memberData = memberDocs.docs.map((m: any) => ({
            key: m.data().key,
            name: m.data().name,
            type: m.data().type,
        }));
        
        memberData = sortBy(memberData, ["order", "name"])
        
        

        const audiencesDocs = await this.ds.audiencesDBRef(ref => ref.where("status.key", "==", 1)).get().toPromise();
        let audiencesData = audiencesDocs.docs.map((m: any) => ({
            member: m.data().member,
            form_type: m.data().form_type,
            full_name: m.data().full_name,
            rank: m.data().rank,
        }));
       

        let memberStatistic = memberData.map((v: any) => {
            const sByMember = audiencesData.filter((m: any) => m.member && m.member.key === v.key)

            const hodData = sByMember.find(m => m.form_type && m.form_type.key === formType.form1.key)

            const total = sByMember.length;
            const totalH = sByMember.filter(m => m.form_type && (m.form_type.key === formType.form1.key) || m.form_type.key === formType.form2.key).length;
            const totalS = sByMember.filter(m => m.form_type && (m.form_type.key === formType.form15.key) || m.form_type.key === formType.form25.key).length;

            const totalD = sByMember.filter(m => m.form_type && m.form_type.key === formType.form3.key).length
            const totalG = sByMember.filter(m => m.form_type && m.form_type.key === formType.form4.key).length
            
            return ({
                key: v.key,
                name: v.name,
                hodName: hodData ? hodData.full_name : null,
                hodRank: hodData ? hodData.rank : null,
                total,
                totalH,
                totalS,

                totalD,
                totalG,
            })
        })
        memberStatistic = orderBy(memberStatistic,'order')
        this.memberStatistic=memberStatistic;
        if(callback){
            callback(true)
        }

        this.loading = false;
    }

    // @action
    // async fetchReport2(queryParams) {
    //     this.loading = true;
    //     const { memberKey } = queryParams;
    //     if(!memberKey) return;

    //     const memberDocs = await this.ds.memberCountriesInstitutionsRef(ref => ref.where("status.key", "==", 1)).doc(memberKey).get().toPromise();
    //     const memberData = pushToObject(memberDocs)

    //     const audiencesDocs = await this.ds.audiencesDBRef(ref => ref.where("status.key", "==", 1).where("member.key", "==", memberKey)).get().toPromise();

    //     let audiencesData = audiencesDocs.docs.map((m: any) => ({
    //         form_type: m.data().form_type,
    //         full_name: m.data().full_name,
    //         designationData: m.data().designationData || [],
    //         rank: m.data().rank,

    //         arrival_date: m.data().arrival_date,
    //         arrival_date_key: m.data().arrival_date_key,
    //         arrival_date_hh: m.data().arrival_date_hh,
    //         arrival_date_mm: m.data().arrival_date_mm,
    //         arrival_date_flight_no: m.data().arrival_date_flight_no,
    //         arrival_date_airline: m.data().arrival_date_airline,

    //         departure_date: m.data().departure_date,
    //         departure_date_key: m.data().departure_date_key,
    //         departure_date_hh: m.data().departure_date_hh,
    //         departure_date_mm: m.data().departure_date_mm,
    //         departure_date_flight_no: m.data().departure_date_flight_no,
    //         departure_date_airline: m.data().departure_date_airline,

    //     }));
    //     audiencesData = MappingService.orderBy(audiencesData, "form_type.key")

    //     const total = audiencesData.length;
    //     const totalH = audiencesData.filter(m => m.form_type && (m.form_type.key === formType.form1.key) || m.form_type.key === formType.form2.key).length;
    //     const totalS = audiencesData.filter(m => m.form_type && (m.form_type.key === formType.form15.key) || m.form_type.key === formType.form25.key).length;

    //     const totalD = audiencesData.filter(m => m.form_type && m.form_type.key === formType.form3.key).length
    //     const totalG = audiencesData.filter(m => m.form_type && m.form_type.key === formType.form4.key).length

    //     const arrivalDoc = MappingService.groupBy(audiencesData,"arrival_date_key","arrival_date_key")
    //     const departureDoc = MappingService.groupBy(audiencesData,"departure_date_key","departure_date_key")

    //     const arrivalData = arrivalDoc.map(m=>{
    //         const total = audiencesData.filter(a=> a.arrival_date_key === m.arrival_date_key).length;
    //         return{
    //             ...m,
    //             total
    //         }
    //     })
    //     const departureData = departureDoc.map(m=>{
    //         const total = audiencesData.filter(a=> a.arrival_date_key === m.arrival_date_key).length;
    //         return{
    //             ...m,
    //             total
    //         }
    //     })

    //     this.loading = false;
    //     return {
    //         memberData: memberData,
    //         audiencesData: audiencesData,
    //         arrivalData: arrivalData,
    //         departureData: departureData,
    //         statistic: {
    //             total,
    //             totalH,
    //             totalS,

    //             totalD,
    //             totalG,
    //         }
    //     };
    // }

    // @action
    // async fetchReport3() {
    //     this.loading = true;

    //     const memberDocs = await this.ds.memberCountriesInstitutionsRef(ref => ref.where("status.key", "==", 1)).get().toPromise();
    //     let memberData = pushToArray(memberDocs)
    //     memberData = MappingService.orderBy(memberData, "order")

    //     const audiencesDocs = await this.ds.audiencesDBRef(ref => ref.where("status.key", "==", 1)).get().toPromise();

    //     let audiencesData = audiencesDocs.docs.map((m: any) => ({
    //         member: m.data().member,
    //         form_type: m.data().form_type,
    //         full_name: m.data().full_name,
    //         designationData: m.data().designationData || [],
    //         rank: m.data().rank,

    //         arrival_date: m.data().arrival_date,
    //         arrival_date_key: m.data().arrival_date_key,
    //         arrival_date_hh: m.data().arrival_date_hh,
    //         arrival_date_mm: m.data().arrival_date_mm,
    //         arrival_date_flight_no: m.data().arrival_date_flight_no,
    //         arrival_date_airline: m.data().arrival_date_airline,

    //         departure_date: m.data().departure_date,
    //         departure_date_key: m.data().departure_date_key,
    //         departure_date_hh: m.data().departure_date_hh,
    //         departure_date_mm: m.data().departure_date_mm,
    //         departure_date_flight_no: m.data().departure_date_flight_no,
    //         departure_date_airline: m.data().departure_date_airline,

    //     }));
    //     audiencesData = MappingService.orderBy(audiencesData, "form_type.key")

    //     this.loading = false;

    //     return {
    //         memberData: memberData,
    //         audiencesData: audiencesData,
    //     };
    // }
}
