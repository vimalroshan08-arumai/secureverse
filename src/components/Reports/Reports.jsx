import { useState, useEffect } from 'react'
import './Reports.css'

const Reports = () => {
  const [reports, setReports] = useState([])

  useEffect(() => {
    // Mock data
    setReports([
      { id: 1, title: 'Monthly Vulnerability Scan', date: '2026-07-20', severity: 'High' },
      { id: 2, title: 'Incident Response Report', date: '2026-07-18', severity: 'Critical' },
      { id: 3, title: 'Compliance Audit', date: '2026-07-15', severity: 'Low' },
    ])
  }, [])

  return (
    <div className="reports-container">
      <h2>Security Reports</h2>
      <table className="reports-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Date</th>
            <th>Severity</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {reports.map(report => (
            <tr key={report.id}>
              <td>{report.title}</td>
              <td>{report.date}</td>
              <td><span className={`severity ${report.severity.toLowerCase()}`}>{report.severity}</span></td>
              <td><button className="btn-download">Download</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Reports