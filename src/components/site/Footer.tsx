/* eslint-disable @next/next/no-img-element -- images are pre-sized WebP with srcset/lazy loading (and an art-directed <picture> in the hero), so next/image is not needed here */
import React from "react";
import Link from "next/link";
import {company} from "@/content/site";
import {href, Locale} from "@/i18n/config";
import type {Dictionary} from "@/i18n";
import {ArrowRight} from "./Icons";

const Footer = ({lang, t}: { lang: Locale; t: Dictionary }) => {
    const f = t.footer;
    const year = new Date().getFullYear();
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div>
                        <img src="/images/logo-diginnovain.svg" alt={company.name} width={138} height={26}
                             style={{height: 26, width: "auto"}}/>
                        <p className="footer-pitch">{f.pitch}</p>
                        <Link href={href(lang, "/contact")} className="btn btn-primary magnetic">
                            {t.nav.startProject} <ArrowRight/>
                        </Link>
                    </div>
                    <div>
                        <h4>{f.services}</h4>
                        <ul>
                            {t.services.items.slice(0, 5).map((s) => (
                                <li key={s.id}><Link href={href(lang, `/services/${s.id}`)}>{s.title}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4>{f.company}</h4>
                        <ul>
                            <li><Link href={href(lang, "/about")}>{f.about}</Link></li>
                            <li><Link href={href(lang, "/work")}>{f.work}</Link></li>
                            <li><Link href={href(lang, "/#process")}>{f.how}</Link></li>
                            <li><Link href={href(lang, "/contact")}>{f.contactLink}</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4>{f.contact}</h4>
                        <ul>
                            <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
                            <li className="muted">{company.address}</li>
                            {company.socials.map((s) => (
                                <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
                            ))}
                        </ul>
                    </div>
                </div>

                <p className="footer-wordmark" aria-hidden="true">{company.name.toLowerCase()}</p>

                <div className="footer-bottom">
                    <span>© {year} {company.legalName}. {f.rights}</span>
                    <nav aria-label="Legal">
                        <Link href={href(lang, "/privacy-policy")}>{f.privacy}</Link>
                        <Link href={href(lang, "/terms")}>{f.terms}</Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
