import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

export async function POST() {
  return NextResponse.json(
    { ok: false, disabled: true, error: 'Yandex sync disabled' },
    { status: 503 }
  )
}
