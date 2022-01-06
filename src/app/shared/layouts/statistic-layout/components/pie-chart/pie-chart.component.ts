import { Component, Input, OnInit } from '@angular/core';
import { LegendPosition } from '@swimlane/ngx-charts';
import { toJS } from 'mobx';
import { single } from 'src/app/core/dummys/statistic';
import { StatisticStore } from '../../stores/statistic.store';

@Component({
  selector: 'app-pie-chart',
  templateUrl: './pie-chart.component.html',
  styleUrls: ['./pie-chart.component.scss']
})
export class PieChartComponent implements OnInit {
  @Input() data:any;
  single: any[] =[];
  statisticPieData : Array<any> = []
  view: [number,number] = [650, 500];

  // options
  gradient: boolean = false;
  showLegend: boolean = true;
  showLabels: boolean = true;
  isDoughnut: boolean = false;
  legendPosition: LegendPosition =LegendPosition.Below;
  

  colorScheme:any = {
    domain: ['#004e89', '#104210', '#ffca3a', '#1982c4']
  };
  constructor(
    private statisticStore: StatisticStore
  ) { 
    Object.assign(this, { single });
  }

  result = []
  ngOnInit(): void {
    this.statisticStore.fetchReport1(async (res)=>{
      let totalH = 0;
      let totalF = 0;
      let totalD = 0;
      let totalG = 0;
      await this.statisticStore.memberStatistic.map((item)=>{
        totalH += item.totalH;
        totalF += item.totalF;
        totalD += item.totalD;
        totalG += item.totalG;
      })
      const temp = [
        {
          'name':'ប្រតិភូពេញសិទ្ធិ',
          'value':totalH,
        },
        {
          'name':'ភរិយា',
          'value':totalF,
        },
        {
          'name':'មន្ត្រីអមដំណើរ',
          'value':totalD,
        },
        {
          'name':'កីឡាករហ្គោល',
          'value':totalG,
        }
      ]

      this.statisticPieData = [...temp]
    })
  }
  onSelect(data): void {
    console.log('Item clicked', JSON.parse(JSON.stringify(data)));
  }

  onActivate(data): void {
    console.log('Activate', JSON.parse(JSON.stringify(data)));
  }

  onDeactivate(data): void {
    console.log('Deactivate', JSON.parse(JSON.stringify(data)));
  }

}
