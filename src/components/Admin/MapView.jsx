import React, { useContext, useState } from 'react'
import { AppDataContext } from '../../context/AppDataContext'
import { Navigation, Info, AlertTriangle, MapPin } from 'lucide-react'
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api'

// Simple elegant dark mode map style
const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#212124" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#212124" }] },
  { featureType: "administrative", elementType: "geometry", stylers: [{ color: "#757575" }] },
  { featureType: "administrative.country", elementType: "labels.text.fill", stylers: [{ color: "#9e9e9e" }] },
  { featureType: "administrative.land_parcel", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#bdbdbd" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#18181f" }] },
  { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
  { featureType: "poi.park", elementType: "labels.text.stroke", stylers: [{ color: "#1b1b1b" }] },
  { featureType: "road", elementType: "geometry.fill", stylers: [{ color: "#2c2c2f" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#8a8a8a" }] },
  { featureType: "road.arterial", elementType: "geometry", stylers: [{ color: "#37373e" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#3c3c41" }] },
  { featureType: "road.highway.controlled_access", elementType: "geometry", stylers: [{ color: "#4e4e54" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#000000" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#3d3d3d" }] }
]

const containerStyle = {
  width: '100%',
  height: '100%'
}

// Default center to Orlando for demo view
const defaultCenter = {
  lat: 28.5383,
  lng: -81.3792
}

const MapView = () => {
  const { shipments, sendOverride } = useContext(AppDataContext)
  const [selectedShipment, setSelectedShipment] = useState(null)

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "YOUR_GOOGLE_MAPS_KEY_HERE"
  })

  const getStatusColor = (status, score) => {
    if (status === 'EMERGENCY') return 'var(--status-red)'
    if (score < 5) return 'var(--status-red)'
    if (score < 8) return 'var(--status-yellow)'
    return 'var(--status-green)'
  }

  return (
    <div className="flex-row w-full h-full">
      {/* Live Google Map */}
      <div style={{ flex: 3, position: 'relative' }}>
        {isLoaded ? (
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={selectedShipment ? selectedShipment.coords : defaultCenter}
            zoom={selectedShipment ? 9 : 6}
            options={{ 
              styles: darkMapStyle,
              disableDefaultUI: true, // cleaner look
              zoomControl: true
            }}
          >
            {shipments.map(s => (
              <Marker 
                key={s.id} 
                position={s.coords}
                onClick={() => setSelectedShipment(s)}
                icon={{
                  path: window.google.maps.SymbolPath.CIRCLE,
                  scale: 10,
                  fillColor: getStatusColor(s.status, s.weather.comfortScore),
                  fillOpacity: 1,
                  strokeWeight: 2,
                  strokeColor: '#ffffff'
                }}
              />
            ))}
          </GoogleMap>
        ) : (
          <div className="w-full h-full flex-col justify-center items-center bg-core text-muted">
            <p>Loading Deep-Space Mapping Array...</p>
            <p style={{fontSize: '0.8rem'}}>Ensure VITE_GOOGLE_MAPS_API_KEY is set in .env</p>
          </div>
        )}
      </div>

      {/* Interactive Sidebar */}
      <div className="flex-col glass-panel" style={{ flex: 1, borderRadius: 0, borderLeft: '1px solid var(--border-active)', overflowY: 'auto' }}>
        <div className="p-4" style={{ borderBottom: '1px solid var(--border-light)' }}>
          <h2 style={{ margin: 0 }}>Fleet Status Hub</h2>
        </div>
        
        {shipments.map(s => (
          <div 
            key={s.id} 
            className="p-4 flex-col gap-2" 
            style={{ 
              borderBottom: '1px solid var(--border-light)',
              backgroundColor: selectedShipment?.id === s.id ? 'var(--bg-glass)' : 'transparent',
              cursor: 'pointer'
            }}
            onClick={() => setSelectedShipment(s)}
          >
            <div className="flex-row justify-between items-center">
               <strong style={{ color: selectedShipment?.id === s.id ? 'var(--accent-primary)' : 'var(--text-main)' }}>{s.id}</strong>
               <span style={{ fontSize: '0.8rem', color: getStatusColor(s.status, s.weather.comfortScore) }}>{s.status}</span>
            </div>
            <div className="text-muted" style={{ fontSize: '0.85rem' }}>{s.driverName}</div>
            
            {selectedShipment?.id === s.id && (
              <div className="flex-col gap-2" style={{ marginTop: '12px' }}>
                <div style={{ fontSize: '0.8rem', display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <Info size={14}/> Live Weather: {s.weather.condition} (Comfort: {s.weather.comfortScore})
                </div>
                {s.status === 'EMERGENCY' && (
                  <div style={{ fontSize: '0.8rem', display: 'flex', gap: '8px', alignItems: 'center', color: 'var(--status-red)' }}>
                    <AlertTriangle size={14}/> EMERGENCY PROTOCOL ACTIVE
                  </div>
                )}
                <div style={{ marginTop: '8px' }}>
                  <button className="btn w-full justify-center" onClick={(e) => {
                    e.stopPropagation();
                    const reason = prompt("Enter override reason (e.g. 'Heavy storm ahead'):");
                    if (reason) sendOverride(s.id, reason);
                  }}>
                    Suggest Route Change
                  </button>
                  <a href={`/driver/${s.id}`} target="_blank" rel="noreferrer" className="btn w-full justify-center" style={{ marginTop: '8px', fontSize: '0.8rem' }}>
                    Open Driver View (Demo)
                  </a>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default MapView
