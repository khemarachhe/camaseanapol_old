import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'checkedItem'
})
export class CheckedItemPipe implements PipeTransform {

  transform(value: any, key?: any): any {
    if (value) {
      return key === value.key ? true : false;
    }
    return false;
  }

}
