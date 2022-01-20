import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CheckInComponent } from './check-in/check-in.component';
import { AudienceCardComponent } from './audience-card/audience-card.component';
import { DelegatesFormComponent } from './delegates-form/delegates-form.component';
import { DeputyHeadOfDelegationFormComponent } from './deputy-head-of-delegation-form/deputy-head-of-delegation-form.component';
import { GolferFormComponent } from './golfer-form/golfer-form.component';
import { HeadOfDelegationFormComponent } from './head-of-delegation-form/head-of-delegation-form.component';
import { HomeComponent } from './home/home.component';
import { SpouseOfDhodComponent } from './spouse-of-dhod/spouse-of-dhod.component';
import { SpouseOfHodComponent } from './spouse-of-hod/spouse-of-hod.component';
import { SpouseOfDComponent } from './spouse-of-d/spouse-of-d.component';
import { SpouseOfGComponent } from './spouse-of-g/spouse-of-g.component';
import { GuestAbroadComponent } from './guest-abroad/guest-abroad.component';
import { GuestLocalComponent } from './guest-local/guest-local.component';
import { SpouseOfGaComponent } from './spouse-of-ga/spouse-of-ga.component';
import { SpouseOfGlComponent } from './spouse-of-gl/spouse-of-gl.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'head-of-delegation/:id', component: HeadOfDelegationFormComponent },
  { path: 'head-of-delegation/:id/spouse/:sid/:bid', component: SpouseOfHodComponent },
  { path: 'deputy-head-of-delegation/:id', component: DeputyHeadOfDelegationFormComponent },
  { path: 'deputy-head-of-delegation/:id/spouse/:sid/:bid', component: SpouseOfDhodComponent },
  { path: 'delegates/:id', component: DelegatesFormComponent },
  { path: 'delegates/:id/spouse/:sid/:bid', component: SpouseOfDComponent },
  { path: 'golfer/:id', component: GolferFormComponent },
  { path: 'golfer/:id/spouse/:sid/:bid', component: SpouseOfGComponent },

  { path: 'guest-abroad/:id', component: GuestAbroadComponent },
  { path: 'guest-abroad/:id/spouse/:sid/:bid', component: SpouseOfGaComponent },

  { path: 'guest-local/:id', component: GuestLocalComponent },
  { path: 'guest-local/:id/spouse/:sid/:bid', component: SpouseOfGlComponent },


  { path: 'check-in', component: CheckInComponent },
  { path: 'audiences', component: AudienceCardComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
