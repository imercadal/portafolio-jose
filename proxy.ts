import { NextRequest, NextResponse } from 'next/server';
import { LOCALE_COOKIE, defaultLocale, type Locale } from './app/lib/i18n/config';

const ONE_YEAR = 60 * 60 * 24 * 365;

function withCookie(response: NextResponse, lang: Locale) {
    response.cookies.set(LOCALE_COOKIE, lang, { path: '/', maxAge: ONE_YEAR, sameSite: 'lax' });
    return response;
}

/** True when the browser's Accept-Language ranks Spanish above English. */
function prefersSpanish(request: NextRequest): boolean {
    const header = request.headers.get('accept-language') ?? '';
    const ranked = header
        .split(',')
        .map((part) => {
            const [tag, q] = part.trim().split(';q=');
            return { lang: tag.toLowerCase().split('-')[0], q: q ? Number(q) : 1 };
        })
        .sort((a, b) => b.q - a.q);
    const first = ranked.find((r) => r.lang === 'es' || r.lang === 'en');
    return first?.lang === 'es';
}

/*
 * URLs:  English  /, /producer, /about, /director/[slug]   (served internally from /en/...)
 *        Spanish  /es, /es/producer, ...
 * - /es/...           → served, language remembered as es.
 * - /en/...           → redirected to the unprefixed URL, language remembered as en
 *                       (the language switcher links here so the choice is stored).
 * - unprefixed        → Spanish if remembered as es, or on a first visit from a Spanish browser;
 *                       otherwise English.
 */
export function proxy(request: NextRequest) {
    const { pathname, search } = request.nextUrl;
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;

    if (pathname === '/es' || pathname.startsWith('/es/')) {
        const response = NextResponse.next();
        return saved === 'es' ? response : withCookie(response, 'es');
    }

    if (pathname === '/en' || pathname.startsWith('/en/')) {
        const url = request.nextUrl.clone();
        url.pathname = pathname.slice(3) || '/';
        return withCookie(NextResponse.redirect(url), 'en');
    }

    const wantsSpanish = saved ? saved === 'es' : prefersSpanish(request);
    if (wantsSpanish) {
        const url = request.nextUrl.clone();
        url.pathname = pathname === '/' ? '/es' : `/es${pathname}`;
        return withCookie(NextResponse.redirect(url), 'es');
    }

    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`;
    url.search = search;
    const response = NextResponse.rewrite(url);
    return saved ? response : withCookie(response, 'en');
}

export const config = {
    // Skip Next internals, image optimizer and any file with an extension (images, svg, favicon…).
    matcher: ['/((?!_next/|api/|.*\\..*).*)'],
};
