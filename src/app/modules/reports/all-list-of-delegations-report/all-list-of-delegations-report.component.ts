import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ReportStore } from 'src/app/core/stores/report.store';
import { PrintService } from 'src/app/services/print.service';
import { PrintClothesComponent } from './components/print-clothes/print-clothes.component';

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
    private dialog:MatDialog,
  ) { }

  async ngOnInit(): Promise<void> {
      this.ITEM = await this.store.fetchReport3()
  }

  print() {
    this.ps.print('#print', 'a4l');
  }

  printClothes(item) {
    if(item.form_type.key === 1 || item.form_type.key === 2 || item.form_type.key === 4){
      const dialogRef = this.dialog.open(PrintClothesComponent, {
        data: { item: item || null },
        panelClass: 'cs-dialog-wrapper',
        width: '1500px',
        height: '96vh',
        disableClose: true,
        role: 'dialog',
      });
      dialogRef.updatePosition({ top: '16px', right: '150px', bottom: '16px' });
    }
    
  }
}
