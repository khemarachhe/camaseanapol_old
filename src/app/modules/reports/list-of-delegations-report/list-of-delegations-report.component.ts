import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReportStore } from 'src/app/core/stores/report.store';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-list-of-delegations-report',
  templateUrl: './list-of-delegations-report.component.html',
  styleUrls: ['./list-of-delegations-report.component.scss']
})
export class ListOfDelegationsReportComponent implements OnInit {

  ITEM;
  constructor(
    private ps:PrintService,
    private store: ReportStore,
    private route: ActivatedRoute,

  ) { }

  async ngOnInit(): Promise<void> {
    this.route.queryParams.subscribe(async queryParams => {
      this.ITEM = await this.store.fetchReport2(queryParams)
    })
  }

  print() {
    this.ps.print('#print', 'a4l');
  }

}
