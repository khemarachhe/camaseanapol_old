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
import { AddMoreInformationComponent } from './add-more-information/add-more-information.component';
import { AddCom1Component } from './add-com1/add-com1.component';
import { AddCom2Component } from './add-com2/add-com2.component';
import { AddCom3Component } from './add-com3/add-com3.component';
import { HomeFilterMemberComponent } from './home-filter-member/home-filter-member.component';
import { SwitchMemberComponent } from './switch-member/switch-member.component';
import { GuestAbroadComponent } from './guest-abroad/guest-abroad.component';
import { GuestLocalComponent } from './guest-local/guest-local.component';
import { SpouseOfGaComponent } from './spouse-of-ga/spouse-of-ga.component';
import { SpouseOfGlComponent } from './spouse-of-gl/spouse-of-gl.component';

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
    AddMoreInformationComponent,
    AddCom1Component,
    AddCom2Component,
    AddCom3Component,
    HomeFilterMemberComponent,
    SwitchMemberComponent,
    GuestAbroadComponent,
    GuestLocalComponent,
    SpouseOfGaComponent,
    SpouseOfGlComponent
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    AppSharedModule
  ]
})
export class HomeModule { }
