import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const RATE_LIMIT_MS = 60 * 60 * 1000 // 1 hour
const ipLastSeen = new Map<string, number>()

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get('x-real-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    'unknown'
  const now = Date.now()
  const last = ipLastSeen.get(ip)

  if (last && now - last < RATE_LIMIT_MS) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429 })
  }

  const { message } = await req.json()

  if (!message?.trim()) {
    return NextResponse.json({ error: 'Message is required.' }, { status: 400 })
  }

  if (message.length > 2000) {
    return NextResponse.json({ error: 'Message too long.' }, { status: 400 })
  }

  ipLastSeen.set(ip, now)

  await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: process.env.FEEDBACK_RECIPIENT_EMAIL!,
    subject: 'New feedback from ascend.io',
    text: message,
  })

  return NextResponse.json({ ok: true })
}
