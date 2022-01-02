import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersComponent } from './users.component';
import { UsersRoutingModule } from './users-routing.module';
import { AppSharedModule } from 'src/app/shared';
import { ContactComponent } from './contact/contact.component';
import { ContactFormComponent } from './contact/contact-form/contact-form.component';
import { MemberComponent } from './member/member.component';
import { MemberFormComponent } from './member/member-form/member-form.component';



@NgModule({
  declarations: [
    UsersComponent,
    ContactComponent,
    ContactFormComponent,
    MemberComponent,
    MemberFormComponent
  ],
  imports: [
    CommonModule,
    UsersRoutingModule,
    AppSharedModule

  ]
})
export class UsersModule { }
