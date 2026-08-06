'use client'

import { useMockData } from '@/lib/hooks/useMockData'
import { Watermark } from '@/components/ui/Watermark'
import { Card, CardContent } from '@/components/ui/Card'

export default function OverviewPage() {
  const { status, attackSuccessRate, detectionDelay } = useMockData()

  return (
    <div className="relative">
      <Watermark text="Demo mode — illustrative data only" />
      <h1 className="text-3xl font-bold mb-6">Simulation Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent>
            <p className="text-sm text-muted">Status</p>
            <p className="text-2xl font-semibold">{status}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <p className="text-sm text-muted">Attack Success Rate</p>
            <p className="text-2xl font-semibold">{attackSuccessRate}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <p className="text-sm text-muted">Average Detection Delay</p>
            <p className="text-2xl font-semibold">{detectionDelay} ms</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
