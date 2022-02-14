import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ArticleFormComponent } from './article-form/article-form.component';
import { ContactComponent } from './contact/contact.component';
import { HotelsComponent } from './hotels/hotels.component';
import { KhmerPinAccountComponent } from './khmer-pin-account/khmer-pin-account.component';
import { MemberComponent } from './member/member.component';
import { NewsVideoCategoryComponent } from './news-video-category/news-video-category.component';
import { NewsVideoChannelComponent } from './news-video-channel/news-video-channel.component';
import { NewsComponent } from './news/news.component';
import { PinAccountComponent } from './pin-account/pin-account.component';
import { UsersComponent } from './users.component';

const routes: Routes = [
  { path: '', redirectTo: 'members', pathMatch: 'full' },
  { path: 'users', component: UsersComponent },
  { path: 'members', component: MemberComponent },
  { path: 'contacts', component: ContactComponent },
  { path: 'account-pin-codes', component: PinAccountComponent },
  { path: 'account-pin-codes-khmer', component: KhmerPinAccountComponent },
  { path: 'hotels', component: HotelsComponent },
  { path: "news", component:NewsComponent},
  { path: "news/article-form/:id",component:ArticleFormComponent},
  { path: "departments", component:NewsVideoCategoryComponent },
  { path: "chanel", component: NewsVideoChannelComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule { }
