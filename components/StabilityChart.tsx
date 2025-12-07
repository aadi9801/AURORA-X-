import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { PsychologicalTrait } from '../types';

interface StabilityChartProps {
  traits: PsychologicalTrait[];
}

const StabilityChart: React.FC<StabilityChartProps> = ({ traits }) => {
  // Normalize data for chart if needed, though 0-100 is standard
  const data = traits.map(t => ({
    subject: t.trait,
    A: t.score,
    fullMark: 100,
    description: t.description
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const dataPoint = payload[0].payload;
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-md shadow-xl max-w-xs">
          <p className="font-bold text-slate-200 mb-1">{label}</p>
          <p className="text-sm text-cyan-400 font-mono mb-2">Score: {dataPoint.A}/100</p>
          <p className="text-xs text-slate-400">{dataPoint.description}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-[350px] bg-slate-950/50 rounded-lg border border-slate-800 p-4 relative">
      <h3 className="text-sm font-mono text-slate-400 absolute top-4 left-4 uppercase tracking-widest">
        Psychological Matrix
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#334155" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'monospace' }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Subject Profile"
            dataKey="A"
            stroke="#ef4444"
            strokeWidth={2}
            fill="#ef4444"
            fillOpacity={0.4}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StabilityChart;
