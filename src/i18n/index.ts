import { home as enHome, locale as enLocale } from "./en";
import { home as koHome, locale as koLocale } from "./ko";

export const defaultLocale = koLocale;
export const locales = [koLocale, enLocale] as const;

export type Locale = (typeof locales)[number];

const baseLocaleOptions = [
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

export const localeOptions = baseLocaleOptions;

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

function normalizePathname(pathname: string) {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const pathOnly = path.split(/[?#]/)[0] || "/";

  return pathOnly.endsWith("/") ? pathOnly : `${pathOnly}/`;
}

export function stripLocaleFromPath(pathname: string) {
  const path = normalizePathname(pathname);

  if (path === "/en/") {
    return "/";
  }

  if (path.startsWith("/en/")) {
    return path.replace(/^\/en/, "") || "/";
  }

  return path;
}

export function getLocalizedPath(pathname: string, locale: Locale) {
  const basePath = stripLocaleFromPath(pathname);

  if (locale === defaultLocale) {
    return basePath;
  }

  return basePath === "/" ? "/en/" : `/en${basePath}`;
}

export function getLocaleOptionsForPath(pathname: string) {
  return baseLocaleOptions.map((option) => ({
    ...option,
    path: getLocalizedPath(pathname, option.locale),
  }));
}

export function formatPostCount(locale: Locale, count: number) {
  if (locale === "en") {
    return `${count} ${count === 1 ? "post" : "posts"}`;
  }

  return `${count}개`;
}
