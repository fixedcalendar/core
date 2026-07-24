import assert from "node:assert/strict";
import test from "node:test";
import {
  addIFCDays,
  assertValidIFCDate,
  compareIFCDates,
  differenceInDays,
  es,
  FixedDate,
  formatIFC,
  fromDate,
  fromISOString,
  getIFCDayOfYear,
  getIFCMonth,
  getIFCWeekOfMonth,
  getIFCWeekOfYear,
  getIFCWeekdayIndex,
  getIFCYear,
  isAfterIFC,
  isBeforeIFC,
  isSameIFCDate,
  isValidGregorianDate,
  isValidIFCDate,
  parseIFC,
  subtractIFCDays,
  subtractIFCMonths,
  subtractIFCYears,
  toDate,
  toISOString,
  type IFCDate,
} from "../src/index.ts";

const solOne: IFCDate = { year: 2026, month: 7, day: 1, special: null };
const leapDay: IFCDate = { year: 2024, month: null, day: null, special: "leap-day" };
const yearDay: IFCDate = { year: 2026, month: null, day: null, special: "year-day" };

test("parses and formats canonical IFC strings", () => {
  assert.deepEqual(parseIFC("IFC:2026-07-01"), solOne);
  assert.deepEqual(parseIFC("IFC:2024-06-29"), leapDay);
  assert.deepEqual(parseIFC("IFC:2026-13-29"), yearDay);
  assert.equal(formatIFC(solOne), "IFC:2026-07-01");
  assert.equal(formatIFC(leapDay), "IFC:2024-06-29");
  assert.equal(formatIFC(yearDay), "IFC:2026-13-29");
  assert.throws(() => parseIFC("2026-07-01"), RangeError);
  assert.throws(() => parseIFC("IFC:2025-06-29"), RangeError);
  assert.throws(() => parseIFC("IFC:2026-02-29"), RangeError);
});

test("formats localized human-readable dates", () => {
  assert.equal(formatIFC(solOne, { style: "short" }), "Sun Sol 1 2026");
  assert.equal(formatIFC(solOne, { style: "long" }), "Sunday Sol 1, 2026");
  assert.equal(formatIFC(solOne, { style: "long", locale: es }), "domingo 1 de Sol de 2026");
  assert.equal(formatIFC(leapDay, { style: "short", locale: es }), "DB, 2024");
  assert.equal(formatIFC(yearDay, { style: "long" }), "Year Day, 2026");
});

test("adapts ISO strings and Date objects using UTC by default", () => {
  assert.deepEqual(fromISOString("2026-06-18"), solOne);
  assert.equal(toISOString(solOne), "2026-06-18");
  assert.deepEqual(fromDate(new Date("2026-06-18T23:30:00Z")), solOne);
  assert.equal(toDate(solOne).toISOString(), "2026-06-18T00:00:00.000Z");
  assert.throws(() => fromISOString("06/18/2026"), RangeError);
  assert.throws(() => fromDate(new Date(Number.NaN)), RangeError);
});

test("exposes validation without requiring exceptions", () => {
  assert.equal(isValidGregorianDate({ year: 2024, month: 2, day: 29 }), true);
  assert.equal(isValidGregorianDate({ year: 2025, month: 2, day: 29 }), false);
  assert.equal(isValidIFCDate(solOne), true);
  assert.equal(isValidIFCDate({ ...solOne, day: 29 }), false);
  assert.equal(isValidIFCDate({ year: 2025, month: null, day: null, special: "leap-day" }), false);
  assert.throws(
    () => assertValidIFCDate({ year: 2026, month: 7, day: 1, special: "year-day" }),
    RangeError,
  );
});

test("calculates IFC-derived calendar information", () => {
  assert.equal(getIFCWeekdayIndex(solOne), 0);
  assert.equal(getIFCWeekOfMonth({ ...solOne, day: 21 }), 3);
  assert.equal(getIFCWeekOfYear({ ...solOne, day: 21 }), 27);
  assert.equal(getIFCDayOfYear(solOne), 169);
  assert.equal(getIFCDayOfYear({ ...solOne, year: 2024 }), 170);
  assert.equal(getIFCWeekdayIndex(leapDay), null);
  assert.equal(getIFCWeekOfYear(yearDay), null);
});

test("supports immutable date arithmetic and comparison", () => {
  assert.deepEqual(addIFCDays({ ...solOne, year: 2024, month: 6, day: 28 }, 1), leapDay);
  assert.deepEqual(addIFCDays(leapDay, 1), { year: 2024, month: 7, day: 1, special: null });
  assert.deepEqual(subtractIFCDays({ year: 2025, month: 1, day: 1, special: null }, 1), {
    year: 2024,
    month: null,
    day: null,
    special: "year-day",
  });
  assert.equal(differenceInDays(solOne, addIFCDays(solOne, -10)), 10);
  assert.equal(compareIFCDates(solOne, solOne), 0);
  assert.equal(isBeforeIFC(solOne, addIFCDays(solOne, 1)), true);
  assert.equal(isAfterIFC(solOne, addIFCDays(solOne, -1)), true);
  assert.equal(isSameIFCDate(solOne, { ...solOne }), true);
});

test("adds and subtracts IFC months and years", () => {
  assert.deepEqual(subtractIFCMonths(solOne, 7), {
    year: 2025, month: 13, day: 1, special: null,
  });
  assert.deepEqual(subtractIFCYears(solOne, 2), { ...solOne, year: 2024 });
  assert.throws(() => subtractIFCMonths(leapDay, 1), RangeError);
  assert.throws(() => subtractIFCYears(leapDay, 1), RangeError);
});

test("provides a Date-like FixedDate API", () => {
  const date = new FixedDate("IFC:2026-07-01");
  assert.equal(date.getFullYear(), 2026);
  assert.equal(date.getMonth(), 6);
  assert.equal(date.getDate(), 1);
  assert.equal(date.getDay(), 0);
  assert.equal(date.toISOString(), "2026-06-18");
  assert.equal(date.addDays(7).toIFCString(), "IFC:2026-07-08");
  assert.equal(date.subtractMonths(1).toIFCString(), "IFC:2026-06-01");
  assert.equal(date.addYears(1).toIFCString(), "IFC:2027-07-01");
  assert.equal(date.differenceInDays("IFC:2026-06-28"), 1);
  assert.equal(date.differenceInMilliseconds("IFC:2026-06-28"), 86_400_000);
  assert.equal(date.toIFCString(), "IFC:2026-07-01");
  assert.equal(new FixedDate(leapDay).getDay(), null);
  assert.equal(JSON.stringify(date), '"IFC:2026-07-01"');

  date.setDate(8);
  assert.equal(date.toIFCString(), "IFC:2026-07-08");
  date.setMonth(7);
  assert.equal(date.toIFCString(), "IFC:2026-08-08");
  date.setFullYear(2027);
  assert.equal(date.toIFCString(), "IFC:2027-08-08");
});

test("generates month and year structures for visualizations", () => {
  const month = getIFCMonth(2026, 7, es);
  assert.equal(month.name, "Sol");
  assert.equal(month.days.length, 28);
  assert.equal(month.weeks.length, 4);
  assert.equal(month.weeks.every((week) => week.length === 7), true);
  const commonYear = getIFCYear(2026);
  const leapYear = getIFCYear(2024);
  assert.equal(commonYear.months.length, 13);
  assert.deepEqual(commonYear.intercalaryDays.map((day) => day.special), ["year-day"]);
  assert.deepEqual(leapYear.intercalaryDays.map((day) => day.special), ["leap-day", "year-day"]);
});

test("round-trips parsing, formatting, adapters, and arithmetic across 1900-2200", () => {
  for (let year = 1900; year <= 2200; year += 1) {
    const total = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 366 : 365;
    for (let ordinal = 1; ordinal <= total; ordinal += 1) {
      const source = new Date(Date.UTC(year, 0, ordinal));
      const fixed = fromDate(source);
      assert.deepEqual(parseIFC(formatIFC(fixed)), fixed);
      assert.equal(toISOString(fixed), source.toISOString().slice(0, 10));
      assert.deepEqual(addIFCDays(fixed, 0), fixed);
    }
  }
});
