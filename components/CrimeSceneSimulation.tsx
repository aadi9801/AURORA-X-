
import React, { useState, useEffect, useRef } from 'react';
import { CriminalProfile, TimelineEvent } from '../types';
import { Play, RefreshCw, Maximize2, Crosshair, Thermometer, Eye, Aperture, AlertCircle, Scan, MapPin, X } from 'lucide-react';

interface CrimeSceneSimulationProps {
  videoUrl: string | null;
  profile: CriminalProfile;
  onGenerate: () => void;
  isLoading: boolean;
}

const CrimeSceneSimulation: React.FC<CrimeSceneSimulationProps> = ({ videoUrl, profile, onGenerate, isLoading }) => {
  const [viewMode, setViewMode] = useState<'standard' | 'night_vision' | 'thermal'>('standard');
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Generate stable random positions for evidence markers based on events
  const markers = profile.timeline.map((event, i) => {
    // Pseudo-random based on string length to be deterministic across renders
    const seed = event.action.length + i; 
    const top = 20 + (seed * 7) % 60; // 20% to 80%
    const left = 10 + (seed * 13) % 80; // 10% to 90%
    return { ...event, top, left };
  });

  useEffect(() => {
    if (videoUrl && videoRef.current) {
        videoRef.current.play();
    }
  }, [videoUrl]);

  const toggleScan = () => {
      setIsScanning(true);
      setTimeout(() => setIsScanning(false), 3000);
  };

  const getFilterStyle = () => {
      switch (viewMode) {
          case 'night_vision': 
              return 'brightness(1.2) contrast(1.2) sepia(1) hue-rotate(60deg) saturate(1.5)'; // Greenish
          case 'thermal':
              return 'contrast(1.5) invert(1) hue-rotate(180deg) saturate(2)'; // Predator style simulation
          default: 
              return 'none';
      }
  };

  return (
    <div className="w-full bg-black rounded-xl overflow-hidden border border-slate-700 relative shadow-2xl group select-none">
      
      {/* --- HUD HEADER --- */}
      <div className="absolute top-0 left-0 w-full z-30 p-4 flex justify-between items-start pointer-events-none">
          <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse shadow-[0_0_10px_red]"></span>
                  <span className="text-red-500 font-mono font-bold text-xs tracking-widest bg-black/50 px-2 rounded">REC • LIVE FEED</span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono">ISO 800 • f/2.8 • 24mm</p>
          </div>
          <div className="text-right">
              <p className="text-emerald-500 font-mono font-bold text-lg tracking-widest">{new Date().toLocaleTimeString()}</p>
              <p className="text-[10px] text-slate-400 font-mono uppercase">Sector: {profile.movementPrediction.geoHotspots[0] || 'UNKNOWN'}</p>
          </div>
      </div>

      {/* --- HUD FOOTER CONTROLS --- */}
      <div className="absolute bottom-0 left-0 w-full z-30 p-4 bg-gradient-to-t from-black/90 to-transparent flex justify-between items-end">
          <div className="flex items-center gap-2 pointer-events-auto">
              <button 
                  onClick={() => setViewMode('standard')}
                  className={`p-2 rounded border transition-all ${viewMode === 'standard' ? 'bg-slate-700 text-white border-slate-500' : 'bg-black/50 text-slate-400 border-slate-800 hover:text-white'}`}
                  title="Standard Optical"
              >
                  <Eye className="w-4 h-4" />
              </button>
              <button 
                  onClick={() => setViewMode('night_vision')}
                  className={`p-2 rounded border transition-all ${viewMode === 'night_vision' ? 'bg-emerald-900/80 text-emerald-400 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]' : 'bg-black/50 text-slate-400 border-slate-800 hover:text-emerald-400'}`}
                  title="Night Vision"
              >
                  <Aperture className="w-4 h-4" />
              </button>
              <button 
                  onClick={() => setViewMode('thermal')}
                  className={`p-2 rounded border transition-all ${viewMode === 'thermal' ? 'bg-orange-900/80 text-orange-400 border-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.3)]' : 'bg-black/50 text-slate-400 border-slate-800 hover:text-orange-400'}`}
                  title="Thermal Spectrum"
              >
                  <Thermometer className="w-4 h-4" />
              </button>
          </div>

          <div className="flex items-center gap-4 pointer-events-auto">
               <button 
                  onClick={toggleScan}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600/20 border border-indigo-500/50 hover:bg-indigo-600/40 text-indigo-300 rounded text-xs font-bold uppercase tracking-widest transition-all"
               >
                   <Scan className="w-4 h-4" /> {isScanning ? 'SCANNING...' : 'FORENSIC SCAN'}
               </button>
          </div>
      </div>

      {/* --- MAIN VIEWPORT --- */}
      <div className="relative w-full aspect-video bg-[#050505] overflow-hidden">
          
          {/* Grid Overlay */}
          <div className="absolute inset-0 z-10 pointer-events-none opacity-20 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
          
          {/* Central Crosshair */}
          <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-30">
              <Crosshair className="w-12 h-12 text-white stroke-1" />
          </div>

          {/* Scanning Effect */}
          {isScanning && (
              <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-b from-transparent via-emerald-500/10 to-transparent h-[20%] w-full animate-scan-line"></div>
          )}

          {/* Video / Placeholder Content */}
          <div className="w-full h-full relative" style={{ filter: getFilterStyle() }}>
              {!videoUrl && !isLoading ? (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-600">
                      <div className="relative mb-4">
                          <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full"></div>
                          <VideoPlaceholder className="w-24 h-24 opacity-50 relative z-10" />
                      </div>
                      <p className="font-mono text-xs uppercase tracking-[0.3em] mb-4">Simulation Offline</p>
                      <button 
                          onClick={onGenerate}
                          className="px-6 py-2 bg-slate-800 hover:bg-indigo-600 border border-slate-600 hover:border-indigo-400 text-white rounded text-xs font-bold uppercase tracking-wider transition-all shadow-lg flex items-center gap-2 pointer-events-auto z-50 relative"
                      >
                          <Play className="w-4 h-4" /> Initialize Reconstruction
                      </button>
                  </div>
              ) : isLoading ? (
                  <div className="w-full h-full flex flex-col items-center justify-center">
                      <RefreshCw className="w-12 h-12 text-indigo-500 animate-spin mb-4" />
                      <p className="text-indigo-400 font-mono text-xs uppercase tracking-widest animate-pulse">Rendering Forensic Environment...</p>
                      <p className="text-slate-600 font-mono text-[10px] mt-2">Processing Veo-3.1 Geometry</p>
                  </div>
              ) : (
                  <video 
                      ref={videoRef}
                      src={videoUrl || ""} 
                      className="w-full h-full object-cover"
                      loop 
                      autoPlay 
                      muted 
                      playsInline
                  />
              )}
          </div>

          {/* --- INTERACTIVE MARKERS --- */}
          {videoUrl && markers.map((marker, idx) => (
              <button
                  key={idx}
                  onClick={() => setSelectedEvent(marker)}
                  className="absolute z-20 w-8 h-8 -ml-4 -mt-4 group focus:outline-none"
                  style={{ top: `${marker.top}%`, left: `${marker.left}%` }}
              >
                  <span className="absolute inset-0 bg-indigo-500/30 rounded-full animate-ping group-hover:bg-red-500/50"></span>
                  <span className="absolute inset-0 border-2 border-indigo-400 rounded-full group-hover:border-red-500 transition-colors bg-black/40 backdrop-blur-sm flex items-center justify-center text-[10px] font-bold text-white">
                      {idx + 1}
                  </span>
                  
                  {/* Hover Label */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white text-[9px] px-2 py-1 rounded border border-white/20 whitespace-nowrap font-mono pointer-events-none">
                      EVIDENCE #{idx + 1}
                  </div>
              </button>
          ))}

          {/* --- EVIDENCE DETAIL OVERLAY --- */}
          {selectedEvent && (
              <div className="absolute inset-0 z-40 bg-black/80 backdrop-blur-md flex items-center justify-center p-8 animate-fade-in">
                  <div className="bg-slate-900 border border-slate-600 rounded-lg max-w-lg w-full relative shadow-2xl overflow-hidden">
                      <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                      
                      {/* Close Button */}
                      <button 
                          onClick={() => setSelectedEvent(null)}
                          className="absolute top-2 right-2 p-2 text-slate-400 hover:text-white"
                      >
                          <X className="w-5 h-5" />
                      </button>

                      <div className="p-6">
                          <div className="flex items-center gap-3 mb-4 text-red-400">
                              <AlertCircle className="w-6 h-6" />
                              <h3 className="text-sm font-mono font-bold uppercase tracking-widest">Forensic Anomaly Detected</h3>
                          </div>
                          
                          <div className="space-y-4">
                              <div className="bg-black/50 p-3 rounded border border-slate-700">
                                  <span className="text-[10px] text-slate-500 uppercase block mb-1">Timeframe</span>
                                  <p className="text-xs text-indigo-300 font-mono">{selectedEvent.timeframe}</p>
                              </div>
                              
                              <div>
                                  <span className="text-[10px] text-slate-500 uppercase block mb-1">Reconstructed Action</span>
                                  <p className="text-sm text-white font-bold leading-relaxed">{selectedEvent.action}</p>
                              </div>

                              <div className="grid grid-cols-2 gap-4 pt-2">
                                  <div>
                                      <span className="text-[10px] text-slate-500 uppercase block mb-1">Analysis</span>
                                      <p className="text-[10px] text-slate-300 leading-relaxed italic border-l-2 border-slate-700 pl-2">
                                          "{selectedEvent.psychologicalAnalysis}"
                                      </p>
                                  </div>
                                  <div className="flex flex-col justify-end">
                                      <button className="text-[10px] bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded uppercase font-bold flex items-center justify-center gap-2 transition-colors">
                                          <MapPin className="w-3 h-3" /> Log Evidence
                                      </button>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          )}

      </div>
    </div>
  );
};

// SVG Placeholder for offline state
const VideoPlaceholder = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M23 7l-7 5 7 5V7z" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
        <path d="M16 5l-4-3-4 3" />
    </svg>
);

export default CrimeSceneSimulation;
