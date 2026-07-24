import {
  addIFCDays,
  addIFCMonths,
  addIFCYears,
  differenceInDays,
  subtractIFCDays,
  subtractIFCMonths,
  subtractIFCYears,
} from "./arithmetic.ts";
import { getIFCWeekdayIndex } from "./derived.ts";
import { formatIFC, fromDate, parseIFC, toDate, toISOString } from "./format.ts";
import type { IFCDate, IFCFormatOptions, IFCSpecialDay } from "./types.ts";
import { assertValidIFCDate } from "./validation.ts";

export type FixedDateInput = Date | IFCDate | FixedDate | string | number;

/** A Date-like, immutable-friendly wrapper for International Fixed Calendar dates. */
export class FixedDate {
  #value: IFCDate;

  constructor(input: FixedDateInput = new Date()) {
    this.#value = normalize(input);
  }

  static now(): number {
    return Date.now();
  }

  static parse(value: string): number {
    return new FixedDate(value).getTime();
  }

  static from(input: FixedDateInput): FixedDate {
    return new FixedDate(input);
  }

  getFullYear(): number {
    return this.#value.year;
  }

  /** Returns 0-12, matching Date's zero-based month convention. */
  getMonth(): number {
    return encodedMonth(this.#value) - 1;
  }

  /** Returns 1-28 for regular dates and 29 for intercalary days. */
  getDate(): number {
    return this.#value.special ? 29 : this.#value.day!;
  }

  /** Returns 0-6, or null because intercalary days are outside the week. */
  getDay(): number | null {
    return getIFCWeekdayIndex(this.#value);
  }

  getSpecialDay(): IFCSpecialDay | null {
    return this.#value.special;
  }

  getTime(): number {
    return toDate(this.#value).getTime();
  }

  setFullYear(year: number): number {
    this.#value = addIFCYears(this.#value, integer(year, "Year") - this.#value.year);
    return this.getTime();
  }

  setMonth(month: number): number {
    const target = integer(month, "Month");
    if (this.#value.special) {
      throw new RangeError("Cannot set the month of an intercalary day");
    }
    this.#value = addIFCMonths(this.#value, target - this.getMonth());
    return this.getTime();
  }

  setDate(day: number): number {
    this.#value = addIFCDays(this.#value, integer(day, "Date") - this.getDate());
    return this.getTime();
  }

  addDays(amount: number): FixedDate {
    return new FixedDate(addIFCDays(this.#value, amount));
  }

  subtractDays(amount: number): FixedDate {
    return new FixedDate(subtractIFCDays(this.#value, amount));
  }

  addMonths(amount: number): FixedDate {
    return new FixedDate(addIFCMonths(this.#value, amount));
  }

  subtractMonths(amount: number): FixedDate {
    return new FixedDate(subtractIFCMonths(this.#value, amount));
  }

  addYears(amount: number): FixedDate {
    return new FixedDate(addIFCYears(this.#value, amount));
  }

  subtractYears(amount: number): FixedDate {
    return new FixedDate(subtractIFCYears(this.#value, amount));
  }

  differenceInDays(other: FixedDateInput): number {
    return differenceInDays(this.#value, normalize(other));
  }

  differenceInMilliseconds(other: FixedDateInput): number {
    return this.getTime() - new FixedDate(other).getTime();
  }

  toIFC(): IFCDate {
    return { ...this.#value };
  }

  toIFCString(): string {
    return formatIFC(this.#value);
  }

  toISOString(): string {
    return toISOString(this.#value);
  }

  toDate(): Date {
    return toDate(this.#value);
  }

  toString(options: IFCFormatOptions = {}): string {
    return formatIFC(this.#value, options);
  }

  toJSON(): string {
    return this.toIFCString();
  }

  valueOf(): number {
    return this.getTime();
  }
}

function normalize(input: FixedDateInput): IFCDate {
  if (input instanceof FixedDate) return input.toIFC();
  if (input instanceof Date) return fromDate(input);
  if (typeof input === "number") return fromDate(new Date(input));
  if (typeof input === "string") {
    if (input.startsWith("IFC:")) return parseIFC(input);
    const date = new Date(input);
    if (Number.isNaN(date.getTime())) throw new RangeError("Invalid date string");
    return fromDate(date);
  }
  assertValidIFCDate(input);
  return { ...input };
}

function encodedMonth(input: IFCDate): number {
  return input.special === "leap-day" ? 6 : input.special === "year-day" ? 13 : input.month!;
}

function integer(value: number, label: string): number {
  if (!Number.isInteger(value)) throw new RangeError(`${label} must be an integer`);
  return value;
}
