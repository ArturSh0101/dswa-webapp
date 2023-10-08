import nodemailer from 'nodemailer';

function generateICal(mailto, date) {

    const start = new Date(date)
    const end = new Date(date)
    end.setMinutes(end.getMinutes() + 30)
    const yearStart = start.getUTCFullYear();
    const monthStart = (start.getUTCMonth() + 1).toString().padStart(2, '0');
    const dayStart = start.getUTCDate().toString().padStart(2, '0');
    const hourStart = start.getUTCHours().toString().padStart(2, '0');
    const minuteStart = start.getUTCMinutes().toString().padStart(2, '0');
    const secondStart = start.getUTCSeconds().toString().padStart(2, '0');
    const yearEnd = end.getUTCFullYear();
    const monthEnd = (end.getUTCMonth() + 1).toString().padStart(2, '0');
    const dayEnd = end.getUTCDate().toString().padStart(2, '0');
    const hourEnd = end.getUTCHours().toString().padStart(2, '0');
    const minuteEnd = end.getUTCMinutes().toString().padStart(2, '0');
    const secondEnd = end.getUTCSeconds().toString().padStart(2, '0');

    // Format the components into the desired format
    const formattedDateStart = `${yearStart}${monthStart}${dayStart}T${hourStart}${minuteStart}${secondStart}Z`;
    // Format the components into the desired format
    const formattedDateEnd = `${yearEnd}${monthEnd}${dayEnd}T${hourEnd}${minuteEnd}${secondEnd}Z`;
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
ATTENDEE;ROLE=REQ-PARTICIPANT;PARTSTAT=ACCEPTED;RSVP=TRUE:MAILTO:${mailto}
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

    const { data, emails } = await req.json();

    try {
        const transporter = nodemailer.createTransport({
            service: 'Gmail',
            auth: {
                user: process.env.NODE_MAILER_EMAIL,
                pass: process.env.NODE_MAILER_PASSWORD,
            },
        });
        await emails.forEach((i) => {
            const mailOptions = {
                from: process.env.NODE_MAILER_EMAIL,
                to: i.email,
                subject: 'Meeting Invite from Diginnovain',
                text: 'Please join us for a meeting.',
                html: `<div style="display: flex; flex-direction: column; width: min-content; align-items: center; justify-content: center; border: 2px solid black; border-radius: 4px; padding: 4px; gap: 4px">
                <div style="font-size: 14px; margin: 0; white-space: nowrap">Please join to meet by clicking</div> <a href="${process.env.GOOGLE_MEET_URL}" style="text-decoration: none; color: white; font-size: 16px; padding: 10px; background-color: #0078D4; text-align: center; border-radius: 5px; margin-top: 10px; cursor: pointer; display: block; width: min-content">Button</a>
                </div>`,
                attachments: [
                    {
                        filename: 'invite.ics',  // ICS file contains the meeting details
                        content: generateICal(i.email, data)  // Generate ICS content (explained below)
                    }
                ]
            };


            transporter.sendMail(mailOptions);
        })


        return new Response(
            JSON.stringify({ message: 'Email sent successfully', success: true }),
            {
                status: 200,
            }
        )

    } catch (err) {

        console.log(err);

        return new Response(
            JSON.stringify({ message: 'Failed to send email', success: false }),
            {
                status: 500,
            }
        )
    }
}