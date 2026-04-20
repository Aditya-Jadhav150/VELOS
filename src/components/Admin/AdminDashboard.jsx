import React, { useState } from 'react'
import MapView from './MapView'
import TableView from './TableView'
import { Activity, Map, Table as TableIcon } from 'lucide-react'

const AdminDashboard = () => {
  const [viewMode, setViewMode] = useState('map'); // 'map' or 'table'

  return (
    <div className="flex-col w-full h-full" style={{ backgroundColor: 'var(--bg-core)' }}>
      {/* Top Navigation Bar / Command Toggle */}
      <header className="flex-row items-center justify-between p-4 glass-panel" style={{ borderRadius: '0', borderBottom: '1px solid var(--border-active)' }}>
        <div className="flex-row items-center gap-2">
          <Activity color="var(--accent-primary)" size={28} />
          <h1 style={{ fontSize: '1.5rem', margin: 0 }}>V.E.L.O.S. Command Center</h1>
        </div>
        
        <div className="flex-row glass-panel" style={{ padding: '4px', borderRadius: '8px' }}>
          <button 
            className={`btn ${viewMode === 'map' ? 'btn-primary' : ''}`}
            style={{ border: 'none', background: viewMode === 'map' ? 'var(--accent-primary)' : 'transparent' }}
            onClick={() => setViewMode('map')}
          >
            <Map size={18} /> Global Map
          </button>
          <button 
            className={`btn ${viewMode === 'table' ? 'btn-primary' : ''}`}
            style={{ border: 'none', background: viewMode === 'table' ? 'var(--accent-primary)' : 'transparent' }}
            onClick={() => setViewMode('table')}
          >
            <TableIcon size={18} /> Ops Table
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full h-full flex-row" style={{ overflow: 'hidden', flex: 1 }}>
        {viewMode === 'map' ? <MapView /> : <TableView />}
      </main>
    </div>
  )
}

export default AdminDashboard
