import nodemailer from "nodemailer";

/**
 * Shared Gmail transport + readable error messages.
 * Required environment variables (set them on the hosting server too — `.env` is not uploaded with git):
 *   NODE_MAILER_EMAIL     Gmail address that sends the mail
 *   NODE_MAILER_PASSWORD  16-letter Gmail *app password* (not the normal password)
 *   NODE_MAILER_TO        inbox that receives contact requests and booking copies
 */
export const REQUIRED_ENV = ["NODE_MAILER_EMAIL", "NODE_MAILER_PASSWORD", "NODE_MAILER_TO"] as const;

export const missingEnv = () => REQUIRED_ENV.filter((k) => !process.env[k]);

export function createTransport() {
    return nodemailer.createTransport({
        service: "Gmail",
        auth: {user: process.env.NODE_MAILER_EMAIL, pass: (process.env.NODE_MAILER_PASSWORD || "").replace(/\s+/g, "")},
    });
}

/** Turn a nodemailer error into a one-line, human explanation (never includes secrets). */
export function explainMailError(err: unknown) {
    const e = err as { code?: string; responseCode?: number; message?: string };
    if (e?.code === "EAUTH" || e?.responseCode === 535 || e?.responseCode === 534) {
        return "Gmail rejected the login. Check NODE_MAILER_EMAIL and that NODE_MAILER_PASSWORD is a valid 16-letter app password (Google Account → Security → App passwords; 2-Step Verification must be on).";
    }
    if (e?.code === "EENVELOPE") return "A recipient address was rejected. Check NODE_MAILER_TO.";
    if (e?.code === "ECONNECTION" || e?.code === "ETIMEDOUT" || e?.code === "ESOCKET" || e?.code === "EDNS") {
        return "Could not connect to smtp.gmail.com. The hosting provider may block outgoing SMTP (ports 465/587).";
    }
    return `Mail error${e?.code ? ` (${e.code})` : ""}: ${(e?.message || String(err)).slice(0, 200)}`;
}

/** Log the reason a send failed, in a form that is easy to find in hosting logs. */
export function logMailFailure(where: string, err: unknown) {
    console.error(`[mail:${where}] ${explainMailError(err)}`);
}
