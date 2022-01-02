import { Component, OnInit } from '@angular/core';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-all-join-of-delegations-report',
  templateUrl: './all-join-of-delegations-report.component.html',
  styleUrls: ['./all-join-of-delegations-report.component.scss']
})
export class AllJoinOfDelegationsReportComponent implements OnInit {

  constructor(
    private ps:PrintService
  ) { }

  ngOnInit(): void {
  }

  print() {
    this.ps.print('#print', 'a4l');
  }
}
