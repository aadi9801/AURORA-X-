import React from 'react';
import { PsychologicalFrameworks } from '../types';
import { Brain, Disc, Compass, Layers } from 'lucide-react';

interface PsychFrameworksProps {
  frameworks: PsychologicalFrameworks;
}

const PsychFrameworks: React.FC<PsychFrameworksProps> = ({ frameworks }) => {
  if (!frameworks) return null;

  const { enneagram, disc, mbti } = frameworks;

  const getDiscColor = (type: string | null) => {
    if (!type) return 'text-slate-500 bg-slate-800';
    switch (type) {
      case 'D': return 'text-red-400 bg-red-950/40 border-red-500';
      case 'I': return 'text-amber-400 bg-amber-950/40 border-amber-500';
      case 'S': return 'text-emerald-400 bg-emerald-950/40 border-emerald-500';
      case 'C': return 'text-blue-400 bg-blue-950/40 border-blue-500';
      default: return 'text-slate-400 bg-slate-800 border-slate-600';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg mt-8">
      <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center gap-2 text-pink-400">
        <Brain className="w-4 h-4" />
        <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Deep Psyche Framework Engine (Enneagram / DISC / MBTI)</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-slate-800">
        
        {/* ENNEAGRAM */}
        <div className="p-6 relative group">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-indigo-500 opacity-50"></div>
           <div className="flex items-center gap-2 mb-4 text-slate-400">
               <Compass className="w-4 h-4" />
               <span className="text-xs font-mono uppercase tracking-wider">Enneagram Model</span>
           </div>
           
           <div className="flex items-center gap-4 mb-3">
               <div className="w-12 h-12 rounded-full border-2 border-purple-500 flex items-center justify-center text-xl font-bold text-white bg-purple-950/30">
                   {enneagram?.type?.match(/\d/)?.[0] || "?"}
               </div>
               <div>
                   <h4 className="text-sm font-bold text-slate-200">{enneagram?.type}</h4>
                   <p className="text-xs text-purple-300 font-mono">Wing: {enneagram?.wing}</p>
               </div>
           </div>
           
           <div className="space-y-2">
               <div>
                   <span className="text-[10px] text-slate-500 uppercase block">Core Fear</span>
                   <p className="text-xs text-red-300 italic">"{enneagram?.coreFear}"</p>
               </div>
               <p className="text-xs text-slate-400 leading-relaxed border-t border-slate-800 pt-2 mt-2">
                   {enneagram?.description}
               </p>
           </div>
        </div>

        {/* DISC */}
        <div className="p-6 relative">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-amber-500 opacity-50"></div>
           <div className="flex items-center gap-2 mb-4 text-slate-400">
               <Disc className="w-4 h-4" />
               <span className="text-xs font-mono uppercase tracking-wider">DISC Profiling</span>
           </div>

           <div className="flex gap-4 mb-4">
               <div className={`w-12 h-12 flex items-center justify-center rounded border text-xl font-bold ${getDiscColor(disc?.primary)}`}>
                   {disc?.primary}
               </div>
               {disc?.secondary && (
                   <div className={`w-10 h-10 mt-2 flex items-center justify-center rounded border text-lg font-bold opacity-80 ${getDiscColor(disc?.secondary)}`}>
                       {disc?.secondary}
                   </div>
               )}
           </div>

           <h4 className="text-sm font-bold text-slate-200 mb-1">{disc?.profileName}</h4>
           
           <div className="mt-3 bg-slate-950 p-2 rounded border border-slate-800">
               <span className="text-[10px] text-slate-500 uppercase block mb-1">Behavior Under Stress</span>
               <p className="text-xs text-slate-300">{disc?.behaviorUnderStress}</p>
           </div>
        </div>

        {/* MBTI */}
        <div className="p-6 relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-50"></div>
            <div className="flex items-center gap-2 mb-4 text-slate-400">
               <Layers className="w-4 h-4" />
               <span className="text-xs font-mono uppercase tracking-wider">Jungian MBTI</span>
           </div>

           <div className="mb-4">
               <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 tracking-widest">
                   {mbti?.type}
               </span>
               <p className="text-[10px] font-mono text-slate-500 mt-1">Stack: {mbti?.functionStack}</p>
           </div>

           <div>
               <span className="text-[10px] text-slate-500 uppercase block mb-1">Criminal Shadow / Dark Side</span>
               <p className="text-xs text-slate-300 leading-relaxed">
                   {mbti?.darkSide}
               </p>
           </div>
        </div>

      </div>
    </div>
  );
};

export default PsychFrameworks;
