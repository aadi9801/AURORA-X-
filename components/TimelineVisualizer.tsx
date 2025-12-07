import React, { useState } from 'react';
import { TimelineEvent } from '../types';
import { Clock, ArrowRight, BrainCircuit, Activity, CheckCircle, AlertTriangle, FileText, Search, X } from 'lucide-react';

interface TimelineVisualizerProps {
  events: TimelineEvent[];
}

const TimelineVisualizer: React.FC<TimelineVisualizerProps> = ({ events }) => {
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);

  const getPhaseIcon = (phase: string) => {
    switch (phase) {
      case 'Pre-Crime': return <BrainCircuit className="w-4 h-4 text-indigo-400" />;
      case 'Execution': return <Activity className="w-4 h-4 text-red-500" />;
      case 'Post-Crime': return <AlertTriangle className="w-4 h-4 text-amber-500" />;
      case 'Cooling-Off': return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      default: return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'Pre-Crime': return 'border-indigo-500/50 bg-indigo-950/20 hover:bg-indigo-900/40';
      case 'Execution': return 'border-red-500/50 bg-red-950/20 hover:bg-red-900/40';
      case 'Post-Crime': return 'border-amber-500/50 bg-amber-950/20 hover:bg-amber-900/40';
      case 'Cooling-Off': return 'border-emerald-500/50 bg-emerald-950/20 hover:bg-emerald-900/40';
      default: return 'border-slate-700 bg-slate-900';
    }
  };

  // Ensure logical ordering if the AI doesn't perfect it
  const phaseOrder = { 'Pre-Crime': 1, 'Execution': 2, 'Post-Crime': 3, 'Cooling-Off': 4 };
  const sortedEvents = [...events].sort((a, b) => {
    const pA = phaseOrder[a.phase] || 99;
    const pB = phaseOrder[b.phase] || 99;
    return pA - pB;
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg relative transition-colors duration-300">
      <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between transition-colors duration-300">
        <div className="flex items-center gap-2 text-indigo-400">
            <Clock className="w-4 h-4" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Crime Timeline Reconstruction</h3>
        </div>
        <span className="text-[9px] text-slate-500 uppercase">Click events for forensic data</span>
      </div>
      
      <div className="p-6 overflow-x-auto">
        <div className="flex flex-col md:flex-row gap-4 min-w-[600px] relative">
            
          {sortedEvents.map((event, i) => (
            <div key={i} className="flex-1 relative group cursor-pointer" onClick={() => setSelectedEvent(event)}>
              {/* Connector Line (Desktop) */}
              {i < sortedEvents.length - 1 && (
                <div className="hidden md:block absolute top-6 -right-6 w-8 h-0.5 bg-slate-700 z-0 group-hover:bg-indigo-500 transition-colors"></div>
              )}
               {/* Connector Line (Mobile) */}
               {i < sortedEvents.length - 1 && (
                <div className="md:hidden absolute left-6 -bottom-6 w-0.5 h-6 bg-slate-700 z-0"></div>
              )}

              <div className={`relative z-10 border rounded-lg p-3 h-full flex flex-col hover:scale-[1.02] transition-transform duration-300 ${getPhaseColor(event.phase)}`}>
                  <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-full bg-slate-950 border border-slate-800 shadow-md">
                              {getPhaseIcon(event.phase)}
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">{event.phase}</span>
                      </div>
                      <span className="text-[9px] font-mono text-slate-500 bg-slate-950/50 px-1 rounded">{event.timeframe}</span>
                  </div>
                  
                  <div className="flex-grow">
                      <p className="text-xs font-bold text-slate-200 mb-2 leading-tight">{event.action}</p>
                      <div className="border-t border-slate-800/50 pt-2 mt-1">
                          <p className="text-[10px] text-slate-400 italic line-clamp-2">"{event.psychologicalAnalysis}"</p>
                      </div>
                      <div className="mt-2 text-[9px] text-indigo-400 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Search className="w-3 h-3" /> View Evidence Link
                      </div>
                  </div>
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Forensic Detail Modal/Overlay */}
      {selectedEvent && (
          <div className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center animate-fade-in">
              <div className="bg-slate-900 border border-slate-700 rounded-lg shadow-2xl max-w-lg w-full relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500"></div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSelectedEvent(null); }}
                    className="absolute top-3 right-3 text-slate-500 hover:text-slate-200"
                  >
                      <X className="w-5 h-5" />
                  </button>

                  <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                           <div className="p-2 bg-slate-950 rounded border border-slate-800">
                               {getPhaseIcon(selectedEvent.phase)}
                           </div>
                           <div>
                               <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wide">{selectedEvent.phase} Analysis</h4>
                               <p className="text-xs text-indigo-400 font-mono">{selectedEvent.timeframe}</p>
                           </div>
                      </div>

                      <div className="space-y-4">
                          <div>
                              <span className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Observed Action</span>
                              <p className="text-sm text-slate-200 font-bold leading-relaxed">{selectedEvent.action}</p>
                          </div>

                          <div className="bg-indigo-950/20 border-l-2 border-indigo-500 p-3">
                              <span className="text-[10px] text-indigo-300 uppercase tracking-wider block mb-1">Psychological Deduction</span>
                              <p className="text-xs text-indigo-100 italic">"{selectedEvent.psychologicalAnalysis}"</p>
                          </div>

                          <div className="grid grid-cols-1 gap-4">
                               <div>
                                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1 flex items-center gap-1">
                                      <BrainCircuit className="w-3 h-3" /> AI Reasoning Logic
                                  </span>
                                  <p className="text-xs text-slate-300 border border-slate-800 rounded p-2 bg-slate-950">
                                      {selectedEvent.logic || "Logic chain inferred from sequence consistency and behavioral markers."}
                                  </p>
                               </div>

                               <div>
                                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1 flex items-center gap-1">
                                      <FileText className="w-3 h-3" /> Raw Data / Evidence Reference
                                  </span>
                                  <p className="text-xs text-emerald-400/80 font-mono border border-slate-800 rounded p-2 bg-slate-950 truncate">
                                      {selectedEvent.evidenceSource || "Inferred from circumstantial pattern"}
                                  </p>
                               </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default TimelineVisualizer;