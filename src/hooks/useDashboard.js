import { useState, useEffect } from 'react'

// Mock hook for dashboard metrics
export const useDashboard = () => {
  const [metrics, setMetrics] = useState({ threats: 12, systems: 347 })

  useEffect(() => {
    // Simulate data fetch
    const timer = setTimeout(() => {
      setMetrics({ threats: Math.floor(Math.random() * 20), systems: 347 })
    }, 5000)
    return () => clearTimeout(timer)
  }, [])

  return metrics
}