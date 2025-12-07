
import React, { useState, useEffect } from 'react';
import { generateCriminalProfile, fetchDailyCrimePatterns } from './services/gemini';
import { saveOfflineDataset, checkOfflineAvailability } from './services/security'; 
import { playUISound } from './services/soundEffects'; // Sound
import { CaseData, CriminalProfile, AlertConfiguration, DailyPattern, CaseHistoryItem, UserProfile, UserRole } from './types';
import CaseForm from './components/CaseForm';
import ProfileReport from './components/ProfileReport';
import ReferenceArchives from './components/ReferenceArchives';
import InvestigativeChat from './components/InvestigativeChat';
import HighRiskAlert from './components/HighRiskAlert';
import AlertSettingsModal from './components/AlertSettingsModal';
import EvidenceBoard from './components/EvidenceBoard';
import DailyPatternFeed from './components/DailyPatternFeed';
import CaseHistory from './components/CaseHistory';
import AdvancedOSINTConsole from './components/AdvancedOSINTConsole';
import AssistantTour from './components/AssistantTour';
import LoginModal from './components/LoginModal'; 
import { Activity, BrainCircuit, Lock, Settings, RefreshCw, ShieldCheck, Terminal, Cpu, Bot, DownloadCloud, WifiOff, LogOut, Power, Globe, Zap } from 'lucide-react';

const App: React.FC = () => {
  // User Auth State
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const [profile, setProfile] = useState<CriminalProfile | null>(null);
  const [caseData, setCaseData] = useState<CaseData | null>(null);
  const [loading, setLoading] = useState(false);
  const [refining, setRefining] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [startTour, setStartTour] = useState(false);
  
  // Learning & History
  const [dailyPatterns, setDailyPatterns] = useState<DailyPattern[]>([]);
  const [caseHistory, setCaseHistory] = useState<CaseHistoryItem[]>([]);
  const [isLearning, setIsLearning] = useState(false);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  
  // Self-Learning Memory (Simulated Backend)
  const [memoryBankStatus, setMemoryBankStatus] = useState<string>('Initializing...');

  // Alert State
  const [alertData, setAlertData] = useState<{ title: string; score: number; type: string; summary: string } | null>(null);
  const [alertConfig, setAlertConfig] = useState<AlertConfiguration>({
      minConfidence: 75,
      alertOnCritical: true,
      alertOnHigh: true,
      alertOnColdCase: true,
      alertOnTerrorLink: true,
      soundEnabled: true
  });

  // Initialization & World Learning
  useEffect(() => {
      const initWorldLearning = async () => {
          // 1. Load and Prune History (Autonomous Pruning)
          const savedHistory = localStorage.getItem('mindhunter_history');
          if (savedHistory) {
              let parsedHistory: CaseHistoryItem[] = JSON.parse(savedHistory);
              
              // Auto-Cleanup: Remove cases older than 30 days
              const now = Date.now();
              const RETENTION_PERIOD = 30 * 24 * 60 * 60 * 1000; // 30 Days
              
              const validHistory = parsedHistory.filter(item => {
                  const age = now - item.timestamp;
                  return age < RETENTION_PERIOD;
              });

              if (validHistory.length !== parsedHistory.length) {
                  console.log(`[SELF-HEALING DB] Pruned ${parsedHistory.length - validHistory.length} expired case files from local database.`);
                  localStorage.setItem('mindhunter_history', JSON.stringify(validHistory));
                  parsedHistory = validHistory;
              }

              setCaseHistory(parsedHistory);
          }

          // 2. Initialize Self-Learning Memory Bank if not exists
          const memory = localStorage.getItem('aurora_memory_bank');
          if (!memory) {
              localStorage.setItem('aurora_memory_bank', JSON.stringify({
                  totalNodes: 0,
                  learnedConcepts: [],
                  lastSync: Date.now()
              }));
              setMemoryBankStatus('Memory Matrix Created');
          } else {
              const mem = JSON.parse(memory);
              setMemoryBankStatus(`Memory Active: ${mem.totalNodes} Nodes`);
          }

          // 3. Daily Pattern Sync with Offline Fallback
          const lastUpdate = localStorage.getItem('mindhunter_last_update');
          const today = new Date().toISOString().split('T')[0];

          if (lastUpdate !== today && process.env.API_KEY && navigator.onLine) {
              setIsLearning(true);
              try {
                  const patterns = await fetchDailyCrimePatterns(process.env.API_KEY);
                  if (patterns.length > 0) {
                      setDailyPatterns(patterns);
                      localStorage.setItem('mindhunter_patterns', JSON.stringify(patterns));
                      localStorage.setItem('mindhunter_last_update', today);
                      setIsOfflineMode(false);
                  }
              } catch (e) {
                  console.error("Learning Sync Failed, attempting offline load", e);
                  loadOfflinePatterns();
              } finally {
                  setIsLearning(false);
              }
          } else {
              loadOfflinePatterns();
          }
      };
      
      const loadOfflinePatterns = () => {
          const cached = localStorage.getItem('mindhunter_patterns');
          if (cached) {
              setDailyPatterns(JSON.parse(cached));
          } else if (checkOfflineAvailability()) {
              // Load from long-term offline cache if standard cache fails
              const offlinePack = JSON.parse(localStorage.getItem("AX_OFFLINE_DATASET") || "{}");
              if (offlinePack.data) setDailyPatterns(offlinePack.data);
              setIsOfflineMode(true);
          }
      };

      initWorldLearning();
  }, []);

  // --- ACCESS CONTROL SYSTEM ---
  const checkAccess = (action: 'CREATE_CASE' | 'DELETE_HISTORY' | 'SETTINGS' | 'OSINT' | 'REFINE' | 'DOWNLOAD_DB'): boolean => {
      if (!currentUser) return false;
      
      switch (currentUser.role) {
          case 'COMMANDER':
              return true; // All Access
          case 'ANALYST':
              // Analyst cannot Delete History, Change Settings, or Download full DB
              if (action === 'DELETE_HISTORY' || action === 'SETTINGS' || action === 'DOWNLOAD_DB') return false;
              return true;
          case 'OBSERVER':
              // Observer is Read Only
              if (action === 'CREATE_CASE' || action === 'DELETE_HISTORY' || action === 'SETTINGS' || action === 'OSINT' || action === 'REFINE' || action === 'DOWNLOAD_DB') return false;
              return true;
          default:
              return false;
      }
  };

  const handleRestrictedAction = (action: string, allowed: boolean, callback: () => void) => {
      if (allowed) {
          playUISound('click');
          callback();
      } else {
          playUISound('error');
          alert(`ACCESS DENIED // INSUFFICIENT CLEARANCE\n\nUser: ${currentUser?.name}\nRole: ${currentUser?.role}\nAction: ${action}`);
      }
  };

  const handleLogout = () => {
      playUISound('process');
      // 1. Trigger Visual Shutdown Sequence
      setIsLoggingOut(true);

      // 2. Clear Critical Session Data immediately
      if (currentUser) {
          localStorage.removeItem(`session_lock_${currentUser.role}`);
      }
      localStorage.removeItem('aurora_active_session'); // Wipes persistence

      // 3. Delayed State Reset for Animation Effect
      setTimeout(() => {
          setCurrentUser(null);
          setProfile(null);
          setCaseData(null);
          setAlertData(null);
          setIsLoggingOut(false);
      }, 1500); // 1.5s shutdown animation
  };

  const handleDownloadOfflinePack = () => {
      playUISound('click');
      handleRestrictedAction('DOWNLOAD_NEURAL_DB', checkAccess('DOWNLOAD_DB'), () => {
          const success = saveOfflineDataset(dailyPatterns.length > 0 ? dailyPatterns : [{
              id: "offline-1", date: new Date().toISOString(), trendTitle: "Offline Mode Active", summary: "System running on cached heuristics.", emergingMO: "N/A", affectedRegion: "Local"
          }]);
          
          if (success) {
              playUISound('success');
              alert("Offline Neural Pack downloaded successfully. System can now operate without uplink.");
          } else {
              playUISound('error');
              alert("Storage Limit Reached. Cannot cache dataset.");
          }
      });
  };

  const saveToHistory = (c: CaseData, p: CriminalProfile) => {
      const existingCase = caseHistory.find(h => h.caseData.title === c.title);
      const batchId = existingCase?.batchId || Math.random().toString(36).substr(2, 9);
      const newItem: CaseHistoryItem = {
          id: Math.random().toString(36).substr(2, 9),
          batchId: batchId,
          caseData: c,
          profile: p,
          timestamp: Date.now(),
          lastAccessed: Date.now(),
          status: 'Active'
      };
      const updated = [newItem, ...caseHistory];
      setCaseHistory(updated);
      localStorage.setItem('mindhunter_history', JSON.stringify(updated));
  };

  const handleDeleteHistory = (id: string) => {
      handleRestrictedAction('EXPUNGE_RECORD', checkAccess('DELETE_HISTORY'), () => {
          const updated = caseHistory.filter(c => c.id !== id);
          setCaseHistory(updated);
          localStorage.setItem('mindhunter_history', JSON.stringify(updated));
      });
  };

  const handleLoadHistory = (id: string) => {
      playUISound('process');
      const item = caseHistory.find(c => c.id === id);
      if (item) {
          setCaseData(item.caseData);
          setProfile(item.profile);
          window.scrollTo(0,0);
      }
  };

  const updateMemoryBank = (newProfile: CriminalProfile) => {
      try {
          const raw = localStorage.getItem('aurora_memory_bank');
          const mem = raw ? JSON.parse(raw) : { totalNodes: 0, learnedConcepts: [] };
          
          // Evolve memory
          const newNodes = newProfile.selfLearningNeuralMatrix?.memoryUpdate?.nodesAdded || 5;
          const newConcepts = newProfile.selfLearningNeuralMatrix?.memoryUpdate?.conceptsEvolved || [];
          
          mem.totalNodes += newNodes;
          mem.learnedConcepts = [...new Set([...mem.learnedConcepts, ...newConcepts])];
          mem.lastSync = Date.now();
          
          localStorage.setItem('aurora_memory_bank', JSON.stringify(mem));
          setMemoryBankStatus(`Nodes: ${mem.totalNodes} | Active`);
      } catch (e) {
          console.error("Memory Update Failed", e);
      }
  };

  const checkForAlerts = (profile: CriminalProfile) => {
    if (alertConfig.alertOnColdCase) {
        const coldCase = profile.crossContinentalPatterns.find(c => c.similarityPercentage >= alertConfig.minConfidence);
        if (coldCase) {
          playUISound('alert');
          setAlertData({
            title: `MATCH: ${coldCase.caseName.toUpperCase()}`,
            score: coldCase.similarityPercentage,
            type: 'HISTORICAL ARCHIVE LINK',
            summary: coldCase.similarityNarrative
          });
          return;
        }
    }
    // New: Zero Day Alert
    if (profile.selfLearningNeuralMatrix?.zeroDayDetector?.isZeroDay) {
        playUISound('alert');
        setAlertData({
            title: "ZERO-DAY PATTERN DETECTED",
            score: profile.selfLearningNeuralMatrix.zeroDayDetector.noveltyScore,
            type: "UNKNOWN THREAT SIGNATURE",
            summary: profile.selfLearningNeuralMatrix.zeroDayDetector.analysis
        });
        return;
    }

    if (alertConfig.alertOnCritical && profile.violenceTrajectoryModel.riskLevel === 'Critical') {
       playUISound('alert');
       setAlertData({
        title: "CRITICAL THREAT LEVEL DETECTED",
        score: profile.violenceTrajectoryModel.violenceProbability,
        type: 'IMMINENT ESCALATION',
        summary: `Escalation predicted: ${profile.violenceTrajectoryModel.nextLikelyAct}. Triggers: ${profile.violenceTrajectoryModel.escalationTriggers.join(', ')}`
      });
      return;
    }
    if (alertConfig.alertOnTerrorLink && profile.moSignatureMatch.confidenceScore >= alertConfig.minConfidence) {
        const pattern = profile.moSignatureMatch.identifiedPattern.toLowerCase();
        if (pattern.includes('terror') || pattern.includes('serial') || pattern.includes('bomb') || pattern.includes('cult') || pattern.includes('mass')) {
             playUISound('alert');
             setAlertData({
                title: "HIGH-VALUE TARGET SIGNATURE",
                score: profile.moSignatureMatch.confidenceScore,
                type: 'INTERNAL SECURITY ALERT',
                summary: `Identified Pattern: ${profile.moSignatureMatch.identifiedPattern}.`
            });
        }
    }
  };

  const handleCaseSubmit = async (data: CaseData) => {
    playUISound('click');
    handleRestrictedAction('INITIATE_PROFILING', checkAccess('CREATE_CASE'), async () => {
        setLoading(true);
        setError(null);
        setProfile(null);
        setCaseData(data); 
        setAlertData(null); 

        // Inject learned memory context
        const memoryRaw = localStorage.getItem('aurora_memory_bank');
        const memoryContext = memoryRaw ? `[INTERNAL MEMORY CONTEXT]: System has evolved ${JSON.parse(memoryRaw).totalNodes} prior nodes.` : '';

        const learnedContext = dailyPatterns.map(p => `- ${p.trendTitle} (${p.emergingMO})`).join('\n');
        const enrichedData = { ...data, learnedContext: `${learnedContext}\n${memoryContext}` };

        try {
          const result = await generateCriminalProfile(enrichedData);
          setProfile(result);
          saveToHistory(enrichedData, result);
          updateMemoryBank(result); // Autonomous Learning Step
          checkForAlerts(result);
          playUISound('success');
        } catch (err: any) {
          playUISound('error');
          setError(err.message || "Failed to generate profile.");
        } finally {
          setLoading(false);
        }
    });
  };

  const handleRefineProfile = async (newEvidence: string) => {
    handleRestrictedAction('REFINE_INTEL', checkAccess('REFINE'), async () => {
        if (!profile || !caseData) return;
        setRefining(true);
        setError(null);
        playUISound('process');
        try {
          const updatedProfile = await generateCriminalProfile(caseData, profile, newEvidence);
          setProfile(updatedProfile);
          updateMemoryBank(updatedProfile); // Evolve on Refine too
          checkForAlerts(updatedProfile);
          playUISound('success');
        } catch (err: any) {
          playUISound('error');
          setError(err.message);
        } finally {
          setRefining(false);
        }
    });
  };

  // --- LOGOUT OVERLAY ---
  if (isLoggingOut) {
      return (
          <div className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center font-mono">
              <div className="text-center space-y-6 animate-pulse">
                  <Power className="w-16 h-16 text-red-600 mx-auto" />
                  <h2 className="text-3xl font-black text-red-500 tracking-[0.3em]">SYSTEM PURGE INITIATED</h2>
                  <div className="w-64 h-1 bg-red-900 rounded mx-auto overflow-hidden">
                      <div className="h-full bg-red-500 animate-progress-indeterminate"></div>
                  </div>
                  <p className="text-xs text-red-700">CLEARING CACHE... DESTROYING TOKENS... SEVERING UPLINK</p>
              </div>
          </div>
      );
  }

  // --- RENDER ---

  if (!currentUser) {
      return <LoginModal onLogin={setCurrentUser} />;
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-cyan-500/30 overflow-hidden relative flex flex-col">
      
      {/* Background Animated Grid */}
      <div className="fixed inset-0 bg-grid-pattern opacity-30 pointer-events-none z-0"></div>
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-[#020617]/80 to-[#020617] pointer-events-none z-0"></div>

      {/* Tour Assistant */}
      <AssistantTour startTrigger={startTour} onClose={() => setStartTour(false)} />

      {/* Settings Modal */}
      {showSettings && (
          <AlertSettingsModal 
            config={alertConfig} 
            onUpdate={setAlertConfig} 
            onClose={() => setShowSettings(false)} 
          />
      )}

      {/* Alert Overlay */}
      {alertData && (
          <HighRiskAlert 
              data={alertData} 
              soundEnabled={alertConfig.soundEnabled}
              onClose={() => setAlertData(null)} 
          />
      )}

      {/* Header */}
      <header id="header-main" className="fixed top-0 w-full z-50 border-b border-slate-800/50 bg-[#020617]/80 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative group">
                <div className="absolute inset-0 bg-indigo-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="p-2 bg-slate-900 border border-slate-700 rounded-lg relative">
                    <BrainCircuit className="w-6 h-6 text-cyan-400" />
                </div>
            </div>
            <div>
              <h1 className="font-mono text-xl font-bold tracking-tighter text-white flex items-center gap-2 glitch" data-text="MINDHUNTER.AI">
                MINDHUNTER<span className="text-cyan-500">.AI</span>
                <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-400 font-normal">v3.2.0</span>
              </h1>
              <div className="flex items-center gap-2">
                  <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-medium hidden sm:block">Forensic Intelligence Unit</p>
                  <span className={`text-[9px] px-1.5 rounded border font-mono uppercase font-bold flex items-center gap-1
                      ${currentUser.role === 'COMMANDER' ? 'bg-red-950 text-red-400 border-red-900' : 
                        currentUser.role === 'ANALYST' ? 'bg-indigo-950 text-indigo-400 border-indigo-900' : 
                        'bg-emerald-950 text-emerald-400 border-emerald-900'}`}>
                      <Lock className="w-2 h-2" /> {currentUser.name} | {currentUser.role}
                  </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4 md:gap-6">
            
            {/* Status Indicator (Target ID) */}
            <div id="status-indicator" className="hidden md:flex items-center gap-4 text-xs font-mono text-slate-500 bg-slate-900/50 px-4 py-1.5 rounded-full border border-slate-800">
              {isLearning ? (
                  <div className="flex items-center gap-2 text-cyan-400 animate-pulse">
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      INGESTING GLOBAL DATA...
                  </div>
              ) : isOfflineMode ? (
                  <div className="flex items-center gap-2 text-amber-500">
                      <WifiOff className="w-3 h-3" />
                      OFFLINE MODE
                  </div>
              ) : (
                  <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span className="text-emerald-500 font-bold">SYSTEM ONLINE</span>
                  </div>
              )}
              <div className="h-4 w-px bg-slate-700"></div>
              <div className="flex items-center gap-1 text-[10px] text-indigo-300">
                  <Activity className="w-3 h-3" />
                  {memoryBankStatus}
              </div>
            </div>

            {/* Offline Pack Button */}
            <button 
                onClick={handleDownloadOfflinePack}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-slate-400 hover:text-emerald-400 transition-all"
                title="Download Offline Datasets"
            >
                <DownloadCloud className="w-5 h-5" />
            </button>

            {/* Tour Trigger Button */}
            <button
              onClick={() => { setStartTour(true); playUISound('click'); }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-900/30 border border-indigo-500/50 text-indigo-300 hover:bg-indigo-900/50 hover:text-white transition-all text-[10px] font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(99,102,241,0.2)]"
            >
              <Bot className="w-4 h-4" /> 
              <span className="hidden sm:inline">System Assist</span>
            </button>

            {/* Settings (Restricted) */}
            <button
              onClick={() => handleRestrictedAction('CONFIGURE_ALERTS', checkAccess('SETTINGS'), () => setShowSettings(true))}
              className={`p-2 rounded-lg bg-slate-900 border border-slate-800 transition-all hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] ${
                  checkAccess('SETTINGS') ? 'hover:border-cyan-500/50 text-slate-400 hover:text-cyan-400' : 'opacity-50 text-slate-600 hover:text-red-500 hover:border-red-900'
              }`}
              title="Alert Configuration"
            >
              <Settings className="w-5 h-5" />
            </button>

            {/* Logout */}
            <button 
                onClick={handleLogout}
                className="p-2 rounded-lg bg-red-950/20 border border-red-900/50 text-red-400 hover:bg-red-900/40 hover:text-white transition-all"
                title="Secure Logout"
            >
                <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 py-24 space-y-10 relative z-10 flex-grow w-full">
        
        {/* Intro Banner */}
        <section className="glass-panel rounded-lg p-1 flex justify-between items-center bg-gradient-to-r from-slate-900 to-transparent border-l-4 border-l-cyan-500">
          <div className="p-3">
              <p className="text-sm text-slate-300 font-mono flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-500" />
                <span className="font-bold text-white">OPERATIONAL NOTICE:</span>
                <span className="hidden sm:inline">
                    {isOfflineMode 
                        ? "Running on Cached Neural Weights (Offline). Real-time updates paused." 
                        : `Neural engine synchronized with ${dailyPatterns.length > 0 ? dailyPatterns.length : 'global'} agency databases.`}
                </span>
                <span className="sm:hidden">Engine Synced.</span>
              </p>
          </div>
          <div className="text-[10px] text-slate-500 font-mono px-4 hidden sm:block">
              SYNC_ID: {localStorage.getItem('mindhunter_last_update') || 'INIT_REQ'}
          </div>
        </section>

        {/* Global Patterns (ID Added) */}
        {dailyPatterns.length > 0 && (
            <div id="daily-feed-panel">
                <DailyPatternFeed patterns={dailyPatterns} />
            </div>
        )}

        {/* --- MAIN INPUT WORKFLOW (ID Added) --- */}
        {!profile && (
            <section id="case-intake-form" className="animate-fade-in">
                <CaseForm onSubmit={handleCaseSubmit} isLoading={loading} />
            </section>
        )}
        
        {/* Reset Action */}
        {profile && (
             <div className="flex justify-end sticky top-20 z-40 pointer-events-none">
                <button 
                    onClick={() => { setProfile(null); setCaseData(null); setAlertData(null); playUISound('click'); }}
                    className="pointer-events-auto bg-slate-950/80 backdrop-blur border border-slate-700 text-slate-300 hover:text-white hover:border-cyan-500 px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg"
                >
                    <RefreshCw className="w-3 h-3" /> New Operation
                </button>
             </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="bg-red-950/30 border border-red-500/50 p-6 rounded-lg text-red-200 text-center animate-fade-in backdrop-blur-sm">
            <div className="inline-block p-3 rounded-full bg-red-900/50 border border-red-500 mb-2">
                <ShieldCheck className="w-6 h-6 text-red-500" />
            </div>
            <p className="font-bold font-mono tracking-widest text-lg">SYSTEM FAILURE</p>
            <p className="text-sm opacity-80 mt-1 font-mono">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-32 animate-pulse relative">
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <Cpu className="w-64 h-64 text-cyan-900 animate-spin-slow" />
            </div>
            <Activity className="w-16 h-16 text-cyan-500 mb-6 animate-bounce drop-shadow-[0_0_15px_rgba(6,182,212,0.8)]" />
            <p className="font-mono text-cyan-400 tracking-[0.3em] text-sm font-bold">NEURAL PROFILING IN PROGRESS</p>
            <div className="w-64 h-1 bg-slate-800 rounded mt-6 overflow-hidden">
                <div className="h-full bg-cyan-500 animate-progress-indeterminate"></div>
            </div>
            <p className="text-xs text-slate-500 mt-2 font-mono">Cross-referencing Interpol & VICAP Databases...</p>
          </div>
        )}

        {/* --- REPORT VIEW --- */}
        {profile && !loading && (
          <section className="space-y-12 animate-fade-in">
             
             {/* 1. OSINT Console (ID Added) - Pass Access Check */}
             <div id="osint-console-panel">
                <AdvancedOSINTConsole 
                    userRole={currentUser.role} 
                    onRestrictedAction={(action) => handleRestrictedAction(action, false, () => {})} 
                />
             </div>

             {/* 2. Main Dossier */}
             <ProfileReport 
                profile={profile} 
                caseData={caseData || undefined}
                onRefine={handleRefineProfile} 
                isRefining={refining} 
             />

             {/* 3. Evidence Board */}
             <div className="border-t border-slate-800 pt-8">
                 <h3 className="text-sm font-mono font-bold text-slate-500 mb-4 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full"></span> 
                    Investigation Pathway
                 </h3>
                 <EvidenceBoard pathway={profile.crimePathway} />
             </div>
             
             {/* 4. AI Agent */}
             {caseData && (
                <div className="mt-8">
                    <InvestigativeChat caseData={caseData} profile={profile} />
                </div>
             )}
          </section>
        )}
        
        {/* Footer Modules (IDs Added) */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-8 pt-8 border-t border-slate-800/50 pb-16">
            <div id="case-history-panel">
                <CaseHistory 
                    history={caseHistory} 
                    onLoadCase={handleLoadHistory}
                    onDeleteCase={handleDeleteHistory}
                />
            </div>
            <div id="reference-archives-panel">
                <ReferenceArchives />
            </div>
        </section>

      </main>

      {/* Global Ticker Footer */}
      <footer className="fixed bottom-0 w-full z-50 bg-[#020617] border-t border-slate-800 h-10 overflow-hidden flex items-center">
          <div className="bg-cyan-900/20 h-full px-4 flex items-center gap-2 border-r border-slate-800 shrink-0 z-20 relative">
              <Globe className="w-3 h-3 text-cyan-500 animate-pulse" />
              <span className="text-[10px] font-bold text-cyan-400 font-mono tracking-widest">INTERCEPTED:</span>
          </div>
          <div className="w-full relative overflow-hidden">
              <div className="animate-ticker absolute top-1/2 -translate-y-1/2 flex items-center gap-8 text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                  <span className="flex items-center gap-2"><Zap className="w-3 h-3 text-yellow-500" /> NEW SIGNAL: DARKNET NODE 774 ACTIVATED</span>
                  <span className="flex items-center gap-2"><Activity className="w-3 h-3 text-red-500" /> ALERT: UNUSUAL CRYPTO FLUX DETECTED IN SECTOR 4</span>
                  <span className="flex items-center gap-2"><Lock className="w-3 h-3 text-emerald-500" /> SYSTEM: DATABASE INTEGRITY 100%</span>
                  <span className="flex items-center gap-2"><Globe className="w-3 h-3 text-blue-500" /> INTERPOL FLASH: RED NOTICE UPDATED FOR SUBJECT X-99</span>
                  <span className="flex items-center gap-2"><BrainCircuit className="w-3 h-3 text-purple-500" /> AI CORE: LEARNING RATE OPTIMIZED</span>
              </div>
          </div>
      </footer>
    </div>
  );
};

export default App;
