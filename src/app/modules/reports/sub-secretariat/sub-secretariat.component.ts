import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { POSITIONS } from 'src/app/core/dummys/report';
import { MEMBER_TYPE } from 'src/app/core/dummys/status';
import { ReportStore } from 'src/app/core/stores/report.store';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-sub-secretariat',
  templateUrl: './sub-secretariat.component.html',
  styleUrls: ['./sub-secretariat.component.scss']
})
export class SubSecretariatComponent implements OnInit {

  ITEM;
  MEMBER_TYPE_LIST = MEMBER_TYPE
  POSITIONS = POSITIONS

  posKey = null;

  constructor(
    private ps:PrintService,
    private store: ReportStore,
    private activatedRoute : ActivatedRoute,
  ) { }

  async ngOnInit(): Promise<void> {
    this.activatedRoute.queryParams.subscribe(async param=>{
      this.posKey = param.posKey
      const index = POSITIONS.findIndex((e)=>e.key+1==param.posKey)
      if(index>=0){
        this.ITEM = await this.store.fetchReport1(POSITIONS[index]);
      }
    })

    if(!this.posKey){
      this.ITEM = await this.store.fetchReport1();
    }
  }

  print() {
    this.ps.print('#print', 'a4l');
  }
}
