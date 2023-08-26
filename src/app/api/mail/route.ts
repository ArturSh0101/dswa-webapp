import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: any) {

    const { name, email, message } = await req.json()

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
            subject: 'new Message',
            text: `${name}\n${email}\n\n${message}`,
        };

        await transporter.sendMail(mailOptions);
        return new NextResponse(JSON.stringify({ message: '', success: true }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });


    } catch (error: any) {
        const err = {

            success: false,
            message: error.message,
        }
        return new NextResponse(JSON.stringify(err), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });;
    }
}
