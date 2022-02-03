import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AllJoinOfDelegationsReportComponent } from './all-join-of-delegations-report/all-join-of-delegations-report.component';
import { AllListOfDelegationsReportComponent } from './all-list-of-delegations-report/all-list-of-delegations-report.component';
import { CountryListOfDelegationsReportComponent } from './country-list-of-delegations-report/country-list-of-delegations-report.component';
import { GolferListComponent } from './golfer-list/golfer-list.component';
import { ListChairpersonDelegationsReportComponent } from './list-chairperson-delegations-report/list-chairperson-delegations-report.component';
import { ListOfDelegationsReportComponent } from './list-of-delegations-report/list-of-delegations-report.component';
import { SpouseListComponent } from './spouse-list/spouse-list.component';
import { SubSecretariatComponent } from './sub-secretariat/sub-secretariat.component';

const routes: Routes = [
  { path: '', redirectTo: 'list-of-chairperson-delegations', pathMatch: 'full' },
  { path: 'all-list-of-delegations', component: AllListOfDelegationsReportComponent },
  { path: 'list-of-delegations', component: ListOfDelegationsReportComponent },
  { path: 'all-join-of-delegations', component: AllJoinOfDelegationsReportComponent },
  { path: 'list-of-chairperson-delegations', component: ListChairpersonDelegationsReportComponent },
  { path: 'country-list-of-delegations', component: CountryListOfDelegationsReportComponent },
  { path: 'sub-secretariat', component: SubSecretariatComponent },

  { path: 'list-spouse', component: SpouseListComponent },
  { path: 'list-golfer', component: GolferListComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportRoutingModule { }
