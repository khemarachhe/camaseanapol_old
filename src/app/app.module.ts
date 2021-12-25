import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { GolferFormComponent } from './pages/golfer-form/golfer-form.component';
import { HeadOfDelegationFormComponent } from './pages/head-of-delegation-form/head-of-delegation-form.component';
import { DelegatesFormComponent } from './pages/delegates-form/delegates-form.component';
import { DeputyHeadOfDelegationFormComponent } from './pages/deputy-head-of-delegation-form/deputy-head-of-delegation-form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppSharedModule } from './shared';
import { CoreModule } from './core';
import { AngularFireModule } from '@angular/fire/compat';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { AngularFireFunctionsModule } from "@angular/fire/compat/functions";
import { environment } from '../environments/environment';
import { LottieModule } from 'ngx-lottie';
import player from 'lottie-web';
import { ServiceWorkerModule } from '@angular/service-worker';
import { HeaderComponent } from './components/header/header.component';
import { HomeComponent } from './pages/home/home.component';
export function playerFactory() {
  return player;
}
@NgModule({
  declarations: [
    AppComponent,
    GolferFormComponent,
    HeadOfDelegationFormComponent,
    DelegatesFormComponent,
    DeputyHeadOfDelegationFormComponent,
    HomeComponent,
    HeaderComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    CoreModule,
    AppSharedModule,
    AngularFireModule.initializeApp(environment.firebase),
    AngularFireFunctionsModule,
    AngularFirestoreModule,
    LottieModule.forRoot({ player: playerFactory }),
    // ServiceWorkerModule.register('ngsw-worker.js', {
    //   enabled: environment.production,
    //   registrationStrategy: 'registerWhenStable:30000'
    // }),
 
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }