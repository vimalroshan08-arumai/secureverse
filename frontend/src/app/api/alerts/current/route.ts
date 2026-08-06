import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json([
    { id: 'a1', severity: 'Critical', message: 'Unauthorized access detected on Controller A3', timestamp: new Date().toISOString() },
    { id: 'a2', severity: 'High', message: 'Firmware integrity anomaly on Sensor T2', timestamp: new Date().toISOString() },
    { id: 'a3', severity: 'Medium', message: 'Network latency spike in data bus', timestamp: new Date().toISOString() },
  ])
}
