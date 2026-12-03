import React from "react";
import Link from "next/link";
import {caseVisuals, company, showreelImage, showreelMobileImage, srcSet, techStack} from "@/content/site";
import {href, Locale} from "@/i18n/config";
import {fill} from "@/i18n/fill";
import type {Dictionary} from "@/i18n";
import HeroRotator from "./HeroRotator";
import {ArrowRight, ArrowUpRight} from "./Icons";

type P = { lang: Locale; t: Dictionary };

const Aurora = () => <div className="aurora" aria-hidden="true"><i/><i/><i/></div>;

const delay = (i: number, step = 0.08) => ({"--d": `${i * step}s`} as React.CSSProperties);

/** Splits a headline into words that slide up one after another. */
const Words = ({text, start = 0}: { text: string; start?: number }) => (
    <>
        {text.split(" ").map((w, i) => (
            <React.Fragment key={i}>
                {i > 0 && " "}
                <span className="kw" style={{"--i": start + i} as React.CSSProperties}>{w}</span>
            </React.Fragment>
        ))}
    </>
);

/** Section heading: "titleA" on the first line, "titleB" softly coloured on the second. */
const Title = ({a, b, as = "h2"}: { a: string; b: string; as?: "h1" | "h2" }) => {
    const Tag = as;
    return <Tag className={as === "h1" ? "display" : "h2"}>{a}<br/><span className="soft">{b}</span></Tag>;
};

/* ---------------- Hero ---------------- */

const avatarColors = ["#0066ff", "#00c2a8", "#22b8d6", "#10b981"];

export const Hero = ({lang, t}: P) => {
    const h = t.hero;
    return (
        <section className="hero" data-anim>
            <Aurora/>
            <div className="hero-grid" aria-hidden="true"/>
            <div className="container">
                <Link href={href(lang, "/contact")} className="status-pill">
                    <span className="pulse" aria-hidden="true"/>
                    <span><b>{h.badgeStrong}</b> — {h.badgeText}</span>
                    <ArrowRight size={14}/>
                </Link>

                <h1 className="display kinetic">
                    <Words text={h.titleA} start={0}/>{" "}
                    <span className="kw" style={{"--i": h.titleA.split(" ").length} as React.CSSProperties}>
                        <HeroRotator words={h.words}/>
                    </span>
                    <br/><Words text={h.titleB} start={h.titleA.split(" ").length + 1}/>
                </h1>

                <div className="hero-row">
                    <p className="lead">{h.lead}</p>
                    <div>
                        <div className="hero-actions">
                            <Link href={href(lang, "/contact")} className="btn btn-primary magnetic">
                                {h.primary} <ArrowRight/>
                            </Link>
                            <Link href={href(lang, "/work")} className="btn btn-ghost">{h.secondary}</Link>
                        </div>
                        <div className="hero-trust">
                            <div className="avatars" aria-hidden="true">
                                {["JM", "AK", "SR", "LT"].map((a, i) => (
                                    <span key={a} style={{background: avatarColors[i]}}>{a}</span>
                                ))}
                            </div>
                            <span>
                                <span className="stars">★★★★★</span>{" "}
                                {fill(h.trust, {rating: company.rating, projects: t.stats[0].value})}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="showreel-wrap">
                <div className="showreel">
                    <picture>
                        <source media="(max-width: 640px)" srcSet={srcSet(showreelMobileImage, [600, 900, 1200])}
                                sizes="100vw" width={1200} height={1350}/>
                        <img src={`${showreelImage}-1600.webp`} srcSet={srcSet(showreelImage, [1000, 1600, 2400])}
                             sizes="(max-width: 1600px) 100vw, 1560px" alt={h.showreelAlt} width={2400} height={1230}
                            />
                    </picture>
                </div>
            </div>
        </section>
    );
};

/* ---------------- Tech marquee ---------------- */

export const Marquee = ({t}: P) => {
    const items = techStack.concat(techStack);
    return (
        <div className="marquee-wrap" data-anim>
            <div className="marquee-label">{t.marquee}</div>
            <div className="marquee">
                <div className="marquee-track">
                    {items.map((x, i) => <span key={`${x}-${i}`} aria-hidden={i >= techStack.length}>{x}</span>)}
                </div>
            </div>
        </div>
    );
};

/* ---------------- Stats ---------------- */

export const Stats = ({t}: P) => (
    <section className="section-tight">
        <div className="container">
            <div className="stats reveal">
                {t.stats.map((s, i) => (
                    <div className={`stat stat-${i}`} key={s.label}>
                        <strong data-count={s.value}>{s.value}</strong>
                        <span>{s.label}</span>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

/* ---------------- Bento services ---------------- */

export const Bento = ({lang, t}: P) => {
    const sv = t.services;
    const v = sv.visuals;
    const svc = (id: string) => sv.items.filter((s) => s.id === id)[0];

    const Text = ({id}: { id: string }) => {
        const s = svc(id);
        return (
            <div className="bento-text">
                <h3 className="h3">{s.title}</h3>
                <p>{s.short}</p>
                <Link href={href(lang, `/services#${s.id}`)} className="bento-link">
                    {sv.learnMore} <ArrowRight size={14}/>
                </Link>
            </div>
        );
    };

    const roleColors = ["#0066ff", "#3b82f6", "#06b6d4", "#14b8a6", "#10b981", "#f59e0b", "#ef4444"];

    return (
        <section className="section" id="services" data-anim>
            <div className="container">
                <div className="section-head reveal">
                    <div>
                        <span className="eyebrow">{sv.eyebrow}</span>
                        <Title a={sv.titleA} b={sv.titleB}/>
                    </div>
                    <p className="lead">{sv.lead}</p>
                </div>

                <div className="bento">
                    <article className="card spot bento-card tint-violet span-4 reveal">
                        <div className="bento-visual">
                            <div className="code">
                                <span className="c">{"// api/orders.ts"}</span>{"\n"}
                                <span className="k">export async function</span> <span className="f">GET</span>(req) {"{"}{"\n"}
                                {"  "}<span className="k">const</span> orders = <span className="k">await</span> db.order.<span className="f">findMany</span>({"{"}{"\n"}
                                {"    "}where: {"{"} status: <span className="s">&quot;paid&quot;</span> {"}"},{"\n"}
                                {"    "}include: {"{"} customer: <span className="k">true</span> {"}"},{"\n"}
                                {"  "}{"}"});{"\n"}
                                {"  "}<span className="k">return</span> Response.<span className="f">json</span>(orders);{"\n"}
                                {"}"}
                            </div>
                        </div>
                        <Text id="web-apps"/>
                    </article>

                    <article className="card spot bento-card tint-sky span-2 reveal" style={delay(1)}>
                        <div className="bento-visual">
                            <div className="bars">
                                {[30, 45, 38, 60, 52, 74, 90].map((x, i) => <i key={i} style={{height: `${x}%`}}/>)}
                            </div>
                        </div>
                        <Text id="saas"/>
                    </article>

                    <article className="card spot bento-card tint-pink span-2 reveal">
                        <div className="bento-visual">
                            <div className="swatches">
                                {["#0066ff", "#00c2a8", "#22d3ee", "#fbbf24"].map((c) => <i key={c} style={{background: c}}/>)}
                            </div>
                            <div className="type-sample">Aa<span>Inter · 600</span></div>
                        </div>
                        <Text id="ui-ux"/>
                    </article>

                    <article className="card spot bento-card tint-peach span-2 reveal" style={delay(1)}>
                        <div className="bento-visual">
                            <div className="mini-product">
                                <i style={{background: "linear-gradient(135deg,#ffb38a,#00c2a8)"}}/>
                                <div><b>{v.cartItem}</b><small>{v.cartAdded}</small></div>
                                <b>$129</b>
                            </div>
                            <div className="mini-product">
                                <i style={{background: "linear-gradient(135deg,#5aa2ff,#0066ff)"}}/>
                                <div><b>{v.checkout}</b><small>{v.checkoutSub}</small></div>
                                <b style={{color: "#16a34a"}}>{v.paid}</b>
                            </div>
                        </div>
                        <Text id="ecommerce"/>
                    </article>

                    <article className="card spot bento-card tint-mint span-2 reveal" style={delay(2)}>
                        <div className="bento-visual">
                            <div className="chat">
                                <div className="bubble me">{v.aiQuestion}</div>
                                <div className="bubble ai">{v.aiAnswer}</div>
                                <div className="typing"><i/><i/><i/></div>
                            </div>
                        </div>
                        <Text id="ai"/>
                    </article>

                    <article className="card spot bento-card tint-lavender span-6 reveal">
                        <div className="bento-team">
                            <Text id="team"/>
                            <div className="team-row">
                                {v.roles.map((role, i) => (
                                    <span className="member" key={role}>
                                        <i style={{background: roleColors[i % roleColors.length]}}>
                                            {String.fromCharCode(65 + i)}
                                        </i>
                                        {role}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
};

/* ---------------- Work ---------------- */

export const WorkGrid = ({lang, t, showHead = true}: P & { showHead?: boolean }) => {
    const w = t.work;
    return (
        <section className="section section-soft" id="work" style={showHead ? undefined : {paddingTop: 0, background: "none"}}>
            <div className="container">
                {showHead && (
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">{w.eyebrow}</span>
                            <Title a={w.titleA} b={w.titleB}/>
                        </div>
                        <div>
                            <p className="lead" style={{marginBottom: 28}}>{w.lead}</p>
                            <Link href={href(lang, "/work")} className="btn btn-ghost">{w.all} <ArrowRight/></Link>
                        </div>
                    </div>
                )}

                <div className="work-grid">
                    {w.items.map((c, i) => {
                        const vis = caseVisuals[i % caseVisuals.length];
                        return (
                            <Link href={href(lang, `/work#${vis.slug}`)} id={vis.slug}
                                  className={`card spot work-card tilt reveal${i === 0 || i === 3 ? " feature" : ""}`} key={vis.slug} style={delay(i % 2)}>
                                <div className="work-img">
                                    <img src={`${vis.image}-1400.webp`} srcSet={srcSet(vis.image, [800, 1400, 2000])}
                                         sizes={i === 0 || i === 3 ? "(max-width: 900px) 100vw, 1220px" : "(max-width: 900px) 100vw, 610px"}
                                         alt={c.title} width={2000} height={1250} loading="lazy" decoding="async"/>
                                    <span className="work-industry">{c.industry}</span>
                                    <span className="result-pill">{c.result}</span>
                                </div>
                                <div className="work-meta">
                                    <div>
                                        <div className="client">{c.client} · {c.industry}</div>
                                        <span className="result-inline">{c.result}</span>
                                        <h3 className="h3">{c.title}</h3>
                                        <div className="tags">
                                            {c.tags.map((x) => <span className="tag" key={x}>{x}</span>)}
                                        </div>
                                    </div>
                                    <span className="circle-arrow"><ArrowUpRight/></span>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

/* ---------------- Process ---------------- */

export const Process = ({t}: P) => {
    const p = t.process;
    return (
        <section className="section" id="process" style={{scrollMarginTop: 40}}>
            <div className="container">
                <div className="section-center reveal">
                    <span className="eyebrow">{p.eyebrow}</span>
                    <Title a={p.titleA} b={p.titleB}/>
                    <p className="lead">{p.lead}</p>
                </div>
                <div className="timeline">
                    {p.steps.map((s, i) => (
                        <div className="t-step reveal" key={s.title} style={delay(i, 0.12)}>
                            <div className="t-dot">{String(i + 1).padStart(2, "0")}</div>
                            <div className="card spot">
                                <h3 className="h3">{s.title}</h3>
                                <p>{s.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

/* ---------------- Engagement models ---------------- */

export const Models = ({lang, t}: P) => {
    const m = t.models;
    return (
        <section className="section section-soft">
            <div className="container">
                <div className="section-center reveal">
                    <span className="eyebrow">{m.eyebrow}</span>
                    <Title a={m.titleA} b={m.titleB}/>
                    <p className="lead">{m.lead}</p>
                </div>
                <div className="models">
                    {m.items.map((x, i) => (
                        <div className={`card spot model reveal${x.featured ? " featured" : ""}`} key={x.title}
                             style={delay(i)}>
                            {x.featured && <span className="badge">{m.popular}</span>}
                            <h3 className="h3">{x.title}</h3>
                            <p className="best">{x.best}</p>
                            <ul>
                                {x.points.map((pt) => <li key={pt}>{pt}</li>)}
                            </ul>
                            <Link href={href(lang, "/contact")}
                                  className={`btn ${x.featured ? "btn-light" : "btn-ghost"}`}>
                                {m.cta} <ArrowRight size={16}/>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

/* ---------------- Tech stack ---------------- */

export const TechStack = ({t}: P) => (
    <section className="section">
        <div className="container">
            <div className="section-center reveal">
                <span className="eyebrow">{t.tech.eyebrow}</span>
                <Title a={t.tech.titleA} b={t.tech.titleB}/>
                <p className="lead">{t.tech.lead}</p>
            </div>
            <div className="tech-grid reveal">
                {techStack.map((x) => <span key={x}>{x}</span>)}
            </div>
        </div>
    </section>
);

/* ---------------- FAQ ---------------- */

export const Faq = ({t}: P) => {
    const f = t.faq;
    return (
        <section className="section">
            <div className="container faq-wrap">
                <div className="reveal">
                    <span className="eyebrow" style={{marginBottom: 24}}>{f.eyebrow}</span>
                    <Title a={f.titleA} b={f.titleB}/>
                    <p className="lead" style={{marginTop: 24}}>
                        {f.more} <a href={`mailto:${company.email}`} className="text-link">{f.email}</a>
                    </p>
                </div>
                <div className="faq reveal" style={delay(1)}>
                    {f.items.map((x, i) => (
                        <details key={x.q} open={i === 0}>
                            <summary>{x.q}</summary>
                            <p>{x.a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
};

/* ---------------- CTA ---------------- */

export const Cta = ({lang, t}: P) => (
    <section className="section" style={{paddingTop: 40}}>
        <div className="container">
            <div className="cta reveal">
                <span className="eyebrow">{t.cta.eyebrow}</span>
                <h2 className="display" style={{marginTop: 28}}>
                    {t.cta.titleA}<br/>{t.cta.titleB}
                </h2>
                <p className="lead">{t.cta.lead}</p>
                <div className="cta-actions">
                    <Link href={href(lang, "/contact")} className="btn btn-light magnetic">
                        {t.cta.primary} <ArrowRight/>
                    </Link>
                    <a href={`mailto:${company.email}`} className="btn btn-glass">{company.email}</a>
                </div>
            </div>
        </div>
    </section>
);

/* ---------------- Inner page hero ---------------- */

export const PageHero = ({eyebrow, a, b, lead}: { eyebrow: string; a: string; b: string; lead?: string }) => (
    <section className="page-hero">
        <Aurora/>
        <div className="hero-grid" aria-hidden="true"/>
        <div className="container">
            <span className="eyebrow">{eyebrow}</span>
            <Title a={a} b={b} as="h1"/>
            {lead && <p className="lead">{lead}</p>}
        </div>
    </section>
);

/* ---------------- Crossed ribbons ---------------- */

export const Ribbons = ({t}: P) => {
    const words = t.ribbon.concat(t.ribbon, t.ribbon);
    const Track = ({reverse}: { reverse?: boolean }) => (
        <div className={`ribbon-track${reverse ? " reverse" : ""}`}>
            {words.concat(words).map((w, i) => <span key={i}>{w}</span>)}
        </div>
    );
    return (
        <section className="ribbons" aria-hidden="true" data-anim>
            <div className="ribbon ribbon-a"><Track/></div>
            <div className="ribbon ribbon-b"><Track reverse/></div>
        </section>
    );
};

/* ---------------- Manifesto (words light up while scrolling) ---------------- */

export const Manifesto = ({t}: P) => {
    // "*phrase*" marks highlighted phrases; split into words but keep the highlight flag.
    const words: { w: string; hl: boolean }[] = [];
    t.manifesto.text.split("*").forEach((chunk, i) => {
        chunk.split(" ").filter(Boolean).forEach((w) => words.push({w, hl: i % 2 === 1}));
    });
    return (
        <section className="section manifesto-section">
            <div className="container">
                <span className="eyebrow reveal">{t.manifesto.eyebrow}</span>
                <p className="manifesto">
                    {words.map((x, i) => (
                        <React.Fragment key={i}>
                            <span className={`mw${x.hl ? " hl" : ""}`}>{x.w}</span>{" "}
                        </React.Fragment>
                    ))}
                </p>
            </div>
        </section>
    );
};
