export type IFCLocale = {
  code: string;
  months: readonly [
    string, string, string, string, string, string, string,
    string, string, string, string, string, string,
  ];
  weekdays: readonly [string, string, string, string, string, string, string];
  specialDays: {
    leapDay: string;
    yearDay: string;
    outsideWeek: string;
  };
};
