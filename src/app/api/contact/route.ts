import { Resend } from "resend";
import { NextResponse } from "next/server";


export async function POST(req: Request) {
    const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const { name, business, email, service, budget, message } = await req.json();

    if (!name || !email || !service || !budget || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await resend.emails.send({
      from: "Nocsha Studio <onboarding@resend.dev>", // change after domain verified
      to: ["your-gmail@gmail.com"],                  // ← your Gmail here
      replyTo: email,
      subject: `New Enquiry from ${name} — ${service}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #f8f9fb; border-radius: 16px;">
          <div style="background: #131929; padding: 24px 32px; border-radius: 12px; margin-bottom: 24px;">
            <h1 style="color: #F5C200; margin: 0; font-size: 22px;">New Project Enquiry</h1>
            <p style="color: rgba(255,255,255,0.5); margin: 8px 0 0; font-size: 14px;">Nocsha Studio — Contact Form</p>
          </div>

          <table style="width: 100%; border-collapse: collapse;">
            ${[
              ["Full Name",      name],
              ["Business Name",  business || "—"],
              ["Email",          email],
              ["Service",        service],
              ["Budget",         budget],
            ].map(([label, value]) => `
              <tr>
                <td style="padding: 12px 16px; background: white; border-bottom: 1px solid #f0f0f0; font-size: 13px; color: rgba(19,25,41,0.45); font-weight: 600; width: 140px; border-radius: 4px;">${label}</td>
                <td style="padding: 12px 16px; background: white; border-bottom: 1px solid #f0f0f0; font-size: 14px; color: #131929; font-weight: 500;">${value}</td>
              </tr>
            `).join("")}
          </table>

          <div style="margin-top: 16px; background: white; border-radius: 12px; padding: 20px 24px;">
            <p style="font-size: 13px; color: rgba(19,25,41,0.45); font-weight: 600; margin: 0 0 8px;">Project Details</p>
            <p style="font-size: 14px; color: #131929; line-height: 1.7; margin: 0;">${message.replace(/\n/g, "<br/>")}</p>
          </div>

          <div style="margin-top: 24px; text-align: center;">
            <a href="mailto:${email}" style="display: inline-block; background: #F5C200; color: #131929; font-weight: 700; font-size: 14px; padding: 14px 32px; border-radius: 100px; text-decoration: none;">
              Reply to ${name} →
            </a>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}