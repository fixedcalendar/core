import en from "./en.ts";
import es from "./es.ts";

export type { IFCLocale } from "./types.ts";
export { en, es };

export const locales = { en, es } as const;
export type SupportedLocale = keyof typeof locales;

export function getLocale(locale: SupportedLocale = "en") {
  return locales[locale];
}
