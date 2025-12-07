
import React, { useState } from 'react';
import { CaseHistoryItem } from '../types';
import { Archive, Trash2, FolderOpen, Clock, AlertTriangle, CheckCircle, ChevronDown, ChevronRight, Layers } from 'lucide-react';

interface CaseHistoryProps {
  history: CaseHistoryItem[];
  onLoadCase: (id: string) => void;
  onDeleteCase: (id: string) => void;
}

const CaseHistory: React.FC<CaseHistoryProps> = ({ history, onLoadCase, onDeleteCase }) => {
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [expandedBatches, setExpandedBatches] = useState<Record<string, boolean>>({});

  if (history.length === 0) return null;

  // Group by Batch ID or Title
  const batches: Record<string, CaseHistoryItem[]> = {};
  history.forEach(item => {
      const key = item.batchId || item.id;
      if (!batches[key]) batches[key] = [];
      batches[key].push(item);
  });

  const toggleBatch = (batchId: string) => {
      setExpandedBatches(prev => ({ ...prev, [batchId]: !prev[batchId] }));
  };

  const getRiskColor = (level: string) => {
      switch(level) {
          case 'Critical': return 'text-red-500 border-red-500 bg-red-950/20';
          case 'High': return 'text-amber-500 border-amber-500 bg-amber-950/20';
          default: return 'text-emerald-500 border-emerald-500 bg-emerald-950/20';
      }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg mt-8">
       <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center gap-2 text-slate-400">
          <Archive className="w-4 h-4" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Case Archives & Database History</h3>
       </div>

       <div className="p-2 max-h-[400px] overflow-y-auto custom-scrollbar">
           {Object.keys(batches).length === 0 && <p className="text-xs text-slate-500 text-center py-4">No archives found.</p>}
           
           {Object.entries(batches).map(([batchId, items]) => {
               // Sort items in batch by newest first
               const sortedItems = items.sort((a, b) => b.timestamp - a.timestamp);
               const latest = sortedItems[0];
               const isBatch = sortedItems.length > 1;
               const isExpanded = expandedBatches[batchId];

               return (
                   <div key={batchId} className="mb-2 border border-slate-800 rounded-lg bg-slate-950/50">
                       {/* Batch Header / Single Item */}
                       <div 
                           className={`p-3 flex items-center justify-between cursor-pointer hover:bg-slate-900 transition-colors ${isBatch ? 'border-l-4 border-l-indigo-500' : ''}`}
                           onClick={() => isBatch ? toggleBatch(batchId) : null}
                       >
                           <div className="flex items-center gap-3">
                               {isBatch && (
                                   isExpanded ? <ChevronDown className="w-4 h-4 text-indigo-400" /> : <ChevronRight className="w-4 h-4 text-slate-500" />
                               )}
                               <div>
                                   <div className="font-bold text-slate-200 flex items-center gap-2">
                                       {latest.caseData.title}
                                       {isBatch && <span className="text-[9px] bg-indigo-950 text-indigo-300 px-1.5 rounded flex items-center gap-1"><Layers className="w-3 h-3" /> {sortedItems.length} VERSIONS</span>}
                                   </div>
                                   <span className="block text-[10px] text-slate-500 font-mono font-normal mt-0.5">{latest.caseData.location}</span>
                               </div>
                           </div>
                           
                           <div className="flex items-center gap-4">
                               <span className={`px-2 py-1 rounded text-[9px] uppercase font-bold border ${getRiskColor(latest.profile.violenceTrajectoryModel.riskLevel)}`}>
                                   {latest.profile.violenceTrajectoryModel.riskLevel}
                               </span>
                               
                               {!isBatch && (
                                   <div className="flex gap-2">
                                       {confirmDelete === latest.id ? (
                                           <div className="flex gap-2 items-center bg-red-950 px-2 py-1 rounded border border-red-900 animate-fade-in">
                                               <button onClick={(e) => { e.stopPropagation(); onDeleteCase(latest.id); }} className="text-red-400 hover:text-white"><CheckCircle className="w-4 h-4" /></button>
                                               <button onClick={(e) => { e.stopPropagation(); setConfirmDelete(null); }} className="text-slate-400 hover:text-white"><Trash2 className="w-4 h-4" /></button>
                                           </div>
                                       ) : (
                                           <>
                                             <button onClick={(e) => { e.stopPropagation(); onLoadCase(latest.id); }} className="p-1.5 text-indigo-400 hover:bg-indigo-900/50 rounded"><FolderOpen className="w-4 h-4" /></button>
                                             <button onClick={(e) => { e.stopPropagation(); setConfirmDelete(latest.id); }} className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-900/20 rounded"><Trash2 className="w-4 h-4" /></button>
                                           </>
                                       )}
                                   </div>
                               )}
                           </div>
                       </div>

                       {/* Expanded Batch Items */}
                       {isBatch && isExpanded && (
                           <div className="border-t border-slate-800 bg-slate-950">
                               {sortedItems.map((item, idx) => (
                                   <div key={item.id} className="p-2 pl-10 border-b border-slate-800/50 flex justify-between items-center hover:bg-slate-900 transition-colors">
                                       <div className="flex items-center gap-3">
                                           <span className="text-[10px] font-mono text-slate-500">v.{sortedItems.length - idx}</span>
                                           <span className="text-xs text-slate-300">{new Date(item.timestamp).toLocaleString()}</span>
                                       </div>
                                       <div className="flex items-center gap-2">
                                            {confirmDelete === item.id ? (
                                               <div className="flex gap-2 items-center bg-red-950 px-2 py-1 rounded border border-red-900">
                                                   <button onClick={() => onDeleteCase(item.id)} className="text-red-400 hover:text-white"><CheckCircle className="w-3 h-3" /></button>
                                                   <button onClick={() => setConfirmDelete(null)} className="text-slate-400 hover:text-white"><Trash2 className="w-3 h-3" /></button>
                                               </div>
                                           ) : (
                                               <>
                                                 <button onClick={() => onLoadCase(item.id)} className="text-indigo-400 hover:text-white text-[10px] uppercase font-bold">LOAD</button>
                                                 <button onClick={() => setConfirmDelete(item.id)} className="text-slate-600 hover:text-red-400"><Trash2 className="w-3 h-3" /></button>
                                               </>
                                           )}
                                       </div>
                                   </div>
                               ))}
                           </div>
                       )}
                   </div>
               );
           })}
       </div>
    </div>
  );
};

export default CaseHistory;
