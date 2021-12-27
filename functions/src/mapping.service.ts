import * as admin from "firebase-admin";
import * as moment from 'moment';
import * as _ from 'lodash';

export function toDecimalPlus(value: any) {
  const items = `${value}`.split('.');
  if (items.length === 1) {
    return toNumber(items[0]);
  } else if (items.length > 1) {
    const addOn = toNumber(items[1])
    return toNumber(items[0]) + (addOn > 0 ? 1 : 0);
  }
  return toNumber(items[0]);
}

export function toDecimal(value: any) {
  const items = `${value}`.split('.');
  return toNumber(items[0]);
}

export function toGradingCriteria(data: any) {
  const { key, day, isSchoolExam, name, percentage, order } = data;
  return { key, day, isSchoolExam, name, percentage, order }
}

export function getTimePolicy(hour: number) {
  let value = null
  if (hour > 1 && hour <= 12) value = { fromHour: 0, toHour: 12 };
  else if (hour > 12 && hour <= 17.30) value = { fromHour: 12, toHour: 17 };
  else if (hour > 17.30 && hour <= 24) value = { fromHour: 17, toHour: 24 };
  else value = { fromHour: 17, toHour: 24 };
  return value;
}

export function dateTimeCard(date: Date, hourPolicy: string) {
  const dateString = moment(date).format('YYYYMMDD');
  const newDate = moment(`${dateString}${hourPolicy}`, "YYYYMMDDhh:mm a").toDate();
  return newDate;
}

export function toDateValue(date: any) {
  return moment(date, 'YYYY-MM-DD').toDate()
}
export function numberToDate(date: number) {
  return moment(date, 'YYYYMMDD').toDate();
}
export function numberStartFromDate(date: number) {
  return moment(date, 'YYYYMMDD').startOf('days').toDate();
}
export function numberEndToDate(date: number) {
  return moment(date, 'YYYYMMDD').endOf("days").toDate();
}
export function numberToDateStart(date: number) {
  return moment(date, 'YYYYMMDD').startOf('days').toDate();
}
export function numberToDateEnd(date: number) {
  return moment(date, 'YYYYMMDD').endOf('days').toDate();
}

export function generateRefNo(index: number, refPrefix?: any) {
  const prefix = Number(moment().format('YYMM'));
  const no = index + 1;
  return `${refPrefix || ''}${prefix}${no}`;
}

export function sortBy(data: any[], fields: any[]) {
  const list = _.sortBy(data, fields);
  return list;
}

export function getYearMonth() {
  return Number(moment().format('YYYYMM'))
}

export function createKey(collection: any) {
  const docRef = admin.firestore().collection(collection).doc()
  return docRef.id;
}

export function createId() {
  const docRef = admin.firestore().collection("invoices").doc()
  return docRef.id;
}

export function createIdCollection(collection: string) {
  const docRef = admin.firestore().collection(collection).doc()
  return docRef.id;
}

export function pushObjArray(data: Array<any>, newItem: any) {
  let value = [];
  if (data && data.length > 0) {
    value = data;
    const exist = value.filter(m => m.key === newItem.key);
    if (exist && exist.length > 0) {
      const index = value.findIndex((obj => obj.key === newItem.key));
      value[index] = newItem;
    } else {
      value.push(newItem);
    }
  } else {
    value.push(newItem);
  }

  return value;
}

export function pushStringArray(data: Array<any>, key: string) {
  let value = [];
  if (data && data.length > 0) {
    value = data;
    const exist = value.filter(m => m === key);
    if (exist && exist.length > 0) {
      const index = value.findIndex((obj => obj === key));
      value[index] = key;
    } else {
      value.push(key);
    }
  } else {
    value.push(key);
  }

  return value;
}

export function removeObjArray(data: Array<any>, key: string): any {
  let value = [];
  if (data && data.length > 0) {
    value = data.filter(m => m.key !== key);
  }
  return value;
}

export function removeStingArray(data: Array<any>, key: string): any {
  let value = [];
  if (data && data.length > 0) {
    value = data.filter(m => m !== key);
  }
  return value;
}

export function toNumber(value: any) {
  if (value === null || value === "" || value === undefined) {
    return 0;
  }
  if (Number.isNaN(Number(value))) return 0;
  return Number(value);
}

export function toNull(value: any) {
  if (value === null || value === "" || value === undefined) {
    return null;
  }
  return value;
}

export function toUpperCase(value: string) {
  if (value === "" || value === undefined) {
    return null;
  }
  return value.toUpperCase();
}

export function toDateKey(date: Date) {
  return Number(moment(date).format('YYYYMMDD'))
}

export function DateKey(date: Date) {
  return Number(moment().format('YYYYMMDD'))
}

export function pageKey() {
  return Number(moment().format('YYYYMMDDHHmmss'))
}

export function startAndEndDateOfMonth(dateKey: any) {
  const momentDateKey = moment(dateKey, 'YYYYMMDD');
  return {
    stateDate: momentDateKey.startOf('months').toDate(),
    endDate: momentDateKey.endOf('months').toDate(),
  }
}


export function addMonth(interval: number) {
  return moment().add(interval, 'month').toDate()
}

export function getInvoiceNo(index: number) {
  const number = moment().format('YYMMDD').toString() + (index + 1).toString();
  return Number(number);
}

export function orderBy(data: Array<any>, field: string) {
  return _.orderBy(data, [field])
}

export function orderByDesc(data: Array<any>, field: string) {
  return _.orderBy(data, [field], "desc")
}

export function groupBy(data: Array<any>, field: string, filedOrderBy: string) {
  const rows = _.uniqBy(data, field)
  return _.orderBy(rows, [filedOrderBy])
}

export function sum(data: Array<any>, field: string) {
  return data.reduce((a, b) => a + toNumber(b[field]), 0)
}

export function pushToArray(snapshot: admin.firestore.QuerySnapshot): Array<any> {
  if (snapshot.empty) return [];
  return snapshot.docs.map(m => ({ ...m.data(), id: m.id }));
}

export function pushToObject(snapshot: admin.firestore.DocumentSnapshot): any {
  if (!snapshot.exists) return null;
  return { ...snapshot.data(), id: snapshot.id }
}

export async function groupBySum(array: any[], nameField: string, groupByField: string, sumField: string) {
  const result: any[] = [];
  await array.reduce(async function (res, value) {
    if (!res[value[groupByField]]) {
      res[value[groupByField]] = { [groupByField]: value[groupByField], [nameField]: value[nameField], [sumField]: 0, totalActivity: 0 };
      result.push(res[value[groupByField]])
    }
    res[value[groupByField]][sumField] += value[sumField];
    res[value[groupByField]].totalActivity += 1;
    return await res;
  }, {});
  return await Promise.resolve(result.map(res => ({ [groupByField]: res[groupByField], [nameField]: res[nameField], [sumField]: res[sumField] / res.totalActivity })))
}


// export function formatMoney(val: any, decimalPlace: any = 2, decimal: any = '.', thousands: any = ',') {
//   try {
//     let amount: any = val;
//     let decimalCount = Math.abs(decimalPlace);
//     decimalCount = isNaN(decimalPlace) ? 2 : decimalPlace;
//     const negativeSign = amount < 0 ? '-' : '';
//     let i: any = parseInt((amount = Math.abs(toNumber(amount) || 0).toFixed(decimalCount))).toString();
//     let j = i.length > 3 ? i.length % 3 : 0;
//     return (
//       negativeSign +
//       (j ? i.substr(0, j) + thousands : '') +
//       i.substr(j).replace(/(\d{3})(?=\d)/g, '1' + thousands) +
//       (decimalCount ? decimal + Math.abs(amount - i).toFixed(decimalCount).slice(2) : '')
//     );
//   } catch (e) {
//     return null
//   }
// }


export const uatCourses = [
  "PE 100",
  "PE 101",
  "PE 102",
  "AESP 101",
  "AESP 103",
  "AESP 102",
  "AESP 104",
  "AESP 105",
  "AESP 106",
]

export const uepCourses = [
  "UEP LEVEL A",
  "UEP LEVEL B",
  "UEP LEVEL C",
]

export function userObj(item: any) {
  const obj = toNull(item)
  if (obj) {
    return {
      key: item.key,
      campus: campusObj(item.campus),
      name: toNull(item.name),
      displayName: toNull(item.displayName),
      email: toNull(item.email),
      role: toNull(item.role),
    };
  } else return null;
}

export function campusObj(item: any) {
  const obj = toNull(item)
  if (obj) {
    return {
      key: item.key,
      name: toNull(item.name),
    };
  } else return null;
}

export function attendancePolicyObj(item: any) {
  const obj = toNull(item)
  if (obj) {
    return {
      key: item.key,
      fromHours: toNull(item.fromHours),
      fromHoursNumber: toNull(item.fromHoursNumber),
      fromHoursTime: toNull(item.fromHoursTime),

      toHours: toNull(item.toHours),
      toHoursNumber: toNull(item.toHoursNumber),
      toHoursTime: toNull(item.toHoursTime),

      type: toNull(item.type),
      userType: toNull(item.userType),
    };
  } else return null;
}

export function remakeObj(item: any) {
  const obj = toNull(item)
  if (obj) {
    return {
      key: item.key,
      name: toNull(item.name),
      kh_name: toNull(item.kh_name),
    };
  } else return null;
}

export function academicYearObj(item: any) {
  const obj = toNull(item)
  if (obj) {
    return {
      key: item.key,
      name: toNull(item.name),
      code: toNull(item.code),
      dropClass: toNull(item.dropClass),
      dropClassKey: toNull(item.dropClassKey),
      endDate: toNull(item.endDate),
      endDateKey: toNull(item.endDateKey),
      endEnroll: toNull(item.endEnroll),
      endEnrollKey: toNull(item.endEnrollKey),
      endPayment: toNull(item.endPayment),
      endPaymentKey: toNull(item.endPaymentKey),
      startDate: toNull(item.startDate),
      startDateKey: toNull(item.startDateKey),
      startEnroll: toNull(item.startEnroll),
      startEnrollKey: toNull(item.startEnrollKey),
      termType: toNull(item.termType),
    }
  } else return null;
}

export function studentObj(item: any) {
  const obj = toNull(item)
  if (obj) {
    return {
      key: item.key,
      id: toNull(item.StudentId),
      puc_id: toNull(item.puc_id),
      serial_id: toNull(item.serial_id),
      PUCCODE: toNull(item.PUCCODE),
      first_name: toNull(item.first_name),
      last_name: toNull(item.last_name),
      full_name: toNull(item.full_name),
      mobile_phone: toNull(item.mobile_phone),
      email_address: toNull(item.email_address),
      email: toNull(item.email),
      gender: toNull(item.gender),
    };
  } else return null;
}

export function shiftObj(item: any) {
  const obj = toNull(item)
  if (obj) {
    return {
      key: item.key,
      name: toNull(item.name),
    }
  } else return null;
}

export function gradeObj(item: any) {
  const obj = toNull(item)
  if (obj) {
    return {
      key: item.key,
      name: toNull(item.name),
      displayName: toNull(item.displayName),
      order: toNull(item.order),
      program: toNull(item.program),
      type: toNull(item.type),
    }
  } else return null;
}

export function academicTrainingFeeObj(item: any) {
  const obj = toNull(item)
  if (obj) {
    return {
      key: item.key,
      name: toNull(item.name),
      order: toNull(item.order),
      grade: gradeObj(item.grade),
      gradeNext: gradeObj(item.gradeNext),
      program: toNull(item.program),
    }
  } else return null;
}

export function yearKey() {
  return Number(moment().format('YYYY'))
}

export function academicTrainingProgramObj(item: any) {
  const obj = toNull(item)
  if (obj) {
    return {
      key: item.key,
      name: toNull(item.name),
      khName: toNull(item.khName),
      programOption: toNull(item.programOption),
    }
  } else return null;
}

export function batchObj(item: any) {
  const obj = toNull(item)
  if (obj) {
    return {
      key: item.key,
      name: toNull(item.name),
      level: toNull(item.level),
      shortName: toNull(item.shortName),
    }
  } else return null;
}

export function trainingFeeObj(item: any) {
  const obj = toNull(item)
  if (obj) {
    return {
      key: item.key,
      amount: toNull(item.amount),
      fee: toNull(item.fee),
      paymentOption: toNull(item.paymentOption),
    };
  } else return null;
}

export function chartOfAccountObj(account: any) {
  return {
    key: account.key,
    name: account.name,
    accountType: account.accountType,
    parent: account.parent,
    path: account.path,
    level: account.level,
    node: account.node || null,
    order: account.order || null,
  }
}

export function accountBalance(accountType: any, recordTypeKey: any, amount: any) {
  switch (accountType) {
    case 'assets':
      return recordTypeKey === 1 ? amount : amount * -1;
    case 'liabilities':
      return recordTypeKey === 1 ? amount * -1 : amount;
    case 'equity':
      return recordTypeKey === 1 ? amount * -1 : amount;
    case 'income':
      return recordTypeKey === 1 ? amount * -1 : amount;
    case 'expenses':
      return recordTypeKey === 1 ? amount : amount * -1;
    default:
      break;
  }
}

export function toPointScale(score: number) {
  const num = `${score}`.split('.');
  return Number(num[0])
}

export const ACCOUNT_TRANSACTION_TYPES_LIST = [
  { key: 1, text: 'Debit' },
  { key: 2, text: 'Credit' },
]

export const ACCOUNT_TRANSACTION_TYPES_OBJ = {
  'DEBIT': { key: 1, text: 'Debit' },
  'CREDIT': { key: 2, text: 'Credit' },
}

export const ACCOUNT_LINE_TYPE_OBJ = {
  'JOURNAL_ENTRY': { key: 1, text: 'Journal Entry' },
  'PETTY_CASH': { key: 2, text: 'Petty Cash' },
}