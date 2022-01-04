import { Pipe, PipeTransform } from '@angular/core';
import { sumArray } from 'src/app/core/services/convert.service';
import { toNumber } from 'src/app/services/mapping.service';

@Pipe({
  name: 'filterSumArray'
})
export class FilterSumArrayPipe implements PipeTransform {

  transform(data: Array<any>, field: string): any {
    const result = sumArray(data, field);
    return toNumber(result) !== 0 ? toNumber(result) : '';
  }

}

@Pipe({
  name: 'filterAndSumArray'
})
export class FilterAndSumArrayPipe implements PipeTransform {

  transform(data: Array<any>, typeKey: any, field: string): any {
    if (data && data.length > 0) {
      const member = data.filter(m => m.type && m.type.key === typeKey);
      const result = sumArray(member, field);
      return toNumber(result) !== 0 ? toNumber(result) : '';
    }
  }
}

@Pipe({
  name: 'filterValue'
})
export class FilterValuePipe implements PipeTransform {

  transform(value: any): any {
    return toNumber(value) !== 0 ? toNumber(value) : '';
  }

}
