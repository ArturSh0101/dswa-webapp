import type {Metadata} from "next";
import {Cta, PageHero, Stats} from "@/components/site/Sections";
import {fill, getDictionary} from "@/i18n";
import {buildMetadata} from "@/lib/seo";
import type {Locale} from "@/i18n/config";

type Props = { params: { lang: Locale } };

export function generateMetadata({params}: Props): Metadata {
    const t = getDictionary(params.lang).pages.about;
    return buildMetadata({lang: params.lang, path: "/about", title: t.metaTitle, description: t.metaDescription});
}

export default function AboutPage({params}: Props) {
    const t = getDictionary(params.lang);
    const pg = t.pages.about;
    const p = {lang: params.lang, t};
    return (
        <>
            <PageHero eyebrow={pg.eyebrow} a={pg.titleA} b={pg.titleB}/>
            <section className="section" style={{paddingTop: 0}}>
                <div className="container split">
                    <h2 className="h3 reveal" style={{fontSize: "clamp(26px, 2.8vw, 40px)", lineHeight: 1.2}}>
                        {fill(pg.intro, {count: t.stats[2].value})}
                    </h2>
                    <div className="reveal">
                        <p className="lead">{pg.p1}</p>
                        <p className="lead">{pg.p2}</p>
                    </div>
                </div>
            </section>
            <Stats {...p}/>
            <section className="section">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">{pg.valuesEyebrow}</span>
                            <h2 className="h2">{pg.valuesTitleA}<br/><span className="soft">{pg.valuesTitleB}</span></h2>
                        </div>
                    </div>
                    <div className="values">
                        {pg.values.map((v, i) => (
                            <div className="value reveal" key={v.title}>
                                <span className={`value-icon vi-${i}`}>{String(i + 1).padStart(2, "0")}</span>
                                <h3>{v.title}</h3>
                                <p>{v.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <Cta {...p}/>
        </>
    );
}
