
import React, { useEffect, useState, useRef } from 'react';
import { AlertTriangle, Siren, ShieldAlert, X, Activity } from 'lucide-react';

interface HighRiskAlertProps {
  data: {
    title: string;
    score: number;
    type: string;
    summary: string;
  };
  soundEnabled: boolean;
  onClose: () => void;
}

const HighRiskAlert: React.FC<HighRiskAlertProps> = ({ data, soundEnabled, onClose }) => {
  const [visible, setVisible] = useState(true);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (visible && soundEnabled) {
      playAlertSound();
    }
    return () => {
      stopAlertSound();
    };
  }, [visible, soundEnabled]);

  const playAlertSound = () => {
    try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtx) return;

        const ctx = new AudioCtx();
        audioContextRef.current = ctx;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        // Siren Pattern: Alternating high/low pitch
        // Sawtooth wave for a harsher, more alarming sound
        osc.type = 'sawtooth';
        
        const now = ctx.currentTime;
        const duration = 5; // 5 seconds duration as requested

        osc.start(now);
        
        // Modulate frequency to create a siren effect
        // 5 cycles of 1 second each
        for (let i = 0; i < 5; i++) {
            osc.frequency.setValueAtTime(880, now + i); // High A5
            osc.frequency.linearRampToValueAtTime(440, now + i + 0.5); // Low A4
            osc.frequency.linearRampToValueAtTime(880, now + i + 1.0); // Back to High
        }

        // Fade out at the end
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.linearRampToValueAtTime(0.1, now + duration - 0.5);
        gain.gain.linearRampToValueAtTime(0, now + duration);

        osc.stop(now + duration);

        // Cleanup after sound finishes
        setTimeout(() => {
            stopAlertSound();
        }, duration * 1000);

    } catch (e) {
        console.error("Audio playback failed", e);
    }
  };

  const stopAlertSound = () => {
      if (audioContextRef.current) {
          audioContextRef.current.close().catch(() => {});
          audioContextRef.current = null;
      }
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-950 border-2 border-red-600 rounded-lg shadow-[0_0_60px_rgba(220,38,38,0.6)] max-w-2xl w-full mx-4 overflow-hidden relative">
        
        {/* Scanning Line Animation */}
        <div className="absolute top-0 left-0 w-full h-1 bg-red-500 shadow-[0_0_15px_rgba(239,68,68,1)] animate-scan-line z-0 pointer-events-none"></div>
        
        {/* Header */}
        <div className="bg-red-950/40 p-5 border-b border-red-900 flex items-center justify-between relative z-10">
            <div className="flex items-center gap-4 animate-pulse">
                <div className="p-2 bg-red-900/50 rounded-full border border-red-500">
                    <Siren className="w-8 h-8 text-red-500" />
                </div>
                <div>
                    <h2 className="text-xl font-black text-red-500 tracking-[0.2em] uppercase font-mono">CRITICAL INTEL ALERT</h2>
                    <p className="text-[10px] text-red-400 font-mono font-bold">PRIORITY: ALPHA-1 // IMMEDIATE ACTION REQUIRED</p>
                </div>
            </div>
            <button 
                onClick={onClose} 
                className="text-red-500 hover:text-white transition-colors p-2 hover:bg-red-900/30 rounded"
            >
                <X className="w-6 h-6" />
            </button>
        </div>

        {/* Body */}
        <div className="p-8 text-center space-y-6 relative z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/10 to-slate-950">
            
            <div className="inline-flex items-center gap-2 border border-red-500/50 bg-red-500/10 rounded px-4 py-1.5 text-red-400 font-mono text-xs font-bold mb-2">
                <Activity className="w-3 h-3 animate-bounce" />
                PATTERN RECOGNITION MATCH
            </div>

            <h3 className="text-3xl md:text-4xl font-black text-white uppercase leading-tight tracking-tight drop-shadow-lg">
                {data.title}
            </h3>

            {/* Score Grid */}
            <div className="flex items-center justify-center gap-8 my-8 bg-slate-900/50 p-4 rounded-lg border border-red-900/30 mx-auto max-w-lg">
                <div className="text-center px-4">
                    <div className="text-5xl font-mono font-bold text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]">{data.score}%</div>
                    <div className="text-[10px] text-red-400 uppercase tracking-widest font-bold mt-1">Confidence Score</div>
                </div>
                 <div className="w-px h-16 bg-gradient-to-b from-transparent via-red-800 to-transparent"></div>
                 <div className="text-center px-4">
                    <div className="text-xl font-mono font-bold text-white mb-1">{data.type}</div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Risk Classification</div>
                </div>
            </div>

            {/* Summary Box */}
            <div className="bg-red-950/20 border-l-4 border-red-600 p-4 text-left rounded-r relative">
                <p className="text-sm text-red-100 font-mono leading-relaxed">
                    <span className="text-red-500 font-bold mr-2 uppercase text-xs tracking-wider">[INTELLIGENCE BRIEF]:</span>
                    {data.summary}
                </p>
            </div>

            {/* Action Button */}
            <button 
                onClick={onClose}
                className="w-full bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-bold py-4 rounded-lg text-sm uppercase tracking-[0.2em] transition-all shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:shadow-[0_0_30px_rgba(220,38,38,0.6)] flex items-center justify-center gap-3 mt-4 border border-red-500/50"
            >
                <ShieldAlert className="w-5 h-5" /> 
                Acknowledge Threat & View Dossier
            </button>
        </div>
      </div>
    </div>
  );
};

export default HighRiskAlert;
