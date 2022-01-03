import { Pipe, PipeTransform } from '@angular/core';
import { toKhmerNumber } from 'src/app/services/mapping.service';

@Pipe({
  name: 'PToKhmerNumber'
})
export class PToKhmerNumberPipe implements PipeTransform {

  transform(value: any): any {
    return toKhmerNumber(value);
  }

}
