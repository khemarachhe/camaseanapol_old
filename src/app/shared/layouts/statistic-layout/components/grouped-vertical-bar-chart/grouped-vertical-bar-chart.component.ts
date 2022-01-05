import { MapType } from '@angular/compiler';
import { Component, Input, OnInit } from '@angular/core';
import { toJS } from 'mobx';
import { multi, single } from 'src/app/core/dummys/statistic';
import { pushObjArray } from 'src/app/core/services/mapping.service';
import { pushToArray } from 'src/app/services/mapping.service';
import { StatisticStore } from '../../stores/statistic.store';

@Component({
  selector: 'app-grouped-vertical-bar-chart',
  templateUrl: './grouped-vertical-bar-chart.component.html',
  styleUrls: ['./grouped-vertical-bar-chart.component.scss']
})
export class GroupedVerticalBarChartComponent implements OnInit {

  @Input() data : any;

  multi: any[]=[];
  view: [number,number] = [1200, 530];
  single: any[] =[];

  statisticData : Array<any> = []

  

  showXAxis: boolean = true;
  showYAxis: boolean = true;
  gradient: boolean = false;
  showLegend: boolean = true;
  showXAxisLabel: boolean = true;
  // xAxisLabel: string = 'Country';
  showYAxisLabel: boolean = true;
  // yAxisLabel: string = 'Population';
  legendTitle: string = 'ប្រទេស';

  colorScheme:any = {
    domain: ['#ff002b', '#407ba7', '#AAAAAA']
  };
  constructor(
    private statisticStore : StatisticStore,
  ) {
    Object.assign(this, { single })
   }
   result=[]
  ngOnInit(): void {
    this.statisticStore.fetchReport1(async (res)=>{
      await this.statisticStore.memberStatistic.map((item)=>{
        let temp = {
          'name': item.name,
          'series':[
            {
              'name': 'សរុប',
              'value': item.total
            },
            {
              'name': 'ប្រតិភូពេញសិទ្ធិ',
              'value': item.totalH
            },
            
          ]
           
          
          
        }
        this.statisticData.push(temp);
      })
      this.statisticData = [...this.statisticData]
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
