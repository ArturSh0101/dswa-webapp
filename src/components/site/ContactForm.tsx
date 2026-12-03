"use client";

import React, {useState} from "react";
import type {Dictionary} from "@/i18n";
import {fill} from "@/i18n/fill";
import {ArrowRight} from "./Icons";

type Status = "idle" | "sending" | "sent" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ContactForm = ({t}: { t: Dictionary["form"] }) => {
    const [selected, setSelected] = useState<string[]>([]);
    const [budget, setBudget] = useState<string>("");
    const [values, setValues] = useState({name: "", email: "", company: "", message: ""});
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [status, setStatus] = useState<Status>("idle");

    const toggle = (item: string) =>
        setSelected((prev) => (prev.indexOf(item) >= 0 ? prev.filter((i) => i !== item) : prev.concat(item)));

    const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setValues((v) => ({...v, [e.target.name]: e.target.value}));

    const validate = () => {
        const next: Record<string, string> = {};
        if (!values.name.trim()) next.name = t.errName;
        if (!emailPattern.test(values.email.trim())) next.email = t.errEmail;
        if (values.message.trim().length < 10) next.message = t.errMessage;
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        setStatus("sending");
        try {
            const res = await fetch("/api/mail", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({...values, interests: selected, budget}),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok || !json.success) throw new Error(json.message || "Request failed");
            setStatus("sent");
        } catch {
            setStatus("error");
        }
    };

    if (status === "sent") {
        return (
            <div className="card form-card form-success" role="status">
                <div className="tick" aria-hidden="true">✓</div>
                <h3 className="h3">{fill(t.thanks, {name: values.name.split(" ")[0]})}</h3>
                <p>{t.sent}</p>
                <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                        setValues({name: "", email: "", company: "", message: ""});
                        setSelected([]);
                        setBudget("");
                        setStatus("idle");
                    }}
                >
                    {t.another}
                </button>
            </div>
        );
    }

    return (
        <form className="card form-card" onSubmit={onSubmit} noValidate>
            <div className="form-group">
                <span className="form-label" id="interest-label">{t.interested}</span>
                <div className="chips" role="group" aria-labelledby="interest-label">
                    {t.interests.map((i) => (
                        <button type="button" key={i} className="chip" aria-pressed={selected.indexOf(i) >= 0}
                                onClick={() => toggle(i)}>
                            {i}
                        </button>
                    ))}
                </div>
            </div>

            <div className="form-group">
                <span className="form-label" id="budget-label">{t.budget}</span>
                <div className="chips" role="group" aria-labelledby="budget-label">
                    {t.budgets.map((b) => (
                        <button type="button" key={b} className="chip" aria-pressed={budget === b}
                                onClick={() => setBudget(budget === b ? "" : b)}>
                            {b}
                        </button>
                    ))}
                </div>
            </div>

            <div className="fields">
                <div className="field">
                    <input id="name" name="name" placeholder=" " value={values.name} onChange={onChange}
                           autoComplete="name" aria-invalid={!!errors.name} maxLength={80}/>
                    <label htmlFor="name">{t.name}</label>
                    {errors.name && <span className="error">{errors.name}</span>}
                </div>
                <div className="field">
                    <input id="email" name="email" type="email" placeholder=" " value={values.email}
                           onChange={onChange} autoComplete="email" aria-invalid={!!errors.email} maxLength={120}/>
                    <label htmlFor="email">{t.email}</label>
                    {errors.email && <span className="error">{errors.email}</span>}
                </div>
                <div className="field full">
                    <input id="company" name="company" placeholder=" " value={values.company} onChange={onChange}
                           autoComplete="organization" maxLength={120}/>
                    <label htmlFor="company">{t.company}</label>
                </div>
                <div className="field full">
                    <textarea id="message" name="message" placeholder=" " value={values.message}
                              onChange={onChange} aria-invalid={!!errors.message} maxLength={4000}/>
                    <label htmlFor="message">{t.message}</label>
                    {errors.message && <span className="error">{errors.message}</span>}
                </div>
            </div>

            <div className="form-foot">
                <small>{t.consent}</small>
                <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
                    {status === "sending" ? t.sending : <>{t.send} <ArrowRight/></>}
                </button>
            </div>

            {status === "error" && (
                <div className="form-status error" role="alert">
                    {t.error}
                </div>
            )}
        </form>
    );
};

export default ContactForm;
