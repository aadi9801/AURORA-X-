
import React, { useState } from 'react';
import { SuspectAnalysis } from '../types';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell 
} from 'recharts';
import { Users, BarChart3, Target, Activity, Table as TableIcon } from 'lucide-react';

interface SuspectMatrixProps {
  suspects: SuspectAnalysis[];
}

const SuspectMatrix: React.FC<SuspectMatrixProps> = ({ suspects }) => {
  const [viewMode, setViewMode] = useState<'radar' | 'bar' | 'table'>('radar');

  if (!suspects || suspects.length === 0) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 text-center">
            <Users className="w-8 h-8 text-slate-600 mx-auto mb-2" />
            <p className="text-sm text-slate-500 italic">No suspect data available for matrix analysis.</p>
        </div>
    );
  }

  // Transform data for Radar Chart (Attributes Comparison)
  const metrics = [
    { key: 'motiveStrength', label: 'Motive' },
    { key: 'accessLikelihood', label: 'Access' },
    { key: 'psychologicalFit', label: 'Psych Fit' },
    { key: 'signatureMatch', label: 'Signature' },
    { key: 'geoProximity', label: 'Proximity' },
  ];

  const radarData = metrics.map(m => {
      const point: any = { subject: m.label, fullMark: 100 };
      suspects.forEach(s => {
          point[s.name] = s[m.key as keyof SuspectAnalysis];
      });
      return point;
  });

  // Colors for suspects
  const colors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#ef4444'];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-950 border border-slate-700 p-3 rounded shadow-xl">
          <p className="font-bold text-slate-200 mb-2">{label}</p>
          {payload.map((p: any, i: number) => (
              <div key={i} className="flex items-center gap-2 text-xs mb-1">
                  <span className="w-2 h-2 rounded-full" style={{backgroundColor: p.color}}></span>
                  <span className="text-slate-300">{p.name}:</span>
                  <span className="font-mono font-bold text-white">{p.value}</span>
              </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 h-full flex flex-col">
       <div className="flex justify-between items-center mb-6">
           <div className="flex items-center gap-2 text-indigo-400">
               <Target className="w-5 h-5" />
               <div>
                   <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Suspect Probability Matrix</h3>
                   <p className="text-[10px] text-slate-500">Multi-Vector Comparative Analysis</p>
               </div>
           </div>
           
           <div className="flex bg-slate-950 rounded p-1 border border-slate-800">
               <button 
                  onClick={() => setViewMode('radar')}
                  className={`p-1.5 rounded transition-colors ${viewMode === 'radar' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-indigo-400'}`}
                  title="Attribute Radar"
               >
                   <Activity className="w-4 h-4" />
               </button>
               <button 
                  onClick={() => setViewMode('bar')}
                  className={`p-1.5 rounded transition-colors ${viewMode === 'bar' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-indigo-400'}`}
                  title="Probability Bar"
               >
                   <BarChart3 className="w-4 h-4" />
               </button>
               <button 
                  onClick={() => setViewMode('table')}
                  className={`p-1.5 rounded transition-colors ${viewMode === 'table' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-indigo-400'}`}
                  title="Data Table"
               >
                   <TableIcon className="w-4 h-4" />
               </button>
           </div>
       </div>

       {/* Fixed height wrapper to solve ResponsiveContainer width/height issues */}
       <div className="w-full h-[400px] relative">
           {viewMode === 'radar' && (
               <ResponsiveContainer width="100%" height="100%">
                   <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                       <PolarGrid stroke="#334155" />
                       <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'monospace' }} />
                       <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                       {suspects.map((s, i) => (
                           <Radar
                                key={s.suspectId}
                                name={s.name}
                                dataKey={s.name}
                                stroke={colors[i % colors.length]}
                                strokeWidth={2}
                                fill={colors[i % colors.length]}
                                fillOpacity={0.1}
                           />
                       ))}
                       <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                       <Tooltip content={<CustomTooltip />} />
                   </RadarChart>
               </ResponsiveContainer>
           )}

           {viewMode === 'bar' && (
               <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={suspects} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                       <XAxis type="number" domain={[0, 100]} hide />
                       <YAxis type="category" dataKey="name" tick={{ fill: '#cbd5e1', fontSize: 11 }} width={100} />
                       <Tooltip 
                            cursor={{fill: 'rgba(255,255,255,0.05)'}}
                            contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', color: '#f1f5f9' }}
                       />
                       <Bar dataKey="behavioralMatchScore" name="Composite Match Score" radius={[0, 4, 4, 0]} barSize={20}>
                            {suspects.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.behavioralMatchScore > 80 ? '#ef4444' : entry.behavioralMatchScore > 50 ? '#f59e0b' : '#3b82f6'} />
                            ))}
                       </Bar>
                   </BarChart>
               </ResponsiveContainer>
           )}

           {viewMode === 'table' && (
               <div className="overflow-x-auto h-full">
                   <table className="w-full text-left border-collapse">
                       <thead>
                           <tr className="text-[9px] text-slate-500 uppercase font-bold border-b border-slate-800 tracking-wider">
                               <th className="pb-3 pl-2">Identity</th>
                               <th className="pb-3 text-center">Motive</th>
                               <th className="pb-3 text-center">Access</th>
                               <th className="pb-3 text-center">Psych</th>
                               <th className="pb-3 text-center">Sig.</th>
                               <th className="pb-3 text-center">Loc</th>
                               <th className="pb-3 pr-2 text-right">Total</th>
                           </tr>
                       </thead>
                       <tbody className="text-xs">
                           {suspects.map((s, i) => (
                               <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-800/50 transition-colors">
                                   <td className="py-3 pl-2 font-bold text-slate-200">
                                       <div className="flex items-center gap-2">
                                           <div className={`w-1.5 h-1.5 rounded-full ${colors[i % colors.length] ? '' : 'bg-slate-500'}`} style={{backgroundColor: colors[i % colors.length]}}></div>
                                           {s.name}
                                       </div>
                                       <span className={`block text-[9px] font-normal uppercase mt-0.5 ml-3.5 ${
                                           s.flag.includes('Primary') ? 'text-red-400' : 'text-slate-500'
                                       }`}>{s.flag}</span>
                                   </td>
                                   <td className="py-3 text-center text-indigo-300 font-mono">{s.motiveStrength}</td>
                                   <td className="py-3 text-center text-indigo-300 font-mono">{s.accessLikelihood}</td>
                                   <td className="py-3 text-center text-emerald-300 font-mono">{s.psychologicalFit}</td>
                                   <td className="py-3 text-center text-emerald-300 font-mono">{s.signatureMatch}</td>
                                   <td className="py-3 text-center text-amber-300 font-mono">{s.geoProximity}</td>
                                   <td className="py-3 pr-2 text-right">
                                       <span className={`text-sm font-bold font-mono ${s.behavioralMatchScore > 80 ? 'text-red-500' : 'text-slate-200'}`}>{s.behavioralMatchScore}%</span>
                                   </td>
                               </tr>
                           ))}
                       </tbody>
                   </table>
               </div>
           )}
       </div>
    </div>
  );
};

export default SuspectMatrix;
