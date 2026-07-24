export { en, es, getLocale, locales } from "./locales/index.ts";
export type { IFCLocale, SupportedLocale } from "./locales/index.ts";

export type {
  GregorianDate,
  IFCDate,
  IFCFormatOptions,
  IFCFormatStyle,
  IFCMonth,
  IFCSpecialDay,
  IFCYear,
} from "./types.ts";

export { gregorianToIFC, ifcToGregorian, isLeapYear } from "./conversion.ts";
export {
  assertValidGregorianDate,
  assertValidIFCDate,
  isValidGregorianDate,
  isValidIFCDate,
} from "./validation.ts";
export {
  formatIFC,
  fromDate,
  fromISOString,
  parseIFC,
  toDate,
  toISOString,
} from "./format.ts";
export {
  getIFCDayOfYear,
  getIFCWeekOfMonth,
  getIFCWeekOfYear,
  getIFCWeekdayIndex,
  ifcWeekday,
  isIFCLeapDay,
  isIFCYearDay,
} from "./derived.ts";
export {
  addIFCDays,
  addIFCMonths,
  addIFCYears,
  compareIFCDates,
  differenceInDays,
  isAfterIFC,
  isBeforeIFC,
  isSameIFCDate,
  subtractIFCDays,
  subtractIFCMonths,
  subtractIFCYears,
} from "./arithmetic.ts";
export { getIFCMonth, getIFCYear } from "./calendar.ts";
export { FixedDate, type FixedDateInput } from "./fixed-date.ts";
