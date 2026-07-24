# API reference

This document lists every public export from `@fixedcalendar/core`.

## Date types

```ts
type IFCSpecialDay = "leap-day" | "year-day";

type IFCDate = {
  year: number;
  month: number | null;
  day: number | null;
  special: IFCSpecialDay | null;
};

type GregorianDate = {
  year: number;
  month: number;
  day: number;
};
```

Regular IFC dates use months `1-13` and days `1-28`. Intercalary dates use
`month: null`, `day: null`, and an explicit `special` value.

## Conversion

- `gregorianToIFC(year, month, day): IFCDate` converts a Gregorian date.
- `ifcToGregorian(date): GregorianDate` converts an IFC date.
- `isLeapYear(year): boolean` applies Gregorian leap-year rules.

All supported years are in the inclusive range `1-9999`.

## Validation

- `isValidGregorianDate(date): boolean`
- `isValidIFCDate(date): boolean`
- `assertValidGregorianDate(date): void`
- `assertValidIFCDate(date): void`

Assertion functions throw `RangeError` for invalid input.

## Parsing and formatting

- `parseIFC(value): IFCDate` parses canonical `IFC:YYYY-MM-DD` text.
- `formatIFC(date, options?): string` formats canonical or localized text.
- `fromISOString(value): IFCDate` reads a Gregorian `YYYY-MM-DD` string.
- `toISOString(date): string` returns its Gregorian `YYYY-MM-DD` equivalent.
- `fromDate(date, options?): IFCDate` converts a JavaScript `Date`.
- `toDate(date, options?): Date` returns a JavaScript `Date` at midnight.

Date adapters default to UTC. Set `timeZone: "local"` when local calendar
fields are required. `formatIFC` accepts `style: "iso" | "short" | "long"`
and an optional `IFCLocale`.

## Arithmetic and comparison

- `addIFCDays(date, amount): IFCDate`
- `subtractIFCDays(date, amount): IFCDate`
- `addIFCMonths(date, amount): IFCDate`
- `subtractIFCMonths(date, amount): IFCDate`
- `addIFCYears(date, amount): IFCDate`
- `subtractIFCYears(date, amount): IFCDate`
- `differenceInDays(left, right): number`
- `compareIFCDates(left, right): -1 | 0 | 1`
- `isBeforeIFC(left, right): boolean`
- `isAfterIFC(left, right): boolean`
- `isSameIFCDate(left, right): boolean`

Amounts must be integers. Operations are immutable. Intercalary days can be
shifted by days, but not by months. Moving Leap Day to a common year throws a
`RangeError`. Differences are signed: a positive result means `left` occurs
after `right`.

## `FixedDate`

`FixedDate` accepts no argument (now), a JavaScript `Date`, timestamp, IFC or
Gregorian ISO string, an `IFCDate`, or another `FixedDate`.

### Static methods

- `FixedDate.now(): number`
- `FixedDate.parse(value): number`
- `FixedDate.from(input): FixedDate`

### Getters

- `getFullYear(): number`
- `getMonth(): number` returns a zero-based IFC month (`0-12`).
- `getDate(): number` returns `29` for intercalary days.
- `getDay(): number | null` returns `0-6`, or `null` outside the weekly cycle.
- `getSpecialDay(): IFCSpecialDay | null`
- `getTime(): number`

### Setters

- `setFullYear(year): number`
- `setMonth(month): number`
- `setDate(day): number`

Setters mutate the instance and return its Gregorian timestamp, matching the
shape of JavaScript `Date` setters.

### Arithmetic

- `addDays(amount): FixedDate`
- `subtractDays(amount): FixedDate`
- `addMonths(amount): FixedDate`
- `subtractMonths(amount): FixedDate`
- `addYears(amount): FixedDate`
- `subtractYears(amount): FixedDate`
- `differenceInDays(other): number`
- `differenceInMilliseconds(other): number`

Arithmetic methods return new instances and do not mutate the original.

### Serialization and conversion

- `toIFC(): IFCDate`
- `toIFCString(): string`
- `toISOString(): string`
- `toDate(): Date`
- `toString(options?): string`
- `toJSON(): string`
- `valueOf(): number`

## Derived calendar information

- `getIFCWeekdayIndex(date): number | null`
- `ifcWeekday(day, special, locale?): string`
- `getIFCDayOfYear(date): number`
- `getIFCWeekOfMonth(date): number | null`
- `getIFCWeekOfYear(date): number | null`
- `isIFCLeapDay(date): boolean`
- `isIFCYearDay(date): boolean`

Week and weekday functions return `null` for intercalary days.

## Calendar structures

- `getIFCMonth(year, month, locale?): IFCMonth`
- `getIFCYear(year, locale?): IFCYear`

`IFCMonth` contains 28 dates grouped into four weeks. `IFCYear` contains all 13
months plus its intercalary days.

## Locales

- `en` and `es` are the bundled locale objects.
- `locales` maps supported locale codes to locale objects.
- `getLocale(code): IFCLocale` returns a bundled locale.
- `SupportedLocale` is the bundled locale-code type.
- `IFCLocale` is the interface for custom locales.

## Other exported types

- `IFCFormatStyle`
- `IFCFormatOptions`
- `IFCMonth`
- `IFCYear`
- `FixedDateInput`
