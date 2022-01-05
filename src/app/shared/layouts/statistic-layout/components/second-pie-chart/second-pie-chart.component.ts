import { Component, OnInit } from '@angular/core';
import { LegendPosition } from '@swimlane/ngx-charts';
import { single } from 'src/app/core/dummys/statistic';
import { StatisticStore } from '../../stores/statistic.store';

@Component({
  selector: 'app-second-pie-chart',
  templateUrl: './second-pie-chart.component.html',
  styleUrls: ['./second-pie-chart.component.scss']
})
export class SecondPieChartComponent implements OnInit {

  single: any[] =[];
  statisticPieData : Array<any> = []
  view: [number,number] = [650, 500];

  // options
  gradient: boolean = false;
  showLegend: boolean = true;
  showLabels: boolean = true;
  isDoughnut: boolean = false;
  legendPosition: LegendPosition= LegendPosition.Below;

  colorScheme:any = {
    domain: ['#008000', '#219ebc', '#fb8500', '#1982c4']
  };
  constructor(
    private statisticStore: StatisticStore
  ) { 
    Object.assign(this, { single });
  }

  result = []
  ngOnInit(): void {
    this.statisticStore.fetchNumberOfMemberEachType(res=>{
      const temp = [
        {
          'name':'ប្រទេសជាសមាជិក',
          'value': res.memberCountries
        },
        {
          'name':'ដៃគូសហការ',
          'value': res.dialoguePartners
        },
        {
          'name':'អ្នកសង្កេតការណ៍',
          'value': res.observer
        },
      ]
      this.statisticPieData = [...temp];
      console.log(this.statisticPieData,'data');
      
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
