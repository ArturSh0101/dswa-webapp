import nodemailer from 'nodemailer';

export async function POST(req: Request) {

    const { name, email, message } = await req.json();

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
            to: process.env.NODE_MAILER_TO,
            subject: 'New Message',
            html: `
                    <div>
                         <p>
                            Name: <b>${name}</b><br/>
                            Email: <b>${email}</b><br/>
                            Message: <b>${message}</b>
                         </p>
                    </div>
            `,
        };

        await transporter.sendMail(mailOptions);

        return new Response(
            JSON.stringify({ message: 'Email sent successfully', success: true}), 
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
