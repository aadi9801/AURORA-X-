
import React, { useState } from 'react';
import { CriminalProfile, CaseData } from '../types';
import KnowledgeGraph from './KnowledgeGraph';
import ResourceAllocator from './ResourceAllocator';
import TimelineVisualizer from './TimelineVisualizer';
import PsychFrameworks from './PsychFrameworks';
import SuspectMatrix from './SuspectMatrix';
import TacticalMap from './TacticalMap';
import CrimeSceneSimulation from './CrimeSceneSimulation'; 
import AdvancedAnalytics from './AdvancedAnalytics';
import SpecializedEngines from './SpecializedEngines'; 
import SelfLearningDashboard from './SelfLearningDashboard';
import { generateCrimeSceneVideo, generateCaseSummary, generateSuspectSketch } from '../services/gemini';
import { playUISound } from '../services/soundEffects'; // Sound integration
import { 
  ShieldAlert, Fingerprint, Brain, FileText, User, 
  RefreshCw, AlertCircle, PlusCircle, Clock, Zap, Target, 
  MapPin, Dna, Copy, GitBranch, Globe, ExternalLink,
  Swords, Rewind, Printer, PenTool, Image as ImageIcon,
  Activity, ArrowRight, TrendingUp, Lock, Network, Share2,
  Users, Layers, Mic, Skull, XCircle, Download, FileJson
} from 'lucide-react';

interface ProfileReportProps {
  profile: CriminalProfile;
  caseData?: CaseData;
  onRefine: (newEvidence: string) => void;
  isRefining: boolean;
}

const ProfileReport: React.FC<ProfileReportProps> = ({ profile, caseData, onRefine, isRefining }) => {
  const [showRefineInput, setShowRefineInput] = useState(false);
  const [newEvidence, setNewEvidence] = useState('');
  const [expandedColdCase, setExpandedColdCase] = useState<number | null>(null);
  
  // New Features State
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isVideoLoading, setIsVideoLoading] = useState(false);
  const [reportText, setReportText] = useState<string | null>(null);
  const [isReportLoading, setIsReportLoading] = useState(false);
  const [activeLabTab, setActiveLabTab] = useState<'simulation' | 'report'>('simulation');
  
  // Sketch State
  const [sketchUrl, setSketchUrl] = useState<string | null>(null);
  const [isSketchLoading, setIsSketchLoading] = useState(false);

  const handleRefineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvidence.trim()) return;
    playUISound('process');
    onRefine(newEvidence);
    setNewEvidence('');
    setShowRefineInput(false);
  };

  const handleGenerateVideo = async () => {
      if (!caseData) return;
      playUISound('click');
      setIsVideoLoading(true);
      try {
          const url = await generateCrimeSceneVideo(caseData, profile);
          setVideoUrl(url);
          playUISound('success');
      } catch (e) {
          console.error(e);
          playUISound('error');
          alert("Video generation failed. Ensure you have selected a valid API Key.");
      } finally {
          setIsVideoLoading(false);
      }
  };

  const handleGenerateReport = async () => {
      if (!caseData) return;
      playUISound('click');
      setIsReportLoading(true);
      try {
          const text = await generateCaseSummary(caseData, profile);
          setReportText(text);
          playUISound('success');
      } catch (e) {
          console.error(e);
          playUISound('error');
      } finally {
          setIsReportLoading(false);
      }
  };

  const handleGenerateSketch = async () => {
      if (!profile.estimatedDemographics) return;
      playUISound('click');
      setIsSketchLoading(true);
      try {
          const url = await generateSuspectSketch(profile.estimatedDemographics);
          setSketchUrl(url);
          playUISound('success');
      } catch (e) {
          console.error("Sketch failed", e);
          playUISound('error');
      } finally {
          setIsSketchLoading(false);
      }
  };

  const handlePrint = () => {
      playUISound('click');
      window.print();
  };

  const handleExportJSON = () => {
      playUISound('click');
      const dataStr = JSON.stringify({ caseData, profile, timestamp: new Date().toISOString() }, null, 2);
      const blob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `CASE_${caseData?.title.replace(/\s+/g, '_').toUpperCase() || 'CLASSIFIED'}_DOSSIER.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      playUISound('success');
  };

  const toArray = (val: any) => Array.isArray(val) ? val : (val ? [val] : []);

  return (
    <div className="animate-fade-in relative print:p-0">
      
      {/* PRINT STYLES */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .print-area, .print-area * { visibility: visible; }
          .print-area { position: absolute; left: 0; top: 0; width: 100%; color: black !important; background: white !important; }
          .no-print { display: none !important; }
          .glass-panel { background: white !important; border: 1px solid #ccc !important; box-shadow: none !important; }
          .text-slate-200, .text-slate-300, .text-slate-400 { color: #333 !important; }
          .bg-slate-900, .bg-slate-950 { background: transparent !important; border-color: #ddd !important; }
        }
      `}</style>

      {/* DOSSIER CONTAINER */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-lg shadow-2xl overflow-hidden relative print-area">
          
          {/* CLASSIFIED HEADER */}
          <div className="bg-slate-900 border-b-2 border-slate-800 p-4 flex flex-col md:flex-row justify-between items-start md:items-center relative">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-transparent to-red-600 opacity-50"></div>
               
               <div className="flex gap-4 items-center">
                   <div className="p-3 bg-slate-950 border border-slate-800 rounded">
                       <ShieldAlert className="w-8 h-8 text-red-600" />
                   </div>
                   <div>
                       <h1 className="text-xl font-mono font-bold text-red-500 tracking-[0.2em] uppercase glitch" data-text="TOP SECRET // NOFORN">TOP SECRET // NOFORN</h1>
                       <div className="flex gap-4 text-[10px] text-slate-500 font-mono uppercase mt-1">
                           <span>Auth: DIRECTORATE-7</span>
                           <span>Date: {new Date().toLocaleDateString()}</span>
                           <span>Case ID: {Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
                       </div>
                   </div>
               </div>

               <div className="mt-4 md:mt-0 flex gap-2 no-print">
                   <button onClick={handleExportJSON} className="px-3 py-1.5 border border-slate-600 rounded text-[10px] font-mono uppercase tracking-wider flex items-center gap-2 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-cyan-400 transition-all">
                       <FileJson className="w-3 h-3" /> JSON Export
                   </button>
                   <button onClick={handlePrint} className="px-3 py-1.5 border border-slate-600 rounded text-[10px] font-mono uppercase tracking-wider flex items-center gap-2 bg-slate-800 text-white hover:bg-slate-700 transition-all">
                       <Printer className="w-3 h-3" /> Print Dossier
                   </button>
                   {!showRefineInput ? (
                        <div className="flex gap-2">
                            <button onClick={() => { setShowRefineInput(true); playUISound('click'); }} className="px-4 py-1.5 bg-indigo-900/20 hover:bg-indigo-900/40 border border-indigo-500/30 rounded text-indigo-400 transition-all flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider">
                                <PlusCircle className="w-3 h-3" /> Append Intel
                            </button>
                        </div>
                        ) : (
                        <form onSubmit={handleRefineSubmit} className="flex-grow animate-fade-in flex gap-2 items-center">
                            <input value={newEvidence} onChange={(e) => setNewEvidence(e.target.value)} placeholder="Input new signals..." className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-xs text-slate-200 focus:border-indigo-500 outline-none font-mono min-w-[300px]" autoFocus />
                            <button type="submit" disabled={isRefining || !newEvidence.trim()} className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-3 py-1.5 rounded text-[10px] font-bold uppercase">{isRefining ? <RefreshCw className="w-3 h-3 animate-spin" /> : 'UPDATE'}</button>
                            <button type="button" onClick={() => setShowRefineInput(false)} className="text-slate-500 hover:text-slate-300 text-[10px] px-2">X</button>
                        </form>
                    )}
               </div>
          </div>

          <div className="p-6 space-y-8 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]">
              
              {/* --- ENGINE 1 & 2: PSYCHOMAP & VIOLENCE TRAJECTORY --- */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* ENGINE 1: PSYCHOMAP ENGINE */}
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
                      <div className="flex items-center gap-2 mb-4 text-purple-400 border-b border-slate-800 pb-2">
                          <Brain className="w-4 h-4" />
                          <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Psychomap Engine (DNA + Cognitive)</h3>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="bg-slate-950 p-3 rounded border border-purple-900/30">
                              <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Risk Type</span>
                              <p className="text-sm font-bold text-white">{profile.psychomapEngine.riskType}</p>
                          </div>
                          <div className="bg-slate-950 p-3 rounded border border-purple-900/30">
                              <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Emotional Baseline</span>
                              <p className="text-sm font-bold text-white">{profile.psychomapEngine.emotionalBaseline}</p>
                          </div>
                      </div>

                      <div className="space-y-3">
                          <div className="relative pl-3 border-l-2 border-purple-500">
                              <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Compulsion Cycle</span>
                              <p className="text-xs text-purple-200 italic">"{profile.psychomapEngine.compulsionCycle}"</p>
                          </div>
                          
                          <div>
                              <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Cognitive Distortions Detected</span>
                              <div className="flex flex-wrap gap-2">
                                  {toArray(profile.psychomapEngine.cognitiveDistortions).map((cd, i) => (
                                      <span key={i} className="text-[9px] bg-purple-950/40 text-purple-300 px-2 py-1 rounded border border-purple-500/30">{cd}</span>
                                  ))}
                              </div>
                          </div>
                      </div>
                  </div>

                  {/* ENGINE 2: VIOLENCE TRAJECTORY MODEL */}
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
                      <div className="flex items-center gap-2 mb-4 text-red-500 border-b border-slate-800 pb-2">
                          <TrendingUp className="w-4 h-4" />
                          <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Violence Trajectory Model</h3>
                      </div>

                      <div className="flex justify-between items-center mb-4">
                          <div>
                              <span className="text-[9px] text-slate-500 uppercase font-bold block">Current Stage</span>
                              <p className="text-sm font-bold text-white">{profile.violenceTrajectoryModel.currentStage}</p>
                          </div>
                          <div className="text-right">
                              <span className="text-[9px] text-slate-500 uppercase font-bold block">Time Window</span>
                              <p className="text-xs font-mono text-red-400">{profile.violenceTrajectoryModel.predictedTimeWindow}</p>
                          </div>
                      </div>

                      <div className="bg-slate-950 p-4 rounded border border-slate-800 mb-4 text-center relative">
                          <span className="text-[9px] text-slate-500 uppercase font-bold absolute top-2 left-2">Violence Probability</span>
                          <div className="text-4xl font-black text-red-600 mt-2">{profile.violenceTrajectoryModel.violenceProbability}%</div>
                          <div className="text-xs font-bold text-red-400 uppercase tracking-widest">{profile.violenceTrajectoryModel.riskLevel} RISK</div>
                      </div>

                      <div>
                          <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Escalation Triggers</span>
                          <ul className="space-y-1">
                              {toArray(profile.violenceTrajectoryModel.escalationTriggers).map((trigger, i) => (
                                  <li key={i} className="text-[10px] text-slate-300 flex items-start gap-2">
                                      <span className="text-red-500">•</span> {trigger}
                                  </li>
                              ))}
                          </ul>
                      </div>
                  </div>
              </div>

              {/* --- ENGINE 3: CROSS-CONTINENTAL PATTERN ENGINE --- */}
              <section className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden shadow-lg">
                 <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-cyan-400">
                        <Globe className="w-4 h-4" />
                        <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Cross-Continental Pattern Engine</h3>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 bg-cyan-950 text-cyan-400 border border-cyan-900 rounded font-bold">
                        {profile.crossContinentalPatterns.length} MATCHES FOUND
                    </span>
                 </div>
                 
                 <div className="divide-y divide-slate-800">
                     {profile.crossContinentalPatterns.length > 0 ? profile.crossContinentalPatterns.map((match, i) => (
                         <div key={i} className="bg-slate-900/50 hover:bg-slate-900 transition-colors group">
                             <div className="p-4 cursor-pointer flex justify-between items-center" onClick={() => { setExpandedColdCase(expandedColdCase === i ? null : i); playUISound('hover'); }}>
                                 <div className="flex items-center gap-4">
                                     <div className={`w-1 h-12 rounded-full ${match.similarityPercentage > 75 ? 'bg-red-500' : 'bg-cyan-500'}`}></div>
                                     <div>
                                         <h4 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                                             {match.caseName}
                                             <span className="text-[9px] bg-slate-800 text-slate-400 px-1.5 rounded uppercase font-bold">{match.region}</span>
                                         </h4>
                                         <p className="text-xs text-slate-500 mt-1 font-mono">Shared: {toArray(match.sharedTraits).slice(0, 3).join(' // ')}</p>
                                     </div>
                                 </div>
                                 <div className="text-right">
                                     <div className="text-2xl font-mono font-bold text-cyan-400">{match.similarityPercentage}%</div>
                                     <div className="text-[9px] uppercase text-slate-600 font-bold">Similarity</div>
                                 </div>
                             </div>
                             {expandedColdCase === i && (
                                 <div className="p-4 bg-slate-950 border-t border-slate-800 text-xs text-slate-300 leading-relaxed grid grid-cols-2 gap-4">
                                     <div>
                                         <strong className="block text-slate-500 uppercase mb-1">History</strong>
                                         {match.criminalHistory}
                                     </div>
                                     <div>
                                         <strong className="block text-emerald-500 uppercase mb-1">Pattern Logic</strong>
                                         {match.similarityNarrative}
                                     </div>
                                 </div>
                             )}
                         </div>
                     )) : (
                         <div className="p-8 text-center text-slate-500 text-xs italic">No global correlations exceeding threshold.</div>
                     )}
                 </div>
              </section>

              {/* --- NEW: AUTONOMOUS NEURAL MATRIX DASHBOARD --- */}
              <SelfLearningDashboard data={profile.selfLearningNeuralMatrix} />

              {/* --- ENGINE 4: MOVEMENT PREDICTION & EGRESS AI --- */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                      <TacticalMap 
                          location={caseData?.location || "Unknown Sector"}
                          hotspots={profile.movementPrediction.geoHotspots || []}
                          references={profile.mapReferences || []}
                      />
                  </div>
                  <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
                      <div className="flex items-center gap-2 mb-4 text-emerald-400 border-b border-slate-800 pb-2">
                          <MapPin className="w-4 h-4" />
                          <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Movement Prediction & Egress AI</h3>
                      </div>
                      
                      <div className="space-y-4">
                          <div>
                              <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Primary Egress Route</span>
                              <p className="text-xs text-emerald-100 bg-emerald-950/20 p-2 rounded border border-emerald-900/30">{profile.movementPrediction.primaryRoute}</p>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                              <div>
                                  <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Transport</span>
                                  <p className="text-xs text-white">{profile.movementPrediction.transportMethod}</p>
                              </div>
                              <div>
                                  <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Safe House</span>
                                  <p className="text-xs font-bold text-white">{profile.movementPrediction.safeHouseProbability}% Prob.</p>
                              </div>
                          </div>

                          {/* New Crowd/Transit Features */}
                          <div className="bg-slate-950 p-3 rounded border border-slate-800 grid grid-cols-2 gap-2">
                              <div>
                                  <span className="text-[9px] text-slate-500 uppercase font-bold block">Crowd Density</span>
                                  <p className="text-[10px] text-emerald-300">{profile.movementPrediction.crowdDensityIndex || 'N/A'}</p>
                              </div>
                              <div>
                                  <span className="text-[9px] text-slate-500 uppercase font-bold block">Transit Flow</span>
                                  <p className="text-[10px] text-emerald-300">{profile.movementPrediction.transitFlowAnalysis || 'N/A'}</p>
                              </div>
                          </div>

                          <div>
                              <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Next Target Zone</span>
                              <p className="text-sm font-bold text-red-400">{profile.movementPrediction.nextTargetZoneProbability}</p>
                          </div>
                      </div>
                  </div>
              </div>

              {/* --- ENGINE 5: CYBER-TERROR FORENSIC LAYER --- */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden">
                  <div className="flex items-center gap-2 mb-6 text-cyan-400 border-b border-slate-800 pb-2">
                      <Network className="w-4 h-4" />
                      <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Cyber-Terror Forensic Layer</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-slate-950 p-4 rounded border border-slate-800 text-center">
                          <span className="text-[10px] text-slate-500 uppercase font-bold">Digital Footprint Score</span>
                          <div className="text-4xl font-mono font-bold text-cyan-500 mt-2">{profile.cyberTerrorForensics.digitalFootprintScore}</div>
                          <p className="text-[9px] text-slate-400 mt-1 uppercase tracking-widest">{profile.cyberTerrorForensics.technicalSophistication}</p>
                      </div>

                      <div className="space-y-3">
                          <span className="text-[9px] text-slate-500 uppercase font-bold block">Online Behavior Analysis</span>
                          <p className="text-xs text-cyan-100 leading-relaxed">{profile.cyberTerrorForensics.onlineBehaviorAnalysis}</p>
                          
                          <div className="pt-2">
                              <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Trace Probability</span>
                              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                  <div className="h-full bg-cyan-500" style={{width: '65%'}}></div>
                              </div>
                              <p className="text-[9px] text-right text-cyan-400 mt-1">{profile.cyberTerrorForensics.traceProbability}</p>
                          </div>
                      </div>

                      <div>
                          <span className="text-[9px] text-slate-500 uppercase font-bold block mb-2">Comm Channels Detected</span>
                          <div className="flex flex-wrap gap-2">
                              {toArray(profile.cyberTerrorForensics.communicationChannels).map((chan, i) => (
                                  <div key={i} className="flex items-center gap-2 bg-slate-950 border border-slate-800 px-3 py-2 rounded">
                                      <Lock className="w-3 h-3 text-cyan-500" />
                                      <span className="text-xs text-slate-300">{chan}</span>
                                  </div>
                              ))}
                          </div>
                      </div>
                  </div>
              </div>

              {/* --- SPECIALIZED ENGINES DISPLAY --- */}
              <SpecializedEngines profile={profile} />

              {/* DEMOGRAPHICS & AGE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex items-start gap-4">
                      <div className="p-3 bg-slate-950 border border-slate-800 rounded">
                         <User className="w-6 h-6 text-slate-400" />
                      </div>
                      <div>
                          <h3 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1 font-bold">Subject Demographics</h3>
                          <p className="text-sm text-slate-200 leading-relaxed">{profile.estimatedDemographics}</p>
                      </div>
                  </div>
                  
                  {/* RED TEAM FAILURE SIMULATION */}
                  <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold uppercase text-red-400 flex items-center gap-2">
                              <Skull className="w-4 h-4" /> Red Team Failure Prob
                          </span>
                          <span className="text-lg font-black font-mono text-red-500">{profile.redTeamSimulation?.failureProbability}%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
                          <div className="h-full bg-gradient-to-r from-red-500 to-red-700" style={{width: `${profile.redTeamSimulation?.failureProbability}%`}}></div>
                      </div>
                      <div className="flex flex-wrap gap-1">
                          {profile.redTeamSimulation?.failureModes?.map((mode, i) => (
                              <span key={i} className="text-[9px] bg-slate-950 text-slate-500 px-1.5 rounded border border-slate-800">{mode}</span>
                          ))}
                      </div>
                  </div>
              </div>

              {/* NEW: ADVANCED ANALYTICS (Remaining Modules) */}
              <AdvancedAnalytics profile={profile} />

              {/* INTERROGATION BLUEPRINT & TRANSCRIPT ANALYSIS */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 overflow-hidden">
                  <div className="flex items-center gap-2 mb-4 text-indigo-400 border-b border-slate-800 pb-2">
                      <Mic className="w-4 h-4" />
                      <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Interrogation Strategy & Transcript Analytics</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Strategy */}
                      <div className="space-y-4">
                          <div>
                              <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Personality Matrix</span>
                              <span className="text-xs text-white bg-slate-950 px-2 py-1 rounded border border-slate-800">{profile.interrogationBlueprint.personalityType}</span>
                          </div>
                          <div>
                              <span className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Recommended Approach</span>
                              <p className="text-xs text-slate-300 leading-relaxed italic">"{profile.interrogationBlueprint.approach}"</p>
                          </div>
                      </div>

                      {/* Transcript Analysis (New) */}
                      <div className="bg-slate-950 p-4 rounded border border-slate-800">
                          <span className="text-[9px] text-indigo-500 uppercase font-bold block mb-2 flex items-center gap-2">
                              <FileText className="w-3 h-3" /> Transcript Neural Scan
                          </span>
                          {profile.interrogationBlueprint.transcriptAnalysis ? (
                              <div className="space-y-2">
                                  <div className="flex justify-between text-[10px] text-slate-400 border-b border-slate-900 pb-1">
                                      <span>Credibility Score</span>
                                      <span className="text-indigo-400 font-mono">{profile.interrogationBlueprint.transcriptAnalysis.credibilityScore}%</span>
                                  </div>
                                  <div className="flex justify-between text-[10px] text-slate-400 border-b border-slate-900 pb-1">
                                      <span>Manipulation Attempts</span>
                                      <span className="text-red-400 font-mono">{profile.interrogationBlueprint.transcriptAnalysis.manipulationAttempts}</span>
                                  </div>
                                  <div className="flex justify-between text-[10px] text-slate-400">
                                      <span>Resistance Level</span>
                                      <span className="text-white font-mono">{profile.interrogationBlueprint.transcriptAnalysis.resistanceLevel}</span>
                                  </div>
                              </div>
                          ) : (
                              <p className="text-[10px] text-slate-600 italic">No transcript data ingested. Upload interview log to activate analysis.</p>
                          )}
                      </div>
                  </div>
              </div>

              {/* AI SKETCH ARTIST */}
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-slate-500 to-white opacity-20"></div>
                  <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                          <div className="p-2 bg-slate-800 rounded border border-slate-600">
                              <PenTool className="w-5 h-5 text-white" />
                          </div>
                          <div>
                              <h3 className="text-sm font-bold text-white uppercase tracking-widest">AI Forensic Sketch Artist</h3>
                              <p className="text-[10px] text-slate-500 font-mono">Neural Composite Generation Unit</p>
                          </div>
                      </div>
                      <button onClick={handleGenerateSketch} disabled={isSketchLoading} className="no-print bg-white text-black hover:bg-slate-200 px-4 py-2 rounded text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors disabled:opacity-50">
                          {isSketchLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
                          {isSketchLoading ? 'Generating...' : 'Generate Composite'}
                      </button>
                  </div>
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                      <div className="w-full md:w-1/3 aspect-square bg-white rounded-lg border-4 border-slate-800 flex items-center justify-center overflow-hidden relative shadow-inner">
                          {sketchUrl ? (
                              <img src={sketchUrl} alt="Suspect Sketch" className="w-full h-full object-cover filter contrast-125 grayscale" />
                          ) : (
                              <div className="text-center opacity-30">
                                  <User className="w-24 h-24 mx-auto text-slate-900 mb-2" />
                                  <p className="text-xs font-mono uppercase text-slate-900 font-bold">No Visual Data</p>
                              </div>
                          )}
                          {isSketchLoading && <div className="absolute inset-0 bg-white/80 flex items-center justify-center"><RefreshCw className="w-8 h-8 text-black animate-spin" /></div>}
                      </div>
                      <div className="w-full md:w-2/3">
                          <div className="bg-slate-950 p-4 rounded border border-slate-800 font-mono text-xs text-slate-400 leading-relaxed">
                              <span className="block text-[10px] text-slate-500 uppercase mb-2 font-bold">Input Description Parameter:</span>
                              "{profile.estimatedDemographics}"
                          </div>
                      </div>
                  </div>
              </div>

              {/* PSYCHOLOGICAL FRAMEWORKS */}
              <PsychFrameworks frameworks={profile.psychologicalFrameworks} />

              {/* LAB: VIDEO & REPORT */}
              {caseData && (
                  <section className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden no-print">
                      <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                           <div className="flex items-center gap-2 text-indigo-400">
                              <Activity className="w-4 h-4" />
                              <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Forensic Visualization Lab</h3>
                           </div>
                           <div className="flex gap-2">
                               <button onClick={() => { setActiveLabTab('simulation'); playUISound('click'); }} className={`text-[10px] uppercase font-bold px-3 py-1.5 rounded transition-all ${activeLabTab === 'simulation' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-500 hover:text-slate-300'}`}>Simulation</button>
                               <button onClick={() => { setActiveLabTab('report'); playUISound('click'); }} className={`text-[10px] uppercase font-bold px-3 py-1.5 rounded transition-all ${activeLabTab === 'report' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-500 hover:text-slate-300'}`}>Briefing Document</button>
                           </div>
                      </div>
                      
                      <div className="p-6">
                          {activeLabTab === 'simulation' ? (
                              <div className="w-full max-w-4xl mx-auto">
                                  <CrimeSceneSimulation videoUrl={videoUrl} profile={profile} onGenerate={handleGenerateVideo} isLoading={isVideoLoading} />
                              </div>
                          ) : (
                              <div className="w-full">
                                  {!reportText && !isReportLoading ? (
                                      <div className="text-center py-6">
                                          <button onClick={handleGenerateReport} className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded font-bold uppercase text-xs tracking-wider flex items-center gap-2 mx-auto"><FileText className="w-4 h-4" /> Compile Dossier</button>
                                      </div>
                                  ) : isReportLoading ? (
                                      <div className="text-center py-8"><RefreshCw className="w-8 h-8 text-indigo-500 mx-auto mb-4 animate-spin" /><p className="text-indigo-400 font-mono text-xs uppercase tracking-widest">Generating Brief...</p></div>
                                  ) : (
                                      <div className="bg-white text-slate-900 p-8 rounded font-serif text-sm leading-relaxed whitespace-pre-wrap max-h-[500px] overflow-y-auto shadow-inner">{reportText}</div>
                                  )}
                              </div>
                          )}
                      </div>
                  </section>
              )}

              {/* GRAPH & RESOURCES */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto lg:h-[400px]">
                  <div className="lg:col-span-2 h-full"><KnowledgeGraph graph={profile.knowledgeGraph} /></div>
                  <div className="lg:col-span-1 h-full"><ResourceAllocator strategies={profile.resourceAllocation} /></div>
              </div>
              
              {/* TIMELINE */}
              <div className="col-span-1"><TimelineVisualizer events={profile.timeline} /></div>

              {/* SUSPECT MATRIX */}
              <div className="grid grid-cols-1 gap-6">
                   <div className="lg:col-span-8"><SuspectMatrix suspects={profile.suspectAnalysis} /></div>
              </div>

          </div>
          
          {/* Footer Bar */}
          <div className="bg-slate-900 border-t border-slate-800 p-2 flex justify-between items-center text-[9px] font-mono text-slate-600 uppercase tracking-widest">
              <span>Classified By: AI-CENTCOM</span>
              <span>Declassify On: OADR</span>
          </div>

      </div>
    </div>
  );
};

export default ProfileReport;
