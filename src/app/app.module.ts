import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { GolferFormComponent } from './pages/golfer-form/golfer-form.component';
import { HeadOfDelegationFormComponent } from './pages/head-of-delegation-form/head-of-delegation-form.component';
import { DelegatesFormComponent } from './pages/delegates-form/delegates-form.component';
import { DeputyHeadOfDelegationFormComponent } from './pages/deputy-head-of-delegation-form/deputy-head-of-delegation-form.component';

@NgModule({
  declarations: [
    AppComponent,
    GolferFormComponent,
    HeadOfDelegationFormComponent,
    DelegatesFormComponent,
    DeputyHeadOfDelegationFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
