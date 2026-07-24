# @fixedcalendar/core

Typed, dependency-free utilities for the International Fixed Calendar (IFC).
Convert, parse, format, validate, compare, and generate calendar data in
browsers and Node.js.

## Install

```bash
npm install @fixedcalendar/core
```

See the [complete API reference](docs/API.md) for every public function, class,
method, type, error rule, and intercalary-day behavior.

## Convert dates

```ts
import { gregorianToIFC, ifcToGregorian } from "@fixedcalendar/core";

gregorianToIFC(2026, 7, 19);
// { year: 2026, month: 8, day: 4, special: null }

ifcToGregorian({ year: 2026, month: 8, day: 4, special: null });
// { year: 2026, month: 7, day: 19 }
```

## Parse and format

```ts
import { es, formatIFC, parseIFC } from "@fixedcalendar/core";

const date = parseIFC("IFC:2026-07-01");

formatIFC(date);                         // "IFC:2026-07-01"
formatIFC(date, { style: "short" });     // "Sun Sol 1 2026"
formatIFC(date, { style: "long", locale: es });
// "domingo 1 de Sol de 2026"
```

The canonical text representation uses day 29 for intercalary days:

```text
IFC:2024-06-29  Leap Day
IFC:2026-13-29  Year Day
```

Internally, intercalary dates remain explicit typed values with `special` set
and `month`/`day` set to `null`.

## JavaScript Date and ISO adapters

```ts
import { fromDate, fromISOString, toDate, toISOString } from "@fixedcalendar/core";

fromISOString("2026-06-18");
fromDate(new Date("2026-06-18T12:00:00Z"));

toISOString({ year: 2026, month: 7, day: 1, special: null });
// "2026-06-18"

toDate({ year: 2026, month: 7, day: 1, special: null });
// Date at UTC midnight
```

`Date` adapters use UTC by default. Pass `{ timeZone: "local" }` when local
calendar fields are explicitly required.

## Validate

```ts
import { isValidGregorianDate, isValidIFCDate } from "@fixedcalendar/core";

isValidGregorianDate({ year: 2024, month: 2, day: 29 }); // true
isValidIFCDate({ year: 2026, month: 7, day: 29, special: null }); // false
```

Assertion variants `assertValidGregorianDate` and `assertValidIFCDate` throw a
`RangeError` and are useful at API boundaries.

## Calendar information

```ts
import {
  getIFCDayOfYear,
  getIFCWeekOfMonth,
  getIFCWeekOfYear,
  getIFCWeekdayIndex,
} from "@fixedcalendar/core";

getIFCWeekdayIndex({ year: 2026, month: 7, day: 1, special: null }); // 0
getIFCWeekOfMonth({ year: 2026, month: 7, day: 21, special: null }); // 3
getIFCWeekOfYear({ year: 2026, month: 7, day: 21, special: null });  // 27
getIFCDayOfYear({ year: 2026, month: 7, day: 1, special: null });   // 169
```

Intercalary days return `null` for week and weekday values because they sit
outside the weekly cycle.

## Arithmetic and comparison

```ts
import {
  addIFCDays,
  compareIFCDates,
  differenceInDays,
  isBeforeIFC,
  subtractIFCDays,
} from "@fixedcalendar/core";

const next = addIFCDays({ year: 2024, month: 6, day: 28, special: null }, 1);
// { year: 2024, month: null, day: null, special: "leap-day" }

subtractIFCDays(next, 1);
differenceInDays(next, { year: 2024, month: 6, day: 28, special: null }); // 1
compareIFCDates(next, next); // 0
isBeforeIFC(next, addIFCDays(next, 1)); // true
```

All operations are immutable.

## Date-like API

```ts
import { FixedDate } from "@fixedcalendar/core";

const date = new FixedDate("IFC:2026-07-01");
date.getFullYear(); // 2026
date.getMonth();    // 6 (zero-based, like Date)
date.getDate();     // 1
date.getDay();      // 0; null on Leap Day and Year Day

date.addDays(7).toIFCString();       // "IFC:2026-07-08"
date.subtractMonths(1).toIFCString(); // "IFC:2026-06-01"
date.addYears(1).toISOString();       // Gregorian ISO date
date.differenceInDays("IFC:2026-06-28"); // 1
```

`addDays`, `subtractDays`, `addMonths`, `subtractMonths`, `addYears`, and
`subtractYears` return new instances. Their functional equivalents are also
exported as `addIFCDays`, `subtractIFCDays`, `addIFCMonths`,
`subtractIFCMonths`, `addIFCYears`, and `subtractIFCYears`. Month arithmetic is
undefined for intercalary days and moving Leap Day to a common year throws a
`RangeError`.

`differenceInDays(other)` returns signed complete calendar days, while
`differenceInMilliseconds(other)` mirrors subtracting JavaScript `Date`
timestamps. A positive result means the instance occurs after `other`.

## Generate data for calendars and charts

```ts
import { es, getIFCMonth, getIFCYear } from "@fixedcalendar/core";

const sol = getIFCMonth(2026, 7, es);
sol.name;         // "Sol"
sol.days.length;  // 28
sol.weeks.length; // 4

const year = getIFCYear(2026, es);
year.months.length;          // 13
year.intercalaryDays.length; // 1
```

These structures are intentionally presentation-agnostic and form the data
foundation for future `@fixedcalendar/charts` and `@fixedcalendar/react`
packages.

## Locales

English is the default locale and Spanish is included. Locale objects contain
full and abbreviated month and weekday names, special-day labels, and format
patterns.

```ts
import { es, ifcWeekday, type IFCLocale } from "@fixedcalendar/core";

ifcWeekday(2, null, es); // "lunes"
```

Applications can provide their own object matching `IFCLocale`; calendar
algorithms remain independent from language discovery and application state.

## Calendar conventions

Months 1–6 are January–June, month 7 is **Sol**, and months 8–13 are
July–December. Leap Day follows June 28 in Gregorian leap years. Year Day
follows December 28. Both intercalary days sit outside the seven-day week.

## Development

Requires Node.js 22.13 or newer.

```bash
npm install
npm test
npm run build
```

The test suite round-trips every Gregorian date from 1900 through 2200 across
conversion, parsing, formatting, adapters, and arithmetic.

It also consumes the versioned conformance vectors from
[`fixedcalendar/specification`](https://github.com/fixedcalendar/specification).
This keeps the TypeScript implementation aligned with the same language-neutral
contract that future Python, Java, Rust, Swift, and .NET implementations can use.

## License

[MIT](LICENSE)
