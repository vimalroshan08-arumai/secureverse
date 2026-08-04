import { useState } from 'react'
import './APIKeys.css'

const APIKeys = () => {
  const [keys, setKeys] = useState([
    { id: 1, name: 'Production', key: 'sk-prod-xxxxxxxxxxxx', created: '2026-07-01' },
    { id: 2, name: 'Development', key: 'sk-dev-xxxxxxxxxxxx', created: '2026-06-20' },
  ])

  const generateKey = () => {
    const newKey = {
      id: Date.now(),
      name: 'New Key',
      key: 'sk-' + Math.random().toString(36).substring(2, 34),
      created: new Date().toISOString().slice(0,10)
    }
    setKeys(prev => [...prev, newKey])
  }

  const revokeKey = (id) => {
    setKeys(prev => prev.filter(k => k.id !== id))
  }

  return (
    <div className="apikeys-container">
      <h2>API Keys</h2>
      <button className="btn-generate" onClick={generateKey}>Generate New Key</button>
      <table className="keys-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Key</th>
            <th>Created</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {keys.map(k => (
            <tr key={k.id}>
              <td>{k.name}</td>
              <td><code>{k.key}</code></td>
              <td>{k.created}</td>
              <td><button className="btn-revoke" onClick={() => revokeKey(k.id)}>Revoke</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default APIKeys