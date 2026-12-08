import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePayload(body: ContactPayload) {
  const errors: Record<string, string> = {};

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (subject.length < 3) {
    errors.subject = "Please include a brief subject (at least 3 characters).";
  } else if (subject.length > 150) {
    errors.subject = "Subject must be 150 characters or fewer.";
  }

  if (message.length < 10) {
    errors.message = "Please enter a message (at least 10 characters).";
  } else if (message.length > 3000) {
    errors.message = "Message must be 3000 characters or fewer.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    cleaned: { name, email, subject, message },
  };
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const { isValid, errors, cleaned } = validatePayload(body);

  if (!isValid) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please fix the highlighted fields before submitting.",
        errors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL;

  if (resendApiKey && recipientEmail) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [recipientEmail],
          reply_to: cleaned.email,
          subject: `[Portfolio] ${cleaned.subject}`,
          text: `From: ${cleaned.name} <${cleaned.email}>\n\n${cleaned.message}`,
        }),
      });

      if (!response.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "The configured email service rejected the request. Please try again later.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "live",
        message: "Thank you! Your message has been sent.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to reach the configured email provider.",
        },
        { status: 502 }
      );
    }
  }

  // Honest demo mode when no email service environment variables are configured
  return NextResponse.json({
    ok: true,
    mode: "demo",
    message:
      "Demo Mode: Your message passed validation, but no email backend is configured yet (set RESEND_API_KEY and CONTACT_RECIPIENT_EMAIL in .env.local to send live emails).",
  });
}
