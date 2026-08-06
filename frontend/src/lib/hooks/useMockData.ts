import { useEffect, useState } from 'react'

export function useMockData() {
  const [data, setData] = useState({
    status: 'Running',
    attackSuccessRate: 68,
    detectionDelay: 234,
  })

  useEffect(() => {
    fetch('/api/simulations/current')
      .then((res) => res.json())
      .then(setData)
      .catch(() => {
        setData({
          status: 'Running',
          attackSuccessRate: 68,
          detectionDelay: 234,
        })
      })
  }, [])

  return data
}
