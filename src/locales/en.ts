import type { IFCLocale } from "./types.ts";

const en = {
  code: "en",
  months: [
    "January", "February", "March", "April", "May", "June", "Sol",
    "July", "August", "September", "October", "November", "December",
  ],
  monthsShort: [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Sol",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ],
  weekdays: [
    "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
  ],
  weekdaysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  specialDays: {
    leapDay: { long: "Leap Day", short: "LD" },
    yearDay: { long: "Year Day", short: "YD" },
    outsideWeek: "Outside the week",
  },
  formats: {
    short: "{weekdayShort} {monthShort} {day} {year}",
    long: "{weekday} {month} {day}, {year}",
    special: "{special}, {year}",
  },
} as const satisfies IFCLocale;

export default en;
