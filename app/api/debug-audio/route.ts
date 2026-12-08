import { NextResponse } from 'next/server'
import { todayISO } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export async function GET() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'https://cafecomhomensdedeus.com.br'
  const url = `${API}/api/devotional.php?date=${todayISO()}&v=2`
  const res = await fetch(url, { cache: 'no-store' })
  const text = await res.text()
  return NextResponse.json({
    url,
    status: res.status,
    headers: Object.fromEntries(res.headers.entries()),
    audio_url: text.match(/"audio_url":\s*"[^"]*"/)?.[0] ?? null,
  })
}