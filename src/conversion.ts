import { gregorianDayOfYear, utcDate } from "./internal.ts";
import type { GregorianDate, IFCDate } from "./types.ts";
import { assertValidGregorianDate, assertValidIFCDate } from "./validation.ts";

export function isLeapYear(year: number): boolean {
  assertValidGregorianDate({ year, month: 1, day: 1 });
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

export function gregorianToIFC(year: number, month: number, day: number): IFCDate {
  assertValidGregorianDate({ year, month, day });
  const ordinal = gregorianDayOfYear(year, month, day);
  const leap = isLeapYear(year);
  if (leap && ordinal === 169) {
    return { year, month: null, day: null, special: "leap-day" };
  }
  const adjusted = leap && ordinal > 169 ? ordinal - 1 : ordinal;
  if (adjusted === 365) {
    return { year, month: null, day: null, special: "year-day" };
  }
  return {
    year,
    month: Math.floor((adjusted - 1) / 28) + 1,
    day: ((adjusted - 1) % 28) + 1,
    special: null,
  };
}

export function ifcToGregorian(input: IFCDate): GregorianDate {
  assertValidIFCDate(input);
  let ordinal: number;
  if (input.special === "leap-day") {
    ordinal = 169;
  } else if (input.special === "year-day") {
    ordinal = isLeapYear(input.year) ? 366 : 365;
  } else {
    ordinal = (input.month! - 1) * 28 + input.day!;
    if (isLeapYear(input.year) && ordinal >= 169) ordinal += 1;
  }
  const date = utcDate(input.year, 1, ordinal);
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  };
}
