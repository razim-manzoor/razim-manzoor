import { NextResponse } from "next/server";
import {
  sanitizeContactPayload,
  formatPlainTextEmail,
  formatHtmlEmail,
  type ContactPayload,
} from "@/lib/contact-payload";
import { USER_DATA } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const correlationId = crypto.randomUUID().slice(0, 8);
  try {
    const body: ContactPayload = await request.json().catch(() => ({}));
    const { error, data } = sanitizeContactPayload(body);

    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    if (!data) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    // Honeypot spam trap
    if (data.isSpam) {
      return NextResponse.json({ success: true });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_EMAIL || USER_DATA.contact.email;
    const fromAddress = process.env.RESEND_FROM_EMAIL || "Portfolio Enquiry <onboarding@resend.dev>";

    if (!apiKey) {
      console.error(`[${correlationId}] RESEND_API_KEY is not configured.`);
      return NextResponse.json(
        { error: "Email service is temporarily unavailable. Please reach out via WhatsApp or email directly.", ref: correlationId },
        { status: 500 }
      );
    }

    const textBody = formatPlainTextEmail(data);
    const htmlBody = formatHtmlEmail(data);
    const label = data.inquiryType === "hiring" ? "Hiring" : "Inquiry";
    const subject = `[${label}] ${data.name ? data.name : data.inquiryType === "hiring" ? "Dubai Role" : "New Project"} · razim.work`;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipient],
        reply_to: data.replyTo,
        subject,
        text: textBody,
        html: htmlBody,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!resendResponse.ok) {
      const err = await resendResponse.json().catch(() => ({}));
      console.error(`[${correlationId}] Resend delivery failed`, resendResponse.status, err);
      return NextResponse.json(
        { error: "Could not send message through the email service. Please use WhatsApp or email directly.", ref: correlationId },
        { status: 502 }
      );
    }

    const resendData = await resendResponse.json();
    return NextResponse.json({ success: true, id: resendData.id });
  } catch (error) {
    console.error(`[${correlationId}] Unhandled contact submission error:`, error);
    return NextResponse.json(
      { error: "Internal server error. Please try again or reach out on WhatsApp.", ref: correlationId },
      { status: 500 }
    );
  }
}
