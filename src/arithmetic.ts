import { gregorianToIFC, ifcToGregorian, isLeapYear } from "./conversion.ts";
import { DAY_MS, utcDate } from "./internal.ts";
import type { IFCDate } from "./types.ts";
import { assertValidIFCDate } from "./validation.ts";

export function addIFCDays(input: IFCDate, amount: number): IFCDate {
  assertValidIFCDate(input);
  if (!Number.isInteger(amount)) throw new RangeError("Day amount must be an integer");
  const gregorian = ifcToGregorian(input);
  const date = utcDate(gregorian.year, gregorian.month, gregorian.day);
  date.setTime(date.getTime() + amount * DAY_MS);
  const year = date.getUTCFullYear();
  if (year < 1 || year > 9999) throw new RangeError("Resulting year must be between 1 and 9999");
  return gregorianToIFC(year, date.getUTCMonth() + 1, date.getUTCDate());
}

export function subtractIFCDays(input: IFCDate, amount: number): IFCDate {
  if (!Number.isInteger(amount)) throw new RangeError("Day amount must be an integer");
  return addIFCDays(input, -amount);
}

export function addIFCMonths(input: IFCDate, amount: number): IFCDate {
  assertValidIFCDate(input);
  assertInteger(amount, "Month amount");
  if (input.special) {
    throw new RangeError("Intercalary days cannot be shifted by IFC months");
  }
  const index = input.year * 13 + (input.month! - 1) + amount;
  const year = Math.floor(index / 13);
  const month = ((index % 13) + 13) % 13 + 1;
  assertYear(year);
  return { year, month, day: input.day, special: null };
}

export function subtractIFCMonths(input: IFCDate, amount: number): IFCDate {
  assertInteger(amount, "Month amount");
  return addIFCMonths(input, -amount);
}

export function addIFCYears(input: IFCDate, amount: number): IFCDate {
  assertValidIFCDate(input);
  assertInteger(amount, "Year amount");
  const year = input.year + amount;
  assertYear(year);
  if (input.special === "leap-day" && !isLeapYear(year)) {
    throw new RangeError("Leap Day does not exist in the resulting year");
  }
  return { ...input, year };
}

export function subtractIFCYears(input: IFCDate, amount: number): IFCDate {
  assertInteger(amount, "Year amount");
  return addIFCYears(input, -amount);
}

export function differenceInDays(left: IFCDate, right: IFCDate): number {
  return Math.round((timestamp(left) - timestamp(right)) / DAY_MS);
}

export function compareIFCDates(left: IFCDate, right: IFCDate): -1 | 0 | 1 {
  const difference = timestamp(left) - timestamp(right);
  return difference === 0 ? 0 : difference < 0 ? -1 : 1;
}

export const isBeforeIFC = (left: IFCDate, right: IFCDate): boolean =>
  compareIFCDates(left, right) < 0;
export const isAfterIFC = (left: IFCDate, right: IFCDate): boolean =>
  compareIFCDates(left, right) > 0;
export const isSameIFCDate = (left: IFCDate, right: IFCDate): boolean =>
  compareIFCDates(left, right) === 0;

function timestamp(input: IFCDate): number {
  assertValidIFCDate(input);
  const date = ifcToGregorian(input);
  return utcDate(date.year, date.month, date.day).getTime();
}

function assertInteger(value: number, label: string): void {
  if (!Number.isInteger(value)) throw new RangeError(`${label} must be an integer`);
}

function assertYear(year: number): void {
  if (year < 1 || year > 9999) throw new RangeError("Resulting year must be between 1 and 9999");
}
