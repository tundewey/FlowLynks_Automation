import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactPayloadSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = contactPayloadSchema.safeParse(json);
  if (!parsed.success) {
    const first = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      { error: "Validation failed", fields: first },
      { status: 400 },
    );
  }

  const { name, email, company, message } = parsed.data;

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const formspreeId = process.env.FORMSPREE_FORM_ID?.trim();

  if (resendKey && toEmail) {
    try {
      const resend = new Resend(resendKey);
      const from =
        process.env.RESEND_FROM_EMAIL?.trim() ||
        "FlowLynks <onboarding@resend.dev>";

      const { error } = await resend.emails.send({
        from,
        to: [toEmail],
        replyTo: email,
        subject: `[FlowLynks contact] ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          company ? `Company: ${company}` : null,
          "",
          message,
        ]
          .filter(Boolean)
          .join("\n"),
      });

      if (error) {
        console.error("[contact] Resend error:", error);
        return NextResponse.json(
          { error: "Failed to send message. Try again later." },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true });
    } catch (e) {
      console.error("[contact] Resend exception:", e);
      return NextResponse.json(
        { error: "Failed to send message. Try again later." },
        { status: 502 },
      );
    }
  }

  if (formspreeId) {
    try {
      const fsRes = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          company: company ?? "",
          message,
        }),
      });

      if (!fsRes.ok) {
        const t = await fsRes.text();
        console.error("[contact] Formspree error:", fsRes.status, t);
        return NextResponse.json(
          { error: "Failed to send message. Try again later." },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true });
    } catch (e) {
      console.error("[contact] Formspree exception:", e);
      return NextResponse.json(
        { error: "Failed to send message. Try again later." },
        { status: 502 },
      );
    }
  }

  console.warn(
    "[contact] No RESEND_API_KEY+CONTACT_TO_EMAIL or FORMSPREE_FORM_ID configured",
  );
  return NextResponse.json(
    {
      error:
        "Contact form is not configured. Set RESEND_API_KEY and CONTACT_TO_EMAIL, or FORMSPREE_FORM_ID in .env.local.",
    },
    { status: 503 },
  );
}
