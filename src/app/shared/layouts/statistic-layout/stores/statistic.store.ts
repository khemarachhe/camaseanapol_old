import { observable, action, computed, toJS, } from 'mobx';
import { Injectable } from '@angular/core';

import { MappingService, pushToArray, pushToObject,  } from '../../../../services/mapping.service';

import { toKhmerNumber } from 'src/app/services/mapping.service';
import { DataService } from 'src/app/core/services/data.service';
import { orderBy, sortBy } from 'src/app/core/services/mapping.service';
import { formType, personTypeObj } from 'src/app/core/dummys/status';


@Injectable({ providedIn: 'root' })
export class StatisticStore {

    @observable public loading = false;
    @observable public memberStatistic = null;
    @observable public totalMP = null;
    @observable public totalM = null;
    @observable public totalPK = null;
  

    constructor(private ds: DataService) {}

    
    @action 
    fetchNumberofPostionEachType(callback){
        this.loading = true;
        this.ds.audiencesKhmerDBRef(ref=>{
            let condition = ref.where("status.key","==", 1)
                            
            return condition;
        }).valueChanges().subscribe((docs:any)=>{
            
            this.totalPK = docs.length || 0;

            const temp1 = docs.filter((e)=>{
                return e.position.key===1
            })
            
            const temp2 = docs.filter((e)=>{
                return e.position.key===2
            })
            

            const temp3 = docs.filter((e)=>{
                return e.position.key===3
            })
            const temp4 = docs.filter((e)=>{
                return e.position.key===4
            })
            
            const temp5 = docs.filter((e)=>{
                return e.position.key===5
            })
            

            const temp6 = docs.filter((e)=>{
                return e.position.key===6
            })
            const temp7 = docs.filter((e)=>{
                return e.position.key===7
            })
            
            const temp8 = docs.filter((e)=>{
                return e.position.key===8
            })
            

            const temp9 = docs.filter((e)=>{
                return e.position.key===9
            })
            const temp10 = docs.filter((e)=>{
                return e.position.key===10
            })
            

            if(callback){
                callback(
                    {
                        'a':temp1.length,
                        'b':temp2.length,
                        'c': temp3.length,
                        'd':temp4.length,
                        'e':temp5.length,
                        'f': temp6.length,
                        'g':temp7.length,
                        'h':temp8.length,
                        'i': temp9.length,
                        'j':temp10.length,
                        
                        
                    }
                );
            }
            this.loading=false;
        })
    }
    @action
    fetchNumberOfMemberEachType(callback?){
        this.loading = true;
        this.ds.audiencesDBRef(ref=>{
            let condition = ref.where("status.key", "==", 1)
                            
            return condition;
        }).valueChanges().subscribe((docs:any)=>{
            
            this.totalMP = docs.length || 0;

            const temp1 = docs.filter((e)=>{
                return e.member.type.key===1
            })
            
            const temp2 = docs.filter((e)=>{
                return e.member.type.key===2
            })
            

            const temp3 = docs.filter((e)=>{
                return e.member.type.key===3
            })
            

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
            order: m.data().order,
        }));
        memberData = sortBy(memberData, ["order", "name"])

        return memberData
    }

    @action
    async fetchReport1(callback?) {
        this.loading = true;

        const configDocs = await this.ds.dbRef().collection("sys_environment").doc("general").get().toPromise();
        const configData = pushToObject(configDocs)
        const { designation_array } = configData

        const memberDocs = await this.ds.memberCountriesInstitutionsRef(ref => ref.where("status.key", "==", 1)).get().toPromise();
        let memberData = memberDocs.docs.map((m: any) => ({
            key: m.data().key,
            name: m.data().name,
            type: m.data().type,
            order: m.data().order,
        }));
        memberData = sortBy(memberData, ["order", "name"])

        const audiencesDocs = await this.ds.audiencesDBRef(ref => ref.where("status.key", "==", 1)).get().toPromise();
        let audiencesData = audiencesDocs.docs.map((m: any) => ({
            key: m.data().key,
            member: m.data().member,
            form_type: m.data().form_type,
            person_type: m.data().person_type,
            full_name: m.data().full_name,
            rank: m.data().rank,
            designationData: m.data().designationData,
        }));

        this.totalM = audiencesData.length || 0;
       

        let memberStatistic = memberData.map((v: any) => {
            const sByMember = audiencesData.filter((m: any) => m.member && m.member.key === v.key)

            const hodData = sByMember.find(m => m.form_type && m.form_type.key === formType.form1.key)

            const total = sByMember.length;
            const totalH = sByMember.filter(m => m.form_type && (m.form_type.key === formType.form1.key) || m.form_type.key === formType.form2.key).length;
            const totalS = sByMember.filter(m => m.form_type && (m.form_type.key === formType.form15.key) || (m.form_type.key === formType.form25.key) || (m.form_type.key === formType.form35.key) || (m.form_type.key === formType.form45.key)).length;
            
            // const totalD = sByMember.filter(m => m.form_type && m.form_type.key === formType.form3.key).length

            const dataDA = sByMember.filter(m => m.form_type && m.form_type.key === formType.form3.key && m.person_type && m.person_type.key === personTypeObj.delegate.key)

            let audiencesDC = []
            dataDA.map(m => {
                if (m.designationData && m.designationData.length > 0) {
                    m.designationData.map(c => {
                        const isCC = designation_array.find(d => d === c.key)
                        if (isCC) audiencesDC.push(m)
                    })
                }
            })
    
            audiencesDC = MappingService.groupBy(audiencesDC, "key", "key")
    
            const totalDA = dataDA.length
            const totalDC = audiencesDC.length
            const totalD = totalDA - totalDC

            const totalG = sByMember.filter(m => m.form_type && m.form_type.key === formType.form4.key).length
            
            return ({
                key: v.key,
                name: v.name,
                hodName: hodData ? hodData.full_name : null,
                hodRank: hodData ? hodData.rank : null,
                total,
                totalH: totalH + totalDC,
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

    
}
