export const locales = ["en", "hy", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Shown in the language switcher, written in each language itself. */
export const localeNames: Record<Locale, { short: string; name: string }> = {
    en: {short: "EN", name: "English"},
    hy: {short: "ՀՅ", name: "Հայերեն"},
    ru: {short: "RU", name: "Русский"},
};

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).indexOf(value) >= 0;

/** Prefix an internal path with the locale: href("hy", "/services") -> "/hy/services". */
export const href = (lang: Locale, path: string) => {
    if (path === "/" || path === "") return `/${lang}`;
    if (path.startsWith("/#")) return `/${lang}${path.slice(1)}`;
    return `/${lang}${path}`;
};
