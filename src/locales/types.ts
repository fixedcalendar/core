export type IFCLocale = {
  code: string;
  months: readonly [
    string, string, string, string, string, string, string,
    string, string, string, string, string, string,
  ];
  monthsShort: readonly [
    string, string, string, string, string, string, string,
    string, string, string, string, string, string,
  ];
  weekdays: readonly [string, string, string, string, string, string, string];
  weekdaysShort: readonly [string, string, string, string, string, string, string];
  specialDays: {
    leapDay: { long: string; short: string };
    yearDay: { long: string; short: string };
    outsideWeek: string;
  };
  formats: {
    short: string;
    long: string;
    special: string;
  };
};
