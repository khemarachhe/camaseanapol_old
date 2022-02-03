import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ReportStore } from 'src/app/core/stores/report.store';
import { PrintService } from 'src/app/services/print.service';
import { PrintClothesComponent } from './components/print-clothes/print-clothes.component';
import * as XLSX from 'xlsx';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DeleteComponent } from 'src/app/shared/components/delete/delete.component';
import { AuthStore } from 'src/app/core';
@Component({
  selector: 'app-all-list-of-delegations-report',
  templateUrl: './all-list-of-delegations-report.component.html',
  styleUrls: ['./all-list-of-delegations-report.component.scss']
})
export class AllListOfDelegationsReportComponent implements OnInit {
  @ViewChild('table') table: ElementRef;

  ITEM;
  constructor(
    private ps: PrintService,
    private store: ReportStore,
    private dialog: MatDialog,
    private auth: AuthStore,
    private snackBar: MatSnackBar,

  ) { }

  async ngOnInit(): Promise<void> {
    this.ITEM = await this.store.fetchReport3()
  }

  print() {
    this.ps.print('#print', 'a4l');
  }

  printClothes(item) {
    if (item.form_type.key === 1 || item.form_type.key === 2 || item.form_type.key === 4) {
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

  exportExcel() {
    const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(this.table.nativeElement, { raw: true });
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    XLSX.writeFile(wb, 'Sheet.xlsx');
  }

  delete(item: any) {
    const { profile } = this.auth
    if (profile.email === "camaseanapol40@gmail.com" || profile.email === "khemarachhe@gmail.com") {
      let dialogRef = this.dialog.open(DeleteComponent, {
        data: { title: 'Delete Register Form', memo: 'If this register form is using in other list you cannot delete it.', name: item.full_name },
        width: '35vw',
        panelClass: 'cs-dialog-wrapper',
        disableClose: false,
        role: 'dialog',
      });
      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.store.deleteRegister(item, profile, (success, error) => {
            if (success) {
              this.ITEM.audiencesData = this.ITEM.audiencesData.filter((m) => m.key !== item.key)
              this.snackBar.open('Deleted register form successfully.', 'Done', { duration: 2000 });
            }
            else {
              this.snackBar.open(error, 'Error')
            }
          })
        }
      });
    }
  }

}
