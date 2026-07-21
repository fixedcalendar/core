export const DAY_MS = 86_400_000;

export function assertYear(year: number): void {
  if (!Number.isInteger(year) || year < 1 || year > 9999) {
    throw new RangeError("Year must be an integer between 1 and 9999");
  }
}

export function utcDate(year: number, month: number, day: number): Date {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  date.setUTCHours(0, 0, 0, 0);
  return date;
}

export function gregorianDayOfYear(year: number, month: number, day: number): number {
  return Math.floor(
    (utcDate(year, month, day).getTime() - utcDate(year, 1, 1).getTime()) / DAY_MS,
  ) + 1;
}

export const pad2 = (value: number): string => String(value).padStart(2, "0");
export const pad4 = (value: number): string => String(value).padStart(4, "0");
