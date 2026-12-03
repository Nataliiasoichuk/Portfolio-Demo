// Receives a message from the contact form and emails it to Nataliia through Resend.
// Needs the RESEND_API_KEY environment variable in Vercel (Settings → Environment Variables).
// Without it every message is refused, and the form shows "Your message wasn’t sent…" with the email address.

const TO = "nataliiasoichuk@gmail.com";
// Resend's test sender works without a verified domain, but only for mail to the account owner.
const FROM = "Portfolio <onboarding@resend.dev>";
const MESSAGE_MAX = 1000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Body = { name?: unknown; email?: unknown; message?: unknown };

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return Response.json({ error: "Email service is not set up" }, { status: 503 });

  let body: Body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
  const name = text(body.name).slice(0, 200);
  const email = text(body.email);
  const message = text(body.message);
  if (!name || !EMAIL.test(email) || !message || message.length > MESSAGE_MAX) {
    return Response.json({ error: "Check the fields" }, { status: 422 });
  }

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: `Portfolio: message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });
  } catch {
    return Response.json({ error: "Email service did not answer" }, { status: 502 });
  }
  if (!response.ok) return Response.json({ error: "Email was not sent" }, { status: 502 });
  return Response.json({ ok: true });
}
