import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { Resend } from "resend";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface EnquiryPayload {
  name?: string;
  company?: string;
  phone?: string;
  email?: string;
  requirement?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;
    const name = (body.name ?? "").trim();
    const company = (body.company ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const email = (body.email ?? "").trim();
    const requirement = (body.requirement ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || !phone || !email || !requirement || !message) {
      return NextResponse.json(
        { error: "Please fill in Name, Phone, Email, Requirement, and Message." },
        { status: 400 }
      );
    }

    const toEmail = process.env.ENQUIRY_TO_EMAIL || "ahamzqaz@gmail.com";
    const subject = `New HVAC Enquiry: ${requirement} — ${name}${company ? ` (${company})` : ""}`;
    const textBody = [
      "New Website Enquiry — SMR DuctoCraft",
      "--------------------------------------",
      `Name: ${name}`,
      `Company: ${company || "Not specified"}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Requirement: ${requirement}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #111315; line-height: 1.6;">
        <h2 style="margin-bottom: 12px; color: #0d0d0d;">New Website Enquiry — SMR DuctoCraft</h2>
        <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
          <tr><td style="padding: 6px 0; font-weight: bold;">Name:</td><td>${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Company:</td><td>${escapeHtml(company || "Not specified")}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Phone:</td><td>${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Requirement:</td><td>${escapeHtml(requirement)}</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 12px; background: #f6f5f2; border-left: 3px solid #ed7902;">
          <strong>Message:</strong><br/>
          ${escapeHtml(message).replace(/\n/g, "<br/>")}
        </div>
      </div>
    `;

    // 1. Resend Delivery
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const from = process.env.RESEND_FROM_EMAIL || "SMR DuctoCraft <onboarding@resend.dev>";
      const { error } = await resend.emails.send({
        from,
        to: [toEmail],
        replyTo: email,
        subject,
        text: textBody,
        html: htmlBody,
      });

      if (error) {
        console.error("Resend delivery error:", error);
        return NextResponse.json(
          { error: "Unable to send email right now. Please use WhatsApp or call us directly." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "resend" });
    }

    // 2. SMTP Delivery (Nodemailer)
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER,
        to: toEmail,
        replyTo: email,
        subject,
        text: textBody,
        html: htmlBody,
      });

      return NextResponse.json({ ok: true, mode: "smtp" });
    }

    // 3. Graceful fallback when mail credentials are not yet configured
    return NextResponse.json({ ok: true, mode: "whatsapp-fallback" });
  } catch (err) {
    console.error("Enquiry route error:", err);
    return NextResponse.json(
      { error: "Failed to process enquiry. Please contact us via WhatsApp or phone." },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
