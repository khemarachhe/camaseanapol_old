import { Component, OnInit } from '@angular/core';
import { StatisticStore } from '../../stores/statistic.store';

@Component({
  selector: 'app-third-pie-chart',
  templateUrl: './third-pie-chart.component.html',
  styleUrls: ['./third-pie-chart.component.scss']
})
export class ThirdPieChartComponent implements OnInit {
  
  single: any[] =[];
  statisticPieData : Array<any> = []
  view: [number,number] = [650, 400];

  // options
  gradient: boolean = false;
  showLegend: boolean = true;
  showLabels: boolean = true;
  isDoughnut: boolean = true;
  legendPosition: string = 'Right'
  arcWidth = 0.8
  colorScheme:any = {
    domain: ['#008000', '#219ebc', '#fb8500', '#1982c4','#ff595e','#ffca3a','#8ac926','#f4cae0','#6a4c93','#9bc1bc']
  };
  constructor(
    private statisticStore: StatisticStore
  ) { }

  ngOnInit(): void {
    this.statisticStore.fetchNumberofPostionEachType(res =>{
      
      const temp = [
        {
          'name':'មន្ត្រីលេខាធិការដ្ឋាន',
          'value': res.a
        },
        {
          'name':'មន្ត្រីពិធីការ',
          'value': res.b
        },
        {
          'name':'មន្រ្តីសន្តិសុខ',
          'value': res.c
        },
        {
          'name':'មន្រ្តីទំនាក់ទំនង',
          'value': res.d
        },
        {
          'name':'មន្ត្រីសុខាភិបាល',
          'value': res.e
        },
        {
          'name':'អនុគណៈកម្មការខ្លឹមសារ',
          'value': res.f
        },
        {
          'name':'អនុគណៈកម្មការពិធីការ',
          'value': res.g
        },
        {
          'name':'អនុគណៈកម្មការការពារនិងសុខាភិបាល',
          'value': res.h
        },
        {
          'name':'អនុគណៈកម្មការកីឡាវាយហ្គោល',
          'value': res.i
        },
        {
          'name':'អនុគណៈកម្មការផ្គត់ផ្គង',
          'value': res.j
        },
      ]

      this.statisticPieData = [...temp];
    })
  }

}
