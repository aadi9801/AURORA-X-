
import React, { useState, useEffect, useRef } from 'react';
import { runDeepOSINTScan } from '../services/gemini';
import { encryptData, decryptData } from '../services/security'; 
import { DeepOSINTReport, UserRole } from '../types';
import TacticalMap from './TacticalMap';
import { 
    Radar, Search, ShieldAlert, Wifi, Globe, Smartphone, Car, 
    CreditCard, Mail, UserCheck, Lock, Activity, Database, 
    AlertTriangle, CheckCircle, RefreshCw, X, Terminal, Zap, History, MapPin, Users, ExternalLink, Link2, User, Fingerprint, Eye, Key
} from 'lucide-react';

interface AdvancedOSINTConsoleProps {
    userRole?: UserRole;
    onRestrictedAction?: (action: string) => void;
}

const AdvancedOSINTConsole: React.FC<AdvancedOSINTConsoleProps> = ({ userRole = 'OBSERVER', onRestrictedAction }) => {
    const [inputType, setInputType] = useState<'PHONE' | 'EMAIL' | 'VEHICLE' | 'ID' | 'SOCIAL' | 'NAME'>('PHONE');
    const [target, setTarget] = useState('');
    const [scanning, setScanning] = useState(false);
    const [report, setReport] = useState<DeepOSINTReport | null>(null);
    const [error, setError] = useState<string | null>(null);
    
    // Security State
    const [encryptionActive, setEncryptionActive] = useState(true);

    // Simulation State
    const [logs, setLogs] = useState<string[]>([]);
    const [syncTime, setSyncTime] = useState<string>(new Date().toISOString());
    const [connectedNodes, setConnectedNodes] = useState(1240);
    const [liveFeed, setLiveFeed] = useState<string[]>([]);
    const logsEndRef = useRef<HTMLDivElement>(null);

    // History State
    const [scanHistory, setScanHistory] = useState<DeepOSINTReport[]>([]);
    const [showHistory, setShowHistory] = useState(false);

    // --- REAL-TIME SYNC SIMULATION ---
    useEffect(() => {
        const interval = setInterval(() => {
            setSyncTime(new Date().toISOString());
            setConnectedNodes(prev => prev + Math.floor(Math.random() * 5));
            
            // Simulate Live Database Updates
            const dbUpdates = [
                "SYNC: TOR_NODE_774 [ACTIVE]", 
                "INGEST: LEAK_DB_LINKEDIN_2023", 
                "PING: 192.168.X.X [VERIFIED]", 
                "UPDATE: VEHICLE_REGISTRY_DL",
                "SCAN: TELEGRAM_CHAT_DUMP",
                "CHECK: AADHAR_MASKED_DB",
                "SYNC: DARK_MARKET_LISTING"
            ];
            const randomUpdate = dbUpdates[Math.floor(Math.random() * dbUpdates.length)];
            const time = new Date().toLocaleTimeString([], {hour12: false});
            setLiveFeed(prev => [`[${time}] ${randomUpdate}`, ...prev.slice(0, 8)]);

        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // Auto-scroll logs
    useEffect(() => {
        if(logsEndRef.current) {
            logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [logs]);

    const addLog = (msg: string) => {
        setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
    };

    const handleScan = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!target.trim()) return;
        
        // --- RBAC CHECK ---
        if (userRole === 'OBSERVER') {
            if (onRestrictedAction) onRestrictedAction('INITIATE_DEEP_SCAN');
            else alert("ACCESS DENIED: Observer clearance insufficient for Deep Scan.");
            return;
        }

        setScanning(true);
        setReport(null);
        setError(null);
        setLogs([]);

        // Encryption Simulation Log
        const displayTarget = encryptionActive ? encryptData(target) : target;
        
        addLog(`INITIALIZING DEEP SCAN SEQUENCE ON ${inputType}...`);
        if (encryptionActive) addLog(`ENCRYPTION LAYER ACTIVE: AES-256 WRAPPER ENGAGED`);
        addLog(`TARGET: ${displayTarget}`);
        addLog("HANDSHAKING WITH GLOBAL BREACH NODES...");

        // Simulate network latency for effect
        setTimeout(() => addLog("ACCESSING DARK WEB INDEX..."), 800);
        setTimeout(() => addLog("QUERYING PUBLIC REGISTRIES..."), 1500);
        setTimeout(() => addLog("CROSS-REFERENCING LEAKED CREDENTIALS..."), 2200);

        try {
            const apiKey = process.env.API_KEY || '';
            const data = await runDeepOSINTScan(apiKey, target, inputType);
            
            addLog("DATA PACKET RECEIVED.");
            if (data.geolocation) addLog(`GEOLOCATION TRACED: ${data.geolocation}`);
            if (data.relatedPersons?.length) addLog(`ASSOCIATES IDENTIFIED: ${data.relatedPersons.length}`);
            addLog("ANALYZING RISK FACTORS...");
            addLog(`SCAN COMPLETE. RISK LEVEL: ${data.riskLevel}`);
            
            // Store Encrypted if active
            const storageData = { 
                ...data, 
                target: encryptionActive ? encryptData(target) : target,
                isEncrypted: encryptionActive 
            };

            setReport(data); // Display decrypted for current session immediately
            setScanHistory(prev => [storageData, ...prev]);
        } catch (err: any) {
            setError("CONNECTION SEVERED: " + (err.message || "Unknown Error"));
            addLog("CRITICAL FAILURE IN DATA STREAM.");
        } finally {
            setScanning(false);
        }
    };

    const loadHistoryItem = (item: DeepOSINTReport) => {
        // Check for encryption
        if (item.isEncrypted) {
            if (userRole === 'OBSERVER') {
                if (onRestrictedAction) onRestrictedAction('DECRYPT_HISTORY');
                else alert("DECRYPTION DENIED: Insufficient Privileges.");
                return;
            }
            const decryptedTarget = decryptData(item.target);
            setReport({ ...item, target: decryptedTarget });
        } else {
            setReport(item);
        }
        setShowHistory(false);
    };

    const getRiskColor = (level: string) => {
        switch(level) {
            case 'CRITICAL': return 'text-red-500 border-red-500 bg-red-950/40 shadow-[0_0_15px_rgba(239,68,68,0.3)]';
            case 'HIGH': return 'text-orange-500 border-orange-500 bg-orange-950/40';
            case 'MODERATE': return 'text-amber-400 border-amber-400 bg-amber-950/40';
            default: return 'text-emerald-400 border-emerald-400 bg-emerald-950/40';
        }
    };

    return (
        <div className="glass-panel rounded-xl overflow-hidden shadow-2xl relative flex flex-col xl:flex-row min-h-[700px] border border-slate-700/50">
            
            {/* --- LEFT SIDE: CONTROL PANEL --- */}
            <div className="w-full xl:w-1/3 border-r border-slate-800 bg-slate-950/80 flex flex-col relative z-20 backdrop-blur-md">
                
                {/* Header */}
                <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                    <div className="flex items-center gap-3 text-cyan-400">
                        <div className="p-2 bg-cyan-950/30 rounded border border-cyan-500/30">
                            <Radar className="w-5 h-5 animate-spin-slow" />
                        </div>
                        <div>
                            <h2 className="font-mono font-bold tracking-widest text-sm text-white">OSINT TERMINAL</h2>
                            <p className="text-[10px] text-cyan-500/70 font-mono">NODE: {connectedNodes} ACTIVE</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        {/* Encryption Toggle */}
                        <button
                            onClick={() => setEncryptionActive(!encryptionActive)}
                            className={`p-2 rounded transition-all ${encryptionActive ? 'bg-indigo-900/50 text-indigo-300 border border-indigo-500' : 'text-slate-500 bg-slate-900 border border-slate-700'}`}
                            title={encryptionActive ? "Encryption Active" : "Encryption Disabled"}
                        >
                            <Key className="w-4 h-4" />
                        </button>

                        <button 
                            onClick={() => setShowHistory(!showHistory)}
                            className={`p-2 rounded transition-all hover:scale-105 ${showHistory ? 'bg-cyan-900 text-cyan-300' : 'text-slate-500 hover:text-cyan-400 hover:bg-slate-900'}`}
                            title="Scan History"
                        >
                            <History className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* History Overlay Panel */}
                {showHistory && (
                    <div className="absolute inset-0 top-[73px] bg-slate-950/95 backdrop-blur z-30 overflow-y-auto custom-scrollbar p-4 animate-fade-in border-t border-slate-800">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Input History Log</h3>
                            <button onClick={() => setShowHistory(false)}><X className="w-4 h-4 text-slate-500 hover:text-white" /></button>
                        </div>
                        <div className="space-y-2">
                            {scanHistory.map((h, i) => (
                                <div key={i} onClick={() => loadHistoryItem(h)} className="p-3 border border-slate-800 rounded bg-slate-900/50 hover:border-cyan-500/50 cursor-pointer transition-all hover:translate-x-1 group">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="font-mono text-xs font-bold text-slate-200 group-hover:text-cyan-400 transition-colors truncate max-w-[150px]">
                                            {h.target}
                                        </span>
                                        <div className="flex gap-2">
                                            {h.isEncrypted && <Lock className="w-3 h-3 text-indigo-400" />}
                                            <span className={`text-[9px] px-1.5 rounded uppercase font-bold border ${getRiskColor(h.riskLevel)}`}>{h.riskLevel}</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span className="text-[10px] text-slate-500 uppercase">{h.inputType}</span>
                                        {h.geolocation && <MapPin className="w-3 h-3 text-cyan-500" />}
                                    </div>
                                </div>
                            ))}
                            {scanHistory.length === 0 && <p className="text-xs text-slate-600 text-center italic">No scan records available.</p>}
                        </div>
                    </div>
                )}

                {/* Input Area */}
                <div className="p-6 space-y-6 flex-grow">
                    
                    {/* Type Selector */}
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            { id: 'PHONE', icon: <Smartphone className="w-4 h-4"/>, label: 'Mobile' },
                            { id: 'VEHICLE', icon: <Car className="w-4 h-4"/>, label: 'Plate' },
                            { id: 'NAME', icon: <User className="w-4 h-4"/>, label: 'Person' },
                            { id: 'ID', icon: <CreditCard className="w-4 h-4"/>, label: 'Identity' },
                            { id: 'EMAIL', icon: <Mail className="w-4 h-4"/>, label: 'Email' },
                            { id: 'SOCIAL', icon: <UserCheck className="w-4 h-4"/>, label: 'Profile' },
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setInputType(item.id as any)}
                                className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all duration-300 relative overflow-hidden group ${
                                    inputType === item.id 
                                    ? 'bg-cyan-950/30 border-cyan-500 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]' 
                                    : 'bg-slate-900/50 border-slate-800 text-slate-500 hover:border-slate-600 hover:text-slate-300'
                                }`}
                            >
                                {item.icon}
                                <span className="text-[10px] font-bold mt-2 uppercase tracking-wide">{item.label}</span>
                                {inputType === item.id && <div className="absolute inset-0 bg-cyan-400/5 animate-pulse"></div>}
                            </button>
                        ))}
                    </div>

                    {/* Search Field */}
                    <form onSubmit={handleScan} className="space-y-4">
                        <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-lg blur opacity-20 group-hover:opacity-60 transition duration-500"></div>
                            <input 
                                type="text"
                                value={target}
                                onChange={(e) => setTarget(e.target.value)}
                                placeholder={
                                    inputType === 'PHONE' ? 'e.g. +91 98XXX XXXXX' :
                                    inputType === 'VEHICLE' ? 'e.g. DL-01-AB-1234' :
                                    inputType === 'ID' ? 'e.g. Aadhar / Passport / SSN' :
                                    inputType === 'EMAIL' ? 'target@example.com' : 
                                    inputType === 'NAME' ? 'Full Name / Alias' : '@username'
                                }
                                className="relative w-full bg-slate-950 border border-slate-700 rounded-lg p-4 text-cyan-100 font-mono focus:border-cyan-500 outline-none placeholder:text-slate-600 focus:ring-1 focus:ring-cyan-900/50 transition-all"
                            />
                        </div>
                        
                        <button 
                            type="submit"
                            disabled={scanning || !target}
                            className={`w-full py-4 border rounded-lg font-bold font-mono tracking-[0.2em] uppercase flex items-center justify-center gap-3 transition-all relative overflow-hidden group ${
                                userRole === 'OBSERVER' 
                                ? 'bg-slate-900 border-slate-700 text-slate-500 hover:text-red-400 hover:border-red-900' 
                                : 'bg-cyan-900/20 hover:bg-cyan-900/40 border-cyan-500/30 text-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]'
                            }`}
                        >
                            {scanning ? (
                                <>
                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                    <span className="animate-pulse">SCANNING GRID...</span>
                                </>
                            ) : (
                                <>
                                    <div className={`absolute inset-0 bg-cyan-400/10 translate-x-[-100%] transition-transform duration-700 ease-in-out ${userRole !== 'OBSERVER' ? 'group-hover:translate-x-[100%]' : ''}`}></div>
                                    {userRole === 'OBSERVER' ? <Lock className="w-4 h-4" /> : <Search className="w-4 h-4" />}
                                    INITIATE DEEP SCAN
                                </>
                            )}
                        </button>
                    </form>

                    {/* Live Stats */}
                    <div className="bg-slate-950 border border-slate-800 rounded p-4 space-y-3 relative overflow-hidden">
                        {/* Background Code Rain Effect (Simplified) */}
                        <div className="absolute inset-0 opacity-5 pointer-events-none font-mono text-[8px] overflow-hidden leading-3">
                            {Array(20).fill("010101010101").map((s,i) => <div key={i}>{s}</div>)}
                        </div>

                        <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 border-b border-slate-900 pb-2 relative z-10">
                            <span>GLOBAL UPLINK STATUS:</span>
                            <span className="text-emerald-500 font-bold flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> ONLINE
                            </span>
                        </div>
                        
                        {/* Live Feed Ticker */}
                        <div className="space-y-1 relative z-10">
                            <div className="flex items-center gap-2 text-[9px] text-cyan-500 font-bold uppercase mb-1">
                                <Zap className="w-3 h-3" /> Live Data Ingestion
                            </div>
                            <div className="h-20 overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950 pointer-events-none z-10"></div>
                                {liveFeed.map((feed, i) => (
                                    <div key={i} className="text-[9px] font-mono text-slate-400 truncate animate-fade-in opacity-80">
                                        {feed}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Terminal Log */}
                <div className="h-40 bg-black border-t border-slate-800 p-3 overflow-y-auto custom-scrollbar font-mono text-[10px] text-emerald-500/90 leading-relaxed shadow-inner">
                    <div className="text-slate-600 mb-1">root@mindhunter:~$ ./osint_module --deep --target="{encryptionActive ? '******' : target}"</div>
                    {logs.map((log, i) => (
                        <div key={i} className="mb-1 border-l-2 border-emerald-900 pl-2 hover:bg-emerald-900/10">{log}</div>
                    ))}
                    <div ref={logsEndRef} />
                </div>
            </div>

            {/* --- RIGHT SIDE: RESULTS DISPLAY --- */}
            <div className="w-full xl:w-2/3 bg-slate-950/50 relative overflow-hidden flex flex-col">
                {/* Background Grid */}
                <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>

                {!report && !scanning && (
                    <div className="flex-grow flex flex-col items-center justify-center text-slate-700 opacity-50 p-8 text-center">
                        <div className="relative mb-6">
                            <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full"></div>
                            <Globe className="w-32 h-32 relative z-10" />
                        </div>
                        <h3 className="font-mono text-xl text-slate-500 font-bold tracking-[0.2em] mb-2">AWAITING TARGET</h3>
                        <p className="text-xs font-mono max-w-sm">Enter a selector to initiate global database cross-referencing.</p>
                        {error && <p className="text-red-500 font-mono mt-4 border border-red-900 p-2 bg-red-950/20">{error}</p>}
                    </div>
                )}

                {/* ... (Keep existing report rendering code same as before) ... */}
                {scanning && (
                    <div className="flex-grow flex flex-col items-center justify-center relative">
                        <div className="relative w-40 h-40">
                            <div className="absolute inset-0 border-4 border-cyan-900/30 rounded-full"></div>
                            <div className="absolute inset-0 border-t-4 border-cyan-500 rounded-full animate-spin"></div>
                            <div className="absolute inset-4 border-b-4 border-emerald-500/50 rounded-full animate-spin-slow"></div>
                            <Lock className="absolute inset-0 m-auto w-12 h-12 text-cyan-500 animate-pulse" />
                        </div>
                        <p className="mt-8 font-mono text-cyan-400 text-sm font-bold tracking-widest animate-pulse">DECRYPTING PUBLIC LEDGERS...</p>
                        <div className="w-64 h-1 bg-slate-800 rounded-full mt-6 overflow-hidden relative">
                            <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent w-1/2 animate-scan-line" style={{animationDirection: 'normal', animationDuration: '1.5s'}}></div>
                        </div>
                    </div>
                )}

                {report && (
                    <div className="flex-grow p-8 relative z-10 overflow-y-auto custom-scrollbar">
                        {/* Risk Header */}
                        <div className={`p-6 border rounded-xl flex flex-col md:flex-row items-center justify-between mb-8 bg-slate-900/80 backdrop-blur ${getRiskColor(report.riskLevel)} transition-all duration-500`}>
                            <div className="flex items-center gap-6">
                                <div className="p-3 bg-black/20 rounded-full border border-white/10">
                                    {report.riskLevel === 'CRITICAL' || report.riskLevel === 'HIGH' ? (
                                        <ShieldAlert className="w-12 h-12 animate-pulse" />
                                    ) : (
                                        <CheckCircle className="w-12 h-12" />
                                    )}
                                </div>
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h2 className="text-3xl font-black font-mono tracking-tighter">{report.riskLevel} RISK</h2>
                                        <span className="text-xs bg-black/30 px-2 py-1 rounded border border-white/10 font-bold tracking-wide">CONFIDENCE: 98%</span>
                                    </div>
                                    <p className="text-sm font-bold uppercase opacity-80 font-mono flex items-center gap-2">
                                        Risk Score: 
                                        <div className="w-24 h-2 bg-black/30 rounded-full overflow-hidden">
                                            <div className="h-full bg-current" style={{width: `${report.riskScore}%`}}></div>
                                        </div>
                                        {report.riskScore}/100
                                    </p>
                                </div>
                            </div>
                            <div className="text-right hidden md:block border-l border-current/20 pl-6">
                                <span className="text-[10px] font-mono block uppercase tracking-widest opacity-70">Data Nodes Analyzed</span>
                                <span className="text-3xl font-bold font-mono">{report.scannedNodes.toLocaleString()}</span>
                            </div>
                        </div>

                        {/* Critical Warning (Conditional) */}
                        {(report.riskLevel === 'CRITICAL' || report.riskLevel === 'HIGH') && (
                            <div className="bg-red-950/20 border border-red-500/50 p-5 rounded-lg mb-8 animate-pulse relative overflow-hidden group">
                                <div className="absolute top-0 left-0 w-1 h-full bg-red-500 shadow-[0_0_10px_red]"></div>
                                <h3 className="text-red-400 font-bold text-sm uppercase flex items-center gap-2 mb-2 tracking-widest">
                                    <AlertTriangle className="w-4 h-4" /> Intelligence System Alert
                                </h3>
                                <p className="text-red-200 text-sm font-mono leading-relaxed group-hover:text-white transition-colors">
                                    {report.riskAnalysis}
                                </p>
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-8">
                            
                            {/* GEOSPATIAL INTELLIGENCE */}
                            {report.geolocation && (
                                <div className="w-full">
                                    <div className="flex items-center gap-2 text-emerald-400 mb-3 pl-1">
                                        <MapPin className="w-4 h-4" />
                                        <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Geospatial Target Lock</h3>
                                    </div>
                                    <TacticalMap location={report.geolocation} />
                                </div>
                            )}

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* BREACH HISTORY */}
                                <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 hover:border-red-500/30 transition-colors">
                                    <div className="flex items-center gap-2 text-red-400 mb-4 pb-3 border-b border-slate-800">
                                        <Database className="w-4 h-4" />
                                        <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Breach Database Hits</h3>
                                    </div>
                                    <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                                        {report.breachHistory.map((breach, i) => (
                                            <div key={i} className="bg-slate-950 p-4 rounded border border-slate-800 hover:border-red-900 transition-all group hover:bg-red-950/10">
                                                <div className="flex justify-between items-start mb-2">
                                                    <span className="text-slate-200 text-sm font-bold group-hover:text-red-400 transition-colors">{breach.databaseName}</span>
                                                    <span className="text-[10px] text-slate-500 font-mono border border-slate-800 px-2 py-0.5 rounded">{breach.date}</span>
                                                </div>
                                                <div className="flex flex-wrap gap-1.5 mt-2">
                                                    {breach.dataPoints.map((dp, j) => (
                                                        <span key={j} className="text-[10px] bg-red-900/20 text-red-300 px-2 py-1 rounded border border-red-900/30 uppercase font-bold tracking-wider">
                                                            {dp}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                        {report.breachHistory.length === 0 && (
                                            <div className="text-center py-8 opacity-50">
                                                <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                                                <p className="text-xs text-slate-400">No breach records found in secure indexes.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* SOCIAL IDENTITY GRID */}
                                <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 hover:border-indigo-500/30 transition-colors">
                                    <div className="flex items-center gap-2 text-indigo-400 mb-4 pb-3 border-b border-slate-800">
                                        <Fingerprint className="w-4 h-4" />
                                        <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Social Identity Grid</h3>
                                    </div>
                                    <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                                        {report.digitalFootprint.map((fp, i) => (
                                            <div key={i} className="flex items-center justify-between bg-slate-950 p-4 rounded border border-slate-800 hover:border-cyan-500/50 hover:shadow-[0_0_10px_rgba(6,182,212,0.1)] transition-all group">
                                                <div className="flex items-center gap-4">
                                                    <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 group-hover:border-cyan-500 group-hover:text-cyan-400 transition-colors">
                                                        <Link2 className="w-4 h-4 text-slate-400" />
                                                    </div>
                                                    <div>
                                                        <span className="text-slate-200 text-sm font-bold block group-hover:text-cyan-300">{fp.platform}</span>
                                                        <span className="text-[10px] text-slate-500 uppercase tracking-wider">{fp.category}</span>
                                                    </div>
                                                </div>
                                                {fp.url ? (
                                                    <a 
                                                        href={fp.url} 
                                                        target="_blank" 
                                                        rel="noreferrer" 
                                                        className="flex items-center gap-2 text-[10px] bg-indigo-950 text-indigo-300 border border-indigo-900 px-3 py-1.5 rounded hover:bg-cyan-600 hover:text-white hover:border-cyan-500 transition-all font-bold uppercase"
                                                    >
                                                        Access <ExternalLink className="w-3 h-3" />
                                                    </a>
                                                ) : (
                                                    <span className="text-[10px] text-slate-600 font-mono px-3 py-1">RESTRICTED</span>
                                                )}
                                            </div>
                                        ))}
                                        {report.digitalFootprint.length === 0 && (
                                            <div className="text-center py-8 opacity-50">
                                                <Eye className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
                                                <p className="text-xs text-slate-400">No public digital footprint detected.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* RELATED PERSONS */}
                            {report.relatedPersons && report.relatedPersons.length > 0 && (
                                <div className="bg-gradient-to-r from-slate-900/80 to-slate-950 border border-slate-800 rounded-xl p-6 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-3xl rounded-full pointer-events-none"></div>
                                    <div className="flex items-center gap-2 text-amber-400 mb-4 pb-2 border-b border-slate-800 relative z-10">
                                        <Users className="w-4 h-4" />
                                        <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Known Associates & Mentions</h3>
                                    </div>
                                    <div className="flex flex-wrap gap-3 relative z-10">
                                        {report.relatedPersons.map((person, idx) => (
                                            <div key={idx} className="flex items-center gap-3 bg-slate-950 border border-slate-700 hover:border-amber-500/50 pl-2 pr-4 py-2 rounded-full cursor-pointer transition-all hover:scale-105 hover:shadow-[0_0_15px_rgba(245,158,11,0.2)] group">
                                                <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center border border-slate-800 group-hover:border-amber-500">
                                                    <User className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors" />
                                                </div>
                                                <div>
                                                    <span className="text-xs text-slate-200 group-hover:text-white font-bold block">{person}</span>
                                                    <span className="text-[9px] text-slate-500 uppercase tracking-wider">Linked Entity</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Analysis Footer */}
                        {report.riskLevel !== 'CRITICAL' && report.riskLevel !== 'HIGH' && (
                            <div className="mt-8 p-6 bg-emerald-950/10 rounded-lg border border-emerald-900/30">
                                <h4 className="text-xs text-emerald-400 font-bold uppercase mb-2 flex items-center gap-2 tracking-widest">
                                    <Terminal className="w-3 h-3" /> Automated Risk Analysis
                                </h4>
                                <p className="text-sm text-emerald-100/80 leading-relaxed font-mono">
                                    {report.riskAnalysis}
                                </p>
                            </div>
                        )}

                    </div>
                )}
            </div>
        </div>
    );
};

export default AdvancedOSINTConsole;
