import { gregorianToIFC, ifcToGregorian } from "./conversion.ts";
import { getIFCWeekdayIndex } from "./derived.ts";
import { pad2, pad4, utcDate } from "./internal.ts";
import { en } from "./locales/index.ts";
import type { IFCDate, IFCFormatOptions } from "./types.ts";
import { assertValidGregorianDate, assertValidIFCDate } from "./validation.ts";

export function parseIFC(value: string): IFCDate {
  const match = /^IFC:(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw new RangeError("IFC date must use IFC:YYYY-MM-DD format");
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (day === 29 && month === 6) {
    const result: IFCDate = { year, month: null, day: null, special: "leap-day" };
    assertValidIFCDate(result);
    return result;
  }
  if (day === 29 && month === 13) {
    const result: IFCDate = { year, month: null, day: null, special: "year-day" };
    assertValidIFCDate(result);
    return result;
  }
  const result: IFCDate = { year, month, day, special: null };
  assertValidIFCDate(result);
  return result;
}

export function formatIFC(input: IFCDate, options: IFCFormatOptions = {}): string {
  assertValidIFCDate(input);
  const style = options.style ?? "iso";
  const locale = options.locale ?? en;
  if (style === "iso") {
    const month = input.special === "leap-day" ? 6 : input.special === "year-day" ? 13 : input.month!;
    const day = input.special ? 29 : input.day!;
    return `IFC:${pad4(input.year)}-${pad2(month)}-${pad2(day)}`;
  }
  const special = input.special
    ? input.special === "leap-day"
      ? locale.specialDays.leapDay
      : locale.specialDays.yearDay
    : null;
  if (special) {
    return fill(locale.formats.special, {
      special: style === "short" ? special.short : special.long,
      year: String(input.year),
    });
  }
  const weekdayIndex = getIFCWeekdayIndex(input)!;
  return fill(locale.formats[style], {
    weekday: locale.weekdays[weekdayIndex],
    weekdayShort: locale.weekdaysShort[weekdayIndex],
    month: locale.months[input.month! - 1],
    monthShort: locale.monthsShort[input.month! - 1],
    day: String(input.day),
    year: String(input.year),
  });
}

export function fromISOString(value: string): IFCDate {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw new RangeError("Gregorian date must use YYYY-MM-DD format");
  return gregorianToIFC(Number(match[1]), Number(match[2]), Number(match[3]));
}

export function toISOString(input: IFCDate): string {
  const date = ifcToGregorian(input);
  return `${pad4(date.year)}-${pad2(date.month)}-${pad2(date.day)}`;
}

export function fromDate(date: Date, options: { timeZone?: "utc" | "local" } = {}): IFCDate {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) throw new RangeError("Invalid Date");
  const utc = (options.timeZone ?? "utc") === "utc";
  return gregorianToIFC(
    utc ? date.getUTCFullYear() : date.getFullYear(),
    (utc ? date.getUTCMonth() : date.getMonth()) + 1,
    utc ? date.getUTCDate() : date.getDate(),
  );
}

export function toDate(input: IFCDate, options: { timeZone?: "utc" | "local" } = {}): Date {
  const date = ifcToGregorian(input);
  assertValidGregorianDate(date);
  if ((options.timeZone ?? "utc") === "utc") return utcDate(date.year, date.month, date.day);
  const local = new Date(0);
  local.setFullYear(date.year, date.month - 1, date.day);
  local.setHours(0, 0, 0, 0);
  return local;
}

function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? `{${key}}`);
}
