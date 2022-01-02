import { observable, action, computed, toJS, } from 'mobx';
import { Injectable } from '@angular/core';
import { DataService } from '../services/data.service';
import { MappingService, pushToArray, pushToObject, sortBy } from '../services/mapping.service';
import { formType } from '../dummys/status';
import { toKhmerNumber } from 'src/app/services/mapping.service';

@Injectable({ providedIn: 'root' })
export class ReportStore {

    @observable public loading = false;

    constructor(private ds: DataService) { }

    @action
    async fetchReport1() {
        this.loading = true;

        const memberDocs = await this.ds.memberCountriesInstitutionsRef(ref => ref.where("status.key", "==", 1)).get().toPromise();
        let memberData = memberDocs.docs.map((m: any) => ({
            key: m.data().key,
            name: m.data().name,
            type: m.data().type,
        }));
        memberData = sortBy(memberData, ["type.key", "name"])


        const audiencesDocs = await this.ds.audiencesDBRef(ref => ref.where("status.key", "==", 1)).get().toPromise();
        let audiencesData = audiencesDocs.docs.map((m: any) => ({
            member: m.data().member,
            form_type: m.data().form_type,
            full_name: m.data().full_name,
            rank: m.data().rank,
        }));

        const memberStatistic = memberData.map((v: any) => {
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


        this.loading = false;

        return {
            memberStatistic: memberStatistic
        };
    }

    @action
    async fetchReport2(queryParams) {
        this.loading = true;
        // const { key } = queryParams;
        const key = "kRYy9gQy7clNaC7Z1tt0"

        const memberDocs = await this.ds.memberCountriesInstitutionsRef(ref => ref.where("status.key", "==", 1)).doc(key).get().toPromise();
        const memberData = pushToObject(memberDocs)

        const audiencesDocs = await this.ds.audiencesDBRef(ref => ref.where("status.key", "==", 1).where("member.key", "==", key)).get().toPromise();
        // let audiencesData = audiencesDocs.docs.map((m: any) => ({
        //     member: m.data().member,
        //     form_type: m.data().form_type,
        //     full_name: m.data().full_name,
        //     rank: m.data().rank,
        // }));

        // const audiencesDocs: any = await this.ds.audiencesDBRef(ref => ref
        //     .where("status.key", "==", 1)
        //     .where("member.key", "==", key)
        // ).doc(key).get().toPromise();

        let audiencesData = audiencesDocs.docs.map((m: any) => ({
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

        const total = audiencesData.length;
        const totalH = audiencesData.filter(m => m.form_type && (m.form_type.key === formType.form1.key) || m.form_type.key === formType.form2.key).length;
        const totalS = audiencesData.filter(m => m.form_type && (m.form_type.key === formType.form15.key) || m.form_type.key === formType.form25.key).length;

        const totalD = audiencesData.filter(m => m.form_type && m.form_type.key === formType.form3.key).length
        const totalG = audiencesData.filter(m => m.form_type && m.form_type.key === formType.form4.key).length

        // const arrivalData = MappingService.groupBy(audiencesData,"arrival_date_key","arrival_date_key")
        // const departureData = MappingService.groupBy(audiencesData,"departure_date_key","departure_date_key")

        this.loading = false;

        return {
            memberData: memberData,
            audiencesData: audiencesData,
            statistic: {
                total: toKhmerNumber(total),
                totalH: toKhmerNumber(totalH),

                totalS: toKhmerNumber(totalS),
                totalD: toKhmerNumber(totalD),
                totalG: toKhmerNumber(totalG),
            }
        };
    }
}
