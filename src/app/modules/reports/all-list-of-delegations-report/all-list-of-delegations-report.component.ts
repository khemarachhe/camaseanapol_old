import { Component, OnInit } from '@angular/core';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-all-list-of-delegations-report',
  templateUrl: './all-list-of-delegations-report.component.html',
  styleUrls: ['./all-list-of-delegations-report.component.scss']
})
export class AllListOfDelegationsReportComponent implements OnInit {

  constructor(
    private ps:PrintService
  ) { }

  ngOnInit(): void {
  }

  print() {
    this.ps.print('#print', 'a4l');
  }

}
