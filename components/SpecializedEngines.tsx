
import React from 'react';
import { CriminalProfile } from '../types';
import { 
    Users, Bomb, EyeOff, Clock, Zap, AlertOctagon, 
    Ghost, ShieldAlert, GitMerge, Fingerprint, 
    Activity, Anchor, Lock, Brain, XCircle
} from 'lucide-react';

interface SpecializedEnginesProps {
    profile: CriminalProfile;
}

const SpecializedEngines: React.FC<SpecializedEnginesProps> = ({ profile }) => {
    
    // --- 1. MULTI-KILLER SIGNATURE LINKER (RED) ---
    const MultiKillerLinker = () => (
        <div className="bg-slate-950 border border-red-900/30 rounded-xl p-4 relative overflow-hidden group hover:border-red-600/50 transition-all">
            <div className="flex items-center gap-2 mb-3 text-red-500 border-b border-slate-900 pb-2">
                <Users className="w-4 h-4" />
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Multi-Killer Signature Linker</h3>
            </div>
            
            <div className="flex justify-between items-center mb-3">
                <span className="text-[9px] text-slate-500 uppercase">Serial Probability</span>
                <span className="text-xl font-black text-red-600">{profile.multiKillerLinker?.multiKillerProbability}%</span>
            </div>

            <div className="space-y-2">
                <div className="flex gap-2 items-center text-[9px] text-slate-400">
                    <GitMerge className="w-3 h-3 text-red-400" />
                    <span>Copycat Divergence: <span className="text-slate-200">{profile.multiKillerLinker?.copycatDivergenceScore}%</span></span>
                </div>
                
                {profile.multiKillerLinker?.ritualMarkers?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                        {profile.multiKillerLinker.ritualMarkers.map((m, i) => (
                            <span key={i} className="text-[8px] bg-red-950/40 text-red-300 px-1.5 py-0.5 rounded border border-red-900">{m}</span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );

    // --- 2. EXPLOSIVE DEVICE ATLAS (AMBER) ---
    const ExplosiveAtlas = () => (
        <div className="bg-slate-950 border border-amber-900/30 rounded-xl p-4 relative overflow-hidden group hover:border-amber-500/50 transition-all">
            <div className="flex items-center gap-2 mb-3 text-amber-500 border-b border-slate-900 pb-2">
                <Bomb className="w-4 h-4" />
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Explosive Device Atlas</h3>
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-[9px] text-slate-400">
                    <span>Signature Match</span>
                    <span className="text-amber-200 font-bold">{profile.explosiveDeviceAtlas?.signatureMatch || 'Unknown'}</span>
                </div>
                
                <div className="bg-amber-950/20 p-2 rounded border border-amber-900/40">
                    <span className="block text-[9px] text-slate-500 uppercase mb-1">Detected Components</span>
                    <div className="flex flex-wrap gap-1">
                        {profile.explosiveDeviceAtlas?.detectedComponents?.map((c, i) => (
                            <span key={i} className="text-[8px] text-amber-100">{c}{i < profile.explosiveDeviceAtlas.detectedComponents.length - 1 ? ',' : ''}</span>
                        ))}
                    </div>
                </div>

                <div className="flex justify-between items-center pt-1">
                    <span className="text-[9px] text-slate-500">Blast Radius Est.</span>
                    <span className="text-[9px] font-mono text-red-400">{profile.explosiveDeviceAtlas?.predictedBlastRadius || 'N/A'}</span>
                </div>
            </div>
        </div>
    );

    // --- 3. INFILTRATION & INSIDER THREAT (BLUE) ---
    const InfiltrationEngine = () => (
        <div className="bg-slate-950 border border-blue-900/30 rounded-xl p-4 relative overflow-hidden group hover:border-blue-500/50 transition-all">
            <div className="flex items-center gap-2 mb-3 text-blue-500 border-b border-slate-900 pb-2">
                <EyeOff className="w-4 h-4" />
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Infiltration Engine</h3>
            </div>

            <div className="flex items-center gap-3 mb-3">
                <div className="relative w-12 h-12 flex items-center justify-center">
                    <svg className="absolute w-full h-full transform -rotate-90">
                        <circle cx="24" cy="24" r="20" stroke="#1e293b" strokeWidth="4" fill="transparent" />
                        <circle 
                            cx="24" cy="24" r="20" 
                            stroke="#3b82f6" strokeWidth="4" 
                            fill="transparent"
                            strokeDasharray={125.6}
                            strokeDashoffset={125.6 - (125.6 * (profile.infiltrationEngine?.internalLeakageProbability || 0)) / 100}
                        />
                    </svg>
                    <span className="text-xs font-bold text-white">{profile.infiltrationEngine?.internalLeakageProbability}%</span>
                </div>
                <div className="flex-1">
                    <span className="text-[9px] text-slate-500 uppercase block">Leakage Probability</span>
                    <p className="text-[9px] text-blue-300 leading-tight mt-1 line-clamp-2">
                        {profile.infiltrationEngine?.accessPrivilegeAnomalies?.[0] || "No anomalies detected."}
                    </p>
                </div>
            </div>
        </div>
    );

    // --- 4. TIME-CHAIN SIMULATOR (SEPIA/ORANGE) ---
    const TimeChainSim = () => (
        <div className="bg-slate-950 border border-orange-900/30 rounded-xl p-4 relative overflow-hidden group hover:border-orange-600/50 transition-all">
            <div className="flex items-center gap-2 mb-3 text-orange-500 border-b border-slate-900 pb-2">
                <Clock className="w-4 h-4" />
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Time-Chain Simulator</h3>
            </div>

            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-[9px] text-slate-500 uppercase">Next Trigger</span>
                    <span className="text-[9px] font-bold text-orange-200 truncate max-w-[120px]">{profile.timeChainSimulator?.nextTriggerPrediction}</span>
                </div>

                <div className="relative pl-3 border-l border-slate-800 space-y-2">
                    {profile.timeChainSimulator?.chainEvents?.slice(0, 2).map((evt, i) => (
                        <div key={i} className="relative">
                            <div className={`absolute -left-[17px] top-1 w-2 h-2 rounded-full ${evt.type === 'Trigger' ? 'bg-red-500' : 'bg-slate-600'}`}></div>
                            <p className="text-[9px] text-slate-300 leading-tight">{evt.event}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    // --- 5. PRE-ATTACK DISRUPTION (CYAN/ELECTRIC) ---
    const PreAttackDisruption = () => (
        <div className="bg-slate-950 border border-cyan-900/30 rounded-xl p-4 relative overflow-hidden group hover:border-cyan-500/50 transition-all">
            <div className="flex items-center gap-2 mb-3 text-cyan-400 border-b border-slate-900 pb-2">
                <Zap className="w-4 h-4" />
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Pre-Attack Disruption</h3>
            </div>

            <div className="space-y-3">
                {profile.preAttackDisruption?.recommendedInterventions?.slice(0, 2).map((int, i) => (
                    <div key={i} className="flex justify-between items-start bg-cyan-950/20 p-2 rounded border border-cyan-900/30">
                        <span className="text-[9px] text-cyan-100 w-2/3">{int.strategy}</span>
                        <span className="text-[8px] text-cyan-500 font-bold bg-cyan-950 px-1.5 py-0.5 rounded">{int.estimatedImpact}</span>
                    </div>
                ))}
                
                <div className="pt-1 flex items-center justify-between">
                    <span className="text-[9px] text-slate-500 uppercase">Isolation Potential</span>
                    <span className="text-[9px] text-white font-mono">{profile.preAttackDisruption?.socialNetworkIsolationPotential || 'Unknown'}</span>
                </div>
            </div>
        </div>
    );

    // --- 6. DISSIMILARITY FILTER (YELLOW/WARNING) ---
    const DissimilarityFilter = () => (
        <div className="bg-slate-900/50 border border-yellow-900/30 rounded-xl p-4 relative overflow-hidden group hover:border-yellow-500/50 transition-all">
            <div className="flex items-center gap-2 mb-3 text-yellow-500 border-b border-slate-900 pb-2">
                <AlertOctagon className="w-4 h-4" />
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Dissimilarity Filter</h3>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="text-center bg-slate-950 p-2 rounded border border-slate-800">
                    <span className="block text-[9px] text-slate-500 uppercase">False Positive Rate</span>
                    <span className="block text-lg font-bold text-yellow-500">{profile.dissimilarityFilter?.falsePositiveRate}%</span>
                </div>
                <div className="text-center bg-slate-950 p-2 rounded border border-slate-800">
                    <span className="block text-[9px] text-slate-500 uppercase">Merge Status</span>
                    <span className="block text-[10px] font-bold text-slate-200 mt-1">{profile.dissimilarityFilter?.clusterMergeStatus}</span>
                </div>
            </div>

            {profile.dissimilarityFilter?.rejectedLinks?.length > 0 ? (
                <div className="text-[9px] text-slate-400">
                    <span className="text-red-400 font-bold">{profile.dissimilarityFilter.rejectedLinks.length}</span> links rejected due to behavioral divergence.
                </div>
            ) : (
                <p className="text-[9px] text-slate-500 italic">No false linkage clusters identified.</p>
            )}
        </div>
    );

    // --- 7. GHOST CASE RESURRECTION (WHITE/GRAY) ---
    const GhostCaseLayer = () => (
        <div className="bg-slate-950 border border-slate-700/50 rounded-xl p-4 relative overflow-hidden group hover:border-slate-400 transition-all">
            <div className="flex items-center gap-2 mb-3 text-slate-300 border-b border-slate-900 pb-2">
                <Ghost className="w-4 h-4" />
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Ghost Case Resurrection</h3>
            </div>

            {profile.ghostCaseResurrection?.revivedCases?.length > 0 ? (
                <div className="space-y-2">
                    {profile.ghostCaseResurrection.revivedCases.slice(0, 2).map((c, i) => (
                        <div key={i} className="flex justify-between items-center border-b border-slate-800 pb-1 last:border-0">
                            <div>
                                <span className="text-[10px] font-bold text-white block">{c.caseName}</span>
                                <span className="text-[8px] text-slate-500 font-mono">{c.archiveDate}</span>
                            </div>
                            <span className="text-[9px] text-emerald-400 font-mono">{c.relevanceScore}% Match</span>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-20 text-slate-600">
                    <XCircle className="w-6 h-6 mb-1 opacity-50" />
                    <span className="text-[9px]">No Cold Case Signatures</span>
                </div>
            )}
        </div>
    );

    // --- 8. COUNTER-TERROR STRATEGY GRID (EMERALD/GRID) ---
    const CounterTerrorGrid = () => (
        <div className="bg-slate-950 border border-emerald-900/30 rounded-xl p-4 relative overflow-hidden group hover:border-emerald-500/50 transition-all">
            {/* Grid BG */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none"></div>
            
            <div className="flex items-center gap-2 mb-3 text-emerald-500 border-b border-slate-900 pb-2 relative z-10">
                <ShieldAlert className="w-4 h-4" />
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Counter-Terror Strategy</h3>
            </div>

            <div className="space-y-3 relative z-10">
                <div>
                    <span className="text-[9px] text-slate-500 uppercase block mb-1">Ideology Footprint Gap</span>
                    <p className="text-[9px] text-emerald-100 bg-emerald-950/40 p-1.5 rounded border border-emerald-900/50">
                        {profile.counterTerrorGrid?.ideologyFootprintGap || "Analysis Pending"}
                    </p>
                </div>

                <div className="flex flex-wrap gap-1">
                    {profile.counterTerrorGrid?.expansionVectors?.map((vec, i) => (
                        <span key={i} className="text-[8px] bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700 flex items-center gap-1">
                            <Activity className="w-2 h-2" /> {vec}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <div className="mt-8 animate-fade-in">
            <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
                <Lock className="w-4 h-4 text-red-500" /> Classified Specialized AI Modules
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <MultiKillerLinker />
                <ExplosiveAtlas />
                <InfiltrationEngine />
                <TimeChainSim />
                <PreAttackDisruption />
                <DissimilarityFilter />
                <GhostCaseLayer />
                <CounterTerrorGrid />
            </div>
        </div>
    );
};

export default SpecializedEngines;
