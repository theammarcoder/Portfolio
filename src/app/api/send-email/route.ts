import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const user = process.env.EMAIL_USER || "hafiazamaarmazhar757@gmail.com";
    const pass = process.env.EMAIL_APP_PASSWORD;
    
    if (!pass) {
      return NextResponse.json({ error: "Email credentials missing" }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass,
      },
    });

    const subjectLine = `💼 ${name} sent you a message from your portfolio`;

    const info = await transporter.sendMail({
      from: `"Portfolio Contact Form" <${user}>`,
      to: "hafiazamaarmazhar757@gmail.com",
      subject: subjectLine,
      replyTo: email,
      text: `New message from ${name} (${email})\n\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb; border-radius: 8px;">
          <div style="background: linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%); padding: 30px; border-radius: 8px 8px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">📬 New Contact Form Message</h1>
          </div>
          <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            <div style="margin-bottom: 20px; padding: 15px; background-color: #f3f4f6; border-left: 4px solid #7c3aed; border-radius: 4px;">
              <h2 style="margin: 0 0 10px 0; color: #1f2937; font-size: 20px;">From: ${name}</h2>
              <p style="margin: 5px 0; color: #6b7280;">
                <strong>Email:</strong> <a href="mailto:${email}" style="color: #7c3aed; text-decoration: none;">${email}</a>
              </p>
            </div>
            <div style="margin-top: 20px;">
              <h3 style="color: #1f2937; font-size: 16px; margin-bottom: 10px;">Message:</h3>
              <div style="padding: 15px; background-color: #f9fafb; border-radius: 4px; line-height: 1.6; color: #374151;">
                ${message.replace(/\n/g, "<br/>")}
              </div>
            </div>
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center;">
              <a href="mailto:${email}" style="display: inline-block; background-color: #7c3aed; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold;">Reply to ${name}</a>
            </div>
          </div>
          <div style="text-align: center; margin-top: 20px; color: #9ca3af; font-size: 12px;">
            <p>Sent from your portfolio contact form</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true, id: info.messageId });
  } catch (error) {
    console.error("Failed to send email:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}


