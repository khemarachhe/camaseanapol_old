import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DelegatesFormComponent } from './pages/delegates-form/delegates-form.component';
import { DeputyHeadOfDelegationFormComponent } from './pages/deputy-head-of-delegation-form/deputy-head-of-delegation-form.component';
import { GolferFormComponent } from './pages/golfer-form/golfer-form.component';
import { HeadOfDelegationFormComponent } from './pages/head-of-delegation-form/head-of-delegation-form.component';
import { AuthLayoutComponent, HomeLayoutComponent, DashboardLayoutComponent } from './shared';
import { AngularFireAuthGuard, redirectUnauthorizedTo, redirectLoggedInTo } from '@angular/fire/compat/auth-guard';
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';

const routes: Routes = [
  {
    path: 'login',
    canActivate: [AngularFireAuthGuard],
    data: { authGuardPipe: () => redirectLoggedInTo(['/']) },
    component: AuthLayoutComponent,
    loadChildren: () => import('./modules/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: '',
    canActivate: [AngularFireAuthGuard],
    data: { authGuardPipe: () => redirectUnauthorizedTo(['/login']) },
    component: AppLayoutComponent,
    loadChildren: () => import('./modules/home/home.module').then(m => m.HomeModule)
  },
  // {
  //   path: 'auth',
  //   canActivate: [SecureInnerPagesGuard], component: AuthLayoutComponent,
  //   loadChildren: () => import('./modules/auth').then(m => m.AuthModule)
  // },
  // {
  //   path: '', component: HomeLayoutComponent,
  //   loadChildren: () => import('./features/home').then(m => m.HomeModule)
  // },
  // {
  //   path: 'dashboard',
  //   canActivate: [AuthGuard], component: DashboardLayoutComponent,
  //   loadChildren: () => import('./features/dashboard').then(m => m.DashboardModule)
  // },
  
  // { path: 'delegates-form', component: DelegatesFormComponent },
  // { path: 'deputy-head-of-delegation-form', component: DeputyHeadOfDelegationFormComponent },
  // { path: 'golfer-form', component: GolferFormComponent },
  // { path: 'head-of-delegation-form', component: HeadOfDelegationFormComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
