import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppSharedModule } from 'src/app/shared';
import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home/home.component';
import { GolferFormComponent } from './golfer-form/golfer-form.component';
import { HeadOfDelegationFormComponent } from './head-of-delegation-form/head-of-delegation-form.component';
import { DelegatesFormComponent } from './delegates-form/delegates-form.component';
import { DeputyHeadOfDelegationFormComponent } from './deputy-head-of-delegation-form/deputy-head-of-delegation-form.component';
import { CheckInComponent } from './check-in/check-in.component';
import { AudienceCardComponent } from './audience-card/audience-card.component';
import { SetupGateComponent } from './setup-gate/setup-gate.component';
import { SpouseOfHodComponent } from './spouse-of-hod/spouse-of-hod.component';
import { SpouseOfDhodComponent } from './spouse-of-dhod/spouse-of-dhod.component';
import { SpouseOfDComponent } from './spouse-of-d/spouse-of-d.component';
import { SpouseOfGComponent } from './spouse-of-g/spouse-of-g.component';

@NgModule({
  declarations: [
    HomeComponent,
    GolferFormComponent,
    HeadOfDelegationFormComponent,
    DelegatesFormComponent,
    DeputyHeadOfDelegationFormComponent,
    CheckInComponent,
    AudienceCardComponent,
    SetupGateComponent,
    SpouseOfHodComponent,
    SpouseOfDhodComponent,
    SpouseOfDComponent,
    SpouseOfGComponent,
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    AppSharedModule
  ]
})
export class HomeModule { }
