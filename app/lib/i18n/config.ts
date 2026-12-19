export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** Cookie that remembers the visitor's language (read by proxy.ts). */
export const LOCALE_COOKIE = 'NEXT_LOCALE';

export function isLocale(value: string): value is Locale {
    return (locales as readonly string[]).includes(value);
}

/**
 * Public URL for a path in a language. English is unprefixed (`/about`),
 * Spanish is prefixed (`/es/about`). `path` must start with "/".
 */
export function localizedHref(lang: Locale, path: string): string {
    if (lang === defaultLocale) return path;
    return path === '/' ? `/${lang}` : `/${lang}${path}`;
}

/**
 * URL used by the language switcher. It always carries the prefix (`/en/...` or `/es/...`)
 * so proxy.ts can store the choice in the cookie; /en/... then redirects to the unprefixed URL.
 */
export function switchLanguageHref(lang: Locale, path: string): string {
    return path === '/' ? `/${lang}` : `/${lang}${path}`;
}

/** Strips a leading locale prefix from a browser pathname: `/es/about` → `/about`. */
export function stripLocale(pathname: string): string {
    const match = pathname.match(/^\/(en|es)(?=\/|$)/);
    if (!match) return pathname || '/';
    return pathname.slice(match[0].length) || '/';
}
