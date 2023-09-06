import nodemailer from 'nodemailer';

export async function POST(req: Request) {

    const { date, time, name, email, message } = await req.json();

    try {
        const newDate = new Date(date)

        const day = newDate.getDay() < 10 ? `0${newDate.getDay()}` : newDate.getDay();
        const month = newDate.getMonth() < 9 ? `0${newDate.getMonth() + 1}` : `${newDate.getMonth() + 1}`;
        const year = `${newDate.getFullYear()}`
        const transporter = nodemailer.createTransport({
            service: 'Gmail',
            auth: {
                user: process.env.NODE_MAILER_EMAIL,
                pass: process.env.NODE_MAILER_PASSWORD,
            },
        });

        const mailOptions = {
            from: process.env.NODE_MAILER_EMAIL,
            to: process.env.NODE_MAILER_TO,
            subject: 'New Message',
            html: `
                    <div>
                         <p>
                            Date: <b>${day + '/' + month + '/' + year}</b>
                            Time: <b>${time}</b>
                            Name: <b>${name}</b><br/>
                            Email: <b>${email}</b><br/>
                            Message: <b>${message}</b>
                         </p>
                    </div>
            `,
        };

        await transporter.sendMail(mailOptions);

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
