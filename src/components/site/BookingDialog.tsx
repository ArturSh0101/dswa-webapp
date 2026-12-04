"use client";
/* eslint-disable @next/next/no-img-element -- images are pre-sized WebP with srcset/lazy loading (and an art-directed <picture> in the hero), so next/image is not needed here */

import React, {useCallback, useEffect, useMemo, useRef, useState} from "react";
import {booking, company} from "@/content/site";
import {googleCalendarLink, slotsForLocalDay} from "@/lib/booking";
import {fill} from "@/i18n/fill";
import type {Dictionary} from "@/i18n";
import type {Locale} from "@/i18n/config";
import {ArrowRight} from "./Icons";

type Props = { lang: Locale; t: Dictionary["book"]; form: Dictionary["form"] };
type Step = "pick" | "details" | "done";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * "Book a call" dialog. Opens from any element with a `data-book` attribute (or the #book hash),
 * shows free slots in the visitor's own time zone and posts to /api/calendar.
 */
const BookingDialog = ({lang, t, form}: Props) => {
    const [open, setOpen] = useState(false);
    const [step, setStep] = useState<Step>("pick");
    const [tz, setTz] = useState("UTC");
    const [month, setMonth] = useState({y: 2026, m: 0});
    const [day, setDay] = useState<{ y: number; m: number; d: number } | null>(null);
    const [slot, setSlot] = useState<Date | null>(null);
    const [values, setValues] = useState({name: "", email: "", guests: "", notes: ""});
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [status, setStatus] = useState<"idle" | "sending" | "error" | "taken">("idle");
    const panelRef = useRef<HTMLDivElement>(null);
    const lastFocus = useRef<HTMLElement | null>(null);

    /* ---------- open / close ---------- */
    const openDialog = useCallback(() => {
        lastFocus.current = document.activeElement as HTMLElement;
        const now = new Date();
        setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
        setMonth({y: now.getFullYear(), m: now.getMonth()});
        setStep("pick");
        setDay(null);
        setSlot(null);
        setStatus("idle");
        setOpen(true);
    }, []);

    const close = useCallback(() => {
        setOpen(false);
        if (window.location.hash === "#book") history.replaceState(null, "", window.location.pathname + window.location.search);
        lastFocus.current?.focus?.();
    }, []);

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const trigger = (e.target as HTMLElement | null)?.closest?.("[data-book]");
            if (trigger) {
                e.preventDefault();
                openDialog();
            }
        };
        document.addEventListener("click", onClick);
        if (window.location.hash === "#book") openDialog();
        return () => document.removeEventListener("click", onClick);
    }, [openDialog]);

    useEffect(() => {
        if (!open) return;
        document.body.style.overflow = "hidden";
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
            if (e.key === "Tab" && panelRef.current) {
                // keep keyboard focus inside the dialog
                const f = Array.prototype.slice.call(panelRef.current.querySelectorAll(
                    "button:not([disabled]), a[href], input, textarea")) as HTMLElement[];
                if (!f.length) return;
                if (e.shiftKey && document.activeElement === f[0]) {
                    e.preventDefault();
                    f[f.length - 1].focus();
                } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
                    e.preventDefault();
                    f[0].focus();
                }
            }
        };
        document.addEventListener("keydown", onKey);
        setTimeout(() => panelRef.current?.querySelector<HTMLElement>(".book-close")?.focus(), 30);
        return () => {
            document.body.style.overflow = "";
            document.removeEventListener("keydown", onKey);
        };
    }, [open, close, step]);

    /* ---------- calendar data ---------- */
    const today = useMemo(() => new Date(), [open]); // eslint-disable-line react-hooks/exhaustive-deps
    const lastDay = useMemo(() => new Date(today.getTime() + booking.daysAhead * 86400000), [today]);

    const grid = useMemo(() => {
        if (!open) return [];
        const first = new Date(month.y, month.m, 1);
        const lead = (first.getDay() + 6) % 7; // Monday-first
        const count = new Date(month.y, month.m + 1, 0).getDate();
        const cells: ({ d: number; free: number } | null)[] = [];
        for (let i = 0; i < lead; i++) cells.push(null);
        for (let d = 1; d <= count; d++) cells.push({d, free: slotsForLocalDay(month.y, month.m, d, tz).length});
        return cells;
    }, [open, month, tz]);

    const slots = useMemo(() => (day ? slotsForLocalDay(day.y, day.m, day.d, tz) : []), [day, tz]);

    // jump to the first month that has free days
    useEffect(() => {
        if (open && grid.length && !grid.some((c) => c && c.free) && month.y * 12 + month.m < lastDay.getFullYear() * 12 + lastDay.getMonth()) {
            setMonth((mo) => (mo.m === 11 ? {y: mo.y + 1, m: 0} : {y: mo.y, m: mo.m + 1}));
        }
    }, [open, grid, month, lastDay]);

    // Names come from the dictionary: not every browser ships Armenian date names.
    const weekdays = t.weekdaysShort;
    const monthLabel = `${t.monthsNom[month.m]} ${month.y}`;
    const canPrev = month.y * 12 + month.m > today.getFullYear() * 12 + today.getMonth();
    const canNext = month.y * 12 + month.m < lastDay.getFullYear() * 12 + lastDay.getMonth();
    const shiftMonth = (n: number) => setMonth((mo) => {
        const d = new Date(mo.y, mo.m + n, 1);
        return {y: d.getFullYear(), m: d.getMonth()};
    });

    /** 24-hour time in the visitor's zone, e.g. "14:30". */
    const fmtTime = (d: Date) =>
        new Intl.DateTimeFormat("en-GB", {hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: tz}).format(d);
    const fmtDay = (y: number, m: number, d: number) =>
        fill(t.dayFormat, {weekday: t.weekdaysLong[(new Date(y, m, d).getDay() + 6) % 7], day: d, month: t.monthsGen[m]});
    const fmtWhen = (d: Date) => {
        const p = new Intl.DateTimeFormat("en-US", {timeZone: tz, year: "numeric", month: "numeric", day: "numeric"})
            .formatToParts(d);
        const get = (type: string) => Number(p.filter((x) => x.type === type)[0].value);
        return `${fmtDay(get("year"), get("month") - 1, get("day"))}, ${fmtTime(d)}`;
    };

    /* ---------- submit ---------- */
    const guestList = () => values.guests.split(/[,;\s]+/).map((g) => g.trim()).filter(Boolean);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        const next: Record<string, string> = {};
        if (!values.name.trim()) next.name = form.errName;
        if (!emailRe.test(values.email.trim())) next.email = form.errEmail;
        if (guestList().some((g) => !emailRe.test(g))) next.guests = t.errGuests;
        setErrors(next);
        if (Object.keys(next).length || !slot) return;
        setStatus("sending");
        try {
            const res = await fetch("/api/calendar", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    start: slot.toISOString(), name: values.name, email: values.email,
                    guests: guestList(), notes: values.notes, lang, timeZone: tz,
                }),
            });
            if (res.status === 409) {
                setStatus("taken");
                setStep("pick");
                setSlot(null);
                return;
            }
            const json = await res.json().catch(() => ({}));
            if (!res.ok || !json.success) throw new Error();
            setStatus("idle");
            setStep("done");
        } catch {
            setStatus("error");
        }
    };

    const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setValues((v) => ({...v, [k]: e.target.value}));

    if (!open) return null;

    return (
        <div className="book-overlay" onMouseDown={(e: React.MouseEvent<HTMLDivElement>) => e.target === e.currentTarget && close()}>
            <div className="book-panel" role="dialog" aria-modal="true" aria-labelledby="book-title" ref={panelRef}>
                <button className="book-close" onClick={close} aria-label={t.close}>
                    <span/><span/>
                </button>

                <aside className="book-aside">
                    <img src="/images/logo-diginnovain.svg" alt={company.name} width={138} height={26} className="book-logo"/>
                    <h2 id="book-title" className="book-title">{t.title}</h2>
                    <p className="book-intro">{t.intro}</p>
                    <ul className="book-meta">
                        <li><span className="book-ico" aria-hidden="true">◷</span>{t.duration}</li>
                        <li><span className="book-ico" aria-hidden="true">▶</span>{t.video}</li>
                        <li><span className="book-ico" aria-hidden="true">◍</span>{fill(t.tz, {tz: tz.replace(/_/g, " ")})}</li>
                    </ul>
                    {slot && step !== "pick" && (
                        <p className="book-picked">{fmtWhen(slot)}</p>
                    )}
                </aside>

                <div className="book-main">
                    {step === "pick" && (
                        <div className="book-pick">
                            <div className="book-cal">
                                <div className="book-step-title">{t.pickDate}</div>
                                <div className="book-month">
                                    <button type="button" onClick={() => shiftMonth(-1)} disabled={!canPrev} aria-label={t.prevMonth}>‹</button>
                                    <span>{monthLabel}</span>
                                    <button type="button" onClick={() => shiftMonth(1)} disabled={!canNext} aria-label={t.nextMonth}>›</button>
                                </div>
                                <div className="book-grid" role="grid">
                                    {weekdays.map((w) => <span className="book-wd" key={w}>{w}</span>)}
                                    {grid.map((c, i) => c ? (
                                        <button type="button" key={i} disabled={!c.free}
                                                className={`book-day${day && day.y === month.y && day.m === month.m && day.d === c.d ? " is-selected" : ""}`}
                                                aria-label={fmtDay(month.y, month.m, c.d)}
                                                onClick={() => {
                                                    setDay({y: month.y, m: month.m, d: c.d});
                                                    setSlot(null);
                                                    setStatus("idle");
                                                    // on phones the times are below the calendar: bring them into view
                                                    if (window.innerWidth < 760) {
                                                        setTimeout(() => panelRef.current?.querySelector(".book-times")
                                                            ?.scrollIntoView({behavior: "smooth", block: "start"}), 60);
                                                    }
                                                }}>
                                            {c.d}
                                        </button>
                                    ) : <span key={i}/>)}
                                </div>
                            </div>

                            <div className="book-times">
                                <div className="book-step-title">{day ? fmtDay(day.y, day.m, day.d) : t.pickTime}</div>
                                {status === "taken" && <p className="book-msg">{t.taken}</p>}
                                {!day && <p className="book-hint">{t.pickDate} →</p>}
                                {day && !slots.length && <p className="book-hint">{t.noSlots}</p>}
                                <div className="book-slot-list">
                                    {slots.map((s) => (
                                        <button type="button" key={s.toISOString()}
                                                className={`book-slot${slot && slot.getTime() === s.getTime() ? " is-selected" : ""}`}
                                                onClick={() => {
                                                    setSlot(s);
                                                    setStep("details");
                                                }}>
                                            {fmtTime(s)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {step === "details" && slot && (
                        <form className="book-form" onSubmit={submit} noValidate>
                            <button type="button" className="book-back" onClick={() => setStep("pick")}>← {t.back}</button>
                            <div className="book-step-title">{t.details}</div>
                            <div className="field">
                                <input id="b-name" placeholder=" " value={values.name} onChange={set("name")} autoComplete="name" maxLength={80}/>
                                <label htmlFor="b-name">{t.name}</label>
                                {errors.name && <span className="error">{errors.name}</span>}
                            </div>
                            <div className="field">
                                <input id="b-email" type="email" placeholder=" " value={values.email} onChange={set("email")} autoComplete="email" maxLength={120}/>
                                <label htmlFor="b-email">{t.email}</label>
                                {errors.email && <span className="error">{errors.email}</span>}
                            </div>
                            <div className="field">
                                <input id="b-guests" placeholder=" " value={values.guests} onChange={set("guests")} maxLength={400}/>
                                <label htmlFor="b-guests">{t.guests}</label>
                                {errors.guests && <span className="error">{errors.guests}</span>}
                            </div>
                            <div className="field">
                                <textarea id="b-notes" placeholder=" " value={values.notes} onChange={set("notes")} maxLength={2000}/>
                                <label htmlFor="b-notes">{t.notes}</label>
                            </div>
                            {status === "error" && <div className="form-status error" role="alert">{t.error}</div>}
                            <button type="submit" className="btn btn-primary book-submit" disabled={status === "sending"}>
                                {status === "sending" ? t.sending : <>{t.confirm} <ArrowRight/></>}
                            </button>
                        </form>
                    )}

                    {step === "done" && slot && (
                        <div className="book-done" role="status">
                            <div className="book-tick" aria-hidden="true">✓</div>
                            <h3 className="h3">{t.doneTitle}</h3>
                            <p>{fill(t.doneText, {email: values.email, when: fmtWhen(slot)})}</p>
                            <div className="book-done-actions">
                                <a className="btn btn-ghost" target="_blank" rel="noopener noreferrer"
                                   href={googleCalendarLink(slot, `${company.name} — call`, t.intro, "Google Meet")}>
                                    {t.addGoogle}
                                </a>
                                <button type="button" className="btn btn-primary" onClick={close}>{t.close}</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BookingDialog;
