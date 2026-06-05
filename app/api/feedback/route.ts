import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json()

  if (!message?.trim()) {
    return NextResponse.json({ error: 'Message is required.' }, { status: 400 })
  }

  // ── TO SEND BY EMAIL ──────────────────────────────────────────────────────
  // Install Resend: npm install resend
  // Then replace the console.log below with:
  //
  // import { Resend } from 'resend'
  // const resend = new Resend(process.env.RESEND_API_KEY)
  // await resend.emails.send({
  //   from: 'feedback@ascend.io',
  //   to: 'your@email.com',
  //   subject: 'New feedback from ascend.io',
  //   text: `Name: ${name || 'Anonymous'}\nEmail: ${email || 'Not provided'}\n\n${message}`,
  // })
  // ─────────────────────────────────────────────────────────────────────────

  console.log('[feedback]', { name, email, message })

  return NextResponse.json({ ok: true })
}
