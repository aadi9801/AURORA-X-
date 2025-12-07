import React, { useState } from 'react';
import { CriminalProfile } from '../types';
import { 
  Network, Radio, Zap, DollarSign, Moon, Users, 
  Megaphone, AlertTriangle, Bomb, Package, Skull, 
  TrendingUp, Activity, Lock, Eye, Truck, BarChart3, Database, Key
} from 'lucide-react';

interface AdvancedAnalyticsProps {
  profile: CriminalProfile;
}

const AdvancedAnalytics: React.FC<AdvancedAnalyticsProps> = ({ profile }) => {
  const [activeTab, setActiveTab] = useState<'network' | 'threat' | 'logistics'>('network');

  const renderNetworkTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
        {/* Networked Cell Detection */}
        <div className="bg-slate-950 p-4 rounded border border-slate-800">
            <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                <Network className="w-4 h-4 text-indigo-500" /> Cell Structure Analysis
            </h4>
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 uppercase">Structure Type</span>
                    <span className="text-xs font-mono font-bold text-indigo-300">{profile.networkedCellDetection?.cellStructure || 'N/A'}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 uppercase">Size Est.</span>
                    <span className="text-xs font-mono text-slate-300">{profile.networkedCellDetection?.estimatedSize || 'Unknown'}</span>
                </div>
                <div className="p-3 bg-slate-900 rounded border border-slate-800/50">
                    <span className="text-[10px] text-slate-500 uppercase block mb-1">Recruitment Method</span>
                    <p className="text-xs text-slate-300">{profile.networkedCellDetection?.recruitmentMethod || 'N/A'}</p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800 pt-2">
                     <span className="text-[10px] text-slate-500 uppercase">Sleeper Cell</span>
                     <span className={`text-xs font-bold ${profile.networkedCellDetection?.isSleeperCell ? 'text-red-500' : 'text-slate-400'}`}>
                         {profile.networkedCellDetection?.isSleeperCell ? 'CONFIRMED' : 'NEGATIVE'}
                     </span>
                </div>
            </div>
        </div>

        {/* Propaganda Conversion */}
        <div className="bg-slate-950 p-4 rounded border border-slate-800">
             <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-amber-500" /> Radicalization Funnel
            </h4>
            <div className="space-y-4">
                <div className="flex justify-between items-center mb-2">
                     <span className="text-[10px] text-slate-500 uppercase">Current Stage</span>
                     <span className="text-xs font-bold text-amber-400">{profile.propagandaConversion?.radicalizationStage || 'N/A'}</span>
                </div>
                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden mb-2">
                    <div className="h-full bg-amber-500" style={{width: `${profile.propagandaConversion?.conversionProbability || 0}%`}}></div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                    {profile.propagandaConversion?.triggerContent?.map((tag, i) => (
                        <span key={i} className="text-[9px] bg-amber-950/30 text-amber-300 px-2 py-1 rounded border border-amber-900/50 text-center truncate">
                            {tag}
                        </span>
                    ))}
                </div>
                <p className="text-[10px] text-slate-500 italic border-t border-slate-800 pt-2">
                    Next Prediction: {profile.propagandaConversion?.nextStepPrediction || 'None'}
                </p>
            </div>
        </div>

        {/* Recruitment Pipeline */}
        <div className="bg-slate-950 p-4 rounded border border-slate-800">
            <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                <Users className="w-4 h-4 text-cyan-500" /> Recruitment Pipeline
            </h4>
             <div className="space-y-3">
                 <div>
                     <span className="text-[10px] text-slate-500 uppercase block mb-1">Target Demographic</span>
                     <p className="text-xs text-slate-200">{profile.recruitmentPipeline?.targetDemographic || 'N/A'}</p>
                 </div>
                 <div>
                     <span className="text-[10px] text-slate-500 uppercase block mb-1">Platform Vector</span>
                     <p className="text-xs text-cyan-300 font-mono">{profile.recruitmentPipeline?.platformVector || 'N/A'}</p>
                 </div>
                 <div className="flex flex-col gap-1 mt-2">
                     {profile.recruitmentPipeline?.stages?.map((stage, i) => (
                         <div key={i} className="flex items-center gap-2 text-[10px] text-slate-400">
                             <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div>
                             {stage}
                         </div>
                     ))}
                 </div>
             </div>
        </div>
    </div>
  );

  const renderThreatTab = () => (
     <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
         {/* Insider Threat */}
         <div className="bg-slate-950 p-4 rounded border border-slate-800">
             <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                <Eye className="w-4 h-4 text-purple-500" /> Insider Threat Assessment
            </h4>
            <div className="flex flex-col items-center py-4">
                 <div className="text-3xl font-bold text-purple-500 mb-1">{profile.insiderThreat?.detectionConfidence || 0}%</div>
                 <span className="text-[10px] text-slate-500 uppercase tracking-widest">Confidence Score</span>
            </div>
            <div className="space-y-2 mt-2">
                 <div className="flex justify-between border-b border-slate-900 pb-1">
                     <span className="text-[10px] text-slate-500 uppercase">Clearance Abused</span>
                     <span className="text-[10px] text-slate-300 font-mono">{profile.insiderThreat?.clearanceLevelAbused || 'None'}</span>
                 </div>
                 <div className="flex justify-between border-b border-slate-900 pb-1">
                     <span className="text-[10px] text-slate-500 uppercase">Motive</span>
                     <span className="text-[10px] text-purple-300 font-mono">{profile.insiderThreat?.motive || 'N/A'}</span>
                 </div>
                 <div className="mt-2">
                     <span className="text-[10px] text-slate-500 uppercase block mb-1">Compromised Access Points</span>
                     <div className="flex flex-wrap gap-1">
                         {profile.insiderThreat?.accessPoints?.map((ap, i) => (
                             <span key={i} className="text-[9px] bg-purple-950/20 text-purple-400 px-1.5 py-0.5 rounded border border-purple-900/30">{ap}</span>
                         ))}
                     </div>
                 </div>
            </div>
         </div>

         {/* Blast Yield */}
         <div className="bg-slate-950 p-4 rounded border border-slate-800">
             <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                <Bomb className="w-4 h-4 text-red-500" /> Blast Yield Estimator
            </h4>
            <div className="space-y-4">
                 <div className="flex items-center justify-between">
                     <span className="text-[10px] text-slate-500 uppercase">Explosive Type</span>
                     <span className="text-xs font-bold text-red-400">{profile.blastYieldEstimator?.explosiveType || 'N/A'}</span>
                 </div>
                 <div className="grid grid-cols-2 gap-2">
                     <div className="bg-red-950/10 p-2 rounded border border-red-900/20 text-center">
                         <span className="block text-[9px] text-slate-500 uppercase">TNT Equiv.</span>
                         <span className="block text-sm font-mono text-red-300">{profile.blastYieldEstimator?.estimatedYieldTNT || '0kg'}</span>
                     </div>
                     <div className="bg-red-950/10 p-2 rounded border border-red-900/20 text-center">
                         <span className="block text-[9px] text-slate-500 uppercase">Kill Radius</span>
                         <span className="block text-sm font-mono text-red-300">{profile.blastYieldEstimator?.killRadius || '0m'}</span>
                     </div>
                 </div>
                 <div>
                     <span className="text-[10px] text-slate-500 uppercase block mb-1">Structural Damage Potential</span>
                     <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden mb-1">
                         <div className={`h-full ${profile.blastYieldEstimator?.structuralDamagePotential === 'Catastrophic' ? 'bg-red-600' : 'bg-orange-500'}`} style={{width: '80%'}}></div>
                     </div>
                     <span className="text-[9px] text-red-400 float-right uppercase">{profile.blastYieldEstimator?.structuralDamagePotential || 'Unknown'}</span>
                 </div>
            </div>
         </div>

         {/* Media Escalation */}
         <div className="bg-slate-950 p-4 rounded border border-slate-800">
             <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-pink-500" /> Media & Optic Escalation
            </h4>
            <div className="space-y-3">
                 <div className="flex justify-between items-center">
                      <span className="text-[10px] text-slate-500 uppercase">Sensitivity Score</span>
                      <span className="text-xs font-mono text-pink-400">{profile.mediaEscalation?.sensitivityScore || 0}/100</span>
                 </div>
                 <div>
                     <span className="text-[10px] text-slate-500 uppercase block mb-1">Probable Reaction</span>
                     <span className="px-2 py-0.5 rounded bg-pink-950/30 text-pink-300 text-xs border border-pink-900/50">{profile.mediaEscalation?.probableReaction || 'Unknown'}</span>
                 </div>
                 <div className="pt-2">
                     <span className="text-[10px] text-slate-500 uppercase block mb-1">Projected Headlines</span>
                     <ul className="list-disc pl-3 text-[10px] text-slate-300 space-y-1">
                         {profile.mediaEscalation?.triggerHeadlines?.slice(0,2).map((h, i) => (
                             <li key={i}>{h}</li>
                         ))}
                     </ul>
                 </div>
            </div>
         </div>
     </div>
  );

  const renderLogisticsTab = () => (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          {/* Supply Chain & Funding */}
          <div className="space-y-6">
              <div className="bg-slate-950 p-4 rounded border border-slate-800">
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                      <Truck className="w-4 h-4 text-emerald-500" /> Supply Chain Trace
                  </h4>
                  <div className="space-y-2 text-xs">
                      <div className="flex gap-2">
                          <span className="text-slate-500 w-24 uppercase text-[10px] pt-0.5">Origin</span>
                          <span className="text-slate-200">{profile.supplyChainTrace?.originPoint || 'Unknown'}</span>
                      </div>
                      <div className="flex gap-2">
                          <span className="text-slate-500 w-24 uppercase text-[10px] pt-0.5">Method</span>
                          <span className="text-slate-200">{profile.supplyChainTrace?.logisticsMethod || 'N/A'}</span>
                      </div>
                      <div className="flex gap-2">
                          <span className="text-slate-500 w-24 uppercase text-[10px] pt-0.5">Transit Nodes</span>
                          <span className="text-emerald-400 font-mono text-[10px]">{profile.supplyChainTrace?.transitNodes?.join(' -> ') || 'None'}</span>
                      </div>
                  </div>
              </div>

              <div className="bg-slate-950 p-4 rounded border border-slate-800">
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-emerald-500" /> Funding Modeling
                  </h4>
                  <div className="flex items-center justify-between mb-3">
                       <span className="text-[10px] text-slate-500 uppercase">Est. Budget</span>
                       <span className="text-sm font-mono text-emerald-400">{profile.fundingModelling?.estimatedBudget || 'N/A'}</span>
                  </div>
                  <div className="space-y-2">
                      <div className="p-2 bg-slate-900 rounded flex justify-between">
                          <span className="text-[10px] text-slate-500 uppercase">Source</span>
                          <span className="text-[10px] text-slate-300">{profile.fundingModelling?.primarySource || 'Unknown'}</span>
                      </div>
                      <div className="p-2 bg-slate-900 rounded flex justify-between">
                          <span className="text-[10px] text-slate-500 uppercase">Laundering</span>
                          <span className="text-[10px] text-slate-300">{profile.fundingModelling?.launderingMethod || 'N/A'}</span>
                      </div>
                  </div>
              </div>
          </div>

          {/* Tradecraft & Lifestyle */}
          <div className="space-y-6">
               <div className="bg-slate-950 p-4 rounded border border-slate-800">
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                      <Package className="w-4 h-4 text-blue-500" /> Dead Drop Simulator
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                      <div>
                          <span className="text-[10px] text-slate-500 uppercase block mb-1">Type</span>
                          <span className="text-xs font-bold text-blue-300">{profile.deadDropSimulator?.tradecraftType || 'N/A'}</span>
                      </div>
                      <div>
                          <span className="text-[10px] text-slate-500 uppercase block mb-1">Signal Safety</span>
                          <div className="flex items-center gap-2">
                              <div className="flex-grow bg-slate-900 h-1.5 rounded-full">
                                  <div className="bg-blue-500 h-full rounded-full" style={{width: `${profile.deadDropSimulator?.signalSafetyScore || 0}%`}}></div>
                              </div>
                              <span className="text-[9px] text-blue-400">{profile.deadDropSimulator?.signalSafetyScore || 0}</span>
                          </div>
                      </div>
                  </div>
                  <div className="mt-3">
                      <span className="text-[10px] text-slate-500 uppercase block mb-1">Preferred Locations</span>
                      <div className="flex flex-wrap gap-1">
                          {profile.deadDropSimulator?.preferredLocations?.map((loc, i) => (
                              <span key={i} className="text-[9px] text-slate-400 bg-slate-900 px-2 py-1 rounded border border-slate-800">{loc}</span>
                          ))}
                      </div>
                  </div>
               </div>

               <div className="bg-slate-950 p-4 rounded border border-slate-800">
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                      <Moon className="w-4 h-4 text-indigo-400" /> Sleep Window Detector
                  </h4>
                  <div className="flex justify-between items-center mb-4">
                      <div>
                          <span className="text-[10px] text-slate-500 uppercase block">Circadian Rhythm</span>
                          <span className="text-xs text-indigo-300 font-bold">{profile.sleepWindowDetector?.circadianRhythm || 'N/A'}</span>
                      </div>
                      <div className="text-right">
                           <span className="text-[10px] text-slate-500 uppercase block">Vulnerability Window</span>
                           <span className="text-xs text-red-400 font-mono">{profile.sleepWindowDetector?.vulnerabilityWindow || 'N/A'}</span>
                      </div>
                  </div>
                  <div className="bg-slate-900 p-2 rounded text-center border border-slate-800">
                      <span className="text-[10px] text-slate-500 uppercase">Predicted Sleep Cycle</span>
                      <div className="text-sm font-mono text-white mt-1">
                          {profile.sleepWindowDetector?.predictedSleepStart || '--'} - {profile.sleepWindowDetector?.predictedSleepEnd || '--'}
                      </div>
                  </div>
               </div>
          </div>
      </div>
  );

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg mt-6">
       <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
           <div className="flex items-center gap-3">
               <div className="p-2 bg-slate-900 rounded border border-slate-800">
                   <Activity className="w-5 h-5 text-indigo-500" />
               </div>
               <div>
                   <h3 className="text-sm font-bold text-white uppercase tracking-widest">Advanced Analytics Matrix</h3>
                   <p className="text-[10px] text-slate-500 font-mono">Deep Learning Modules v3.0</p>
               </div>
           </div>
           
           <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
               <button 
                   onClick={() => setActiveTab('network')}
                   className={`px-4 py-2 rounded text-[10px] font-bold uppercase transition-all flex items-center gap-2 ${activeTab === 'network' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
               >
                   <Network className="w-3 h-3" /> Networks
               </button>
               <button 
                   onClick={() => setActiveTab('threat')}
                   className={`px-4 py-2 rounded text-[10px] font-bold uppercase transition-all flex items-center gap-2 ${activeTab === 'threat' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
               >
                   <AlertTriangle className="w-3 h-3" /> Threats
               </button>
               <button 
                   onClick={() => setActiveTab('logistics')}
                   className={`px-4 py-2 rounded text-[10px] font-bold uppercase transition-all flex items-center gap-2 ${activeTab === 'logistics' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
               >
                   <Package className="w-3 h-3" /> Logistics
               </button>
           </div>
       </div>

       <div className="p-6">
           {activeTab === 'network' && renderNetworkTab()}
           {activeTab === 'threat' && renderThreatTab()}
           {activeTab === 'logistics' && renderLogisticsTab()}
       </div>
    </div>
  );
};

export default AdvancedAnalytics;