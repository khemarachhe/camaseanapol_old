import { Component, OnInit } from '@angular/core';
import { log } from 'console';
import { ReportStore } from 'src/app/core/stores/report.store';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-list-chairperson-delegations-report',
  templateUrl: './list-chairperson-delegations-report.component.html',
  styleUrls: ['./list-chairperson-delegations-report.component.scss']
})
export class ListChairpersonDelegationsReportComponent implements OnInit {

  ITEM;
  constructor(
    private ps:PrintService,
    private store: ReportStore
  ) { }

  async ngOnInit(): Promise<void> {
    this.ITEM = await this.store.fetchReport1()
  }

  print() {
    this.ps.print('#print', 'a4l');
  }
}
