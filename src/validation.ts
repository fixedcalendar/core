import { assertYear, utcDate } from "./internal.ts";
import type { GregorianDate, IFCDate } from "./types.ts";

export function assertValidGregorianDate(input: GregorianDate): void {
  const { year, month, day } = input;
  assertYear(year);
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new RangeError("Month must be an integer between 1 and 12");
  }
  if (!Number.isInteger(day) || day < 1 || day > 31) {
    throw new RangeError("Day must be a valid day of the month");
  }
  const date = utcDate(year, month, day);
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() + 1 !== month ||
    date.getUTCDate() !== day
  ) {
    throw new RangeError("Invalid Gregorian date");
  }
}

export function isValidGregorianDate(input: GregorianDate): boolean {
  try {
    assertValidGregorianDate(input);
    return true;
  } catch {
    return false;
  }
}

export function assertValidIFCDate(input: IFCDate): void {
  assertYear(input.year);
  if (input.special === "leap-day") {
    if (!isGregorianLeapYear(input.year)) {
      throw new RangeError("Leap Day only exists in leap years");
    }
    if (input.month !== null || input.day !== null) {
      throw new RangeError("Special IFC dates cannot include month or day");
    }
    return;
  }
  if (input.special === "year-day") {
    if (input.month !== null || input.day !== null) {
      throw new RangeError("Special IFC dates cannot include month or day");
    }
    return;
  }
  if (input.special !== null) throw new RangeError("Invalid IFC special day");
  if (
    !Number.isInteger(input.month) ||
    input.month === null ||
    input.month < 1 ||
    input.month > 13 ||
    !Number.isInteger(input.day) ||
    input.day === null ||
    input.day < 1 ||
    input.day > 28
  ) {
    throw new RangeError("Invalid IFC date");
  }
}

export function isValidIFCDate(input: IFCDate): boolean {
  try {
    assertValidIFCDate(input);
    return true;
  } catch {
    return false;
  }
}

function isGregorianLeapYear(year: number): boolean {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}
