import { Pipe, PipeTransform } from '@angular/core';
import { sumArray } from 'src/app/core/services/convert.service';
import { toNumber } from 'src/app/services/mapping.service';

@Pipe({
  name: 'filterArrayByMember'
})
export class FilterArrayByMemberPipe implements PipeTransform {

  transform(data: Array<any>, memberKey: string): any {
    if (data && data.length > 0)
      return data.filter(m => m.member && m.member.key === memberKey)
  }

}

@Pipe({
  name: 'filterArrayByMemberType'
})
export class FilterArrayByMemberTypePipe implements PipeTransform {

  transform(data: Array<any>, typeKey: any): any {
    if (data && data.length > 0)
      return data.filter(m => m.type && m.type.key === typeKey)
  }

}

