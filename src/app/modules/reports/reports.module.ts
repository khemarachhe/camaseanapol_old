import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListOfDelegationsReportComponent } from './list-of-delegations-report/list-of-delegations-report.component';
import { ReportRoutingModule } from './report-routing.module';
import { AppSharedModule } from 'src/app/shared';
import { ListChairpersonDelegationsReportComponent } from './list-chairperson-delegations-report/list-chairperson-delegations-report.component';
import { AllListOfDelegationsReportComponent } from './all-list-of-delegations-report/all-list-of-delegations-report.component';
import { AllJoinOfDelegationsReportComponent } from './all-join-of-delegations-report/all-join-of-delegations-report.component';
import { ReportFilterMemberComponent } from './report-filter-member/report-filter-member.component';

import { CountryListOfDelegationsReportComponent } from './country-list-of-delegations-report/country-list-of-delegations-report.component';
import { ReportFilterPeriodComponent } from './report-filter-period/report-filter-period.component';



@NgModule({
  declarations: [
    ListOfDelegationsReportComponent,
    ListChairpersonDelegationsReportComponent,
    AllListOfDelegationsReportComponent,
    AllJoinOfDelegationsReportComponent,
    ReportFilterMemberComponent,
    
    CountryListOfDelegationsReportComponent,
          ReportFilterPeriodComponent
  ],
  imports: [
    CommonModule,
    ReportRoutingModule,
    AppSharedModule
  ]
})
export class ReportsModule { }
