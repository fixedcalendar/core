# @fixedcalendar/core

Utilities for converting dates between the Gregorian calendar and the
International Fixed Calendar. The package has no runtime dependencies and
works in browsers and Node.js.

## Install

```bash
npm install @fixedcalendar/core
```

## Usage

```ts
import { gregorianToIFC, ifcToGregorian } from "@fixedcalendar/core";

gregorianToIFC(2026, 7, 19);
// { year: 2026, month: 8, day: 4, special: null }

ifcToGregorian({ year: 2026, month: 8, day: 4, special: null });
// { year: 2026, month: 7, day: 19 }
```

The package also exports locale modules for month names, special days, and IFC
weekday names. English is the default and Spanish is included:

```ts
import { es, getLocale, ifcWeekday } from "@fixedcalendar/core";

getLocale().months[0]; // "January"
ifcWeekday(2, null, es); // "lunes"
```

Applications can provide their own object matching `IFCLocale`, so adding a
language does not require changing the calendar algorithms. Locale-aware
functions accept locale objects rather than language codes, keeping the
calendar engine independent from language discovery and application state.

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

## License

[MIT](LICENSE)
