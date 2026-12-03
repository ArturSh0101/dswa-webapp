import nodemailer from 'nodemailer';

const escapeHtml = (value: unknown) =>
    String(value ?? '')
        .slice(0, 4000)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const json = (body: object, status: number) =>
    new Response(JSON.stringify(body), {status, headers: {'Content-Type': 'application/json'}});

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

    try {
        const transporter = nodemailer.createTransport({
            service: 'Gmail',
            auth: {
                user: process.env.NODE_MAILER_EMAIL,
                pass: process.env.NODE_MAILER_PASSWORD,
            },
        });

        const row = (label: string, value: unknown) =>
            value ? `<tr><td style="padding:6px 16px 6px 0;color:#666">${label}</td><td style="padding:6px 0"><b>${escapeHtml(value)}</b></td></tr>` : '';

        await transporter.sendMail({
            from: process.env.NODE_MAILER_EMAIL,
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
        console.log(err);
        return json({message: 'Failed to send email', success: false}, 500);
    }
}
