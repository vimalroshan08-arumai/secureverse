import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <ul>
        <li><NavLink to="/dashboard" className={({isActive}) => isActive ? 'active' : ''}>Dashboard</NavLink></li>
        <li><NavLink to="/chatbot" className={({isActive}) => isActive ? 'active' : ''}>AI Chatbot</NavLink></li>
        <li><NavLink to="/digital-twin" className={({isActive}) => isActive ? 'active' : ''}>Digital Twin</NavLink></li>
        <li><NavLink to="/reports" className={({isActive}) => isActive ? 'active' : ''}>Reports</NavLink></li>
        <li><NavLink to="/api-keys" className={({isActive}) => isActive ? 'active' : ''}>API Keys</NavLink></li>
      </ul>
    </aside>
  )
}

export default Sidebar