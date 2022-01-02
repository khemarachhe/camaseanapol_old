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
