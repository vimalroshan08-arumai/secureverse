import { Link } from 'react-router-dom'
import './Home.css' // you can create a simple style if desired

const Home = () => {
  return (
    <div className="home-hero" style={{ 
      background: `url('/images/hero.jpg') center/cover no-repeat`,
      height: '90vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      color: '#fff',
      textShadow: '0 2px 10px rgba(0,0,0,0.7)'
    }}>
      <h1>Welcome to SecureVerse</h1>
      <p>Next-gen Cyber Physical Systems Intelligence</p>
      <Link to="/register" style={{ marginTop: '2rem', padding: '0.8rem 2rem', background: '#00ffff', color: '#000', borderRadius: '5px', textDecoration: 'none' }}>Get Started</Link>
    </div>
  )
}

export default Home