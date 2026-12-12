import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || !body.email) {
    return NextResponse.json({ ok: false, error: "Missing required fields." }, { status: 400 });
  }

  const submittedAt = new Date().toISOString();
  console.log("[quiz-results] new submission", { ...body, submittedAt });

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "readiness_quiz",
          ...body,
          submittedAt,
        }),
      });
    } catch (error) {
      console.error("[quiz-results] failed to log to webhook", error);
    }
  }

  return NextResponse.json({ ok: true });
}
