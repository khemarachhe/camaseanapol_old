import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReportStore } from 'src/app/core/stores/report.store';
import { PrintService } from 'src/app/services/print.service';
import * as XLSX from 'xlsx';
@Component({
  selector: 'app-list-of-delegations-report',
  templateUrl: './list-of-delegations-report.component.html',
  styleUrls: ['./list-of-delegations-report.component.scss']
})
export class ListOfDelegationsReportComponent implements OnInit {
  @ViewChild('table') table: ElementRef;

  ITEM;
  constructor(
    private ps:PrintService,
    public store: ReportStore,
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

  exportExcel() {
    const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(this.table.nativeElement, {raw: true});
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    XLSX.writeFile(wb, 'Sheet.xlsx');
  }

}
