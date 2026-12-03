import type {Metadata} from "next";
import {company} from "@/content/site";
import ContactForm from "@/components/site/ContactForm";
import {getDictionary} from "@/i18n";
import type {Locale} from "@/i18n/config";

type Props = { params: { lang: Locale } };

export function generateMetadata({params}: Props): Metadata {
    const t = getDictionary(params.lang).pages.contact;
    return {title: t.metaTitle, description: t.metaDescription};
}

export default function ContactPage({params}: Props) {
    const t = getDictionary(params.lang);
    const pg = t.pages.contact;
    return (
        <section className="page-hero">
            <div className="aurora" aria-hidden="true"><i/><i/><i/></div>
            <div className="container contact-grid">
                <aside className="contact-aside">
                    <span className="eyebrow" style={{marginBottom: 28}}>{pg.eyebrow}</span>
                    <h1 className="h2">{pg.titleA}<br/><span className="soft">{pg.titleB}</span></h1>
                    <p className="lead" style={{marginTop: 28}}>{pg.lead}</p>
                    <dl>
                        <div>
                            <dt>{pg.email}</dt>
                            <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
                        </div>
                        <div>
                            <dt>{pg.office}</dt>
                            <dd style={{fontSize: 17, fontWeight: 500}}>{company.address}</dd>
                        </div>
                    </dl>
                </aside>
                <ContactForm t={t.form}/>
            </div>
        </section>
    );
}
