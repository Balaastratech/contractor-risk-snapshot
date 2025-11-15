import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const message = body?.message as string | undefined;
    const fromEmail = body?.from as string | undefined;

    if (!message || message.trim().length < 5) {
      return NextResponse.json(
        { error: "Feedback message must be at least 5 characters." },
        { status: 400 }
      );
    }

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 587);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const from = process.env.SMTP_FROM;
    const to = process.env.EMAIL_TO;

    if (!host || !user || !pass || !from || !to) {
      // In demo mode, just log and return success without sending.
      console.log("[feedback] SMTP not fully configured; skipping real send.", {
        hasHost: !!host,
        hasUser: !!user,
        hasPass: !!pass,
        hasFrom: !!from,
        hasTo: !!to
      });

      return NextResponse.json({ ok: true, demo: true }, { status: 200 });
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass }
    });

    await transporter.sendMail({
      from,
      to,
      subject: "Contractor Risk Snapshot feedback",
      text: `From: ${fromEmail || "anonymous"}\n\n${message}`
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Feedback API error", error);
    return NextResponse.json(
      { error: "Unable to submit feedback right now." },
      { status: 500 }
    );
  }
}
