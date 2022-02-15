import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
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
import { TooltipModule } from 'primeng/tooltip';
import { HttpClientModule } from '@angular/common/http';
import { LottieModule } from 'ngx-lottie';
import { AppLayoutComponent } from './layouts/app-layout/app-layout.component';
import { CheckedItemPipe } from './pipes/checked-item.pipe';
import { ReportLayoutComponent } from './layouts/report-layout/report-layout.component';
import { DashboardNavComponent } from './components/dashboard-nav/dashboard-nav.component';
import { HomeLayoutComponent } from './layouts/home-layout/home-layout.component';
import { FilterAndSumArrayPipe, FilterSumArrayPipe, FilterValuePipe } from './pipes/filter-sum-array.pipe';
import { PToKhmerNumberPipe } from './pipes/toKhmerNumber.pipe';
import { FilterArrayByMemberPipe, FilterArrayByMemberTypePipe } from './pipes/filter-by-member.pipe';
import { DateOnlyPipe } from './pipes/date-only.pipe';
import { SwotImageComponent } from './components/swot-image/swot-image.component';
import { StatisticLayoutComponent } from './layouts/statistic-layout/statistic-layout.component';
import { GroupedVerticalBarChartComponent } from './layouts/statistic-layout/components/grouped-vertical-bar-chart/grouped-vertical-bar-chart.component';
import { PieChartComponent } from './layouts/statistic-layout/components/pie-chart/pie-chart.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { SecondPieChartComponent } from './layouts/statistic-layout/components/second-pie-chart/second-pie-chart.component';
import { StatisticFilterMemberComponent } from '../modules/statistic/statistic-filter-member/statistic-filter-member.component';
import { ThirdPieChartComponent } from './layouts/statistic-layout/components/third-pie-chart/third-pie-chart.component';
import { DeleteComponent } from './components/delete/delete.component';
import { VirtualScrollerModule } from 'ngx-virtual-scroller';
import { NgxY2PlayerModule } from 'ngx-y2-player';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { NgxDocViewerModule } from 'ngx-doc-viewer';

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
  LottieModule,
  NgxChartsModule ,
  MaterialModule,
  VirtualScrollerModule,
  NgxY2PlayerModule,
  CKEditorModule,
  NgxDocViewerModule,
];
const components = [
  HomeLayoutComponent,
  AuthLayoutComponent,
  AppLayoutComponent,
  SpringboardComponent,
  CheckedItemPipe,
  ReportLayoutComponent,
  DashboardNavComponent,
  FilterSumArrayPipe,
  PToKhmerNumberPipe,
  FilterValuePipe,
  FilterArrayByMemberPipe,
  DateOnlyPipe,
  SwotImageComponent,
  FilterArrayByMemberTypePipe,
  FilterAndSumArrayPipe,
  StatisticLayoutComponent,
  GroupedVerticalBarChartComponent,
  PieChartComponent,
  SecondPieChartComponent,
  StatisticFilterMemberComponent,
  DeleteComponent,
];
@NgModule({
  declarations: [
    ...components,
    ThirdPieChartComponent,
   
    
    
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
