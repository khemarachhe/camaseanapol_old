import { Component, OnInit } from '@angular/core';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-list-chairperson-delegations-report',
  templateUrl: './list-chairperson-delegations-report.component.html',
  styleUrls: ['./list-chairperson-delegations-report.component.scss']
})
export class ListChairpersonDelegationsReportComponent implements OnInit {

  constructor(
    private ps:PrintService
  ) { }

  ngOnInit(): void {
  }


  print() {
    this.ps.print('#print', 'a4l');
  }
}
