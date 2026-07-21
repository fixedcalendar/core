import type { IFCLocale } from "./types.ts";

const es = {
  code: "es",
  months: [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Sol",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
  ],
  monthsShort: [
    "ene", "feb", "mar", "abr", "may", "jun", "Sol",
    "jul", "ago", "sept", "oct", "nov", "dic",
  ],
  weekdays: [
    "domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado",
  ],
  weekdaysShort: ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"],
  specialDays: {
    leapDay: { long: "Día bisiesto", short: "DB" },
    yearDay: { long: "Día del año", short: "DA" },
    outsideWeek: "Fuera de la semana",
  },
  formats: {
    short: "{weekdayShort} {day} {monthShort} {year}",
    long: "{weekday} {day} de {month} de {year}",
    special: "{special}, {year}",
  },
} as const satisfies IFCLocale;

export default es;
