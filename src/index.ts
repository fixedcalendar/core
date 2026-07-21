export const MONTHS_ES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Sol",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
] as const;

export const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June", "Sol",
  "July", "August", "September", "October", "November", "December",
] as const;

export type IFCSpecialDay = "leap-day" | "year-day";

export type IFCDate = {
  year: number;
  month: number | null;
  day: number | null;
  special: IFCSpecialDay | null;
};

export type GregorianDate = {
  year: number;
  month: number;
  day: number;
};

export function isLeapYear(year: number): boolean {
  assertYear(year);
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

export function gregorianToIFC(
  year: number,
  month: number,
  day: number,
): IFCDate {
  assertGregorianDate(year, month, day);

  const dayOfYear = getDayOfYear(year, month, day);
  const leap = isLeapYear(year);

  if (leap && dayOfYear === 169) {
    return { year, month: null, day: null, special: "leap-day" };
  }

  const adjusted = leap && dayOfYear > 169 ? dayOfYear - 1 : dayOfYear;
  if (adjusted === 365) {
    return { year, month: null, day: null, special: "year-day" };
  }

  return {
    year,
    month: Math.floor((adjusted - 1) / 28) + 1,
    day: ((adjusted - 1) % 28) + 1,
    special: null,
  };
}

export function ifcToGregorian(input: IFCDate): GregorianDate {
  assertYear(input.year);
  let dayOfYear: number;

  if (input.special === "leap-day") {
    if (!isLeapYear(input.year)) {
      throw new RangeError("Leap Day only exists in leap years");
    }
    dayOfYear = 169;
  } else if (input.special === "year-day") {
    dayOfYear = isLeapYear(input.year) ? 366 : 365;
  } else {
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

    dayOfYear = (input.month - 1) * 28 + input.day;
    if (isLeapYear(input.year) && dayOfYear >= 169) dayOfYear += 1;
  }

  const date = utcDate(input.year, 1, dayOfYear);
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  };
}

export function ifcWeekday(
  day: number | null,
  special: IFCDate["special"],
  language: "es" | "en" = "en",
): string {
  if (special) {
    return language === "es" ? "Fuera de la semana" : "Outside the week";
  }
  if (!Number.isInteger(day) || day === null || day < 1 || day > 28) {
    throw new RangeError("Invalid IFC day");
  }

  const names = language === "es"
    ? ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]
    : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  return names[(day - 1) % 7];
}

function assertYear(year: number): void {
  if (!Number.isInteger(year) || year < 1 || year > 9999) {
    throw new RangeError("Year must be an integer between 1 and 9999");
  }
}

function assertGregorianDate(year: number, month: number, day: number): void {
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

function getDayOfYear(year: number, month: number, day: number): number {
  return Math.floor(
    (utcDate(year, month, day).getTime() - utcDate(year, 1, 1).getTime()) /
      86_400_000,
  ) + 1;
}

function utcDate(year: number, month: number, day: number): Date {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  date.setUTCHours(0, 0, 0, 0);
  return date;
}
