// Sends one test email using the settings in .env, and explains any failure.
// Run:  npm run test:mail
import fs from "node:fs";
import nodemailer from "nodemailer";

// minimal .env reader (no extra packages needed)
if (fs.existsSync(".env")) {
    for (const line of fs.readFileSync(".env", "utf8").split(/\r?\n/)) {
        const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
        if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
    }
}

const {NODE_MAILER_EMAIL: user, NODE_MAILER_PASSWORD: pass = "", NODE_MAILER_TO: to} = process.env;
const missing = ["NODE_MAILER_EMAIL", "NODE_MAILER_PASSWORD", "NODE_MAILER_TO"].filter((k) => !process.env[k]);
if (missing.length) {
    console.error("✗ Missing in .env:", missing.join(", "));
    process.exit(1);
}

const transporter = nodemailer.createTransport({service: "Gmail", auth: {user, pass: pass.replace(/\s+/g, "")}});

try {
    console.log(`1/2 Logging in to Gmail as ${user} …`);
    await transporter.verify();
    console.log("    ✓ Gmail accepted the login");
    console.log(`2/2 Sending a test email to ${to} …`);
    const info = await transporter.sendMail({
        from: `Diginnovain website <${user}>`,
        to,
        subject: "Test email from the Diginnovain website",
        text: "If you can read this, the contact form email settings work.",
    });
    console.log("    ✓ Sent. Gmail response:", info.response);
    console.log(`\nCheck the inbox of ${to} (and its spam/junk folder).`);
} catch (err) {
    console.error("✗ Failed:", err.code || "", err.response || err.message);
    if (err.code === "EAUTH") {
        console.error("  → Gmail rejected the login. Create a new App password: Google Account → Security →");
        console.error("    2-Step Verification (must be ON) → App passwords, and put the 16 letters in NODE_MAILER_PASSWORD.");
    }
    process.exit(1);
}
