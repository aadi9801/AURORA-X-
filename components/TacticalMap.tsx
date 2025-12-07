
import React, { useState } from 'react';
import { MapPin, Crosshair, Navigation, Globe, Layers, Maximize2, Shield, Radio, Target } from 'lucide-react';

interface MapReference {
  uri: string;
  title: string;
}

interface TacticalMapProps {
  location: string;
  hotspots?: string[];
  references?: MapReference[];
}

const TacticalMap: React.FC<TacticalMapProps> = ({ location, hotspots = [], references = [] }) => {
  const [activeLocation, setActiveLocation] = useState<string>(location);
  const [viewMode, setViewMode] = useState<'satellite' | 'street'>('satellite');

  // Merge sources for the list
  const targets = [
    { type: 'PRIMARY_TARGET', label: location, source: 'Case File' },
    ...hotspots.map(h => ({ type: 'HOTSPOT', label: h, source: 'Predictive Analysis' })),
    ...references.map(r => ({ type: 'INTEL_MATCH', label: r.title, source: 'Google Maps Grounding' }))
  ].filter((v, i, a) => a.findIndex(t => t.label === v.label) === i); // Dedupe

  const handleLocationSelect = (loc: string) => {
      setActiveLocation(loc);
  };

  const getMapUrl = (query: string, mode: string) => {
      const q = encodeURIComponent(query);
      const type = mode === 'satellite' ? 'k' : 'm'; // k = satellite, m = map
      return `https://maps.google.com/maps?q=${q}&t=${type}&z=13&ie=UTF8&iwloc=&output=embed`;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[500px] mt-6 relative group">
      
      {/* Sidebar (Controls & Targets) */}
      <div className="w-full md:w-1/3 bg-slate-950 border-r border-slate-800 flex flex-col relative z-20">
          <div className="p-4 border-b border-slate-800 bg-slate-900/50">
              <div className="flex items-center gap-2 text-emerald-500 mb-1">
                  <Globe className="w-4 h-4 animate-pulse" />
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Geospatial Recon</h3>
              </div>
              <p className="text-[10px] text-slate-500 font-mono">Uplink Active: {targets.length} Vectors Identified</p>
          </div>

          <div className="flex-grow overflow-y-auto custom-scrollbar p-2 space-y-2">
              {targets.map((target, idx) => (
                  <button
                      key={idx}
                      onClick={() => handleLocationSelect(target.label)}
                      className={`w-full text-left p-3 rounded border transition-all relative overflow-hidden group/btn ${
                          activeLocation === target.label 
                          ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-100' 
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:border-slate-600'
                      }`}
                  >
                      {activeLocation === target.label && (
                          <div className="absolute left-0 top-0 h-full w-1 bg-emerald-500"></div>
                      )}
                      <div className="flex justify-between items-start mb-1">
                          <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                              target.type === 'PRIMARY_TARGET' ? 'bg-red-900/50 text-red-400' :
                              target.type === 'HOTSPOT' ? 'bg-amber-900/50 text-amber-400' :
                              'bg-indigo-900/50 text-indigo-400'
                          }`}>
                              {target.type.replace('_', ' ')}
                          </span>
                          {activeLocation === target.label && <Crosshair className="w-3 h-3 text-emerald-500 animate-spin-slow" />}
                      </div>
                      <p className="text-xs font-bold truncate">{target.label}</p>
                      <p className="text-[9px] text-slate-500 font-mono mt-1 flex items-center gap-1">
                          <Radio className="w-2 h-2" /> {target.source}
                      </p>
                  </button>
              ))}
          </div>

          <div className="p-3 border-t border-slate-800 bg-slate-900/50 grid grid-cols-2 gap-2">
              <button 
                  onClick={() => setViewMode('satellite')}
                  className={`flex items-center justify-center gap-2 text-[10px] uppercase font-bold py-2 rounded transition-colors ${
                      viewMode === 'satellite' ? 'bg-emerald-900/30 text-emerald-400 border border-emerald-900' : 'text-slate-500 hover:text-slate-300'
                  }`}
              >
                  <Layers className="w-3 h-3" /> Satellite
              </button>
              <button 
                  onClick={() => setViewMode('street')}
                  className={`flex items-center justify-center gap-2 text-[10px] uppercase font-bold py-2 rounded transition-colors ${
                      viewMode === 'street' ? 'bg-emerald-900/30 text-emerald-400 border border-emerald-900' : 'text-slate-500 hover:text-slate-300'
                  }`}
              >
                  <MapPin className="w-3 h-3" /> Map View
              </button>
          </div>
      </div>

      {/* Map Viewport */}
      <div className="w-full md:w-2/3 relative bg-black h-full">
          
          {/* Tactical Overlay */}
          <div className="absolute inset-0 pointer-events-none z-10">
              {/* Corner Brackets */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-emerald-500/50"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-emerald-500/50"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-emerald-500/50"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-emerald-500/50"></div>
              
              {/* Center Crosshair */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-12 h-12 border border-emerald-500/30 rounded-full flex items-center justify-center">
                      <div className="w-1 h-1 bg-emerald-500 rounded-full"></div>
                  </div>
                  <div className="absolute top-1/2 left-0 w-full h-px bg-emerald-500/20"></div>
                  <div className="absolute top-0 left-1/2 h-full w-px bg-emerald-500/20"></div>
              </div>

              {/* Status Text */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/70 px-3 py-1 rounded border border-emerald-900/50 backdrop-blur-sm">
                  <p className="text-[10px] text-emerald-400 font-mono tracking-widest flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                      LIVE FEED // {activeLocation.toUpperCase()}
                  </p>
              </div>
              
              {/* Scanline */}
              <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.4)] animate-scan-line"></div>
          </div>

          <iframe
              title="Tactical Map View"
              width="100%"
              height="100%"
              frameBorder="0"
              scrolling="no"
              marginHeight={0}
              marginWidth={0}
              src={getMapUrl(activeLocation, viewMode)}
              className="w-full h-full opacity-80 filter contrast-125 saturate-0 sepia-[.3] hue-rotate-[130deg] transition-all duration-1000 hover:filter-none"
          />
          
          <div className="absolute bottom-2 right-2 z-20 text-[9px] text-emerald-600/50 font-mono">
              LAT/LONG TRIANGULATION ACTIVE
          </div>
      </div>
    </div>
  );
};

export default TacticalMap;
