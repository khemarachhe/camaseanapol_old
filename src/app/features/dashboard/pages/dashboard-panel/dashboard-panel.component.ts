import { Component, OnInit } from '@angular/core';
import { Subscription, Observable } from 'rxjs';
import { AuthStore } from 'src/app/core';
import { Tabs } from 'src/app/core/dummys/tabs';

@Component({
  selector: 'dashboard-panel',
  templateUrl: './dashboard-panel.component.html',
  styleUrls: ['./dashboard-panel.component.scss']
})
export class DashboardPanelComponent implements OnInit {
  private sub: Subscription;
  tabs = Tabs.sampleTabs
  constructor(
    public auth:AuthStore
  ) { }

  ngOnInit(): void {
    // this.sub = this.service.sync().subscribe();
  }
  ngOnDestroy(): void {
    // this.sub.unsubscribe();
  }
  signOut() {
    this.auth.signOut((success:any,result:any)=>{
        if(success){
          console.log(result);
        }
    })
  }
}
