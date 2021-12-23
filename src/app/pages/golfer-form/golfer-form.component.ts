import { Component, OnInit } from '@angular/core';
import { PrintService } from 'src/app/services/print.service';

@Component({
  selector: 'app-golfer-form',
  templateUrl: './golfer-form.component.html',
  styleUrls: ['./golfer-form.component.scss']
})
export class GolferFormComponent implements OnInit {

  constructor(private printService: PrintService) { }

  ngOnInit(): void {
  }

  clickToPrint(item: any) {
    this.printService.print(item, "a4")
  }

}
