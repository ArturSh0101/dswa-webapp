import { google } from "googleapis";
const { OAuth2 } = google.auth

export async function POST(req) {


    try {

        const oAuth2CLient = new OAuth2('766640659725-vi8m5h6uopfd5s7aqm1p61370eg7pnn5.apps.googleusercontent.com', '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')
        oAuth2CLient.setCredentials({ refresh_token: '1//04wTJAzuiU89wCgYIARAAGAQSNwF-L9IrExDrbtWJFqAE7uVTA30mo0ruhgJNfExE8QYwlICxhqCgypPuGkPt5Qy9al_rH2OYFaw' })
        const calendar = google.calendar({ version: 'v3', auth: oAuth2CLient });
        const { data, dataform } = await req.json();
        // authenticates the service account to be used in this context


        // allows you to use drive API methods e.g. listing files, creating files.
        const startDate = new Date(data)
        const endDate = new Date(data)
        endDate.setMinutes(endDate.getMinutes() + 30)
        const event = {
            summary: 'Meeting',
            description: 'This is a sample event description',
            start: {
                dateTime: startDate,
                timeZone: 'America/Los_Angeles',
            },
            end: {
                dateTime: endDate,
                timeZone: 'America/Los_Angeles',
            },
            attendees: [{ email: dataform.email }],
            colorId: 1
        };

        calendar.freebusy.query({
            resource: {
                timeMin: startDate,
                timeMax: endDate,
                timeZone: 'America/Los_Angeles',
                items: [{ id: 'primary' }]
            }
        },
            (err, res) => {
                if (err) return console.error(err)
                const eventsArr = res.data.calendars.primary.busy
                if (eventsArr.length === 0) return calendar.events.insert({
                    calendarId: 'primary',
                    resource: event,
                }, (err, res) => {
                    if (err) {
                        console.error('Error adding event:', err);
                        return;
                    }

                });
            }
        )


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