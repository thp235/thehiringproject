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

  // TODO: wire this up to a real destination before launch — e.g.
  //   - send via an email provider (Resend, Postmark, SendGrid), or
  //   - push to a CRM (HubSpot, Notion, Airtable) via its API.
  // For now this just logs the enquiry server-side so the form is testable end-to-end.
  console.log("[enquiry] new submission", {
    ...body,
    submittedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
