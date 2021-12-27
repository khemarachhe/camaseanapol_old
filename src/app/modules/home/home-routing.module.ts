import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DelegatesFormComponent } from './delegates-form/delegates-form.component';
import { DeputyHeadOfDelegationFormComponent } from './deputy-head-of-delegation-form/deputy-head-of-delegation-form.component';
import { GolferFormComponent } from './golfer-form/golfer-form.component';
import { HeadOfDelegationFormComponent } from './head-of-delegation-form/head-of-delegation-form.component';
import { HomeComponent } from './home/home.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'head-of-delegation/:id', component: HeadOfDelegationFormComponent },
  { path: 'deputy-head-of-delegation/:id', component: DeputyHeadOfDelegationFormComponent },
  { path: 'delegates/:id', component: DelegatesFormComponent },
  { path: 'golfer/:id', component: GolferFormComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
