import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './pages/login/login.component';
import { AuthRoutingModule } from './auth-routing.module';
import { AppSharedModule } from 'src/app/shared';
import { LoginWithEmailComponent } from './pages/login-with-email/login-with-email.component';
import { ForgotPasswordFormComponent } from './pages/forgot-password-form/forgot-password-form.component';
@NgModule({
  declarations: [LoginComponent, LoginWithEmailComponent, ForgotPasswordFormComponent],
  imports: [
    CommonModule,
    AuthRoutingModule,
    AppSharedModule
  ]
})
export class AuthModule { }
