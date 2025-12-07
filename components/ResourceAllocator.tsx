import React from 'react';
import { ResourceStrategy } from '../types';
import { Siren, Shield, Microscope, Radio } from 'lucide-react';

interface ResourceAllocatorProps {
  strategies: ResourceStrategy[];
}

const ResourceAllocator: React.FC<ResourceAllocatorProps> = ({ strategies }) => {
  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'High': return 'border-l-4 border-l-red-500 bg-red-950/10';
      case 'Medium': return 'border-l-4 border-l-amber-500 bg-amber-950/10';
      case 'Low': return 'border-l-4 border-l-emerald-500 bg-emerald-950/10';
      default: return 'border-l-4 border-l-slate-500';
    }
  };

  const getIcon = (action: string) => {
      const lower = action.toLowerCase();
      if (lower.includes('patrol')) return <Siren className="w-4 h-4 text-red-400" />;
      if (lower.includes('forensic') || lower.includes('analyze')) return <Microscope className="w-4 h-4 text-cyan-400" />;
      if (lower.includes('surveillance')) return <Radio className="w-4 h-4 text-emerald-400" />;
      return <Shield className="w-4 h-4 text-slate-400" />;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg h-full">
      <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center gap-2 text-red-400">
        <Siren className="w-4 h-4" />
        <h3 className="text-xs font-mono font-bold uppercase tracking-widest">17. Tactical Resource Allocator</h3>
      </div>
      
      <div className="p-4 space-y-3">
        {strategies.map((strat, i) => (
            <div key={i} className={`p-3 rounded border border-slate-800 ${getPriorityStyle(strat.priority)}`}>
                <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center gap-2">
                        {getIcon(strat.action)}
                        <span className="font-bold text-slate-200 text-xs uppercase tracking-wider">{strat.zone}</span>
                    </div>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                        strat.priority === 'High' ? 'bg-red-900 text-red-300' : 
                        strat.priority === 'Medium' ? 'bg-amber-900 text-amber-300' : 
                        'bg-emerald-900 text-emerald-300'
                    }`}>
                        {strat.priority} Priority
                    </span>
                </div>
                <p className="text-sm text-slate-300 mb-2">{strat.action}</p>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                    <span>UNITS:</span>
                    <span className="text-slate-400">{strat.units}</span>
                </div>
            </div>
        ))}
        {strategies.length === 0 && (
            <p className="text-xs text-slate-500 italic text-center py-4">No specific resource allocations recommended.</p>
        )}
      </div>
    </div>
  );
};

export default ResourceAllocator;
