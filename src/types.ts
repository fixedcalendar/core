import type { IFCLocale } from "./locales/index.ts";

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

export type IFCFormatStyle = "iso" | "short" | "long";

export type IFCFormatOptions = {
  style?: IFCFormatStyle;
  locale?: IFCLocale;
};

export type IFCMonth = {
  year: number;
  month: number;
  name: string;
  days: readonly IFCDate[];
  weeks: readonly (readonly IFCDate[])[];
};

export type IFCYear = {
  year: number;
  leap: boolean;
  months: readonly IFCMonth[];
  intercalaryDays: readonly IFCDate[];
};
