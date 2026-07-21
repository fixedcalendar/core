import { isLeapYear } from "./conversion.ts";
import { en, type IFCLocale } from "./locales/index.ts";
import type { IFCDate, IFCMonth, IFCYear } from "./types.ts";
import { assertYear } from "./internal.ts";

export function getIFCMonth(
  year: number,
  month: number,
  locale: IFCLocale = en,
): IFCMonth {
  assertYear(year);
  if (!Number.isInteger(month) || month < 1 || month > 13) {
    throw new RangeError("IFC month must be an integer between 1 and 13");
  }
  const days = Array.from({ length: 28 }, (_, index): IFCDate => ({
    year,
    month,
    day: index + 1,
    special: null,
  }));
  return {
    year,
    month,
    name: locale.months[month - 1],
    days,
    weeks: Array.from({ length: 4 }, (_, index) => days.slice(index * 7, index * 7 + 7)),
  };
}

export function getIFCYear(year: number, locale: IFCLocale = en): IFCYear {
  assertYear(year);
  const leap = isLeapYear(year);
  const intercalaryDays: IFCDate[] = [];
  if (leap) {
    intercalaryDays.push({ year, month: null, day: null, special: "leap-day" });
  }
  intercalaryDays.push({ year, month: null, day: null, special: "year-day" });
  return {
    year,
    leap,
    months: Array.from({ length: 13 }, (_, index) => getIFCMonth(year, index + 1, locale)),
    intercalaryDays,
  };
}
