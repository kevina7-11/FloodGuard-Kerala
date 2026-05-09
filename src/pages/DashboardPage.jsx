import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import { mockDistricts, mockAlerts } from '../data/mockData';
import { AlertTriangle, Droplets, CloudRain, Activity, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DashboardPage() {
  const [activeAlerts, setActiveAlerts] = useState(mockAlerts);
  const [districtsData, setDistrictsData] = useState(mockDistricts);

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDistrictsData(prev => prev.map(d => ({
        ...d,
        riverLevel: +(d.riverLevel + (Math.random() * 0.2 - 0.1)).toFixed(1),
        rainfall: Math.max(0, d.rainfall + Math.floor(Math.random() * 10 - 5))
      })));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'Critical': return '#ef4444'; // red-500
      case 'High': return '#f97316'; // orange-500
      case 'Moderate': return '#eab308'; // yellow-500
      default: return '#3b82f6'; // blue-500
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col lg:flex-row overflow-hidden bg-dark-900">
      
      {/* Sidebar Panel */}
      <div className="w-full lg:w-96 bg-dark-800 border-r border-slate-700 flex flex-col h-1/2 lg:h-full z-10 shadow-2xl">
        <div className="p-4 border-b border-slate-700 bg-dark-800/80 backdrop-blur">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Activity className="text-primary-500" /> Live Status
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
          
          {/* Alerts Feed */}
          <div>
            <h3 className="text-sm uppercase tracking-wider text-slate-400 font-semibold mb-3">Emergency Alerts</h3>
            <div className="space-y-3">
              <AnimatePresence>
                {activeAlerts.map(alert => (
                  <motion.div 
                    key={alert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`p-3 rounded-lg border flex gap-3 text-sm ${
                      alert.type === 'critical' ? 'bg-red-500/10 border-red-500/20 text-red-200' :
                      alert.type === 'warning' ? 'bg-orange-500/10 border-orange-500/20 text-orange-200' :
                      'bg-blue-500/10 border-blue-500/20 text-blue-200'
                    }`}
                  >
                    <AlertTriangle className={`w-5 h-5 shrink-0 ${
                      alert.type === 'critical' ? 'text-red-500' : alert.type === 'warning' ? 'text-orange-500' : 'text-blue-500'
                    }`} />
                    <div>
                      <p>{alert.message}</p>
                      <span className="text-xs opacity-60 mt-1 block">{alert.time}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* District Metrics */}
          <div>
            <h3 className="text-sm uppercase tracking-wider text-slate-400 font-semibold mb-3">District Monitored</h3>
            <div className="space-y-2">
              {districtsData.sort((a,b) => b.riverLevel - a.riverLevel).slice(0, 5).map(district => (
                <div key={district.id} className="p-3 rounded-lg bg-dark-900/50 border border-slate-700/50 flex justify-between items-center hover:bg-dark-700 transition-colors">
                  <div>
                    <div className="font-medium text-slate-200">{district.name}</div>
                    <div className="text-xs flex gap-3 mt-1 text-slate-400">
                      <span className="flex items-center gap-1"><Droplets className="w-3 h-3 text-blue-400"/> {district.riverLevel}m</span>
                      <span className="flex items-center gap-1"><CloudRain className="w-3 h-3 text-cyan-400"/> {district.rainfall}mm</span>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded text-xs font-semibold ${
                    district.risk === 'Critical' ? 'bg-red-500/20 text-red-400' :
                    district.risk === 'High' ? 'bg-orange-500/20 text-orange-400' :
                    district.risk === 'Moderate' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {district.risk}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative h-1/2 lg:h-full z-0 bg-dark-900">
        {/* Floating live indicator */}
        <div className="absolute top-4 right-4 z-[400] glass px-3 py-1.5 rounded-full flex items-center gap-2 border-primary-500/30">
          <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
          <span className="text-xs font-medium text-slate-200 tracking-wide">LIVE UPDATES</span>
        </div>

        <MapContainer 
          center={[10.8505, 76.2711]} // Center of Kerala
          zoom={7} 
          style={{ height: '100%', width: '100%' }}
          zoomControl={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          />
          
          {districtsData.map((district) => (
            <CircleMarker
              key={district.id}
              center={district.coords}
              radius={district.risk === 'Critical' ? 12 : district.risk === 'High' ? 9 : 6}
              pathOptions={{ 
                color: getRiskColor(district.risk),
                fillColor: getRiskColor(district.risk),
                fillOpacity: 0.4,
                weight: 2
              }}
            >
              <Popup className="custom-popup">
                <div className="p-1 min-w-[150px]">
                  <h4 className="font-bold text-slate-800 mb-1">{district.name}</h4>
                  <div className="flex justify-between text-sm mb-1 text-slate-600">
                    <span>Risk:</span>
                    <span className="font-bold" style={{color: getRiskColor(district.risk)}}>{district.risk}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-1 text-slate-600">
                    <span>River Level:</span>
                    <span>{district.riverLevel}m</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>Rainfall:</span>
                    <span>{district.rainfall}mm</span>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}
          
          {/* Simulated SOS Markers */}
          <Marker position={[9.4981, 76.3388]} 
            icon={L.divIcon({ className: 'custom-icon', html: '<div class="pulse-marker"></div>' })} 
          />
          <Marker position={[9.9816, 76.2999]} 
            icon={L.divIcon({ className: 'custom-icon', html: '<div class="pulse-marker"></div>' })} 
          />
        </MapContainer>
      </div>

    </div>
  );
}
