import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { POSITIONS } from 'src/app/core/dummys/report';
import { MEMBER_TYPE } from 'src/app/core/dummys/status';
import { ReportStore } from 'src/app/core/stores/report.store';
import { PrintService } from 'src/app/services/print.service';
import * as XLSX from 'xlsx';
@Component({
  selector: 'app-sub-secretariat',
  templateUrl: './sub-secretariat.component.html',
  styleUrls: ['./sub-secretariat.component.scss']
})
export class SubSecretariatComponent implements OnInit {
  @ViewChild('table') table: ElementRef;

  ITEM;
  MEMBER_TYPE_LIST = MEMBER_TYPE
  POSITIONS = POSITIONS

  posKey = null;

  constructor(
    private ps: PrintService,
    private store: ReportStore,
    private activatedRoute: ActivatedRoute,
  ) { }

  async ngOnInit(): Promise<void> {
    this.activatedRoute.queryParams.subscribe(async param => {
      this.posKey = param.posKey
      const index = POSITIONS.findIndex((e) => e.key + 1 == param?.posKey)
      this.ITEM = await this.store.fetchReport1(index >= 0 ? POSITIONS[index] : null);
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
