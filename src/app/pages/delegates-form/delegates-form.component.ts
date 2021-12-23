import { Component, OnInit } from '@angular/core';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-delegates-form',
  templateUrl: './delegates-form.component.html',
  styleUrls: ['./delegates-form.component.scss']
})
export class DelegatesFormComponent implements OnInit {

  constructor(private printService: PrintService) { }

  ngOnInit(): void {
  }

  clickToPrint(item: any) {
    this.printService.print(item, "a4")
  }

}
