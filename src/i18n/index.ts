import { home as enHome, locale as enLocale } from "./en";
import { home as koHome, locale as koLocale } from "./ko";

export const defaultLocale = koLocale;
export const locales = [koLocale, enLocale] as const;

export type Locale = (typeof locales)[number];

export const localeOptions = [
  {
    locale: koLocale,
    label: "한국어",
    shortLabel: "KO",
    path: "/",
  },
  {
    locale: enLocale,
    label: "English",
    shortLabel: "EN",
    path: "/en/",
  },
] as const;

export const homeByLocale = {
  [koLocale]: koHome,
  [enLocale]: enHome,
} as const;

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

export function getHomeCopy(locale: Locale) {
  return homeByLocale[locale];
}
