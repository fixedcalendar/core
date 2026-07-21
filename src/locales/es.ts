import type { IFCLocale } from "./types.ts";

const es = {
  code: "es",
  months: [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Sol",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
  ],
  weekdays: [
    "domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado",
  ],
  specialDays: {
    leapDay: "Día bisiesto",
    yearDay: "Día del año",
    outsideWeek: "Fuera de la semana",
  },
} as const satisfies IFCLocale;

export default es;
