import { google } from "googleapis";

export async function POST(req) {


    try {

        //
        const { data, dataform } = await req.json();

        // authenticates the service account to be used in this context
        console.log(process.cwd() + "/token.json", '11111111111111111111')
        const auth = new google.auth.GoogleAuth({
            keyFile: process.cwd() + "/token.json",

            scopes: ["https://www.googleapis.com/auth/calendar"],
        })

        // allows you to use drive API methods e.g. listing files, creating files.
        console.log(auth, '2222222222222222222222222222222222222')
        const calendar = google.calendar({ version: 'v3', auth });
        console.log(calendar, '3333333333333333333333333333333333333')
        const event = {
            summary: 'Sample Event',
            location: 'Somewhere',
            description: 'This is a sample event description',
            start: {
                dateTime: `${data.date}`,
                timeZone: 'America/Los_Angeles',
            },
            end: {
                dateTime: `${data.date}`,
                timeZone: 'America/Los_Angeles',
            },
            attendees: [{ email: dataform.email }],
            reminders: {
                useDefault: false,
                overrides: [{ method: 'email', minutes: 24 * 60 }],
            },
        };
        console.log(event, '444444444444444444444444444444444444444')
        calendar.events.insert({
            calendarId: 'primary',
            resource: event,
        }, (err, res) => {
            if (err) {
                console.error('Error adding event:', err);
                return;
            }
            console.log('Event created:', res.data);
        });

        console.log('55555555555555555555555555555555555555')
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