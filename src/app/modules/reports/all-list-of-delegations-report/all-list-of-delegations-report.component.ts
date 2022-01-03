import { Component, OnInit } from '@angular/core';
import { ReportStore } from 'src/app/core/stores/report.store';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-all-list-of-delegations-report',
  templateUrl: './all-list-of-delegations-report.component.html',
  styleUrls: ['./all-list-of-delegations-report.component.scss']
})
export class AllListOfDelegationsReportComponent implements OnInit {

  ITEM;
  constructor(
    private ps:PrintService,
    private store: ReportStore,
  ) { }

  async ngOnInit(): Promise<void> {
      this.ITEM = await this.store.fetchReport3()
  }

  print() {
    this.ps.print('#print', 'a4l');
  }

}
