import { Component, OnInit } from '@angular/core';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-deputy-head-of-delegation-form',
  templateUrl: './deputy-head-of-delegation-form.component.html',
  styleUrls: ['./deputy-head-of-delegation-form.component.scss']
})
export class DeputyHeadOfDelegationFormComponent implements OnInit {

  constructor(private printService: PrintService) { }

  ngOnInit(): void {
  }

  clickToPrint(item: any) {
    this.printService.print(item, "a4")
  }

}
