import { en } from "@/content/en";
import { ar } from "@/content/ar";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export type Dict = typeof en;

const dictionaries: Record<Locale, Dict> = { en, ar };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDict(lang: string): Dict {
  return dictionaries[isLocale(lang) ? lang : "en"];
}

export function dirOf(lang: string) {
  return lang === "ar" ? "rtl" : "ltr";
}

/** Prefix an internal path with the active locale: href("ar", "/services") -> "/ar/services/" */
export function href(lang: string, path = "/") {
  const clean = path === "/" ? "" : path.replace(/^\/|\/$/g, "");
  return `/${lang}/${clean ? clean + "/" : ""}`;
}
