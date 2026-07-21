import assert from "node:assert/strict";
import test from "node:test";
import {
  gregorianToIFC,
  ifcToGregorian,
  ifcWeekday,
  isLeapYear,
} from "../src/index.ts";

function roundTrip(year: number, month: number, day: number): void {
  const fixed = gregorianToIFC(year, month, day);
  assert.deepEqual(ifcToGregorian(fixed), { year, month, day });
}

test("converts a normal Gregorian date", () => {
  assert.deepEqual(gregorianToIFC(2026, 7, 19), {
    year: 2026,
    month: 8,
    day: 4,
    special: null,
  });
});

test("uses Gregorian leap-year rules", () => {
  assert.equal(isLeapYear(2000), true);
  assert.equal(isLeapYear(1900), false);
  assert.equal(isLeapYear(2024), true);
});

test("converts intercalary days", () => {
  assert.deepEqual(gregorianToIFC(2024, 6, 17), {
    year: 2024,
    month: null,
    day: null,
    special: "leap-day",
  });
  assert.deepEqual(gregorianToIFC(2024, 12, 31), {
    year: 2024,
    month: null,
    day: null,
    special: "year-day",
  });
});

test("returns fixed weekdays", () => {
  assert.equal(ifcWeekday(1, null), "Sunday");
  assert.equal(ifcWeekday(1, null, "en"), "Sunday");
  assert.equal(ifcWeekday(28, null, "es"), "sábado");
  assert.equal(ifcWeekday(null, "year-day", "en"), "Outside the week");
});

test("rejects invalid input", () => {
  assert.throws(() => gregorianToIFC(2026, 2, 29), RangeError);
  assert.throws(() => gregorianToIFC(2026, 13, 1), RangeError);
  assert.throws(
    () => ifcToGregorian({ year: 2026, month: 14, day: 1, special: null }),
    RangeError,
  );
  assert.throws(
    () => ifcToGregorian({ year: 2025, month: null, day: null, special: "leap-day" }),
    RangeError,
  );
});

test("round-trips every day from 1900 through 2200", () => {
  for (let year = 1900; year <= 2200; year += 1) {
    const total = isLeapYear(year) ? 366 : 365;
    for (let dayOfYear = 1; dayOfYear <= total; dayOfYear += 1) {
      const date = new Date(Date.UTC(year, 0, dayOfYear));
      roundTrip(year, date.getUTCMonth() + 1, date.getUTCDate());
    }
  }
});
