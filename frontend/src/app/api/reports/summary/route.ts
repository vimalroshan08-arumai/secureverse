import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json([
    { id: 'r1', title: 'Monthly Vulnerability Scan', date: '2026-07-20', severity: 'High' },
    { id: 'r2', title: 'Incident Response Summary', date: '2026-07-18', severity: 'Critical' },
    { id: 'r3', title: 'Policy Compliance Audit', date: '2026-07-15', severity: 'Low' },
  ])
}
