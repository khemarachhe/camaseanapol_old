import { Component, OnInit } from '@angular/core';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-head-of-delegation-form',
  templateUrl: './head-of-delegation-form.component.html',
  styleUrls: ['./head-of-delegation-form.component.scss']
})
export class HeadOfDelegationFormComponent implements OnInit {

  constructor(private printService: PrintService) { }

  ngOnInit(): void {
  }

  clickToPrint(item: any) {
    this.printService.print(item, "a4")
  }

}
