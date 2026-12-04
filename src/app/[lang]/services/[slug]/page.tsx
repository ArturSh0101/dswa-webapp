import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {Cta, PageHero} from "@/components/site/Sections";
import JsonLd from "@/components/site/JsonLd";
import {ArrowRight, ArrowUpRight} from "@/components/site/Icons";
import {getDictionary} from "@/i18n";
import {href, Locale, locales} from "@/i18n/config";
import {breadcrumbLd, buildMetadata, serviceLd, url} from "@/lib/seo";

type Props = { params: { lang: Locale; slug: string } };

const findService = (lang: Locale, slug: string) =>
    getDictionary(lang).services.items.filter((s) => s.id === slug)[0];

/** Pre-render every service page in every language. */
export function generateStaticParams() {
    const out: { lang: string; slug: string }[] = [];
    locales.forEach((lang) => getDictionary(lang).services.items.forEach((s) => out.push({lang, slug: s.id})));
    return out;
}

export function generateMetadata({params}: Props): Metadata {
    const s = findService(params.lang, params.slug);
    if (!s) return {};
    return buildMetadata({lang: params.lang, path: `/services/${s.id}`, title: s.title, description: s.short});
}

export default function ServicePage({params}: Props) {
    const {lang, slug} = params;
    const t = getDictionary(lang);
    const s = findService(lang, slug);
    if (!s) notFound();
    const sv = t.services;
    const others = sv.items.filter((x) => x.id !== s.id);

    return (
        <>
            <JsonLd data={[
                serviceLd(lang, s),
                breadcrumbLd([
                    {name: "Diginnovain", url: url(lang)},
                    {name: t.pages.services.eyebrow, url: url(lang, "/services")},
                    {name: s.title, url: url(lang, `/services/${s.id}`)},
                ]),
            ]}/>

            <nav className="container crumbs" aria-label="Breadcrumb">
                <Link href={href(lang, "/services")}>← {sv.allServices}</Link>
            </nav>

            <PageHero eyebrow={t.pages.services.eyebrow} a={s.title} b="" lead={s.short}/>

            <section className="section" style={{paddingTop: 0}}>
                <div className="container">
                    <div className="svc-page-grid">
                        <p className="svc-page-intro reveal">{s.description}</p>
                        <div className="svc-page-cols">
                            <div className="reveal">
                                <h2 className="svc-page-label">{sv.audienceTitle}</h2>
                                <ul className="svc-page-list">
                                    {s.audience.map((x) => <li key={x}>{x}</li>)}
                                </ul>
                            </div>
                            <div className="reveal">
                                <h2 className="svc-page-label">{sv.includedTitle}</h2>
                                <ul className="svc-page-list">
                                    {s.deliverables.map((x) => <li key={x}>{x}</li>)}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {s.compareTitle && (
                        <aside className="svc-compare reveal">
                            <h2 className="svc-page-label">{s.compareTitle}</h2>
                            <p>{s.compareText}</p>
                        </aside>
                    )}

                    <div className="svc-page-actions reveal">
                        <Link href={href(lang, "/contact")} className="btn btn-primary magnetic">
                            {sv.serviceCta} <ArrowRight/>
                        </Link>
                        <a href={href(lang, "/contact#book")} className="btn btn-ghost" data-book>{t.book.openLong}</a>
                    </div>
                </div>
            </section>

            <section className="section" style={{paddingTop: 0}}>
                <div className="container">
                    <h2 className="svc-page-label" style={{marginBottom: 20}}>{sv.relatedTitle}</h2>
                    <div className="svc-list">
                        {others.map((o) => (
                            <Link href={href(lang, `/services/${o.id}`)} className="svc-row" key={o.id}>
                                <span className="svc-num">→</span>
                                <h3 className="svc-title">{o.title}</h3>
                                <div className="svc-body"><p>{o.short}</p></div>
                                <span className="circle-arrow" aria-hidden="true"><ArrowUpRight/></span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Cta lang={lang} t={t}/>
        </>
    );
}
