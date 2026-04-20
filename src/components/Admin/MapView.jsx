import React, { useContext, useState, useEffect } from 'react'
import { AppDataContext } from '../../context/AppDataContext'
import { Navigation, Info, AlertTriangle, MapPin } from 'lucide-react'
import { GoogleMap, useJsApiLoader, Marker, Polyline, TrafficLayer, Autocomplete, InfoWindow, Circle } from '@react-google-maps/api'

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

const libraries = ['places'];

const MapView = () => {
  const { shipments, sendOverride, updateShipmentRoute } = useContext(AppDataContext)
  const [mapTheme, setMapTheme] = useState('dark')
  const [selectedShipmentId, setSelectedShipmentId] = useState(null)
  
  // Derive selected shipment directly from context so it's never stale
  const selectedShipment = shipments.find(s => s.id === selectedShipmentId)

  const [directions, setDirections] = useState(null)
  
  // Dynamic Route Form State
  const [isEditingRoute, setIsEditingRoute] = useState(false)
  const [editOrigin, setEditOrigin] = useState('')
  const [editDest, setEditDest] = useState('')
  const [routeError, setRouteError] = useState(null)

  // Hover InfoWindow state (tracks shipment and hover coordinates)
  const [hoverInfo, setHoverInfo] = useState(null)

  // Refs for Google Places Autocomplete
  const originAutocompleteRef = React.useRef(null)
  const destAutocompleteRef = React.useRef(null)
  
  // Map Reference for bounds fitting
  const mapRef = React.useRef(null)

  const handleSelectShipment = (s) => {
    setSelectedShipmentId(s.id)
    setIsEditingRoute(false)
    setRouteError(null)
  }

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "YOUR_GOOGLE_MAPS_KEY_HERE",
    libraries
  })

  useEffect(() => {
    if (!selectedShipment || !window.google) {
      setDirections(null)
      return
    }
    const directionsService = new window.google.maps.DirectionsService()
    directionsService.route(
      {
        origin: selectedShipment.origin,
        destination: selectedShipment.destination,
        travelMode: window.google.maps.TravelMode.DRIVING,
        drivingOptions: {
          departureTime: new Date(),
          trafficModel: 'bestguess'
        }
      },
      (result, status) => {
        if (status === window.google.maps.DirectionsStatus.OK) {
          setDirections(result)
          setRouteError(null)

          // Auto-adjust view to fit the route perfectly
          if (mapRef.current && result.routes && result.routes[0].bounds) {
             mapRef.current.fitBounds(result.routes[0].bounds)
          }
        } else {
          setDirections(null)
          setRouteError(status)
          console.error(`Error fetching directions: ${status}`)
        }
      }
    )
  }, [selectedShipment?.origin, selectedShipment?.destination, isLoaded])

  // Weather Radar mappings
  const getWeatherHex = (status, severity) => {
    if (status === 'EMERGENCY') return '#ef4444'; // Flashing Red
    if (severity === 3) return '#dc2626'; // Deep Red (Severe)
    if (severity === 2) return '#f97316'; // Orange (Warning)
    if (severity === 1) return '#eab308'; // Yellow (Caution)
    return '#10b981'; // Green (Safe)
  }

  // standard CSS variable function for the HTML sidebar
  const getWeatherColor = (status, severity) => {
    if (status === 'EMERGENCY') return 'var(--status-red)'
    if (severity === 3) return 'var(--status-red)' // red
    if (severity >= 1) return 'var(--status-yellow)' // warning/caution
    return 'var(--status-green)' // safe
  }

  return (
    <div className="flex-row w-full h-full">
      {/* Live Google Map */}
      <div style={{ flex: 3, position: 'relative' }}>
        {isLoaded ? (
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={selectedShipment ? selectedShipment.coords : defaultCenter}
            zoom={selectedShipment ? 8 : 6}
            onLoad={(map) => mapRef.current = map}
            options={{ 
              styles: mapTheme === 'dark' ? darkMapStyle : [],
              disableDefaultUI: true, // cleaner look
              zoomControl: true
            }}
          >
            <TrafficLayer />
            
            {/* Map Theme Toggle button */}
            <div style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 10 }}>
               <button 
                 onClick={() => setMapTheme(mapTheme === 'dark' ? 'light' : 'dark')}
                 className="btn btn-primary"
                 style={{ backgroundColor: 'var(--bg-glass)', color: 'var(--text-main)', border: '1px solid var(--border-active)' }}
               >
                 Switch to {mapTheme === 'dark' ? 'Light' : 'Dark'} Map
               </button>
            </div>

            {directions && selectedShipment && (
              <Polyline
                path={directions.routes[0].overview_path}
                onMouseOver={(e) => {
                  if (e.latLng) {
                    setHoverInfo({ shipment: selectedShipment, coords: e.latLng });
                  }
                }}
                onMouseOut={() => setHoverInfo(null)}
                options={{
                  strokeColor: '#3b82f6', // Google Blue
                  strokeWeight: 7, // slightly thicker
                  strokeOpacity: 0.45, // Translucent to let TrafficLayer bleed through!
                  zIndex: 10
                }}
              />
            )}

            {shipments.map(s => (
              <React.Fragment key={s.id}>
                {/* Weather Radar Zone Overlay */}
                <Circle 
                  center={s.coords}
                  radius={30000} // 30km Weather System visualization
                  options={{
                    fillColor: getWeatherHex(s.status, s.weather.severityLevel),
                    fillOpacity: s.weather.severityLevel === 3 ? 0.35 : 0.15, // darker for severe storms
                    strokeColor: getWeatherHex(s.status, s.weather.severityLevel),
                    strokeOpacity: 0.5,
                    strokeWeight: s.weather.severityLevel === 3 ? 4 : 2,
                    zIndex: 1 // Underneath traffic layer and routes, but visible
                  }}
                />

                {/* Truck Beacon */}
                <Marker 
                  position={s.coords}
                  zIndex={100} // Ensure it renders above the route line
                  onClick={() => handleSelectShipment(s)}
                  onMouseOver={() => setHoverInfo({ shipment: s, coords: s.coords })}
                  onMouseOut={() => setHoverInfo(null)}
                  icon={{
                    path: window.google.maps.SymbolPath.CIRCLE,
                    scale: 10,
                    fillColor: getWeatherHex(s.status, s.weather.severityLevel),
                    fillOpacity: 1,
                    strokeWeight: 2,
                    strokeColor: '#ffffff'
                  }}
                />
              </React.Fragment>
            ))}

            {hoverInfo && (
              <InfoWindow
                position={hoverInfo.coords}
                options={{ pixelOffset: new window.google.maps.Size(0, -15) }}
                onCloseClick={() => setHoverInfo(null)}
              >
                <div style={{ color: '#000', padding: '4px', minWidth: '150px' }}>
                   <strong style={{ display: 'block', fontSize: '1.1rem', borderBottom: '1px solid #ddd', paddingBottom: '4px', marginBottom: '8px' }}>
                     {hoverInfo.shipment.id}
                   </strong>
                   <span style={{ fontSize: '0.85rem', display: 'block', marginBottom: '2px' }}>
                     <strong>Direction:</strong> <span style={{ color: hoverInfo.shipment.type === 'Incoming' ? '#3b82f6' : '#8b5cf6' }}>{hoverInfo.shipment.type} Transit</span>
                   </span>
                   <span style={{ fontSize: '0.85rem', display: 'block', marginBottom: '2px' }}>
                     <strong>Driver:</strong> {hoverInfo.shipment.driverName}
                   </span>
                   <span style={{ fontSize: '0.85rem', display: 'block' }}>
                     <strong>Travel Time:</strong> {directions && selectedShipmentId === hoverInfo.shipment.id ? directions.routes[0].legs[0].duration.text : hoverInfo.shipment.etaOriginal}
                   </span>
                </div>
              </InfoWindow>
            )}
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
            onClick={() => handleSelectShipment(s)}
          >
            <div className="flex-row justify-between items-center">
               <strong style={{ color: selectedShipment?.id === s.id ? 'var(--accent-primary)' : 'var(--text-main)' }}>{s.id}</strong>
               <span style={{ fontSize: '0.8rem', color: getWeatherColor(s.status, s.weather.severityLevel) }}>{s.status}</span>
            </div>
            <div className="text-muted" style={{ fontSize: '0.85rem' }}>{s.driverName}</div>
            
            {selectedShipment?.id === s.id && (
              <div className="flex-col gap-2" style={{ marginTop: '12px' }}>
                <div style={{ fontSize: '0.8rem', display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <Info size={14}/> Live Weather: {s.weather.condition} (Tier {s.weather.severityLevel})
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
                </div>

                <div className="flex-col gap-2" style={{ marginTop: '8px', borderTop: '1px solid var(--border-light)', paddingTop: '12px' }}>
                  {isEditingRoute ? (
                    <div className="flex-col gap-2">
                       {isLoaded && (
                         <>
                           <Autocomplete
                             onLoad={(autocomplete) => originAutocompleteRef.current = autocomplete}
                             onPlaceChanged={() => {
                               if (originAutocompleteRef.current) {
                                  const place = originAutocompleteRef.current.getPlace();
                                  if(place?.formatted_address) setEditOrigin(place.formatted_address);
                               }
                             }}
                           >
                             <input 
                               style={{ width: '100%', padding: '8px', background: 'var(--bg-core)', color: 'var(--text-main)', border: '1px solid var(--border-active)', borderRadius: '4px' }}
                               value={editOrigin} 
                               onChange={e => setEditOrigin(e.target.value)} 
                               onClick={e => e.stopPropagation()}
                               placeholder="Origin (e.g. Miami, FL)" 
                             />
                           </Autocomplete>
                           <Autocomplete
                             onLoad={(autocomplete) => destAutocompleteRef.current = autocomplete}
                             onPlaceChanged={() => {
                               if (destAutocompleteRef.current) {
                                  const place = destAutocompleteRef.current.getPlace();
                                  if(place?.formatted_address) setEditDest(place.formatted_address);
                               }
                             }}
                           >
                             <input 
                               style={{ width: '100%', padding: '8px', background: 'var(--bg-core)', color: 'var(--text-main)', border: '1px solid var(--border-active)', borderRadius: '4px' }}
                               value={editDest} 
                               onChange={e => setEditDest(e.target.value)} 
                               onClick={e => e.stopPropagation()}
                               placeholder="Destination (e.g. Atlanta, GA)" 
                             />
                           </Autocomplete>
                         </>
                       )}
                       <div className="flex-row gap-2" style={{marginTop: '4px'}}>
                         <button 
                           className="btn" 
                           style={{ flex: 1, padding: '8px', fontSize: '0.8rem', background: 'var(--status-green)', color: 'white', border: 'none' }}
                           onClick={(e) => {
                             e.stopPropagation();
                             updateShipmentRoute(s.id, editOrigin, editDest);
                             setIsEditingRoute(false);
                           }}
                         >Save Route</button>
                         <button 
                           className="btn" 
                           style={{ flex: 1, padding: '8px', fontSize: '0.8rem' }}
                           onClick={(e) => { e.stopPropagation(); setIsEditingRoute(false); }}
                         >Cancel</button>
                       </div>
                    </div>
                  ) : (
                    <div className="flex-col gap-2">
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        <strong>Route:</strong> {s.origin} → {s.destination}
                      </div>
                      <button 
                        className="btn" 
                        style={{ padding: '6px', fontSize: '0.8rem', width: '100%' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditOrigin(s.origin);
                          setEditDest(s.destination);
                          setIsEditingRoute(true);
                        }}
                      >Edit Route</button>
                      {routeError && <div style={{ fontSize: '0.8rem', color: 'var(--status-red)', marginTop: '4px' }}>Route Error: {routeError}</div>}
                    </div>
                  )}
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
