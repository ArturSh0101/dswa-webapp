import { google } from "googleapis"

// authenticates the service account to be used in this context
const auth = new google.auth.GoogleAuth({
    // your credentials to authenticate
    keyFile: process.cwd() + "/token.json",
    // the actions you are permissed to perform using this API, in this case
    // all CRUD operations are permissed, check out
    // [ https://developers.google.com/drive/api/guides/api-specific-auth ]
    // for more advice on scopes
    scopes: ["https://www.googleapis.com/auth/calendar"],
})

export const getData = async (data: any, dataform: any) => {

    // allows you to use drive API methods e.g. listing files, creating files.

    const calendar: any = google.calendar({ version: 'v3', auth });
    const event = {
        summary: 'Sample Event',
        location: 'Somewhere',
        description: 'This is a sample event description',
        start: {
            dateTime: `${data.date}T${data.time}`,
            timeZone: 'America/Los_Angeles',
        },
        end: {
            dateTime: `${data.date}T${data.time}`,
            timeZone: 'America/Los_Angeles',
        },
        attendees: [{ email: dataform.email }],
        reminders: {
            useDefault: false,
            overrides: [{ method: 'email', minutes: 24 * 60 }],
        },
    };

    calendar.events.insert({
        calendarId: 'primary',
        resource: event,
    }, (err: any, res: any) => {
        if (err) {
            console.error('Error adding event:', err);
            return;
        }
        console.log('Event created:', res.data);
    });

}