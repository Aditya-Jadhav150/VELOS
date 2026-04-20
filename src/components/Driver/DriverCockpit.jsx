import React, { useContext, useEffect, useState, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { AppDataContext } from '../../context/AppDataContext'
import { CloudRain, Navigation2, ShieldAlert, CheckCircle, XCircle } from 'lucide-react'

const DriverCockpit = () => {
  const { id } = useParams();
  const { shipments, triggerEmergency, resolveOverride } = useContext(AppDataContext);
  const shipment = shipments.find(s => s.id === (id || 'SHP-1001'));
  
  const [shiftStarted, setShiftStarted] = useState(false);
  const [lastAnnouncedOverride, setLastAnnouncedOverride] = useState(null);

  // The actual text-to-speech logic
  useEffect(() => {
    if (!shiftStarted) return; // Browsers require interaction before speech
    if (shipment?.overrideActive && shipment.overrideReason !== lastAnnouncedOverride) {
      if ('speechSynthesis' in window) {
        const text = `Route update from admin. ${shipment.overrideReason}. Safer route available. Confirm change?`;
        const utterance = new SpeechSynthesisUtterance(text);
        // Tweak voice for clear 'dispatcher' sound if needed
        window.speechSynthesis.speak(utterance);
        setLastAnnouncedOverride(shipment.overrideReason);
      }
    }
  }, [shipment?.overrideActive, shipment?.overrideReason, shiftStarted, lastAnnouncedOverride]);

  if (!shipment) return <div className="p-4">Shipment not found.</div>;

  if (!shiftStarted) {
    return (
      <div className="w-full h-full flex-col items-center justify-center p-4 bg-core">
         <h1 style={{ marginBottom: '16px' }}>V.E.L.O.S Cockpit</h1>
         <p className="text-muted" style={{ marginBottom: '32px', textAlign: 'center', maxWidth: '300px' }}>
           To enable the Voice-Based Admin Override System, you must start your shift (browser audio policy).
         </p>
         <button className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.2rem', borderRadius: '50px' }} onClick={() => setShiftStarted(true)}>
           Start Shift
         </button>
      </div>
    )
  }

  return (
    <div className="w-full h-full flex-col bg-core" style={{ position: 'relative' }}>
      
      {/* Header Info */}
      <div className="p-4 glass-panel" style={{ margin: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div className="flex-col">
           <span className="text-muted" style={{ fontSize: '0.8rem' }}>Current Target</span>
           <strong style={{ fontSize: '1.2rem' }}>{shipment.destination}</strong>
         </div>
         <div className="flex-col" style={{ alignItems: 'flex-end' }}>
           <span className="text-muted" style={{ fontSize: '0.8rem' }}>ETA</span>
           <strong style={{ fontSize: '1.2rem', color: 'var(--accent-primary)' }}>{shipment.etaOriginal}</strong>
         </div>
      </div>

      {/* Center Nav Display Mock */}
      <div className="flex-col items-center justify-center flex-1" style={{ position: 'relative' }}>
        <div style={{ 
          width: '200px', height: '200px', 
          borderRadius: '50%', 
          border: '4px dashed var(--accent-primary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'spin 20s linear infinite'
        }}>
          {/* Inner compass doesn't spin */}
          <div style={{ position: 'absolute', animation: 'none' }}>
             <Navigation2 size={64} color="var(--text-main)" />
          </div>
        </div>
        <h2 style={{ marginTop: '24px' }}>Continue on I-95 N</h2>
      </div>

      {/* Weather Overlay */}
      <div className="glass-panel" style={{ position: 'absolute', bottom: '120px', left: '16px', padding: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
         <CloudRain size={24} color={shipment.weather.comfortScore < 5 ? "var(--status-red)" : "var(--accent-primary)"}/>
         <div className="flex-col">
           <strong>{shipment.weather.condition}</strong>
           <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Comfort: {shipment.weather.comfortScore}/10</span>
         </div>
      </div>

      {/* Voice Override Modal Layer */}
      {shipment.overrideActive && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          zIndex: 100, padding: '24px'
        }}>
           <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', border: '2px solid var(--status-yellow)', maxWidth: '400px' }}>
              <ShieldAlert size={48} color="var(--status-yellow)" style={{ margin: '0 auto 16px' }} />
              <h2 style={{ marginBottom: '16px' }}>Admin Override Request</h2>
              <p style={{ marginBottom: '24px', fontSize: '1.1rem', lineHeight: 1.4 }}>
                "{shipment.overrideReason}"
              </p>
              <div className="flex-row gap-4 justify-center" style={{ width: '100%' }}>
                 <button className="flex-col items-center gap-2" style={{ flex: 1, padding: '16px', background: 'var(--status-green)', borderRadius: '12px', border: 'none', color: 'white' }} onClick={() => resolveOverride(shipment.id, true)}>
                    <CheckCircle size={32} />
                    <strong>Accept</strong>
                 </button>
                 <button className="flex-col items-center gap-2" style={{ flex: 1, padding: '16px', background: 'transparent', border: '2px solid var(--status-red)', borderRadius: '12px', color: 'var(--text-main)' }} onClick={() => resolveOverride(shipment.id, false)}>
                    <XCircle size={32} color="var(--status-red)" />
                    <strong>Ignore</strong>
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* Emergency Footer */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px' }}>
         <button 
           className="w-full"
           style={{ 
             padding: '24px', 
             backgroundColor: 'var(--status-red)', 
             color: 'white', 
             border: 'none', 
             borderRadius: '16px',
             fontSize: '1.2rem',
             fontWeight: 'bold',
             display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px',
             boxShadow: '0 8px 32px var(--status-red-glow)'
           }}
           onClick={() => triggerEmergency(shipment.id)}
         >
           <ShieldAlert size={28} />
           EMERGENCY
         </button>
      </div>

      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}

export default DriverCockpit
