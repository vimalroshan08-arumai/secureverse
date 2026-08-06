import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    status: 'Running',
    attackSuccessRate: 68,
    detectionDelay: 234,
    timestamp: new Date().toISOString(),
  })
}
