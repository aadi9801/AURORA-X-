
import React from 'react';
import { DailyPattern } from '../types';
import { Newspaper, Globe, TrendingUp, AlertOctagon } from 'lucide-react';

interface DailyPatternFeedProps {
  patterns: DailyPattern[];
}

const DailyPatternFeed: React.FC<DailyPatternFeedProps> = ({ patterns }) => {
  if (!patterns || patterns.length === 0) return null;

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2 text-indigo-400">
              <Newspaper className="w-4 h-4" />
              <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Global Criminal Intelligence Feed (Daily Update)</h3>
          </div>
          <span className="text-[9px] text-slate-500 font-mono flex items-center gap-1">
              <Globe className="w-3 h-3" /> LIVE AI RESEARCH
          </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {patterns.map((p) => (
              <div key={p.id} className="bg-slate-950 p-3 rounded border border-slate-800 hover:border-indigo-500/30 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                      <span className="text-[9px] bg-red-950/30 text-red-400 px-1.5 py-0.5 rounded border border-red-900/50 uppercase font-bold">
                          {p.affectedRegion}
                      </span>
                      <span className="text-[9px] text-slate-600 font-mono">{p.date}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-200 mb-2 leading-tight">{p.trendTitle}</h4>
                  <p className="text-xs text-slate-400 mb-3 line-clamp-3 leading-relaxed">
                      {p.summary}
                  </p>
                  <div className="pt-2 border-t border-slate-900">
                      <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Emerging Modus Operandi</span>
                      <p className="text-[10px] text-indigo-300 font-mono flex items-start gap-1">
                          <AlertOctagon className="w-3 h-3 flex-shrink-0 mt-0.5" />
                          {p.emergingMO}
                      </p>
                  </div>
              </div>
          ))}
      </div>
    </div>
  );
};

export default DailyPatternFeed;
