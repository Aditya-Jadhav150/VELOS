import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Activity, Shield, Truck, CloudRain, BrainCircuit, Globe, ChevronRight, AlertTriangle, ArrowRight } from 'lucide-react'
import { AppDataContext } from '../../context/AppDataContext'

const Login = () => {
  const navigate = useNavigate()
  const { shipments } = useContext(AppDataContext)
  const [showTransitSelect, setShowTransitSelect] = useState(false)

  const handleDriverLogin = (driverId) => {
    navigate(`/driver/${driverId}`)
  }

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', backgroundColor: '#09090b', color: '#fff' }}>
      
      {/* Background Image with Cinematic Dark Overlay */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0 }}>
        <img 
          src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop" 
          alt="Cinematic Highway" 
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} 
        />
        {/* Dark to Transparent Gradient to fade out the image towards the UI panels */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(90deg, rgba(9,9,11,1) 0%, rgba(9,9,11,0.6) 40%, rgba(9,9,11,0) 100%)' }} />
        <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: 'linear-gradient(270deg, rgba(9,9,11,1) 0%, rgba(9,9,11,0) 100%)' }} />
      </div>

      {/* Main Grid Overlay */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 10, display: 'flex', flexDirection: 'column' }}>
        
        {/* Top Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '32px 48px' }}>
          <div className="flex-row items-center gap-3">
             <Activity color="#3b82f6" size={32} />
             <div className="flex-col">
               <strong style={{ fontSize: '1.5rem', letterSpacing: '1px', fontWeight: 800, lineHeight: 1 }}>V.E.L.O.S.</strong>
               <span style={{ fontSize: '0.65rem', color: '#a1a1aa', letterSpacing: '2px', textTransform: 'uppercase', marginTop: '4px' }}>
                 Versatile • Efficient • Logistics • Optimized • Safety
               </span>
             </div>
          </div>
          
          <div className="flex-row items-center gap-4">
             <div className="glass-panel flex-row items-center gap-2" style={{ padding: '8px 16px', borderRadius: '50px', background: 'rgba(24,24,27,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', boxShadow: '0 0 10px #10b981' }} />
                <span style={{ fontSize: '0.85rem', color: '#a1a1aa' }}>System Status: <span style={{ color: '#fff' }}>Operational</span></span>
                <ChevronRight size={14} color="#a1a1aa" />
             </div>
             <div className="glass-panel flex-row items-center gap-2" style={{ padding: '8px 16px', borderRadius: '50px', background: 'rgba(24,24,27,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <Globe size={16} color="#a1a1aa" />
                <span style={{ fontSize: '0.85rem', color: '#fff' }}>EN</span>
             </div>
          </div>
        </header>

        {/* Center Content Row */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: '0 48px', paddingBottom: '48px' }}>
          
          {/* Left Hero & Action Area */}
          <div className="flex-col" style={{ flex: 1, maxWidth: '650px', gap: '32px' }}>
            
            {/* Hero Text */}
            <div className="flex-col">
              <h1 style={{ fontSize: '4.5rem', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-1px', margin: 0 }}>
                Logistics,<br/>
                <span style={{ color: '#3b82f6' }}>Reimagined.</span>
              </h1>
              <p style={{ fontSize: '1.2rem', color: '#a1a1aa', marginTop: '24px', lineHeight: 1.6, maxWidth: '500px' }}>
                AI-powered intelligence that connects people, routes and real-time conditions to build safer, smarter and stronger supply chains.
              </p>
            </div>

            {/* Stats Row */}
            <div className="glass-panel" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', padding: '24px', borderRadius: '16px', background: 'rgba(24,24,27,0.4)', border: '1px solid rgba(255,255,255,0.05)' }}>
               <div className="flex-col items-center gap-2" style={{ flex: 1 }}>
                  <Truck size={20} color="#a1a1aa" />
                  <strong style={{ fontSize: '1.2rem' }}>12.4K+</strong>
                  <span style={{ fontSize: '0.75rem', color: '#a1a1aa' }}>Active Shipments</span>
               </div>
               <div className="flex-col items-center gap-2" style={{ flex: 1, borderLeft: '1px solid rgba(255,255,255,0.05)' }}>
                  <Shield size={20} color="#a1a1aa" />
                  <strong style={{ fontSize: '1.2rem' }}>98.7%</strong>
                  <span style={{ fontSize: '0.75rem', color: '#a1a1aa' }}>On-time Delivery</span>
               </div>
               <div className="flex-col items-center gap-2" style={{ flex: 1, borderLeft: '1px solid rgba(255,255,255,0.05)' }}>
                  <CloudRain size={20} color="#a1a1aa" />
                  <strong style={{ fontSize: '1.2rem' }}>32</strong>
                  <span style={{ fontSize: '0.75rem', color: '#a1a1aa' }}>Risk Alerts</span>
               </div>
               <div className="flex-col items-center gap-2" style={{ flex: 1, borderLeft: '1px solid rgba(255,255,255,0.05)' }}>
                  <Activity size={20} color="#a1a1aa" />
                  <strong style={{ fontSize: '1.2rem' }}>245K+ km</strong>
                  <span style={{ fontSize: '0.75rem', color: '#a1a1aa' }}>Routes Analyzed</span>
               </div>
            </div>

            {/* Access Cards Row */}
            <div className="flex-col gap-4">
              <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Choose Your Access</h3>
              
              {!showTransitSelect ? (
                <div className="flex-row gap-4">
                  {/* Admin Card */}
                  <div 
                    onClick={() => navigate('/admin')}
                    style={{ flex: 1, position: 'relative', borderRadius: '16px', overflow: 'hidden', padding: '24px', cursor: 'pointer', border: '1px solid rgba(59,130,246,0.3)', background: 'linear-gradient(135deg, rgba(24,24,27,0.8) 0%, rgba(59,130,246,0.1) 100%)', backdropFilter: 'blur(10px)' }}
                  >
                     <div className="flex-row items-center justify-between" style={{ marginBottom: '16px' }}>
                        <div style={{ padding: '12px', background: 'rgba(59,130,246,0.15)', borderRadius: '12px' }}>
                           <Shield size={24} color="#3b82f6" />
                        </div>
                        <div style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>
                           <ArrowRight size={16} color="#fff" />
                        </div>
                     </div>
                     <strong style={{ fontSize: '1.2rem', display: 'block', marginBottom: '4px' }}>Admin Console</strong>
                     <span style={{ fontSize: '0.85rem', color: '#a1a1aa' }}>Command Center & Fleet Oversight</span>
                  </div>

                  {/* Driver Card */}
                  <div 
                    onClick={() => setShowTransitSelect(true)}
                    style={{ flex: 1, position: 'relative', borderRadius: '16px', overflow: 'hidden', padding: '24px', cursor: 'pointer', border: '1px solid rgba(16,185,129,0.3)', background: 'linear-gradient(135deg, rgba(24,24,27,0.8) 0%, rgba(16,185,129,0.1) 100%)', backdropFilter: 'blur(10px)' }}
                  >
                     <div className="flex-row items-center justify-between" style={{ marginBottom: '16px' }}>
                        <div style={{ padding: '12px', background: 'rgba(16,185,129,0.15)', borderRadius: '12px' }}>
                           <Truck size={24} color="#10b981" />
                        </div>
                        <div style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>
                           <ArrowRight size={16} color="#fff" />
                        </div>
                     </div>
                     <strong style={{ fontSize: '1.2rem', display: 'block', marginBottom: '4px' }}>Driver Cockpit</strong>
                     <span style={{ fontSize: '0.85rem', color: '#a1a1aa' }}>On-the-Road Navigation & Safety Hub</span>
                  </div>
                </div>
              ) : (
                <div className="glass-panel p-4 flex-col" style={{ borderRadius: '16px', background: 'rgba(24,24,27,0.6)', border: '1px solid rgba(16,185,129,0.3)' }}>
                  <div className="flex-row justify-between items-center" style={{ marginBottom: '16px' }}>
                    <h4 style={{ margin: 0, color: '#fff' }}>Select Active Transit:</h4>
                    <button className="btn" style={{ padding: '4px 12px', fontSize: '0.8rem', background: 'transparent' }} onClick={() => setShowTransitSelect(false)}>← Back</button>
                  </div>
                  <div className="flex-col gap-2" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                    {shipments.map(s => (
                      <button
                        key={s.id}
                        className="flex-row items-center justify-between"
                        style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s', color: '#fff' }}
                        onClick={() => handleDriverLogin(s.id)}
                        onMouseOver={(e) => { e.currentTarget.style.borderColor = '#10b981'; e.currentTarget.style.background = 'rgba(16,185,129,0.1)' }}
                        onMouseOut={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
                      >
                        <div className="flex-col" style={{ textAlign: 'left' }}>
                          <strong style={{ fontSize: '1rem' }}>{s.id} - {s.driverName}</strong>
                          <span style={{ fontSize: '0.8rem', color: '#a1a1aa' }}>{s.origin} ➔ {s.destination}</span>
                        </div>
                        <Truck size={20} color="#10b981" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Right Intelligence Panel */}
          <div className="glass-panel flex-col" style={{ width: '420px', borderRadius: '24px', background: 'rgba(9,9,11,0.6)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', padding: '32px' }}>
             
             <div className="flex-col" style={{ marginBottom: '32px' }}>
                <strong style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Intelligence That Drives</strong>
                <span style={{ fontSize: '1.2rem', color: '#3b82f6', fontWeight: 700 }}>Every Decision</span>
                <div style={{ width: '40px', height: '2px', background: '#3b82f6', marginTop: '16px' }} />
             </div>

             <div className="flex-col gap-6">
                
                <div className="flex-row items-start gap-4">
                   <div style={{ padding: '14px', background: 'rgba(59,130,246,0.15)', borderRadius: '16px', color: '#3b82f6', marginTop: '4px' }}>
                      <Activity size={24} />
                   </div>
                   <div className="flex-col">
                      <strong style={{ fontSize: '1.05rem', marginBottom: '4px' }}>Real-time AI Routing</strong>
                      <span style={{ fontSize: '0.85rem', color: '#a1a1aa', lineHeight: 1.5 }}>Dynamic pathfinding that adapts to live traffic, weather & risks.</span>
                   </div>
                </div>

                <div className="flex-row items-start gap-4">
                   <div style={{ padding: '14px', background: 'rgba(16,185,129,0.15)', borderRadius: '16px', color: '#10b981', marginTop: '4px' }}>
                      <CloudRain size={24} />
                   </div>
                   <div className="flex-col">
                      <strong style={{ fontSize: '1.05rem', marginBottom: '4px' }}>Predictive Weather Radar</strong>
                      <span style={{ fontSize: '0.85rem', color: '#a1a1aa', lineHeight: 1.5 }}>Stay ahead with hyperlocal forecasts and hazard alerts.</span>
                   </div>
                </div>

                <div className="flex-row items-start gap-4">
                   <div style={{ padding: '14px', background: 'rgba(245,158,11,0.15)', borderRadius: '16px', color: '#f59e0b', marginTop: '4px' }}>
                      <BrainCircuit size={24} />
                   </div>
                   <div className="flex-col">
                      <strong style={{ fontSize: '1.05rem', marginBottom: '4px' }}>Biometric Fatigue Systems</strong>
                      <span style={{ fontSize: '0.85rem', color: '#a1a1aa', lineHeight: 1.5 }}>AI-powered rest suggestions to keep drivers safe and alert.</span>
                   </div>
                </div>

                <div className="flex-row items-start gap-4">
                   <div style={{ padding: '14px', background: 'rgba(239,68,68,0.15)', borderRadius: '16px', color: '#ef4444', marginTop: '4px' }}>
                      <AlertTriangle size={24} />
                   </div>
                   <div className="flex-col">
                      <strong style={{ fontSize: '1.05rem', marginBottom: '4px' }}>Smart Safety Alerts</strong>
                      <span style={{ fontSize: '0.85rem', color: '#a1a1aa', lineHeight: 1.5 }}>Instant notifications for risks, incidents and route changes.</span>
                   </div>
                </div>

             </div>
          </div>
        </main>

        {/* Footer */}
        <footer style={{ display: 'flex', justifyContent: 'space-between', padding: '24px 48px', borderTop: '1px solid rgba(255,255,255,0.05)', backgroundColor: 'rgba(9,9,11,0.4)', backdropFilter: 'blur(10px)' }}>
           <div className="flex-row items-center gap-2">
              <Shield size={16} color="#3b82f6" />
              <span style={{ fontSize: '0.85rem', color: '#4b5563' }}>Secured. Reliable. Intelligent.</span>
           </div>
           <div>
              <span style={{ fontSize: '0.9rem', color: '#71717a' }}>"Better decisions. Safer journeys. Stronger supply chains."</span>
           </div>
           <div>
              <span style={{ fontSize: '0.85rem', color: '#4b5563' }}>Built for the road. <strong style={{ color: '#8b5cf6', fontWeight: 500 }}>Backed by intelligence.</strong></span>
           </div>
        </footer>

      </div>
    </div>
  )
}

export default Login
