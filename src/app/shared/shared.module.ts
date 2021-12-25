import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeLayoutComponent } from './layouts/home-layout/home-layout.component';
import { DashboardLayoutComponent } from './layouts/dashboard-layout/dashboard-layout.component';
import { MaterialModule } from './ng-material/material.module';
import { MobxAngularModule } from 'mobx-angular';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SpringboardComponent } from './components/springboard/springboard.component';
import { InputTextModule } from 'primeng/inputtext';
// import {MessagesModule} from 'primeng/messages';
import { MessageModule } from 'primeng/message';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { DashboardHeaderComponent } from './components/dashboard-header/dashboard-header.component';
import { DashboardSidebarComponent } from './components/dashboard-sidebar/dashboard-sidebar.component';
import { TooltipModule } from 'primeng/tooltip';
import { PageHeaderComponent } from './components/page-header/page-header.component';
import { HttpClientModule } from '@angular/common/http';
import { LottieModule } from 'ngx-lottie';
const modules = [
  CommonModule,
  RouterModule,
  FormsModule,
  ReactiveFormsModule,
  MaterialModule,
  MobxAngularModule,
  InputTextModule,
  // MessagesModule,
  MessageModule,
  CheckboxModule,
  ButtonModule,
  ProgressSpinnerModule,
  TooltipModule,
  HttpClientModule,
  LottieModule
];
const components = [
  HomeLayoutComponent,
  DashboardLayoutComponent,
  AuthLayoutComponent,
  SpringboardComponent,
  DashboardHeaderComponent,
  DashboardSidebarComponent,
  PageHeaderComponent
];
@NgModule({
  declarations: [
    ...components
  ],
  imports: [
    ...modules
  ],
  exports: [
    ...components,
    ...modules
  ]
})
export class AppSharedModule { }
