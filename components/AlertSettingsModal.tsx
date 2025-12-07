
import React from 'react';
import { AlertConfiguration } from '../types';
import { Settings, X, ShieldAlert, Volume2, Bell } from 'lucide-react';

interface AlertSettingsModalProps {
  config: AlertConfiguration;
  onUpdate: (newConfig: AlertConfiguration) => void;
  onClose: () => void;
}

const AlertSettingsModal: React.FC<AlertSettingsModalProps> = ({ config, onUpdate, onClose }) => {
  const toggle = (key: keyof AlertConfiguration) => {
    onUpdate({ ...config, [key]: !config[key as any] });
  };

  const handleSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ ...config, minConfidence: parseInt(e.target.value) });
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
        
        <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center">
            <div className="flex items-center gap-2 text-slate-200">
                <Settings className="w-5 h-5" />
                <h3 className="font-bold font-mono">ALERT SYSTEM CONFIGURATION</h3>
            </div>
            <button onClick={onClose} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-6 space-y-6">
            {/* Confidence Slider */}
            <div>
                <label className="flex justify-between text-xs text-slate-400 uppercase font-bold mb-2">
                    <span>Minimum Confidence Threshold</span>
                    <span className="text-indigo-400">{config.minConfidence}%</span>
                </label>
                <input 
                    type="range" 
                    min="50" max="95" step="5"
                    value={config.minConfidence}
                    onChange={handleSlider}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <p className="text-[10px] text-slate-600 mt-1">Alerts below this match percentage will be silenced.</p>
            </div>

            {/* Toggles */}
            <div className="space-y-3">
                <label className="flex items-center justify-between p-3 bg-slate-950 rounded border border-slate-800 cursor-pointer hover:border-slate-700 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded ${config.alertOnCritical ? 'bg-red-900/50 text-red-500' : 'bg-slate-900 text-slate-600'}`}>
                            <ShieldAlert className="w-4 h-4" />
                        </div>
                        <div>
                            <span className="text-sm font-bold text-slate-300 block">Critical Risk Escalation</span>
                            <span className="text-[10px] text-slate-500">Trigger on mass casualty probability</span>
                        </div>
                    </div>
                    <div className={`w-10 h-5 rounded-full relative transition-colors ${config.alertOnCritical ? 'bg-indigo-600' : 'bg-slate-700'}`} onClick={() => toggle('alertOnCritical')}>
                        <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform ${config.alertOnCritical ? 'translate-x-5' : ''}`}></div>
                    </div>
                </label>

                <label className="flex items-center justify-between p-3 bg-slate-950 rounded border border-slate-800 cursor-pointer hover:border-slate-700 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded ${config.alertOnTerrorLink ? 'bg-amber-900/50 text-amber-500' : 'bg-slate-900 text-slate-600'}`}>
                            <ShieldAlert className="w-4 h-4" />
                        </div>
                        <div>
                            <span className="text-sm font-bold text-slate-300 block">Terror / Serial Link</span>
                            <span className="text-[10px] text-slate-500">Trigger on MO database matches</span>
                        </div>
                    </div>
                    <div className={`w-10 h-5 rounded-full relative transition-colors ${config.alertOnTerrorLink ? 'bg-indigo-600' : 'bg-slate-700'}`} onClick={() => toggle('alertOnTerrorLink')}>
                        <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform ${config.alertOnTerrorLink ? 'translate-x-5' : ''}`}></div>
                    </div>
                </label>

                <label className="flex items-center justify-between p-3 bg-slate-950 rounded border border-slate-800 cursor-pointer hover:border-slate-700 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded ${config.soundEnabled ? 'bg-emerald-900/50 text-emerald-500' : 'bg-slate-900 text-slate-600'}`}>
                            <Volume2 className="w-4 h-4" />
                        </div>
                        <div>
                            <span className="text-sm font-bold text-slate-300 block">Audible Siren</span>
                            <span className="text-[10px] text-slate-500">Play intrusion sound on alert</span>
                        </div>
                    </div>
                    <div className={`w-10 h-5 rounded-full relative transition-colors ${config.soundEnabled ? 'bg-indigo-600' : 'bg-slate-700'}`} onClick={() => toggle('soundEnabled')}>
                        <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform ${config.soundEnabled ? 'translate-x-5' : ''}`}></div>
                    </div>
                </label>
            </div>
        </div>

        <div className="p-4 bg-slate-950 border-t border-slate-800">
            <button onClick={onClose} className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors">
                Save Configuration
            </button>
        </div>
      </div>
    </div>
  );
};

export default AlertSettingsModal;
