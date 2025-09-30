
import { Resend } from 'resend';

export async function POST(req: Request) {
  const { name, email, message } = await req.json();
  if (!name || !email || !message) {
    return Response.json({ ok: false, error: 'Missing fields' }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || 'owner@example.com';

  if (!key) {
    console.log('Contact form submission (email not configured)', { name, email, message });
    return Response.json({ ok: true, queued: false, note: 'Email service not configured; logged only.' });
  }

  const resend = new Resend(key);
  try {
    await resend.emails.send({
      from: 'FairByte <noreply@fairbyte.dev>',
      to,
      subject: `[FairByte] New message from ${name}`,
      text: `From: ${name} <${email}>

${message}`,
    });
    return Response.json({ ok: true, queued: true });
  } catch (e: any) {
    console.error('Resend error', e);
    return Response.json({ ok: false, error: 'Failed to send email' }, { status: 500 });
  }
}
