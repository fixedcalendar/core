import assert from "node:assert/strict";
import test from "node:test";
import {
  gregorianToIFC,
  ifcToGregorian,
  ifcWeekday,
  isLeapYear,
  getLocale,
  en,
  es,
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
  assert.equal(ifcWeekday(1, null, en), "Sunday");
  assert.equal(ifcWeekday(28, null, es), "sábado");
  assert.equal(ifcWeekday(null, "year-day", en), "Outside the week");
  assert.equal(getLocale().months[0], "January");
  assert.equal(getLocale("es").specialDays.yearDay.long, "Día del año");
  assert.equal(ifcWeekday(2, null, {
    code: "test",
    months: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13"],
    monthsShort: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13"],
    weekdays: ["d1", "d2", "d3", "d4", "d5", "d6", "d7"],
    weekdaysShort: ["1", "2", "3", "4", "5", "6", "7"],
    specialDays: {
      leapDay: { long: "leap", short: "l" },
      yearDay: { long: "year", short: "y" },
      outsideWeek: "outside",
    },
    formats: { short: "{day}", long: "{day}", special: "{special}" },
  }), "d2");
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
