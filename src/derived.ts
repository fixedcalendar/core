import { en, type IFCLocale } from "./locales/index.ts";
import type { IFCDate } from "./types.ts";
import { assertValidIFCDate } from "./validation.ts";
import { isLeapYear } from "./conversion.ts";

export function getIFCWeekdayIndex(input: IFCDate): number | null {
  assertValidIFCDate(input);
  return input.special ? null : (input.day! - 1) % 7;
}

export function ifcWeekday(
  day: number | null,
  special: IFCDate["special"],
  locale: IFCLocale = en,
): string {
  if (special) return locale.specialDays.outsideWeek;
  if (!Number.isInteger(day) || day === null || day < 1 || day > 28) {
    throw new RangeError("Invalid IFC day");
  }
  return locale.weekdays[(day - 1) % 7];
}

export function getIFCDayOfYear(input: IFCDate): number {
  assertValidIFCDate(input);
  if (input.special === "leap-day") return 169;
  if (input.special === "year-day") return isLeapYear(input.year) ? 366 : 365;
  const base = (input.month! - 1) * 28 + input.day!;
  return isLeapYear(input.year) && input.month! > 6 ? base + 1 : base;
}

export function getIFCWeekOfMonth(input: IFCDate): number | null {
  assertValidIFCDate(input);
  return input.special ? null : Math.ceil(input.day! / 7);
}

export function getIFCWeekOfYear(input: IFCDate): number | null {
  assertValidIFCDate(input);
  return input.special
    ? null
    : (input.month! - 1) * 4 + Math.ceil(input.day! / 7);
}

export const isIFCLeapDay = (input: IFCDate): boolean => input.special === "leap-day";
export const isIFCYearDay = (input: IFCDate): boolean => input.special === "year-day";
