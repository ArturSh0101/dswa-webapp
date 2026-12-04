import type {Metadata} from "next";
import Link from "next/link";
import JsonLd from "@/components/site/JsonLd";
import {href} from "@/i18n/config";
import {Cta, Models, PageHero, Process, TechStack} from "@/components/site/Sections";
import {getDictionary} from "@/i18n";
import {buildMetadata, serviceListLd} from "@/lib/seo";
import type {Locale} from "@/i18n/config";

type Props = { params: { lang: Locale } };

export function generateMetadata({params}: Props): Metadata {
    const t = getDictionary(params.lang).pages.services;
    return buildMetadata({lang: params.lang, path: "/services", title: t.metaTitle, description: t.metaDescription});
}

export default function ServicesPage({params}: Props) {
    const t = getDictionary(params.lang);
    const p = {lang: params.lang, t};
    const pg = t.pages.services;
    return (
        <>
            <JsonLd data={serviceListLd(params.lang, t)}/>
            <PageHero eyebrow={pg.eyebrow} a={pg.titleA} b={pg.titleB} lead={pg.lead}/>
            <section className="section" style={{paddingTop: 0}}>
                <div className="container svc-detail-list">
                    {t.services.items.map((s, i) => (
                        <article className="svc-detail reveal" id={s.id} key={s.id}>
                            <div className="svc-detail-head">
                                <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
                                <h2 className="h2 svc-detail-title">
                                    <Link href={href(params.lang, `/services/${s.id}`)}>{s.title}</Link>
                                </h2>
                                <Link href={href(params.lang, `/services/${s.id}`)} className="text-link svc-more">
                                    {t.services.learnMore} →
                                </Link>
                            </div>
                            <div className="svc-detail-body">
                                <p className="lead">{s.description}</p>
                                <ul>
                                    {s.deliverables.map((d) => <li key={d}>{d}</li>)}
                                </ul>
                                <p className="svc-audience"><b>{t.services.audienceTitle}:</b> {s.audience.join(" · ")}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
            <TechStack {...p}/>
            <Process {...p}/>
            <Models {...p}/>
            <Cta {...p}/>
        </>
    );
}
