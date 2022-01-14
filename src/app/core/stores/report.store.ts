import { observable, action, computed, toJS, } from 'mobx';
import { Injectable } from '@angular/core';
import { DataService } from '../services/data.service';
import { MappingService, pushToArray, pushToObject, sortBy } from '../services/mapping.service';
import { formType, personTypeObj } from '../dummys/status';
import { toKhmerNumber } from 'src/app/services/mapping.service';
import { ConvertService, toKhDay, toKhMonth, toKhYear } from '../services/convert.service';

@Injectable({ providedIn: 'root' })
export class ReportStore {

    @observable public loading = false;
    @observable public fromDate: any = null;
    @observable public toDate: any = null;
    @observable public periodText: string = null;
    @observable public periodTextDaily: string = null;
    @observable public periodMonthDaily: string = null;

    @observable public fromDateNum = null;
    @observable public toDateNum = null;
    constructor(private ds: DataService) { }

    getPeriod(fromDate, toDate) {
        this.fromDate = ConvertService.numberToDate(fromDate);
        this.toDate = ConvertService.numberToDate(toDate);
        this.periodText = `ចាប់ពីថ្ងៃទី${toKhDay(this.fromDate)} ខែ${toKhMonth(this.fromDate)} ឆ្នាំ${toKhYear(this.fromDate)} ដល់ថ្ងៃទី ${toKhDay(this.toDate)} ខែ${toKhMonth(this.toDate)} ឆ្នាំ${toKhYear(this.toDate)}`
        this.periodTextDaily = `ថ្ងៃទី${toKhDay(this.fromDate)} ខែ${toKhMonth(this.fromDate)} ឆ្នាំ${toKhYear(this.fromDate)}`
        this.periodMonthDaily = `ចាប់ពីខែ${toKhMonth(this.fromDate)} ឆ្នាំ${toKhYear(this.fromDate)} ដល់ខែ${toKhMonth(this.toDate)} ឆ្នាំ${toKhYear(this.toDate)}`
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
    async fetchReport1() {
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
            member: m.data().member,
            form_type: m.data().form_type,
            person_type: m.data().person_type,
            full_name: m.data().full_name,
            rank: m.data().rank,
            designationData: m.data().designationData,
        }));

        const memberStatistic = memberData.map((v: any) => {
            const sByMember = audiencesData.filter((m: any) => m.member && m.member.key === v.key)

            const hodData = sByMember.find(m => m.form_type && m.form_type.key === formType.form1.key)

            const total = sByMember.length;
            const totalH = sByMember.filter(m => m.form_type && (m.form_type.key === formType.form1.key) || m.form_type.key === formType.form2.key).length;
            const totalS = sByMember.filter(m => m.form_type && (m.form_type.key === formType.form15.key) || (m.form_type.key === formType.form25.key) || (m.form_type.key === formType.form35.key) || (m.form_type.key === formType.form45.key)).length;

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
            // const type = sByMember && sByMember.length > 0 ? sByMember[0].member?.type : null
            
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
                type: v.type
            })
        })

        this.loading = false;
        
        return {
            memberStatistic: memberStatistic
            
            
        };
        
    }

    @action
    async fetchReport2(queryParams) {
        this.loading = true;
        const { memberKey } = queryParams;
        if (!memberKey) return;

        const configDocs = await this.ds.dbRef().collection("sys_environment").doc("general").get().toPromise();
        const configData = pushToObject(configDocs)
        const { designation_array } = configData

        // const memberDocs = await this.ds.memberCountriesInstitutionsRef(ref => ref.where("status.key", "==", 1)).doc(memberKey).get().toPromise();
        // const memberData = pushToObject(memberDocs)

        const memberDocs = await this.ds.memberCountriesInstitutionsRef(ref => ref.where("status.key", "==", 1)).get().toPromise();
        let memberData = memberDocs.docs.map((m: any) => ({
            key: m.data().key,
            name: m.data().name,
            type: m.data().type,
            order: m.data().order,
        }));
        memberData = sortBy(memberData, ["order", "name"])


        const audiencesDocs = await this.ds.audiencesDBRef(ref => ref.where("status.key", "==", 1).where("member.key", "==", memberKey)).get().toPromise();

        let audiencesData = audiencesDocs.docs.map((m: any) => ({
            form_type: m.data().form_type,
            person_type: m.data().person_type,
            full_name: m.data().full_name,
            designationData: m.data().designationData || [],
            rank: m.data().rank,

            arrival_date: m.data().arrival_date,
            arrival_date_key: m.data().arrival_date_key,
            arrival_date_hh: m.data().arrival_date_hh,
            arrival_date_mm: m.data().arrival_date_mm,
            arrival_date_flight_no: m.data().arrival_date_flight_no,
            arrival_date_airline: m.data().arrival_date_airline,

            departure_date: m.data().departure_date,
            departure_date_key: m.data().departure_date_key,
            departure_date_hh: m.data().departure_date_hh,
            departure_date_mm: m.data().departure_date_mm,
            departure_date_flight_no: m.data().departure_date_flight_no,
            departure_date_airline: m.data().departure_date_airline,

            confirmation_arrival: m.data().confirmation_arrival || null,
            confirmation_hotel: m.data().confirmation_hotel || null,
            confirmation_hotel_room: m.data().confirmation_hotel_room || null,
            information_package_collect_person: m.data().information_package_collect_person || null,

        }));
        audiencesData = MappingService.orderBy(audiencesData, "form_type.key")

        const total = audiencesData.length;

        const totalH = audiencesData.filter(m => m.form_type && (m.form_type.key === formType.form1.key) || m.form_type.key === formType.form2.key).length;
        const totalS = audiencesData.filter(m => m.form_type && (m.form_type.key === formType.form15.key) || (m.form_type.key === formType.form25.key) || (m.form_type.key === formType.form35.key) || (m.form_type.key === formType.form45.key)).length;

        const dataDA = audiencesData.filter(m => m.form_type && m.form_type.key === formType.form3.key && m.person_type && m.person_type.key === personTypeObj.delegate.key)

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

        const totalG = audiencesData.filter(m => m.form_type && m.form_type.key === formType.form4.key).length

        const arrivalDoc = MappingService.groupBy(audiencesData, "arrival_date_key", "arrival_date_key")
        const departureDoc = MappingService.groupBy(audiencesData, "departure_date_key", "departure_date_key")

        const arrivalData = arrivalDoc.map(m => {
            const total = audiencesData.filter(a => a.arrival_date_key === m.arrival_date_key).length;
            return {
                ...m,
                total
            }
        })
        const departureData = departureDoc.map(m => {
            const total = audiencesData.filter(a => a.arrival_date_key === m.arrival_date_key).length;
            return {
                ...m,
                total
            }
        })

        this.loading = false;
        return {
            memberData: memberData,
            audiencesData: audiencesData,
            arrivalData: arrivalData,
            departureData: departureData,
            statistic: {
                total,
                totalH: totalH + totalDC,
                totalS,

                totalD,
                totalG,
            }
        };
    }

    @action
    async fetchReport3() {
        this.loading = true;

        // const memberDocs = await this.ds.memberCountriesInstitutionsRef(ref => ref.where("status.key", "==", 1)).get().toPromise();
        // let memberData = pushToArray(memberDocs)
        // memberData = MappingService.orderBy(memberData, "order")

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
            member: m.data().member,
            form_type: m.data().form_type,
            full_name: m.data().full_name,
            designationData: m.data().designationData || [],
            rank: m.data().rank,

            arrival_date: m.data().arrival_date,
            arrival_date_key: m.data().arrival_date_key,
            arrival_date_hh: m.data().arrival_date_hh,
            arrival_date_mm: m.data().arrival_date_mm,
            arrival_date_flight_no: m.data().arrival_date_flight_no,
            arrival_date_airline: m.data().arrival_date_airline,

            departure_date: m.data().departure_date,
            departure_date_key: m.data().departure_date_key,
            departure_date_hh: m.data().departure_date_hh,
            departure_date_mm: m.data().departure_date_mm,
            departure_date_flight_no: m.data().departure_date_flight_no,
            departure_date_airline: m.data().departure_date_airline,

        }));
        audiencesData = MappingService.orderBy(audiencesData, "form_type.key")

        this.loading = false;

        return {
            memberData: memberData,
            audiencesData: audiencesData,
        };
    }
}
