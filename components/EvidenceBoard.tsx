
import React from 'react';
import { CrimePathway, PathwayNode } from '../types';
import { Pin, FileText, Footprints, AlertCircle, HelpCircle } from 'lucide-react';

interface EvidenceBoardProps {
  pathway: CrimePathway;
}

const EvidenceBoard: React.FC<EvidenceBoardProps> = ({ pathway }) => {
  if (!pathway || !pathway.nodes) return null;

  // Sort nodes by sequence for linear display (though they can branch in theory)
  const sortedNodes = [...pathway.nodes].sort((a, b) => a.sequenceOrder - b.sequenceOrder);

  // Helper to get icon
  const getIcon = (type: string) => {
    switch (type) {
      case 'Event': return <Footprints className="w-4 h-4 text-slate-900" />;
      case 'Evidence': return <FileText className="w-4 h-4 text-slate-900" />;
      case 'SuspectAction': return <AlertCircle className="w-4 h-4 text-red-900" />;
      case 'Hypothesis': return <HelpCircle className="w-4 h-4 text-indigo-900" />;
      default: return <Pin className="w-4 h-4 text-slate-900" />;
    }
  };

  const getCardStyle = (type: string) => {
    switch (type) {
      case 'Event': return 'bg-slate-200 border-slate-400 text-slate-900 rotate-1';
      case 'Evidence': return 'bg-yellow-100 border-yellow-400 text-yellow-900 -rotate-1';
      case 'SuspectAction': return 'bg-red-100 border-red-400 text-red-900 rotate-2';
      case 'Hypothesis': return 'bg-indigo-100 border-indigo-400 text-indigo-900 -rotate-2';
      default: return 'bg-white border-slate-300';
    }
  };

  return (
    <div className="bg-[#2a2626] border-8 border-[#463a3a] rounded-xl shadow-2xl relative overflow-hidden min-h-[500px] flex flex-col">
       {/* Corkboard Texture Effect */}
       <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cork-board.png')]"></div>
       
       {/* Header */}
       <div className="bg-black/50 p-3 border-b border-white/10 relative z-10 flex justify-between items-center">
            <h3 className="font-mono font-bold text-white uppercase tracking-widest text-lg shadow-black drop-shadow-md">
                <span className="text-red-500">///</span> CRIME PATHWAY RECONSTRUCTION
            </h3>
            <span className="text-[10px] bg-red-600 text-white px-2 py-1 font-bold rounded">CONFIDENTIAL EVIDENCE</span>
       </div>

       {/* Board Area */}
       <div className="flex-grow p-8 overflow-x-auto relative z-10 flex items-center gap-16 min-w-[1000px]">
           
           {sortedNodes.map((node, index) => (
               <div key={node.id} className="relative group">
                   
                   {/* Connection String (Line to next node) */}
                   {index < sortedNodes.length - 1 && (
                       <div className="absolute top-1/2 -right-16 w-16 h-0.5 bg-red-600/80 shadow-[0_0_2px_rgba(220,38,38,0.8)] z-0 transform -rotate-1 origin-left"></div>
                   )}

                   {/* The Card */}
                   <div className={`w-64 p-4 rounded shadow-[4px_4px_10px_rgba(0,0,0,0.5)] border relative transition-transform hover:scale-105 hover:z-50 ${getCardStyle(node.type)}`}>
                       {/* Push Pin */}
                       <div className="absolute -top-3 left-1/2 -ml-1.5 z-20 drop-shadow-md">
                           <div className="w-3 h-3 rounded-full bg-red-600 border border-red-800 shadow-inner"></div>
                           <div className="w-0.5 h-2 bg-slate-400 mx-auto"></div>
                       </div>

                       <div className="flex items-center gap-2 mb-2 border-b border-black/10 pb-1">
                           {getIcon(node.type)}
                           <span className="text-xs font-bold uppercase tracking-wide">{node.type}</span>
                       </div>
                       
                       <h4 className="font-bold text-sm mb-2 leading-tight">{node.title}</h4>
                       
                       <p className="text-xs opacity-80 font-serif leading-snug">
                           {node.description}
                       </p>
                       
                       <div className="mt-3 pt-2 border-t border-black/10 flex justify-between items-center text-[9px] font-mono opacity-60">
                           <span>SEQ: {node.sequenceOrder}</span>
                           <span>ID: {node.id.substring(0,4)}</span>
                       </div>
                   </div>

                   {/* String connection point visual */}
                   <div className="absolute top-1/2 -right-1 w-2 h-2 rounded-full bg-red-700 z-20 shadow-sm"></div>
                   <div className="absolute top-1/2 -left-1 w-2 h-2 rounded-full bg-red-700 z-20 shadow-sm"></div>
               </div>
           ))}

       </div>

       {/* Narrative Footer */}
       <div className="bg-black/80 p-4 border-t border-white/10 relative z-10">
            <h4 className="text-xs text-red-400 font-bold uppercase mb-1">Detective's Narrative Summary</h4>
            <p className="text-sm text-slate-300 font-serif italic">"{pathway.narrative}"</p>
       </div>
    </div>
  );
};

export default EvidenceBoard;
