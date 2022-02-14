import { FormGroup, FormControl, AbstractControl } from '@angular/forms';
import * as _ from 'lodash';
import { startWith, map } from 'rxjs/operators';
import * as moment from 'moment'
import { Injectable } from '@angular/core';
import firebase from 'firebase/compat/app';
import { IGenres } from '../core/interfaces/library.interface';
import { ICategoryLevel, IDepartment, IRanking } from '../core/interfaces/document/document.interface';
import { ICompany } from '../core/interfaces/user';

@Injectable({
  providedIn: 'root'
})
export class MappingService {
  static autoComplete(stateCtrl: AbstractControl, data: any[], type: string, field?: string) {
    return stateCtrl.valueChanges.pipe(startWith(''),
      map(state => state ? this.filterStates(data, stateCtrl?.value, type, field) : data.slice())
    );
  }
  static autoComplete0(stateCtrl: AbstractControl, data: any, type) {
    return stateCtrl.valueChanges.pipe(startWith(''),
      map(state => state ? this.filterStates(data, stateCtrl.value, type) : data.slice())
    );
  }

  public static validSelected(control: AbstractControl): { [s: string]: boolean } {
    const value = control.value;
    if (value !== undefined && value !== null && value !== '') {
      if (!value.key && !value.id) {
        return { validKey: true }
      }
    }
  }

  static filterStates(data: any[], value: any, type: string, field?: string): any[] {
    if (value.key || value.id || !data) {
      return data.filter(state => state?.key === value?.key);
    }

    if (type === "member.name") {
      switch (type) {

        case "member.name":
          return data.filter(state => state.member.name.toLowerCase().indexOf(value.toLowerCase()) > -1);
        default:
          return data.filter(state => state[type] && state[type].toLowerCase().indexOf(value.toLowerCase()) > -1);
      }
    } else {

      return data?.filter(state => {
        if (field && state && (state[type]?.toLowerCase().indexOf(value?.toLowerCase()) > -1 || state[field]?.toLowerCase().indexOf(value?.toLowerCase()) > -1)) {
          return state;
        }
        if (state && state[type]?.toLowerCase().indexOf(value?.toLowerCase()) > -1) {
          return state
        }
      });
    }

  }

  static orderBy(rows: Array<any>, field: string) {
    return _.orderBy(rows, [field])
  }

  static orderByDesc(rows: Array<any>, field: string) {
    return _.orderBy(rows, [field], "desc")
  }

  static groupBy(data: Array<any>, field: string, orderBy: string) {
    const rows = _.uniqBy(data, field)
    return _.orderBy(rows, [orderBy])
  }

  static groupByOrderDesc(data: Array<any>, field: string, orderBy: string) {
    const rows = _.uniqBy(data, field)
    return _.orderBy(rows, [orderBy], ['desc'])
  }

  static provinceObj(item: any) {
    const obj = toNull(item)
    if (obj) {
      return {
        key: item.key,
        name: toNull(item.name),
        id: toNull(item.id),
        en_name: toNull(item.en_name),
      };
    } else return null;
  }

  static districtObj(item: any) {
    const obj = toNull(item)
    if (obj) {
      return {
        key: item.key,
        name: toNull(item.name),
        id: toNull(item.id),
        en_name: toNull(item.en_name),
      };
    } else return null;
  }

  static communeObj(item: any) {
    const obj = toNull(item)
    if (obj) {
      return {
        key: item.key,
        name: toNull(item.name),
        id: toNull(item.id),
        en_name: toNull(item.en_name),
      };
    } else return null;
  }
}

export function validateAllFormFields(formGroup: FormGroup) {
  Object.keys(formGroup.controls).forEach(field => {
    const control = formGroup.get(field);
    if (control instanceof FormControl) {
      control.markAsTouched({ onlySelf: true });
    } else if (control instanceof FormGroup) {
      this.validateAllFormFields(control);
    }
  });
}


export function toNumber(value) {
  if (value === null || value === "" || value === undefined) {
    return 0;
  }
  if (Number(value) === NaN) return 0;
  return Number(value);
}
export function toNull(value) {
  if (value === null || value === "" || value === undefined) {
    return null;
  }
  return value;
}

export function pageKey() {
  return Number(moment().format('YYYYMMDDHHmmss'))
}


export function objectToArray(obj: any) {
  const mapped = Object.keys(obj).map(key => {
    return ({ type: key, value: obj[key] })
  });
  return mapped
}


export function objectToArrayData(obj: any) {
  const mapped = Object.keys(obj).map(key => {
    return ({
      type: key,
      key: key,
      ...obj[key]
    })
  });
  return mapped
}

export function pushToObject(snapshot: firebase.firestore.DocumentSnapshot): any {
  if (!snapshot.exists) return null;
  return { ...snapshot.data(), id: snapshot.id }
}

export function dateRefNo() {
  return moment().format('YYMM')
}

export function lastWeek() {
  return moment().subtract('week', 1).toDate()
}

export function renameDuplicate(fileName: string, lastDuplicateFileName: string) {
  const num = lastDuplicateFileName.split("(").pop().split(")")[0];
  const valid = isValidNumber(Number(num)) ? Number(num) : 0;
  return `${splitFileName(fileName)} (${valid + 1})${splitExtension(fileName)}`
}

export function splitFileName(fileName: string) {
  if (!fileName) return '';
  const ex = ` ${fileName}`.split('.').pop() || '';
  return fileName.slice(0, -(ex.length + 1))
}

export function splitExtension(fileName: string) {
  if (!fileName) return '';
  const fileExtension = `${fileName}`.split('.');
  return `.${fileExtension[fileExtension.length - 1]}`;
}

export function isValidNumber(num: any) {
  return !!num && num !== Infinity && num !== -Infinity && !isNaN(num) || num === 0
}

export function toCapitalize(value) {
  let string = null;
  if (value) string = value.toUpperCase().toString().trim();
  return string;
}


export const createKeywords = name => {
  const arrName = [];
  let curName = '';
  let nextName = '';
  String(name).trim().split(/[ .\-_ ]/).forEach(letter => {
    curName += letter;
    arrName.push(toCapitalize(letter));
    arrName.push(toCapitalize(curName));
  });

  String(name).split('').forEach(letter => {
    nextName += letter;
    arrName.push(toCapitalize(nextName));
  });

  return arrName;
}


export function generateKeywords(names: string[]) {
  const keywordName = _.flattenDeep(_.map(names, (m) => createKeywords(m))).filter(a => a)
  return [
    ...new Set([
      ...keywordName
    ])
  ];
}

export function toNameKey(name: string) {
  return `${name}`.trim().toLocaleUpperCase()
}


export function orderListFormat(number: any) {
  const num = toNumber(number);
  const remainZero = `00000`.substring(0, 5 - (`${num}`.length));
  return `${remainZero}${num}`;
}

export function toFlatten(rows: Array<any>) {
  return _.flatten(rows)
}

export function groupBySort(data: Array<any>, field: string, filedOrderBy: string): any[] {
  const rows = _.uniqBy(data, field)
  return _.orderBy(rows, [filedOrderBy])
}

export function groupBy(data: Array<any>, field: string): any[] {
  const rows = _.uniqBy(data, field)
  return rows
}

export function toUniq(data: Array<any>): any[] {
  const rows = _.uniq(data)
  return rows
}


export function addDays(date: Date, totalDays: number): Date {
  return moment(date).add(totalDays, "days").toDate()
}

export function toTimePickerData(date: Date) {
  const time = moment(date);
  return {
    hour: time.hours(),
    minute: time.minutes()
  }
}

export function toDateFromTimePickerData(date: Date, timePicker: any) {
  const { hour, minute } = timePicker
  const time = moment(date).set("hour", hour).set("minute", minute);
  return time.toDate()
}

export function toKhmerNumber(number: any) {
  const khNumber = [`០`, `១`, `២`, `៣`, `៤`, `៥`, `៦`, `៧`, `៨`, `៩`];
  const array = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const chars = Array.from(`${number}`);
  const items = chars.map(m => {
    for (let index = 0; index < array.length; index++) {
      const element = array[index];
      if (`${element}` === `${m}`) return khNumber[index]
    }
    return m;
  })
  let result = '';
  items.map(m => {
    result = result + `${m}`
  })
  return result;
}

export function toWorkplaceKeys(workplace: any[]): string[] {
  let keys: string[] = [];
  let keyDepartment = '';
  workplace.map(item => {
    keyDepartment = keyDepartment === '' ? item.key : `${keyDepartment}_${item?.key}`;
    keys.push(keyDepartment)
  })
  return keys;
}

export function toUserWorkplaceKey(workplace: any[]): string {
  let keyDepartment = '';
  workplace.map(item => {
    keyDepartment = keyDepartment === '' ? item.key : `${keyDepartment}_${item?.key}`;
  })
  return keyDepartment;
}


export function pushToArray(snapshot: firebase.firestore.QuerySnapshot): Array<any> {
  if (snapshot.empty) return [];
  return snapshot.docs.map(m => ({ ...m.data(), id: m.id }));
}

////Add New Fuction/////

export function getYoutubeId(youtubeUrl: any) {
  if (!youtubeUrl) return null;
  let video_id = `${youtubeUrl}`.split('v=')[1];
  let ampersandPosition = video_id.indexOf('&');
  if (ampersandPosition != -1) {
    video_id = video_id.substring(0, ampersandPosition);
  }
  return video_id;
}

export function toGenres(item: IGenres) {
  if (item) {
    const { key,name,file } = item || {};
    return {
      key: key,
      name: name || null,
      file: file || null,
    }
  }
  return null;
}

export function toLibraryCategory(item: ICategoryLevel) {
  const { key, name_en, name, order, node, subOfWorkplace, index} = item || {};
  return {
    key: key,
    name_en: name_en || null,
    name: name || null,
    order: order,
    subOfWorkplace: subOfWorkplace || null,
    index: index,
    node: node || null,
  }
}

export function toWorkplace(item: IDepartment) {
  const { key, name_en, name, order, node, subOfDepartment, index, isWorkplace, adminOffice, ranking, showInHeader, verifyFromAssistant, completedDuration } = item || {};
  return {
    key: key,
    name_en: name_en || null,
    name: name || null,
    order: order,
    showInHeader: showInHeader || false,
    isWorkplace, adminOffice,
    subOfDepartment: subOfDepartment ? toCompany(subOfDepartment) : null,
    ranking: toRanking(ranking),
    index: index,
    node: node || null,
    verifyFromAssistant: verifyFromAssistant || false,
    completedDuration: completedDuration || 0,
  }
}

export function toCompany(item: ICompany) {
  if (item) {
    const { key, name_en, name } = item;
    return { key: key, name_en: name_en || null, name: name || null }
  }
  return null;
}

export function toRanking(ranking: IRanking) {
  if (ranking) {
    const { key, name_en, name, order } = ranking;
    return { key: key, name_en: name_en || null, name: name || null, order: order }
  }
  return null;
}

////new Fuction service

export function getHighestChildNode(parentNode: any, arr: Array<any>) {
  const parentELements = arr.filter(item => item.subOfWorkplace​​​​?.key === parentNode.key);
  let maxItem = null;
  let maxIndex = 0;
  parentELements.forEach((item) => {
    if(maxIndex < item.index) {
      maxItem = item;
      maxIndex = item.index;
    }
  });
  return { maxItem, maxIndex }
}


export function getHighestParentNode(arr: Array<any>) {
  const parentELements = arr.filter(item => item.level === 0);
  let maxItem = null;
  let maxIndex = 0;
  parentELements.forEach((item) => {
    if(maxIndex < item.index) {
      maxItem = item;
      maxIndex = item.index;
    }
  });
  return { maxItem, maxIndex }
}