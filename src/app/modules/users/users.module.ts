import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersComponent } from './users.component';
import { UsersRoutingModule } from './users-routing.module';
import { AppSharedModule } from 'src/app/shared';
import { ContactComponent } from './contact/contact.component';
import { ContactFormComponent } from './contact/contact-form/contact-form.component';
import { MemberComponent } from './member/member.component';
import { MemberFormComponent } from './member/member-form/member-form.component';
import { PinAccountComponent } from './pin-account/pin-account.component';
import { PinAccountFormComponent } from './pin-account/pin-account-form/pin-account-form.component';
import { KhmerPinAccountComponent } from './khmer-pin-account/khmer-pin-account.component';
import { KhmerPinAccountFormComponent } from './khmer-pin-account/khmer-pin-account-form/khmer-pin-account-form.component';
import { HotelsComponent } from './hotels/hotels.component';
import { HotelFormComponent } from './hotels/hotel-form/hotel-form.component';
import { NewsComponent } from './news/news.component';
import { ArticleFormComponent } from './article-form/article-form.component';
import { NewsVideoFormComponent } from './news/news-video-form/news-video-form.component';
import { NewsVideoCategoryComponent } from './news-video-category/news-video-category.component';
import { NewsVideoChannelComponent } from './news-video-channel/news-video-channel.component';
import { NewsVideoChannelFormComponent } from './news-video-channel/news-video-channel-form/news-video-channel-form.component';
import { NewsVideoCategoryFormComponent } from './news-video-category/news-video-category-form/news-video-category-form.component';



@NgModule({
  declarations: [
    UsersComponent,
    ContactComponent,
    ContactFormComponent,
    MemberComponent,
    MemberFormComponent,
    PinAccountComponent,
    PinAccountFormComponent,
    KhmerPinAccountComponent,
    KhmerPinAccountFormComponent,
    HotelsComponent,
    HotelFormComponent,
    NewsComponent,
    ArticleFormComponent,
    NewsVideoFormComponent,
    NewsVideoCategoryComponent,
    NewsVideoChannelComponent,
    NewsVideoChannelFormComponent,
    NewsVideoCategoryFormComponent
  ],
  imports: [
    CommonModule,
    UsersRoutingModule,
    AppSharedModule

  ]
})
export class UsersModule { }
