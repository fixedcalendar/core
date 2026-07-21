import type { IFCLocale } from "./types.ts";

const en = {
  code: "en",
  months: [
    "January", "February", "March", "April", "May", "June", "Sol",
    "July", "August", "September", "October", "November", "December",
  ],
  weekdays: [
    "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
  ],
  specialDays: {
    leapDay: "Leap Day",
    yearDay: "Year Day",
    outsideWeek: "Outside the week",
  },
} as const satisfies IFCLocale;

export default en;
