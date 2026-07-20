import { Resend } from 'resend'

export async function sendContactEmail({ name, email, message }) {
  if (!name || !email || !message) {
    return { status: 400, body: { error: 'Missing required fields' } }
  }

  const resend = new Resend(process.env.RESEND_API_KEY)

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: process.env.RESEND_TO_EMAIL,
      replyTo: email,
      subject: `New message from ${name} via portfolio`,
      text: `From: ${name} <${email}>\n\n${message}`,
    })
    return { status: 200, body: { success: true } }
  } catch (error) {
    return { status: 500, body: { error: 'Failed to send email' } }
  }
}
