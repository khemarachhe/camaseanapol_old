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

  multis= [
    {
      "name": "Germany",
      "series": [
        {
          "name": "2010",
          "value": 7300000
        },
        {
          "name": "2011",
          "value": 8940000
        }
      ]
    },
  
    {
      "name": "USA",
      "series": [
        {
          "name": "2010",
          "value": 7870000
        },
        {
          "name": "2011",
          "value": 8270000
        }
      ]
    },
  
    {
      "name": "France",
      "series": [
        {
          "name": "2010",
          "value": 5000002
        },
        {
          "name": "2011",
          "value": 5800000
        }
      ]
    }
  ];

  @Input() data: any;

  multi: any[] = [];
  view: [number, number] = [2800, 530];
  single: any[] = [];

  statisticData: Array<any> = []



  showXAxis: boolean = true;
  showYAxis: boolean = true;
  gradient: boolean = false;
  showLegend: boolean = false;
  showXAxisLabel: boolean = true;
  // xAxisLabel: string = 'Country';
  showYAxisLabel: boolean = true;
  // yAxisLabel: string = 'Population';
  legendTitle: string = 'ប្រទេស';
  groupPadding = 5
  colorScheme: any = {
    domain: ['#ff002b', '#407ba7', '#AAAAAA']
  };
  constructor(
    private statisticStore: StatisticStore,
  ) {
    Object.assign(this, { multi })
  }

 
  
  result = []
  barContainerWidth;
  ngOnInit(): void {
    this.statisticStore.fetchReport1(async (res) => {
      await this.statisticStore.memberStatistic.map((item) => {
        let temp = {
          'name': item.name,
          'series': [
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
      this.barContainerWidth = this.statisticData.length * 100;
      this.view = [this.barContainerWidth, 530];
    })


  }

}
