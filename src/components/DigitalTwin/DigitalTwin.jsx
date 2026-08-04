import { useState, useEffect } from 'react'
import './DigitalTwin.css'

const DigitalTwin = () => {
  const [status, setStatus] = useState('Loading digital twin...')
  const [sensorData, setSensorData] = useState({ temp: 0, pressure: 0, flow: 0 })

  useEffect(() => {
    // Simulate fetching digital twin data
    const timer = setInterval(() => {
      setSensorData({
        temp: (Math.random() * 30 + 20).toFixed(1),
        pressure: (Math.random() * 50 + 100).toFixed(1),
        flow: (Math.random() * 10 + 5).toFixed(2)
      })
      setStatus('Connected – Real-time simulation active')
    }, 2000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="digital-twin">
      <h2>Digital Twin Simulation</h2>
      <p className="status">{status}</p>
      <div className="sensor-grid">
        <div className="sensor-card">
          <span>Temperature</span>
          <strong>{sensorData.temp} °C</strong>
        </div>
        <div className="sensor-card">
          <span>Pressure</span>
          <strong>{sensorData.pressure} kPa</strong>
        </div>
        <div className="sensor-card">
          <span>Flow Rate</span>
          <strong>{sensorData.flow} L/min</strong>
        </div>
      </div>
      <div className="twin-visual">
        <div className="placeholder-3d">[ 3D Digital Twin View ]</div>
      </div>
    </div>
  )
}

export default DigitalTwin