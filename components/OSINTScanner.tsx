
import React, { useState } from 'react';
import { performOSINTScan } from '../services/gemini';
import { OSINTResult } from '../types';
import { Globe, Search, Lock, AlertTriangle, ExternalLink, RefreshCw, UserCheck, Shield } from 'lucide-react';

interface OSINTScannerProps {
  initialQuery?: string;
  onResultsFound: (results: OSINTResult[]) => void;
}

const OSINTScanner: React.FC<OSINTScannerProps> = ({ initialQuery = '', onResultsFound }) => {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<OSINTResult[]>([]);
  const [scanning, setScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);

  const handleScan = async () => {
    if (!query.trim()) return;
    setScanning(true);
    setScanComplete(false);
    setResults([]);

    try {
        const apiKey = process.env.API_KEY || '';
        const data = await performOSINTScan(apiKey, query);
        setResults(data);
        onResultsFound(data);
        setScanComplete(true);
    } catch (e) {
        console.error("Scanner Error", e);
    } finally {
        setScanning(false);
    }
  };

  const getScoreColor = (score: number) => {
      if (score > 80) return 'text-red-500';
      if (score > 50) return 'text-amber-500';
      return 'text-emerald-500';
  };

  const getCategoryIcon = (cat: string) => {
      if (cat.includes('Dark Web')) return <Lock className="w-3 h-3 text-red-400" />;
      if (cat.includes('Social')) return <UserCheck className="w-3 h-3 text-blue-400" />;
      if (cat.includes('News')) return <Globe className="w-3 h-3 text-indigo-400" />;
      return <Search className="w-3 h-3 text-slate-400" />;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg mt-6">
      <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-2 text-cyan-400">
              <Globe className="w-4 h-4" />
              <h3 className="text-xs font-mono font-bold uppercase tracking-widest">OSINT Digital Footprint Scanner</h3>
          </div>
          <span className="text-[9px] bg-cyan-950/30 text-cyan-500 px-2 py-0.5 rounded border border-cyan-900">
              PUBLIC DOMAIN + DEEP WEB
          </span>
      </div>

      <div className="p-6">
          <div className="flex gap-2 mb-6">
              <div className="relative flex-grow">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="w-4 h-4 text-slate-500" />
                  </div>
                  <input 
                      type="text" 
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-3 text-sm font-mono text-slate-200 focus:border-cyan-500 outline-none"
                      placeholder="Enter Suspect Name, Alias, Handle, or Email..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      disabled={scanning}
                  />
              </div>
              <button 
                  onClick={handleScan}
                  disabled={scanning || !query}
                  className="bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white px-6 rounded-lg font-bold uppercase text-xs tracking-wider flex items-center gap-2"
              >
                  {scanning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
                  {scanning ? 'Scanning Grid...' : 'Initiate Scan'}
              </button>
          </div>

          {scanning && (
              <div className="space-y-2 mb-4">
                  <div className="h-1 w-full bg-slate-800 rounded overflow-hidden">
                      <div className="h-full bg-cyan-500 animate-progress-indeterminate"></div>
                  </div>
                  <p className="text-[10px] text-cyan-400 font-mono text-center animate-pulse">
                      CROSS-REFERENCING SOCIAL GRAPHS & NEWS ARCHIVES...
                  </p>
              </div>
          )}

          {scanComplete && results.length === 0 && (
              <div className="text-center py-8 border border-dashed border-slate-800 rounded">
                  <p className="text-slate-500 text-sm">No significant digital footprint found in public indexes.</p>
              </div>
          )}

          {results.length > 0 && (
              <div className="grid gap-3">
                  {results.map((res, idx) => (
                      <div key={idx} className="bg-slate-950 p-4 rounded border border-slate-800 hover:border-cyan-500/30 transition-all group">
                          <div className="flex justify-between items-start mb-2">
                              <div className="flex items-center gap-2">
                                  <div className="p-1.5 bg-slate-900 rounded border border-slate-800">
                                      {getCategoryIcon(res.category)}
                                  </div>
                                  <div>
                                      <span className="text-[10px] font-bold text-slate-500 uppercase block">{res.category}</span>
                                      <h4 className="text-sm font-bold text-slate-200">{res.source}</h4>
                                  </div>
                              </div>
                              <div className="text-right">
                                  <span className={`text-lg font-mono font-bold ${getScoreColor(res.relevanceScore)}`}>
                                      {res.relevanceScore}%
                                  </span>
                                  <span className="text-[9px] text-slate-600 block uppercase">Relevance</span>
                              </div>
                          </div>
                          
                          <p className="text-xs text-slate-400 mb-3 font-mono bg-slate-900 p-2 rounded">
                              "{res.snippet}"
                          </p>

                          <div className="flex justify-between items-end border-t border-slate-900 pt-2">
                              <div className="max-w-[80%]">
                                  <span className="text-[9px] text-cyan-500 font-bold uppercase flex items-center gap-1 mb-1">
                                      <AlertTriangle className="w-3 h-3" /> Behavioral Implication
                                  </span>
                                  <p className="text-xs text-slate-300 leading-snug">
                                      {res.behavioralImplication}
                                  </p>
                              </div>
                              {res.url && (
                                  <a 
                                      href={res.url} 
                                      target="_blank" 
                                      rel="noreferrer" 
                                      className="text-[10px] text-slate-500 hover:text-cyan-400 flex items-center gap-1 uppercase font-bold"
                                  >
                                      Source <ExternalLink className="w-3 h-3" />
                                  </a>
                              )}
                          </div>
                      </div>
                  ))}
              </div>
          )}
      </div>
    </div>
  );
};

export default OSINTScanner;
