import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { Activity, ShieldHalf, Truck } from 'lucide-react'
import { AppDataContext } from '../../context/AppDataContext'

const Login = () => {
  const navigate = useNavigate()
  const { shipments } = useContext(AppDataContext)

  const handleDriverLogin = () => {
    // For demo purposes, we automatically log them in as the first driver
    // In a real app, this would be an email/password flow
    const demoDriverId = shipments[0]?.id || 'SHP-1001'
    navigate(`/driver/${demoDriverId}`)
  }

  return (
    <div className="w-full h-full flex-col items-center justify-center bg-core" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Decor */}
      <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)', opacity: 0.3, zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '60vw', height: '60vw', background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)', opacity: 0.2, zIndex: 0 }} />

      <div className="glass-panel p-4 flex-col items-center" style={{ width: '100%', maxWidth: '450px', padding: '40px', zIndex: 10 }}>
        
        <div className="flex-row items-center gap-2" style={{ marginBottom: '32px' }}>
          <Activity color="var(--accent-primary)" size={42} />
          <h1 style={{ fontSize: '2.5rem', margin: 0, letterSpacing: '-1px' }}>V.E.L.O.S.</h1>
        </div>
        
        <p className="text-muted" style={{ textAlign: 'center', marginBottom: '40px', fontSize: '1.1rem' }}>
          Human-Centric Logistics: Where Safety Meets Speed.
        </p>

        <h3 style={{ marginBottom: '24px', alignSelf: 'flex-start', color: 'var(--text-muted)' }}>Select Access Level</h3>

        <div className="flex-col gap-4 w-full">
          {/* Admin Login Button */}
          <button 
            className="flex-row items-center justify-between" 
            style={{ 
              padding: '24px', 
              background: 'rgba(255,255,255,0.03)', 
              border: '1px solid var(--border-active)', 
              borderRadius: '16px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              color: 'var(--text-main)',
              textAlign: 'left'
            }}
            onClick={() => navigate('/admin')}
            onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--accent-primary)'; e.currentTarget.style.background = 'rgba(59,130,246,0.1)' }}
            onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-active)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
          >
            <div className="flex-col">
              <strong style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Log in as Admin</strong>
              <span className="text-muted" style={{ fontSize: '0.9rem' }}>Command Center & Fleet Oversight</span>
            </div>
            <ShieldHalf size={32} color="var(--accent-primary)" />
          </button>

          {/* Transit Login Button */}
          <button 
            className="flex-row items-center justify-between" 
            style={{ 
              padding: '24px', 
              background: 'rgba(255,255,255,0.03)', 
              border: '1px solid var(--border-active)', 
              borderRadius: '16px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              color: 'var(--text-main)',
              textAlign: 'left'
            }}
            onClick={handleDriverLogin}
            onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--status-green)'; e.currentTarget.style.background = 'rgba(16,185,129,0.1)' }}
            onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-active)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
          >
            <div className="flex-col">
              <strong style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Log in as Transit</strong>
              <span className="text-muted" style={{ fontSize: '0.9rem' }}>Driver Cockpit & Route Tracking</span>
            </div>
            <Truck size={32} color="var(--status-green)" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login
