import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DelegatesFormComponent } from './pages/delegates-form/delegates-form.component';
import { DeputyHeadOfDelegationFormComponent } from './pages/deputy-head-of-delegation-form/deputy-head-of-delegation-form.component';
import { GolferFormComponent } from './pages/golfer-form/golfer-form.component';
import { HeadOfDelegationFormComponent } from './pages/head-of-delegation-form/head-of-delegation-form.component';
import { HomeComponent } from './pages/home/home.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'delegates-form', component: DelegatesFormComponent },
  { path: 'deputy-head-of-delegation-form', component: DeputyHeadOfDelegationFormComponent },
  { path: 'golfer-form', component: GolferFormComponent },
  { path: 'head-of-delegation-form', component: HeadOfDelegationFormComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
