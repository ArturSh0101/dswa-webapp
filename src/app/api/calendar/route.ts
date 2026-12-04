import {createTransport, logMailFailure, missingEnv} from "@/lib/mailer";
import {booking, company} from "@/content/site";
import {icsDate, isValidSlot} from "@/lib/booking";

/**
 * POST /api/calendar — books a call.
 * Body: { start: ISO string, name, email, guests?: string[], notes?, lang?, timeZone? }
 * Sends a calendar invite (with the Google Meet link from GOOGLE_MEET_URL) to the visitor,
 * their guests and the company inbox (NODE_MAILER_TO).
 */

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const json = (body: object, status: number) =>
    new Response(JSON.stringify(body), {status, headers: {"Content-Type": "application/json"}});

const escapeHtml = (v: unknown) =>
    String(v ?? "").slice(0, 2000).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Escape text for iCalendar and fold long lines (RFC 5545). */
const icsText = (v: string) => v.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const fold = (line: string) => line.length <= 74 ? line : line.match(/.{1,73}/g)!.join("\r\n ");

function buildIcs(opts: { uid: string; start: Date; end: Date; summary: string; description: string; location: string; organizer: string; attendees: string[] }) {
    const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Diginnovain//Book a call//EN",
        "CALSCALE:GREGORIAN",
        "METHOD:REQUEST",
        "BEGIN:VEVENT",
        `UID:${opts.uid}`,
        `DTSTAMP:${icsDate(new Date())}`,
        `DTSTART:${icsDate(opts.start)}`,
        `DTEND:${icsDate(opts.end)}`,
        `SUMMARY:${icsText(opts.summary)}`,
        `DESCRIPTION:${icsText(opts.description)}`,
        `LOCATION:${icsText(opts.location)}`,
        `ORGANIZER;CN=${icsText(company.name)}:mailto:${opts.organizer}`,
        ...opts.attendees.map((a) => `ATTENDEE;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:${a}`),
        "STATUS:CONFIRMED",
        "SEQUENCE:0",
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        "DESCRIPTION:Reminder",
        "TRIGGER:-PT15M",
        "END:VALARM",
        "END:VEVENT",
        "END:VCALENDAR",
    ];
    return lines.map(fold).join("\r\n");
}

export async function POST(req: Request) {
    let data: Record<string, unknown>;
    try {
        data = await req.json();
    } catch {
        return json({success: false, message: "Invalid request"}, 400);
    }

    const name = String(data.name || "").trim().slice(0, 80);
    const email = String(data.email || "").trim().toLowerCase();
    const notes = String(data.notes || "").trim().slice(0, 2000);
    const visitorTz = String(data.timeZone || "UTC").slice(0, 60);
    const guests = (Array.isArray(data.guests) ? data.guests : [])
        .map((g) => String(g).trim().toLowerCase())
        .filter((g, i, arr) => g && arr.indexOf(g) === i && g !== email)
        .slice(0, 5);
    const start = new Date(String(data.start || ""));

    if (!name || !emailRe.test(email) || guests.some((g) => !emailRe.test(g))) {
        return json({success: false, message: "Please check your name and email addresses"}, 400);
    }
    if (!isValidSlot(start)) {
        return json({success: false, message: "This time is no longer available"}, 409);
    }

    const missing = missingEnv();
    if (missing.length) {
        console.error(`[mail:booking] Not sent — missing environment variables: ${missing.join(", ")}`);
        return json({success: false, message: "Email is not configured on the server"}, 500);
    }

    const end = new Date(start.getTime() + booking.slotMinutes * 60000);
    const meetUrl = process.env.GOOGLE_MEET_URL || "";
    const organizer = process.env.NODE_MAILER_EMAIL || company.email;
    const attendees = [email, ...guests];
    const summary = `${company.name} × ${name} — intro call`;
    const description = [
        `${booking.slotMinutes}-minute call with ${company.name}.`,
        meetUrl ? `Join: ${meetUrl}` : "We'll send the meeting link shortly.",
        notes ? `Topic: ${notes}` : "",
    ].filter(Boolean).join("\n");

    const when = (tz: string) =>
        new Intl.DateTimeFormat("en-GB", {dateStyle: "full", timeStyle: "short", timeZone: tz}).format(start) + ` (${tz})`;

    try {
        const transporter = createTransport();

        const ics = buildIcs({
            uid: `${start.getTime()}-${Math.random().toString(36).slice(2)}@diginnovain.com`,
            start, end, summary, description, location: meetUrl || "Google Meet", organizer, attendees,
        });

        await transporter.sendMail({
            from: `${company.name} <${organizer}>`,
            to: attendees,
            bcc: process.env.NODE_MAILER_TO,
            replyTo: process.env.NODE_MAILER_TO || company.email,
            subject: `Your call with ${company.name} — ${when(visitorTz)}`,
            html: `
                <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0b1b2b">
                    <h2 style="margin:0 0 12px">Your call is booked</h2>
                    <p style="margin:0 0 6px"><b>When:</b> ${escapeHtml(when(visitorTz))}</p>
                    <p style="margin:0 0 6px"><b>Duration:</b> ${booking.slotMinutes} minutes</p>
                    ${meetUrl ? `<p style="margin:0 0 6px"><b>Where:</b> <a href="${escapeHtml(meetUrl)}">${escapeHtml(meetUrl)}</a></p>` : ""}
                    <p style="margin:0 0 6px"><b>Booked by:</b> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
                    ${guests.length ? `<p style="margin:0 0 6px"><b>Guests:</b> ${escapeHtml(guests.join(", "))}</p>` : ""}
                    ${notes ? `<p style="margin:12px 0 0;white-space:pre-wrap"><b>Topic:</b> ${escapeHtml(notes)}</p>` : ""}
                    <p style="margin:18px 0 0;color:#51657a">Need to reschedule? Just reply to this email.</p>
                </div>`,
            icalEvent: {method: "REQUEST", filename: "invite.ics", content: ics},
        });

        return json({success: true}, 200);
    } catch (err) {
        logMailFailure("booking", err);
        return json({success: false, message: "Failed to send invite"}, 500);
    }
}
