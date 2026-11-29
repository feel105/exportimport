import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { enquirySchema, type EnquiryFormData } from '@/lib/validations'
import { siteConfig } from '@/config/site'

const MAX_BODY_BYTES = 16 * 1024
const rateLimitMap = new Map<string, number[]>()

function getRateLimitSettings() {
  const max = Number(process.env.RATE_LIMIT_MAX)
  const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS)

  return {
    limit: Number.isFinite(max) && max > 0 ? Math.floor(max) : 10,
    windowMs: Number.isFinite(windowMs) && windowMs > 0 ? Math.floor(windowMs) : 60_000,
  }
}

function isRateLimited(ip: string, limit: number, windowMs: number) {
  const now = Date.now()

  if (rateLimitMap.size > 1000) {
    for (const [key, timestamps] of rateLimitMap) {
      const fresh = timestamps.filter((time) => now - time < windowMs)
      if (fresh.length === 0) {
        rateLimitMap.delete(key)
      } else {
        rateLimitMap.set(key, fresh)
      }
    }
  }

  const timestamps = (rateLimitMap.get(ip) || []).filter((time) => now - time < windowMs)
  if (timestamps.length >= limit) return true

  timestamps.push(now)
  rateLimitMap.set(ip, timestamps)
  return false
}

function getClientIp(req: NextRequest) {
  const forwarded = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  if (forwarded) return forwarded

  return req.headers.get('x-real-ip')?.trim() || 'anonymous'
}

function hasValidOrigin(req: NextRequest) {
  const origin = req.headers.get('origin')
  if (!origin) return true

  try {
    const originHost = new URL(origin).host.toLowerCase()
    const requestHost = (req.headers.get('x-forwarded-host') || req.headers.get('host') || '')
      .split(',')[0]
      .trim()
      .toLowerCase()

    return !requestHost || originHost === requestHost
  } catch {
    return false
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }
    return entities[character]
  })
}

function formatHtmlValue(value: string | undefined) {
  if (!value) return 'Not specified'
  return escapeHtml(value).replace(/\r?\n/g, '<br />')
}

function buildText(data: EnquiryFormData, ip: string) {
  return [
    'New commercial quotation enquiry received on the FEELEXIM website.',
    '',
    `Buyer Name: ${data.fullName}`,
    `Company: ${data.companyName}`,
    `Business Email: ${data.email}`,
    `Phone / WhatsApp: ${data.phone}`,
    `Country: ${data.country}`,
    `Product: ${data.product}`,
    `Estimated Qty: ${data.quantity || 'Not specified'}`,
    `Destination Port: ${data.destinationPort || 'Not specified'}`,
    `Packaging: ${data.packaging || 'Not specified'}`,
    '',
    'Additional Specifications / Requirements:',
    data.requirements || 'None provided',
    '',
    `IP Address: ${ip}`,
    `Time: ${new Date().toISOString()}`,
  ].join('\n')
}

function buildHtml(data: EnquiryFormData, ip: string) {
  const rows: Array<[string, string | undefined]> = [
    ['Buyer Name', data.fullName],
    ['Company', data.companyName],
    ['Business Email', data.email],
    ['Phone / WhatsApp', data.phone],
    ['Country', data.country],
    ['Product', data.product],
    ['Estimated Qty', data.quantity],
    ['Destination Port', data.destinationPort],
    ['Packaging', data.packaging],
  ]

  const rowsHtml = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #ddd;font-weight:600;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:8px 12px;border:1px solid #ddd">${formatHtmlValue(value)}</td></tr>`
    )
    .join('')

  return `
    <div style="font-family:Arial,sans-serif;color:#111;line-height:1.5">
      <h2 style="margin:0 0 16px">New trade quotation enquiry</h2>
      <table style="border-collapse:collapse;width:100%;max-width:680px">${rowsHtml}</table>
      <h3 style="margin:20px 0 8px">Additional specifications / requirements</h3>
      <p style="margin:0">${formatHtmlValue(data.requirements)}</p>
      <p style="margin-top:20px;color:#666;font-size:12px">IP Address: ${escapeHtml(ip)}<br />Time: ${new Date().toISOString()}</p>
    </div>
  `
}

export async function POST(req: NextRequest) {
  try {
    if (!hasValidOrigin(req)) {
      return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
    }

    const { limit, windowMs } = getRateLimitSettings()
    const ip = getClientIp(req)

    if (isRateLimited(ip, limit, windowMs)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute before submitting again.' },
        { status: 429 }
      )
    }

    const contentLength = Number(req.headers.get('content-length') ?? 0)
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Request body is too large.' }, { status: 413 })
    }

    const rawBody = await req.text()
    if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Request body is too large.' }, { status: 413 })
    }

    let body: unknown
    try {
      body = JSON.parse(rawBody)
    } catch {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
    }

    const validation = enquirySchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: validation.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }

    const data = validation.data
    const {
      EMAIL_HOST,
      EMAIL_PORT,
      EMAIL_USER,
      EMAIL_PASS,
      EMAIL_TO,
      EMAIL_FROM,
      EMAIL_SECURE,
    } = process.env

    if (!EMAIL_HOST || !EMAIL_USER || !EMAIL_PASS) {
      return NextResponse.json(
        {
          error: `Email service is not configured. Please email ${siteConfig.email} directly.`,
        },
        { status: 503 }
      )
    }

    const port = Number(EMAIL_PORT) || 587
    const secure = EMAIL_SECURE === 'true' || port === 465
    const subject = `[Trade Quotation] ${data.product} - ${data.companyName} (${data.country})`.replace(
      /[\r\n]+/g,
      ' '
    )

    const transporter = nodemailer.createTransport({
      host: EMAIL_HOST,
      port,
      secure,
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    })

    await transporter.sendMail({
      from: EMAIL_FROM || `FEELEXIM Enquiries <${EMAIL_USER}>`,
      to: EMAIL_TO || siteConfig.email,
      replyTo: data.email,
      subject,
      text: buildText(data, ip),
      html: buildHtml(data, ip),
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Your enquiry has been received successfully.',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing quotation enquiry:', error instanceof Error ? error.message : error)
    return NextResponse.json(
      { error: 'Internal server error while sending quotation enquiry.' },
      { status: 500 }
    )
  }
}
