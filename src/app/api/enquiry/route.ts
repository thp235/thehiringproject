import { NextResponse } from "next/server";

const REQUIRED_FIELDS = [
  "fullName",
  "email",
  "phone",
  "currentCountry",
  "currentRole",
  "experience",
] as const;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const missing = REQUIRED_FIELDS.filter((field) => !body[field]);
  if (missing.length > 0) {
    return NextResponse.json(
      { ok: false, error: `Missing required fields: ${missing.join(", ")}` },
      { status: 400 }
    );
  }

  const submittedAt = new Date().toISOString();

  // TODO: wire this up to an email provider too (Resend, Postmark, SendGrid)
  // if you also want an email per enquiry, not just the sheet row.
  console.log("[enquiry] new submission", { ...body, submittedAt });

  // Appends a row to the team's Google Sheet via a bound Apps Script Web
  // App — set GOOGLE_SHEETS_WEBHOOK_URL (see README for the Apps Script
  // snippet to deploy). Failing to log to the sheet never blocks the
  // visitor's enquiry/download from succeeding.
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, submittedAt }),
      });
    } catch (error) {
      console.error("[enquiry] failed to log to Google Sheet", error);
    }
  }

  return NextResponse.json({ ok: true });
}
