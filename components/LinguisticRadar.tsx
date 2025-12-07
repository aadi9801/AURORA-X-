import React from 'react';
import { LinguisticAnalysis } from '../types';
import { Mic, MessageSquare, AlertTriangle, Activity } from 'lucide-react';

interface LinguisticRadarProps {
  analysis: LinguisticAnalysis;
}

const LinguisticRadar: React.FC<LinguisticRadarProps> = ({ analysis }) => {
  const getIntensityColor = (score: number) => {
    if (score > 75) return 'bg-red-500';
    if (score > 40) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-5">
      <div className="flex items-center gap-2 mb-4 text-slate-400 border-b border-slate-800 pb-2">
        <Mic className="w-4 h-4" />
        <h3 className="text-sm font-mono uppercase tracking-widest">Linguistic Forensics</h3>
      </div>

      <div className="space-y-6">
        {/* Tone & Complexity */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-950 p-3 rounded border border-slate-800">
            <span className="text-xs text-slate-500 block uppercase mb-1">Detected Tone</span>
            <span className="text-slate-200 font-mono font-bold text-sm">{analysis.tone}</span>
          </div>
          <div className="bg-slate-950 p-3 rounded border border-slate-800">
            <span className="text-xs text-slate-500 block uppercase mb-1">Writing Complexity</span>
            <span className="text-slate-200 font-mono font-bold text-sm">{analysis.writingComplexity}</span>
          </div>
        </div>

        {/* Sentiment Intensity */}
        <div>
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span className="uppercase">Sentiment Intensity</span>
            <span className="font-mono">{analysis.sentimentIntensity}/100</span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className={`h-full ${getIntensityColor(analysis.sentimentIntensity)} transition-all duration-1000`}
              style={{ width: `${analysis.sentimentIntensity}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-600 mt-1 text-right">
            Based on emotional charge and volatility
          </p>
        </div>

        {/* Cognitive Distortions */}
        <div>
          <div className="flex items-center gap-2 mb-2 text-slate-500 text-xs uppercase tracking-wider">
            <BrainIcon className="w-3 h-3" />
            Cognitive Distortions
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.cognitiveDistortions.map((dist, idx) => (
              <span key={idx} className="px-2 py-1 bg-indigo-950/40 text-indigo-300 text-xs border border-indigo-900/50 rounded">
                {dist}
              </span>
            ))}
            {analysis.cognitiveDistortions.length === 0 && (
              <span className="text-xs text-slate-600 italic">No significant distortions detected.</span>
            )}
          </div>
        </div>

         {/* Deception Indicators */}
         {analysis.deceptionIndicators.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-800 border-dashed">
            <div className="flex items-center gap-2 mb-2 text-red-400/80 text-xs uppercase tracking-wider">
              <AlertTriangle className="w-3 h-3" />
              Deception Markers
            </div>
            <ul className="space-y-1">
              {analysis.deceptionIndicators.map((ind, idx) => (
                <li key={idx} className="text-xs text-slate-400 flex items-start gap-2">
                    <span className="text-red-900">•</span> {ind}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

// Simple icon helper since lucide 'Brain' is already imported in parent, using Activity for visual variety or similar
const BrainIcon = ({ className }: { className?: string }) => (
    <Activity className={className} />
);

export default LinguisticRadar;
