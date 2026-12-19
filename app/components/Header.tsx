'use client'

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Locale, localizedHref, stripLocale, switchLanguageHref } from '../lib/i18n/config';
import { Dictionary } from '../lib/i18n/dictionaries';

interface HeaderProps {
    lang: Locale;
    t: Dictionary['nav'];
    films: Array<{ id?: number; slug: string; title: string }>;
}

export default function Header({ lang, t, films }: HeaderProps) {
    const headerRef = useRef<HTMLDivElement>(null);
    const [scrolled, setScrolled] = useState(false);
    const [headerHeight, setHeaderHeight] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);
    const [menuView, setMenuView] = useState<'main' | 'director'>('main');
    // Path without the language prefix, e.g. "/es/about" → "/about".
    const pathname = stripLocale(usePathname());
    const otherLang: Locale = lang === 'en' ? 'es' : 'en';
    // Switch links go through /en|/es so proxy.ts remembers the choice; no prefetch, or hovering would store it.
    const switchHref = switchLanguageHref(otherLang, pathname);

    useEffect(() => {
    const updateHeaderHeight = () => {
      const headerEl = headerRef.current;
      if (!headerEl) return;
      setHeaderHeight(headerEl.offsetHeight);
    };

    updateHeaderHeight();

    window.addEventListener("resize", updateHeaderHeight);

    return () => {
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, []);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > headerHeight);
        };

        window.addEventListener("scroll", handleScroll);

        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
  }, [headerHeight]);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    const closeMenu = () => {
        setMenuOpen(false);
        setMenuView('main');
    };

    return(
        <>
        <header
        ref={headerRef}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
            ${scrolled ? "backdrop-blur-lg shadow-md" : "bg-transparent"}
        `}
        >
            <div className="mx-auto p-6 sm:p-10 flex items-center justify-between">
                <Link href={localizedHref(lang, '/')}>
                    {/* Mobile logo */}
                    <Image
                        className="sm:hidden"
                        src="/Logo_JMV.svg"
                        width={75}
                        height={53}
                        alt={t.logoAlt}
                    />
                    {/* Desktop logo */}
                    <Image
                        className="hidden sm:block"
                        src="/Logo_JMV.svg"
                        width={117}
                        height={81}
                        alt={t.logoAlt}
                    />
                </Link>

                {/* Hamburger / Close toggle (mobile only) */}
                <button
                    onClick={() => menuOpen ? closeMenu() : setMenuOpen(true)}
                    aria-label={menuOpen ? t.closeMenu : t.openMenu}
                    aria-expanded={menuOpen}
                    className="sm:hidden relative w-10 h-10 flex-shrink-0"
                >
                    {/* Hamburger (3 bars) */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none"
                        className={`transition-opacity duration-200 ${menuOpen ? 'opacity-0' : 'opacity-100'}`}
                    >
                        <rect width="40" height="7" rx="1" fill="white"/>
                        <rect y="32" width="40" height="7" rx="1" fill="white"/>
                        <rect y="16" width="40" height="7" rx="1" fill="white"/>
                    </svg>
                    {/* X / close */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none"
                        className={`absolute inset-0 transition-opacity duration-200 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
                    >
                        <rect x="7" y="2.1127" width="44" height="7" rx="1" transform="rotate(45 7 2.1127)" fill="white"/>
                        <rect x="2" y="33.1127" width="44" height="7" rx="1" transform="rotate(-45 2 33.1127)" fill="white"/>
                    </svg>
                </button>

                {/* Desktop nav (hidden on mobile) */}
                <nav aria-label={t.main} className="hidden sm:block">
                    <ul className="text-right">
                        <li>
                            <Link
                                href={localizedHref(lang, '/')}
                                className={`text-[15px] ${
                                    pathname === "/" || pathname.startsWith("/director/")
                                    ? 'font-mono underline'
                                    : 'font-medium'
                                }`}
                            >
                                {t.director}
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={localizedHref(lang, '/producer')}
                                className={`text-[15px] ${pathname === '/producer' ? 'font-mono underline' : 'font-medium'}`}
                            >
                                {t.producer}
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={localizedHref(lang, '/about')}
                                className={`text-[15px] ${pathname === '/about' ? 'font-mono underline' : 'font-medium'}`}
                            >
                                {t.about}
                            </Link>
                        </li>
                        <li>
                            <span className="text-[15px] font-light italic">
                                {lang === 'en'
                                    ? <span aria-current="true">{t.eng}</span>
                                    : <Link href={switchHref} prefetch={false} hrefLang="en" lang="en" className="hover:underline">{t.eng}</Link>}
                                {' · '}
                                {lang === 'es'
                                    ? <span aria-current="true">{t.esp}</span>
                                    : <Link href={switchHref} prefetch={false} hrefLang="es" lang="es" className="hover:underline">{t.esp}</Link>}
                            </span>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>

        {/* Mobile menu overlay */}
        <AnimatePresence>
            {menuOpen && (
                <motion.div
                    aria-hidden={false}
                    className="fixed inset-0 z-40 sm:hidden backdrop-blur-[30px] bg-white/1 flex items-center justify-center overflow-y-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <nav aria-label={t.mobile} className="relative w-full text-center text-white">

                        <AnimatePresence mode="wait">
                            {menuView === 'main' ? (
                                <motion.ul
                                    key="main"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {/* ── VIEW 1: Main menu ─────────────────────────────── */}
                                    <li>
                                        <button
                                            onClick={() => setMenuView('director')}
                                            className={`w-full text-[26px] leading-10 tracking-[0.65px] font-mono lowercase
                                                ${pathname === '/' || pathname.startsWith('/director/') ? 'underline' : ''}`}
                                        >
                                            {t.director}
                                        </button>
                                    </li>
                                    <li>
                                        <Link
                                            href={localizedHref(lang, '/producer')}
                                            onClick={closeMenu}
                                            className={`block text-[26px] leading-10 tracking-[0.65px] font-sans font-light lowercase
                                                ${pathname === '/producer' ? 'underline' : ''}`}
                                        >
                                            {t.producer}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={localizedHref(lang, '/about')}
                                            onClick={closeMenu}
                                            className={`block text-[26px] leading-10 tracking-[0.65px] font-sans font-light lowercase
                                                ${pathname === '/about' ? 'underline' : ''}`}
                                        >
                                            {t.about}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={switchHref}
                                            prefetch={false}
                                            hrefLang={otherLang}
                                            lang={otherLang}
                                            onClick={closeMenu}
                                            className="block text-[26px] leading-10 tracking-[0.65px] font-sans font-light italic"
                                        >
                                            {t.switchTo}
                                        </Link>
                                    </li>
                                </motion.ul>
                            ) : (
                                <motion.ul
                                    key="director"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {/* ── VIEW 2: Director submenu ──────────────────────── */}
                                    <li>
                                        <button
                                            onClick={() => setMenuView('main')}
                                            aria-label={t.backToMenu}
                                            className="w-full text-[26px] leading-10 tracking-[0.65px] font-mono lowercase mb-2"
                                        >
                                            {t.director}
                                        </button>
                                    </li>
                                    {films.map(p => (
                                        <li key={p.id}>
                                            <Link
                                                href={localizedHref(lang, `/director/${p.slug}`)}
                                                onClick={closeMenu}
                                                className="block text-[26px] leading-10 tracking-[0.65px] font-mono lowercase"
                                            >
                                                {p.title}
                                            </Link>
                                        </li>
                                    ))}
                                </motion.ul>
                            )}
                        </AnimatePresence>

                    </nav>
                </motion.div>
            )}
        </AnimatePresence>
        </>
    )
};

/**
 * 
 * 
 * import Image from "next/image";
 
 export default function UnderConstruction() {
   return (
     <>
 
           <div className="relative min-h-screen">
             <div
               className="
                 absolute inset-0 
                 -z-10
                 bg-cover bg-center bg-no-repeat
               "
               style={{
                 backgroundImage: "url('/Fondo_WAQB.jpg')",
               }}
             />
                 <div className="flex justify-start items-center p-8 md:p-20 h-screen">
                     <Image
                         src="/Logo_JMV.svg"
                         width={117}
                         height={65}
                         alt="Logo"
                     />
                     <p className="pl-10 italic">website under construction</p>
                 </div>
             </div>
     </>
 )
 }
 */