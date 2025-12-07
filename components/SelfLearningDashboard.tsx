
import React from 'react';
import { SelfLearningNeuralMatrix } from '../types';
import { 
    BrainCircuit, Zap, Link, History, TrendingUp, Layers, Globe, 
    Database, Lightbulb, Terminal, AlertTriangle, Activity 
} from 'lucide-react';

interface SelfLearningDashboardProps {
    data: SelfLearningNeuralMatrix;
}

const SelfLearningDashboard: React.FC<SelfLearningDashboardProps> = ({ data }) => {
    if (!data) return null;

    return (
        <div className="mt-8 animate-fade-in space-y-6">
            <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 border-b border-slate-800 pb-2">
                <BrainCircuit className="w-4 h-4 text-cyan-500" /> Autonomous Neural Matrix (Self-Learning Core)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* 1. MEMORY NETWORK */}
                <div className="bg-slate-950 p-4 rounded border border-slate-800 relative overflow-hidden group hover:border-cyan-500/30 transition-all">
                    <div className="flex items-center gap-2 mb-3 text-cyan-400">
                        <Database className="w-4 h-4" />
                        <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Memory Network Growth</h3>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-[9px] text-slate-500 uppercase">Nodes Added</span>
                        <span className="text-lg font-mono font-bold text-white">+{data.memoryUpdate?.nodesAdded || 0}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-[9px] text-slate-500 uppercase">Integrity</span>
                        <div className="w-20 bg-slate-900 h-1.5 rounded-full overflow-hidden">
                            <div className="h-full bg-cyan-500" style={{width: `${data.memoryUpdate?.memoryGraphIntegrity || 0}%`}}></div>
                        </div>
                    </div>
                    <div className="bg-cyan-950/20 p-2 rounded border border-cyan-900/30 mt-2">
                        <span className="block text-[9px] text-slate-500 uppercase mb-1">Evolved Concepts</span>
                        <div className="flex flex-wrap gap-1">
                            {data.memoryUpdate?.conceptsEvolved?.slice(0, 3).map((c, i) => (
                                <span key={i} className="text-[8px] bg-cyan-900 text-cyan-200 px-1.5 py-0.5 rounded">{c}</span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 2. ZERO-DAY DETECTOR */}
                <div className="bg-slate-950 p-4 rounded border border-slate-800 relative overflow-hidden group hover:border-red-500/30 transition-all">
                    <div className="flex items-center gap-2 mb-3 text-red-500">
                        <Zap className="w-4 h-4" />
                        <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Zero-Day Pattern Detector</h3>
                    </div>
                    {data.zeroDayDetector?.isZeroDay ? (
                        <div className="bg-red-950/20 border border-red-900/50 p-2 rounded text-center animate-pulse">
                            <span className="block text-[9px] text-red-400 font-bold uppercase tracking-widest">NEW PROTOTYPE DETECTED</span>
                            <span className="block text-sm font-mono text-white mt-1">{data.zeroDayDetector.prototypeSignature}</span>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-20 text-slate-600">
                            <Activity className="w-6 h-6 mb-1 opacity-50" />
                            <span className="text-[9px]">Standard Pattern Match</span>
                        </div>
                    )}
                    <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-900">
                        <span className="text-[9px] text-slate-500 uppercase">Novelty Score</span>
                        <span className="text-xs font-mono text-red-400">{data.zeroDayDetector?.noveltyScore}%</span>
                    </div>
                </div>

                {/* 3. AUTO-LINKING ENGINE */}
                <div className="bg-slate-950 p-4 rounded border border-slate-800 relative overflow-hidden group hover:border-indigo-500/30 transition-all">
                    <div className="flex items-center gap-2 mb-3 text-indigo-400">
                        <Link className="w-4 h-4" />
                        <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Autonomous Link Engine</h3>
                    </div>
                    <div className="space-y-2 max-h-32 overflow-y-auto custom-scrollbar">
                        {data.autoLinks?.length > 0 ? (
                            data.autoLinks.map((link, i) => (
                                <div key={i} className="flex justify-between items-center bg-slate-900 p-1.5 rounded border border-slate-800">
                                    <div>
                                        <span className="block text-[9px] font-bold text-slate-300">{link.targetCase}</span>
                                        <span className="block text-[8px] text-slate-500">{link.linkType}</span>
                                    </div>
                                    <span className="text-[9px] font-mono text-indigo-400">{link.similarityMetric}%</span>
                                </div>
                            ))
                        ) : (
                            <p className="text-[9px] text-slate-500 italic text-center py-4">No automated links found.</p>
                        )}
                    </div>
                </div>

                {/* 4. ATTACK FORESIGHT */}
                <div className="bg-slate-950 p-4 rounded border border-slate-800 relative overflow-hidden group hover:border-amber-500/30 transition-all">
                    <div className="flex items-center gap-2 mb-3 text-amber-500">
                        <TrendingUp className="w-4 h-4" />
                        <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Attack Foresight Engine</h3>
                    </div>
                    <div className="flex items-end justify-between mb-3">
                        <div>
                            <span className="text-[9px] text-slate-500 uppercase block">Window</span>
                            <span className="text-xs font-bold text-white">{data.attackForesight?.forecastWindow}</span>
                        </div>
                        <div className="text-right">
                            <span className="text-[9px] text-slate-500 uppercase block">Escalation Prob.</span>
                            <span className="text-xl font-black text-amber-500">{data.attackForesight?.escalationProbability}%</span>
                        </div>
                    </div>
                    <div className="p-2 bg-amber-950/20 border border-amber-900/30 rounded">
                        <span className="block text-[9px] text-slate-500 uppercase mb-1">Projected Outcome</span>
                        <p className="text-[10px] text-amber-200 leading-tight">{data.attackForesight?.simulationOutcome}</p>
                    </div>
                </div>

                {/* 5. DOMAIN FUSION */}
                <div className="bg-slate-950 p-4 rounded border border-slate-800 relative overflow-hidden group hover:border-purple-500/30 transition-all">
                    <div className="flex items-center gap-2 mb-3 text-purple-400">
                        <Layers className="w-4 h-4" />
                        <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Multi-Domain Fusion</h3>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-3">
                        {data.domainFusion?.domainsInvolved?.map((d, i) => (
                            <span key={i} className="text-[9px] px-2 py-1 bg-purple-950/40 text-purple-300 rounded border border-purple-900">{d}</span>
                        ))}
                    </div>
                    <div className="flex justify-between items-center border-t border-slate-900 pt-2">
                        <span className="text-[9px] text-slate-500 uppercase">Hybrid Type</span>
                        <span className="text-[10px] font-bold text-white">{data.domainFusion?.hybridOffenderType || "Pure Strain"}</span>
                    </div>
                </div>

                {/* 6. COLD CASE REVIVAL */}
                <div className="bg-slate-950 p-4 rounded border border-slate-800 relative overflow-hidden group hover:border-teal-500/30 transition-all">
                    <div className="flex items-center gap-2 mb-3 text-teal-400">
                        <History className="w-4 h-4" />
                        <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Cold Case Resurrection</h3>
                    </div>
                    <div className="space-y-2">
                        {data.coldCaseRevivalLog?.length > 0 ? (
                            data.coldCaseRevivalLog.map((log, i) => (
                                <div key={i} className="bg-teal-950/20 p-2 rounded border border-teal-900/30">
                                    <div className="flex justify-between">
                                        <span className="text-[9px] font-bold text-teal-200">{log.caseId}</span>
                                        <span className="text-[9px] font-mono text-teal-500">{log.probability}% Match</span>
                                    </div>
                                    <p className="text-[8px] text-slate-400 mt-1 truncate">Trigger: {log.revivalTrigger}</p>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-3 text-slate-600">
                                <span className="text-[9px] uppercase tracking-widest">No dormant matches revived.</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* 7. WORLD FEED & DB HEALTH */}
                <div className="bg-slate-950 p-4 rounded border border-slate-800 relative overflow-hidden group hover:border-emerald-500/30 transition-all">
                    <div className="flex items-center gap-2 mb-3 text-emerald-400">
                        <Globe className="w-4 h-4" />
                        <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Global & System Health</h3>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-[9px] text-slate-500 uppercase">World Anomaly</span>
                            <span className={`text-[9px] font-bold ${data.globalAnomalyMatch?.detected ? 'text-red-400' : 'text-slate-400'}`}>
                                {data.globalAnomalyMatch?.detected ? `DETECTED: ${data.globalAnomalyMatch.trendName}` : 'NONE'}
                            </span>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-slate-900">
                            <span className="text-[9px] text-slate-500 uppercase">DB Status</span>
                            <span className="text-[9px] text-emerald-300">{data.dbHealth?.clusterStatus}</span>
                        </div>
                        <p className="text-[8px] text-slate-600 italic">{data.dbHealth?.pruningAction}</p>
                    </div>
                </div>

                {/* 8. KNOWLEDGE EXPANSION */}
                <div className="bg-slate-950 p-4 rounded border border-slate-800 relative overflow-hidden group hover:border-pink-500/30 transition-all">
                    <div className="flex items-center gap-2 mb-3 text-pink-400">
                        <Lightbulb className="w-4 h-4" />
                        <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest">Knowledge Expansion</h3>
                    </div>
                    {data.newKnowledgeCreated?.length > 0 ? (
                        <div className="space-y-2">
                            {data.newKnowledgeCreated.slice(0,2).map((k, i) => (
                                <div key={i} className="bg-pink-950/20 p-2 rounded border border-pink-900/30">
                                    <span className="block text-[9px] font-bold text-pink-200">{k.category}</span>
                                    <p className="text-[8px] text-slate-400 leading-tight mt-1">{k.definition}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-[9px] text-slate-600 text-center py-2">No new schemas generated.</p>
                    )}
                </div>

            </div>

            {/* 10. REASONING TRACE (FULL WIDTH) */}
            <div className="bg-black border border-slate-800 rounded p-4 font-mono text-xs overflow-hidden relative group">
                <div className="flex items-center gap-2 mb-2 text-slate-500 border-b border-slate-900 pb-2">
                    <Terminal className="w-4 h-4" />
                    <h3 className="uppercase tracking-widest text-[10px]">Full-System AI Reasoning Trace</h3>
                </div>
                <div className="h-32 overflow-y-auto custom-scrollbar space-y-1">
                    {data.reasoningTrace?.map((trace, i) => (
                        <div key={i} className="flex gap-3 text-[10px] hover:bg-white/5 p-1 rounded">
                            <span className="text-slate-600 w-6">[{String(trace.step).padStart(2, '0')}]</span>
                            <span className="text-cyan-600 w-24 truncate">{trace.module}</span>
                            <span className="text-slate-300 flex-1">{trace.inference}</span>
                            <span className="text-emerald-600">{trace.confidence}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SelfLearningDashboard;
