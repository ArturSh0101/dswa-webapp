"use client";
/* eslint-disable @next/next/no-img-element -- images are pre-sized WebP with srcset/lazy loading (and an art-directed <picture> in the hero), so next/image is not needed here */

import React, {useEffect, useRef, useState} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {company} from "@/content/site";
import {href, Locale, localeNames, locales} from "@/i18n/config";
import type {Dictionary} from "@/i18n";
import {ArrowRight} from "./Icons";

type Props = { lang: Locale; t: Dictionary["nav"]; book: string };

/** Same page in another language: /hy/services -> /ru/services */
const swapLocale = (pathname: string, next: Locale) => {
    const parts = pathname.split("/");
    parts[1] = next;
    return parts.join("/") || `/${next}`;
};

const LanguageSwitcher = ({lang, label}: { lang: Locale; label: string }) => {
    const pathname = usePathname() || `/${lang}`;
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const close = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        document.addEventListener("mousedown", close);
        document.addEventListener("keydown", esc);
        return () => {
            document.removeEventListener("mousedown", close);
            document.removeEventListener("keydown", esc);
        };
    }, []);

    const remember = (l: Locale) => {
        document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`;
    };

    return (
        <div className={`lang${open ? " is-open" : ""}`} ref={ref}>
            <button className="lang-btn" aria-haspopup="true" aria-expanded={open} aria-label={label}
                    onClick={() => setOpen((v) => !v)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7"/>
                    <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"
                          stroke="currentColor" strokeWidth="1.7"/>
                </svg>
                {localeNames[lang].short}
                <svg className="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
            </button>
            <ul className="lang-menu" role="menu">
                {locales.map((l) => (
                    <li key={l} role="none">
                        <Link role="menuitem" href={swapLocale(pathname, l)} hrefLang={l} lang={l}
                              aria-current={l === lang ? "true" : undefined}
                              onClick={() => {
                                  remember(l);
                                  setOpen(false);
                              }}>
                            <span>{localeNames[l].name}</span>
                            <small>{localeNames[l].short}</small>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const Header: React.FC<Props> = ({lang, t, book}) => {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    const nav = [
        {label: t.services, href: href(lang, "/services")},
        {label: t.work, href: href(lang, "/work")},
        {label: t.process, href: href(lang, "/#process")},
        {label: t.about, href: href(lang, "/about")},
    ];

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, {passive: true});
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => setOpen(false), [pathname]);

    useEffect(() => {
        document.body.classList.toggle("menu-open", open);
        document.body.style.overflow = open ? "hidden" : "";
    }, [open]);

    return (
        <>
        <header className={`header${scrolled || open ? " is-scrolled" : ""}`}>
            <div className="header-inner">
                <Link href={href(lang, "/")} className="logo" aria-label={company.name}>
                    <img src="/images/logo-diginnovain.svg" alt={company.name} width={138} height={26}/>
                </Link>

                <nav className="nav" aria-label="Main">
                    {nav.map((item) => (
                        <Link key={item.href} href={item.href}
                              aria-current={pathname === item.href ? "page" : undefined}>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="header-actions">
                    <LanguageSwitcher lang={lang} label={t.language}/>
                    <a href={href(lang, "/contact#book")} className="header-book" data-book>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8"/>
                            <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                        </svg>
                        {book}
                    </a>
                    <Link href={href(lang, "/contact")} className="btn btn-primary btn-sm header-cta magnetic">
                        {t.cta} <ArrowRight size={16}/>
                    </Link>
                    <button className="menu-toggle" aria-label={open ? t.closeMenu : t.openMenu}
                            aria-expanded={open} onClick={() => setOpen((v) => !v)}>
                        <span/>
                        <span/>
                    </button>
                </div>
            </div>
        </header>

        {/* Outside <header>: a blurred header would otherwise trap this fixed overlay inside its own box. */}
        <div className="mobile-menu" aria-hidden={!open}>
                {nav.map((item, i) => (
                    <Link key={item.href} href={item.href} className="mobile-link" tabIndex={open ? 0 : -1}
                          style={{transitionDelay: open ? `${0.05 + i * 0.05}s` : "0s"}}>
                        {item.label}
                    </Link>
                ))}
                <div className="mobile-actions">
                    <a href={href(lang, "/contact#book")} className="btn btn-ghost" data-book tabIndex={open ? 0 : -1}
                       onClick={() => setOpen(false)}>
                        {book}
                    </a>
                    <Link href={href(lang, "/contact")} className="btn btn-primary" tabIndex={open ? 0 : -1}>
                        {t.startProject} <ArrowRight/>
                    </Link>
                </div>
        </div>
        </>
    );
};

export default Header;
