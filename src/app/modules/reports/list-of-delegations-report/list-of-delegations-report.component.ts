import { Component, OnInit } from '@angular/core';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-list-of-delegations-report',
  templateUrl: './list-of-delegations-report.component.html',
  styleUrls: ['./list-of-delegations-report.component.scss']
})
export class ListOfDelegationsReportComponent implements OnInit {

  constructor(
    private ps:PrintService
  ) { }

  ngOnInit(): void {
  }

  print() {
    this.ps.print('#print', 'a4l');
  }

}
