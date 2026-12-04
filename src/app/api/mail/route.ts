import {company as site} from "@/content/site";
import {createTransport, explainMailError, logMailFailure, missingEnv} from "@/lib/mailer";

const escapeHtml = (value: unknown) =>
    String(value ?? '')
        .slice(0, 4000)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const json = (body: object, status: number) =>
    new Response(JSON.stringify(body), {status, headers: {'Content-Type': 'application/json', 'Cache-Control': 'no-store'}});

/**
 * GET /api/mail — configuration check you can open in a browser.
 * Reports which settings are missing and whether Gmail accepts the login. Sends nothing; never shows secrets.
 */
let lastCheck: { at: number; body: object } | null = null;

export async function GET() {
    if (lastCheck && Date.now() - lastCheck.at < 60_000) return json(lastCheck.body, 200); // avoid repeated logins
    const missing = missingEnv();
    let body: object;
    if (missing.length) {
        body = {ok: false, problem: `Missing environment variables on this server: ${missing.join(", ")}`};
    } else {
        try {
            await createTransport().verify();
            body = {ok: true, message: "Gmail login works. Contact form emails go to the NODE_MAILER_TO inbox."};
        } catch (err) {
            body = {ok: false, problem: explainMailError(err)};
        }
    }
    lastCheck = {at: Date.now(), body};
    return json(body, 200);
}

export async function POST(req: Request) {
    let data: Record<string, unknown>;
    try {
        data = await req.json();
    } catch {
        return json({message: 'Invalid request', success: false}, 400);
    }

    const {name, email, company, message, budget} = data;
    const interests = Array.isArray(data.interests) ? data.interests.join(', ') : '';

    if (!name || !email || !message) {
        return json({message: 'Name, email and message are required', success: false}, 400);
    }

    const missing = missingEnv();
    if (missing.length) {
        console.error(`[mail:contact] Not sent — missing environment variables: ${missing.join(", ")}`);
        return json({message: 'Email is not configured on the server', success: false}, 500);
    }

    try {
        const row = (label: string, value: unknown) =>
            value ? `<tr><td style="padding:6px 16px 6px 0;color:#666">${label}</td><td style="padding:6px 0"><b>${escapeHtml(value)}</b></td></tr>` : '';

        await createTransport().sendMail({
            from: `${site.name} <${process.env.NODE_MAILER_EMAIL}>`, // shows "Diginnovain" as the sender
            to: process.env.NODE_MAILER_TO,
            replyTo: String(email),
            subject: `New project enquiry from ${String(name).slice(0, 80)}`,
            html: `
                <div style="font-family:Arial,sans-serif;font-size:15px">
                    <h2 style="margin:0 0 16px">New project enquiry</h2>
                    <table>
                        ${row('Name', name)}
                        ${row('Email', email)}
                        ${row('Company', company)}
                        ${row('Interested in', interests)}
                        ${row('Budget', budget)}
                    </table>
                    <p style="margin-top:20px;white-space:pre-wrap">${escapeHtml(message)}</p>
                </div>
            `,
        });

        return json({message: 'Email sent successfully', success: true}, 200);
    } catch (err) {
        logMailFailure("contact", err);
        return json({message: 'Failed to send email', success: false}, 500);
    }
}
