import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthLayoutComponent } from './shared';
import { AngularFireAuthGuard, redirectUnauthorizedTo, redirectLoggedInTo } from '@angular/fire/compat/auth-guard';
import { AppLayoutComponent } from './shared/layouts/app-layout/app-layout.component';
import { ReportLayoutComponent } from './shared/layouts/report-layout/report-layout.component';
import { HomeLayoutComponent } from './shared/layouts/home-layout/home-layout.component';
import { StatisticLayoutComponent } from './shared/layouts/statistic-layout/statistic-layout.component';

const routes: Routes = [
  {
    path: 'login',
    // canActivate: [AngularFireAuthGuard],
    data: { authGuardPipe: () => redirectLoggedInTo(['/']) },
    component: AuthLayoutComponent,
    loadChildren: () => import('./modules/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: '',
    // canActivate: [AngularFireAuthGuard],
    data: { authGuardPipe: () => redirectUnauthorizedTo(['/login']) },
    component: AppLayoutComponent,
    loadChildren: () => import('./modules/home/home.module').then(m => m.HomeModule)
  },
  {
    path: 'reports',
    // canActivate: [AngularFireAuthGuard],
    data: { authGuardPipe: () => redirectUnauthorizedTo(['/login']) },
    component: ReportLayoutComponent,
    loadChildren: () => import('./modules/reports/reports.module').then(m => m.ReportsModule)
  },

  {
    path: 'apps',
    // canActivate: [AngularFireAuthGuard],
    data: { authGuardPipe: () => redirectUnauthorizedTo(['/login']) },
    component: HomeLayoutComponent,
    loadChildren: () => import('./modules/users/users.module').then(m => m.UsersModule)
  },
  {
    path: 'statistic',
    // canActivate: [AngularFireAuthGuard],
    data: { authGuardPipe: () => redirectUnauthorizedTo(['/login']) },
    component: StatisticLayoutComponent
    ,
    loadChildren: () => import('./modules/statistic/statistic.module').then(m => m.StatisticModule)
  },



];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
