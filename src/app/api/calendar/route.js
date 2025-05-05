import nodemailer from 'nodemailer';

function generateICal(emails, date) {

    const formattedEmails = emails.map(email => `ATTENDEE;ROLE=REQ-PARTICIPANT;PARTSTAT=ACCEPTED;RSVP=TRUE:MAILTO:${email.value}\n`);

    const start = new Date(date);
    const end = new Date(start.getTime() + 30 * 60 * 1000);

    const formattedDate = date => date.toISOString().replace(/[:-]/g, '').slice(0, -5) + 'Z';

    const formattedDateStart = formattedDate(start);
    const formattedDateEnd = formattedDate(end);

    const icalContent = `
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Example Inc.//Example Calendar//EN
CALSCALE:GREGORIAN
BEGIN:VEVENT
UID:meeting123@example.com
DTSTAMP:20211001T120000Z
DTSTART:${formattedDateStart}
DTEND:${formattedDateEnd}
SUMMARY:Meeting Invite
DESCRIPTION:Please join us for a meeting. This is a longer description of the event.
LOCATION:Conference Room
ORGANIZER:MAILTO:${process.env.NODE_MAILER_EMAIL}
STATUS:CONFIRMED
SEQUENCE:1
RRULE:FREQ=WEEKLY;COUNT=5
EXDATE:20211008T130000Z,20211015T130000Z
RECURRENCE-ID:20211015T130000Z
${formattedEmails}
ATTACH;FMTTYPE=application/pdf:http://example.com/document.pdf
URL:http://example.com/meeting-details
GEO:37.386013;-122.082932
CATEGORIES:MEETING
COLOR:#FF5733
PRIORITY:1
TRANSP:OPAQUE
LAST-MODIFIED:20211001T120000Z
CREATED:20211001T120000Z
END:VEVENT
END:VCALENDAR
`;
    return icalContent;
}

export async function POST(req) {

    const {date, emails} = await req.json();

    const _emails = emails.map((email) => {
        return email.email;
    })

    try {
        const transporter = nodemailer.createTransport({
            service: 'Gmail',
            auth: {
                user: process.env.NODE_MAILER_EMAIL,
                pass: process.env.NODE_MAILER_PASSWORD,
            },
        });

        const mailOptions = {
            from: process.env.NODE_MAILER_EMAIL,
            to: [..._emails, process.env.NODE_MAILER_TO],
            subject: 'Meeting Invite from Diginnovain',
            text: 'Please join us for a meeting.',
            html: `<div>
                    <span>Please join the meet by clicking the </span>
                    <a href="${process.env.GOOGLE_MEET_URL}" style="font-size: 16px; font-weight: bold">Link</a>
                </div>`,
            attachments: [
                {
                    filename: 'invite.ics',  // ICS file contains the meeting details
                    content: generateICal(emails, date)  // Generate ICS content (explained below)
                }
            ]
        };

        await transporter.sendMail(mailOptions);

        return new Response(
            JSON.stringify({message: 'Email sent successfully', success: true}),
            {
                status: 200,
            }
        )

    } catch (err) {

        console.log(err);

        return new Response(
            JSON.stringify({message: 'Failed to send email', success: false}),
            {
                status: 500,
            }
        )
    }
}