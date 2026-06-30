// app/api/contact/route.ts
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASS,
  },
  pool: true,
  maxConnections: 2,
});

export async function POST(req: Request) {
  try {
    const { name, business, email, service, budget, message } = await req.json();

    if (!name || !email || !service || !budget || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Fire and forget — respond instantly
    Promise.all([

      // ── 1. Internal email to you ──
      transporter.sendMail({
        from: `"Nocsha Studio" <${process.env.GMAIL_USER}>`,
        to: process.env.GMAIL_USER,
        replyTo: email,
        subject: `New Enquiry from ${name} — ${service}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:32px;background:#f8f9fb;border-radius:16px;">
            <div style="background:#131929;padding:24px 32px;border-radius:12px;margin-bottom:24px;">
              <h1 style="color:#F5C200;margin:0;font-size:22px;">New Project Enquiry</h1>
              <p style="color:rgba(255,255,255,0.5);margin:8px 0 0;font-size:14px;">Nocsha Studio — Contact Form</p>
            </div>
            <table style="width:100%;border-collapse:collapse;">
              ${[
                ["Full Name",     name],
                ["Business Name", business || "—"],
                ["Email",         email],
                ["Service",       service],
                ["Budget",        budget],
              ].map(([label, value]) => `
                <tr>
                  <td style="padding:12px 16px;background:white;border-bottom:1px solid #f0f0f0;font-size:13px;color:rgba(19,25,41,0.45);font-weight:600;width:140px;">${label}</td>
                  <td style="padding:12px 16px;background:white;border-bottom:1px solid #f0f0f0;font-size:14px;color:#131929;font-weight:500;">${value}</td>
                </tr>
              `).join("")}
            </table>
            <div style="margin-top:16px;background:white;border-radius:12px;padding:20px 24px;">
              <p style="font-size:13px;color:rgba(19,25,41,0.45);font-weight:600;margin:0 0 8px;">Project Details</p>
              <p style="font-size:14px;color:#131929;line-height:1.7;margin:0;">${message.replace(/\n/g, "<br/>")}</p>
            </div>
            <div style="margin-top:24px;text-align:center;">
              <a href="mailto:${email}" style="display:inline-block;background:#F5C200;color:#131929;font-weight:700;font-size:14px;padding:14px 32px;border-radius:100px;text-decoration:none;">
                Reply to ${name} →
              </a>
            </div>
          </div>
        `,
      }),

      // ── 2. Confirmation email to client ──
      transporter.sendMail({
        from: `"Nocsha Studio" <${process.env.GMAIL_USER}>`,
        to: email,
        replyTo: process.env.GMAIL_USER,
        subject: `We've received your enquiry, ${name.split(" ")[0]} 👋`,
        html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f0f2f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f2f5;padding:40px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- HEADER -->
        <tr>
          <td style="background:#131929;border-radius:16px 16px 0 0;padding:20px 32px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td width="180" style="vertical-align:middle;">
                  <img src="https://res.cloudinary.com/dvpxgx5gr/image/upload/v1782583775/whitelogo_pvejwk.png"
                    alt="Nocsha Studio" width="180" height="44" style="display:block;" />
                </td>
                <td align="right" style="vertical-align:middle;">
                  <span style="display:inline-block;background:rgba(245,194,0,0.15);border:1px solid rgba(245,194,0,0.3);color:#F5C200;font-size:11px;font-weight:600;padding:5px 12px;border-radius:100px;">
                    Enquiry Received
                  </span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- GOLD LINE -->
        <tr>
          <td style="background:linear-gradient(90deg,#F5C200,#f0b800,#e6a800);height:3px;"></td>
        </tr>

        <!-- BODY -->
        <tr>
          <td style="background:#ffffff;padding:40px 32px;">
            <h1 style="margin:0 0 8px;font-size:24px;font-weight:700;color:#131929;letter-spacing:-0.5px;">
              Hey ${name.split(" ")[0]}, you're all set! 👋
            </h1>
            <p style="margin:0 0 28px;font-size:14px;color:rgba(19,25,41,0.55);line-height:1.7;">
              Thanks for reaching out. I'll personally review your enquiry and reply within <strong style="color:#131929;">24 hours</strong>.
            </p>

            <div style="height:1px;background:#f0f2f5;margin-bottom:28px;"></div>

            <p style="margin:0 0 14px;font-size:11px;font-weight:700;color:rgba(19,25,41,0.35);letter-spacing:1.2px;text-transform:uppercase;">
              Your Submission Summary
            </p>

            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
              ${[
                ["Service",  service],
                ["Budget",   budget],
                ["Business", business || "—"],
              ].map(([label, value]) => `
                <tr>
                  <td style="padding:14px 16px;background:#f8f9fb;border-radius:8px;border-left:3px solid #F5C200;">
                    <p style="margin:0 0 3px;font-size:11px;font-weight:600;color:rgba(19,25,41,0.4);text-transform:uppercase;letter-spacing:0.8px;">${label}</p>
                    <p style="margin:0;font-size:14px;font-weight:600;color:#131929;">${value}</p>
                  </td>
                </tr>
                <tr><td style="height:8px;"></td></tr>
              `).join("")}
            </table>

            <div style="height:1px;background:#f0f2f5;margin-bottom:28px;"></div>

            <p style="margin:0 0 14px;font-size:11px;font-weight:700;color:rgba(19,25,41,0.35);letter-spacing:1.2px;text-transform:uppercase;">
              What Happens Next
            </p>

            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
              ${[
                ["01", "I review your project details carefully"],
                ["02", "I reach out within 24 hours to schedule a call"],
                ["03", "We align on scope and I send you a clear proposal"],
              ].map(([num, text]) => `
                <tr>
                  <td width="40" style="vertical-align:top;padding-bottom:16px;">
                    <div style="width:28px;height:28px;background:#F5C200;border-radius:6px;text-align:center;line-height:28px;font-size:11px;font-weight:800;color:#131929;">${num}</div>
                  </td>
                  <td style="vertical-align:middle;padding-bottom:16px;padding-left:12px;">
                    <p style="margin:0;font-size:13px;color:rgba(19,25,41,0.7);font-weight:500;line-height:28px;">${text}</p>
                  </td>
                </tr>
              `).join("")}
            </table>

            <div style="background:#f8f9fb;border-radius:12px;padding:18px 20px;border:1px solid #eef0f3;">
              <p style="margin:0;font-size:13px;color:rgba(19,25,41,0.6);line-height:1.7;">
                💬 <strong style="color:#131929;">Have something to add?</strong> Just reply to this email — it comes straight to me. No support tickets, no bots.
              </p>
            </div>
          </td>
        </tr>

        <!-- FOOTER -->
        <tr>
          <td style="padding:24px 32px;text-align:center;">
            <a href="mailto:${process.env.GMAIL_USER}}"
              style="display:inline-block;background:#F5C200;color:#131929;font-size:14px;font-weight:700;padding:14px 36px;border-radius:100px;text-decoration:none;margin-bottom:16px;">
              Reply to Nocsha Studio →
            </a>
            <p style="margin:0;font-size:12px;color:rgba(19,25,41,0.35);line-height:1.8;">
              You received this email because you submitted a project enquiry.<br/>
              Nocsha Studio · ${process.env.GMAIL_USER}
            </p>
          </td>
        </tr>

        <tr><td style="height:16px;"></td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>
        `,
      }),

    ]).catch((err) => console.error("Email error:", err));

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}