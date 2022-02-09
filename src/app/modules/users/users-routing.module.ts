import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ArticleFormComponent } from './article-form/article-form.component';
import { ContactComponent } from './contact/contact.component';
import { HotelsComponent } from './hotels/hotels.component';
import { KhmerPinAccountComponent } from './khmer-pin-account/khmer-pin-account.component';
import { MemberComponent } from './member/member.component';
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
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule { }
