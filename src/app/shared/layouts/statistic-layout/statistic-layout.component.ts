import { Component, OnInit } from '@angular/core';
import { ReportStore } from 'src/app/core/stores/report.store';
import { StatisticStore } from './stores/statistic.store';

@Component({
  selector: 'app-statistic-layout',
  templateUrl: './statistic-layout.component.html',
  styleUrls: ['./statistic-layout.component.scss']
})
export class StatisticLayoutComponent implements OnInit {
  ITEM;
  constructor(
    private store: StatisticStore
  ) { }

  async ngOnInit(): Promise<void> {
    this.ITEM = await this.store.fetchReport1()
  }
}
