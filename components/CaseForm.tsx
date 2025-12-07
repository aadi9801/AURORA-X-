
import React, { useState, useRef } from 'react';
import { CaseData, SuspectInput, IngestionSource, NewsItem } from '../types';
import { parseRawCaseDescription, fetchBreakingCrimeNews } from '../services/gemini';
import { FolderOpen, PlayCircle, MapPin, Users, Plus, X, FileText, Video, Globe, Upload, Sparkles, Wand2, Radio, FilePlus, ChevronRight, RefreshCw, AlertOctagon, Image as ImageIcon } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface CaseFormProps {
  onSubmit: (data: CaseData) => void;
  isLoading: boolean;
}

const CaseForm: React.FC<CaseFormProps> = ({ onSubmit, isLoading }) => {
  const [data, setData] = useState<CaseData>({
    title: '',
    location: '',
    ingestionSources: [],
    suspects: [],
    dynamicDatabase: ''
  });

  const [clearanceLevel, setClearanceLevel] = useState('TOP SECRET');
  const [priority, setPriority] = useState('CRITICAL');

  const [newSuspect, setNewSuspect] = useState<SuspectInput>({ name: '', description: '' });
  const [showSuspectInput, setShowSuspectInput] = useState(false);
  
  const [newSource, setNewSource] = useState<{type: IngestionSource['type'], content: string}>({
      type: 'Police Report',
      content: ''
  });
  const [showSourceInput, setShowSourceInput] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Smart Import State
  const [showSmartInput, setShowSmartInput] = useState(false);
  const [rawText, setRawText] = useState('');
  const [isParsing, setIsParsing] = useState(false);

  // Breaking News State
  const [isScanningNews, setIsScanningNews] = useState(false);
  const [newsFeed, setNewsFeed] = useState<NewsItem[]>([]);

  const handleChange = (field: keyof CaseData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const addSource = () => {
      if (!newSource.content.trim()) return;
      const source: IngestionSource = {
          id: Math.random().toString(36).substr(2, 9),
          type: newSource.type,
          content: newSource.content,
          timestamp: new Date().toISOString()
      };
      setData(prev => ({...prev, ingestionSources: [...prev.ingestionSources, source]}));
      setNewSource({ type: 'Police Report', content: '' });
      setShowSourceInput(false);
  };

  const removeSource = (id: string) => {
      setData(prev => ({...prev, ingestionSources: prev.ingestionSources.filter(s => s.id !== id)}));
  };

  const addSuspect = () => {
    if (newSuspect.name && newSuspect.description) {
      setData(prev => ({ ...prev, suspects: [...(prev.suspects || []), newSuspect] }));
      setNewSuspect({ name: '', description: '' });
      setShowSuspectInput(false);
    }
  };

  const removeSuspect = (index: number) => {
    setData(prev => ({ 
        ...prev, 
        suspects: (prev.suspects || []).filter((_, i) => i !== index) 
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(data);
  };

  // Handle Image Upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onloadend = () => {
          const base64String = reader.result as string;
          const source: IngestionSource = {
              id: Math.random().toString(36).substr(2, 9),
              type: 'Image',
              content: file.name, // Use filename as description initially
              base64Data: base64String,
              mimeType: file.type,
              timestamp: new Date().toISOString()
          };
          setData(prev => ({...prev, ingestionSources: [...prev.ingestionSources, source]}));
      };
      reader.readAsDataURL(file);
      // Reset input
      if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleScanNews = async () => {
      setIsScanningNews(true);
      try {
          const apiKey = process.env.API_KEY || '';
          if (!apiKey) throw new Error("No API Key");
          const ai = new GoogleGenAI({ apiKey });
          
          const news = await fetchBreakingCrimeNews(ai);
          setNewsFeed(news);
          
          const newsString = news.map(n => `[NEWS: ${n.source} | ${n.timestamp}] ${n.title}`).join('\n');
          setData(prev => ({ ...prev, dynamicDatabase: newsString }));
      } catch (e) {
          console.error("News Scan Failed", e);
      } finally {
          setIsScanningNews(false);
      }
  };

  const handleSmartParse = async () => {
      if(!rawText.trim()) return;
      setIsParsing(true);
      try {
         const result = await parseRawCaseDescription(rawText);
         setData(prev => ({
             ...prev,
             title: result.title || prev.title,
             location: result.location || prev.location,
             description: result.summary || prev.description,
             suspects: [...prev.suspects, ...(result.suspects || [])],
             ingestionSources: [
                 ...prev.ingestionSources,
                 {
                     id: Math.random().toString(36).substr(2, 9),
                     type: 'OSINT',
                     content: rawText,
                     timestamp: new Date().toISOString()
                 }
             ]
         }));
         setShowSmartInput(false);
         setRawText('');
      } catch(e) {
         console.error(e);
      } finally {
         setIsParsing(false);
      }
  };

  const loadDemoCase = () => {
    setData({
      title: "Operation: Red Horizon",
      location: "Sector 7, Industrial District",
      ingestionSources: [
          {
              id: 'demo-1',
              type: 'Police Report',
              content: 'Officer J. Doe (Badge 492): Arrived at 22:00. Found signs of forced entry at warehouse. Specific knot tied on door handle (bowline). Matches MO of "Silent Night" case.',
              timestamp: new Date().toISOString()
          },
          {
              id: 'demo-2',
              type: 'CCTV Log',
              content: 'Camera 4B: Captured hooded figure, approx 6ft, limping on left leg. Vehicle observed: Dark Sedan, partial plate "XY-99".',
              timestamp: new Date().toISOString()
          }
      ],
      suspects: [
        { name: "Arthur V.", description: "Ex-Navy, history of stalking, works in logistics nearby." }
      ],
      dynamicDatabase: ''
    });
  };

  return (
    <form id="case-form-content" onSubmit={handleSubmit} className="glass-panel rounded-xl shadow-2xl relative overflow-hidden transition-all duration-500">
      
      {/* Header Bar */}
      <div className="bg-slate-900/80 border-b border-slate-700/50 p-5 flex flex-col sm:flex-row justify-between items-center relative z-10 gap-3">
          <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-500/10 rounded-lg border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                  <FolderOpen className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                  <h2 className="font-mono font-bold text-white text-lg tracking-tight text-glow">FIELD INTAKE TERMINAL</h2>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono mt-1">Secure Uplink: Active</p>
              </div>
          </div>
          <div className="flex gap-3 items-center">
               <button 
                  type="button" 
                  onClick={() => setShowSmartInput(!showSmartInput)}
                  className="group relative px-4 py-2 bg-emerald-950/20 border border-emerald-900/50 hover:border-emerald-500/50 rounded transition-all hover:bg-emerald-900/20"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                      <Sparkles className="w-3 h-3 group-hover:animate-pulse" />
                      AI AUTO-EXTRACT
                  </div>
                </button>
                <button 
                  type="button" 
                  onClick={loadDemoCase}
                  className="text-[10px] text-slate-500 hover:text-indigo-400 font-mono underline decoration-dotted uppercase tracking-wider"
                >
                  [LOAD_SIM_DATA]
                </button>
          </div>
      </div>

      <div className="p-6 relative z-10 space-y-8">
          
          {/* Section 0: Global Crime Wire */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
               <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3 text-red-500">
                        <div className="relative">
                            <Radio className={`w-5 h-5 ${isScanningNews ? 'animate-pulse' : ''}`} />
                            {isScanningNews && <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>}
                        </div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.2em] font-mono">Global Crime Wire (Real-Time DB)</h3>
                    </div>
                    <button 
                        type="button" 
                        onClick={handleScanNews}
                        disabled={isScanningNews}
                        className="text-[10px] bg-red-950/20 border border-red-900/50 text-red-400 px-4 py-2 rounded hover:bg-red-900/40 uppercase font-bold flex items-center gap-2 transition-all"
                    >
                        {isScanningNews ? 'Scanning Frequencies...' : 'Scan Active Bands'}
                        {isScanningNews && <RefreshCw className="w-3 h-3 animate-spin" />}
                    </button>
               </div>
               
               {newsFeed.length > 0 ? (
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-48 overflow-y-auto custom-scrollbar">
                       {newsFeed.map((news, i) => (
                           <div key={i} className="bg-slate-950/80 p-3 rounded border border-slate-800 flex items-start gap-3 hover:border-red-900/50 transition-colors">
                               <AlertOctagon className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                               <div>
                                   <p className="text-xs text-slate-200 font-bold leading-snug">{news.title}</p>
                                   <div className="flex items-center gap-2 mt-1">
                                       <span className="text-[9px] bg-slate-900 text-slate-500 px-1.5 py-0.5 rounded border border-slate-800 font-mono">{news.source}</span>
                                       <span className="text-[9px] text-slate-600 font-mono">{new Date(news.timestamp).toLocaleDateString()}</span>
                                   </div>
                               </div>
                           </div>
                       ))}
                   </div>
               ) : (
                   <div className="text-center py-6 border-2 border-dashed border-slate-800 rounded-lg">
                       <p className="text-[10px] text-slate-600 font-mono italic">
                           {isScanningNews ? 'Establishing uplink to global news servers...' : 'No active real-time data injected. Initiate Scan to sync.'}
                       </p>
                   </div>
               )}
          </div>

          {/* Section 1: Mission Parameters */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-1 space-y-5">
                   <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-2 mb-2 flex items-center gap-2">
                       <Radio className="w-3 h-3" /> Parameters
                   </h3>
                   <div>
                       <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Clearance Level</label>
                       <select 
                          value={clearanceLevel} 
                          onChange={(e) => setClearanceLevel(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 text-xs font-mono font-bold text-red-400 focus:border-red-500 outline-none transition-all focus:shadow-[0_0_10px_rgba(239,68,68,0.2)]"
                       >
                           <option>TOP SECRET</option>
                           <option>SECRET</option>
                           <option>CONFIDENTIAL</option>
                       </select>
                   </div>
                   <div>
                       <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Priority</label>
                       <select 
                          value={priority} 
                          onChange={(e) => setPriority(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 rounded p-2.5 text-xs font-mono font-bold text-amber-400 focus:border-amber-500 outline-none transition-all focus:shadow-[0_0_10px_rgba(245,158,11,0.2)]"
                       >
                           <option>CRITICAL</option>
                           <option>HIGH</option>
                           <option>ROUTINE</option>
                       </select>
                   </div>
              </div>

              <div className="lg:col-span-3 space-y-5">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-2 mb-2">Case Metadata</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="relative group">
                          <label className="text-[10px] text-indigo-400 uppercase font-bold absolute -top-2 left-3 bg-slate-900 px-1 z-10">Operation Name</label>
                          <input 
                            type="text" 
                            className="w-full bg-slate-950/50 border border-slate-700 rounded-lg p-3.5 text-slate-200 focus:border-indigo-500 outline-none transition-all font-mono text-sm placeholder:text-slate-700 focus:shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                            placeholder="e.g. OPERATION NIGHTSHADE"
                            value={data.title}
                            onChange={(e) => handleChange('title', e.target.value)}
                            required
                            disabled={isLoading}
                          />
                      </div>
                      <div className="relative group">
                          <label className="text-[10px] text-indigo-400 uppercase font-bold absolute -top-2 left-3 bg-slate-900 px-1 z-10">Geo-Location</label>
                          <div className="relative">
                              <MapPin className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5 group-focus-within:text-indigo-400 transition-colors" />
                              <input 
                                  type="text" 
                                  className="w-full bg-slate-950/50 border border-slate-700 rounded-lg p-3.5 pl-10 text-slate-200 focus:border-indigo-500 outline-none transition-all font-mono text-sm placeholder:text-slate-700 focus:shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                                  placeholder="Sector, City, or Coordinates"
                                  value={data.location}
                                  onChange={(e) => handleChange('location', e.target.value)}
                                  disabled={isLoading}
                              />
                          </div>
                      </div>
                  </div>
              </div>
          </div>

          {/* Section 2: Evidence Ingestion (Smart Input) */}
          {showSmartInput && (
            <div className="bg-emerald-950/10 border border-emerald-900/50 rounded-xl p-5 animate-fade-in relative overflow-hidden backdrop-blur-sm">
                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500 shadow-[0_0_10px_#10b981]"></div>
                <div className="flex items-center gap-2 mb-3 text-emerald-400">
                    <Wand2 className="w-4 h-4" />
                    <h3 className="text-xs font-bold uppercase tracking-widest">Rapid Intelligence Extraction</h3>
                </div>
                <p className="text-[10px] text-slate-400 mb-3 max-w-2xl font-mono">
                    Paste raw, unstructured field reports below. The neural engine will automatically parse entities, timestamps, locations, and suspect descriptions.
                </p>
                <textarea 
                    className="w-full bg-slate-950/80 border border-slate-700 rounded-lg p-4 text-sm text-slate-200 outline-none h-32 font-mono mb-3 focus:border-emerald-500/50 transition-colors custom-scrollbar"
                    placeholder="[PASTE RAW INTELLIGENCE FEED HERE]"
                    value={rawText}
                    onChange={(e) => setRawText(e.target.value)}
                    disabled={isParsing}
                />
                <div className="flex justify-end gap-3">
                    <button 
                        type="button" 
                        onClick={() => setShowSmartInput(false)}
                        className="text-slate-500 hover:text-white text-xs px-4 py-2 uppercase font-bold transition-colors"
                    >
                        Abort
                    </button>
                    <button 
                        type="button" 
                        onClick={handleSmartParse}
                        disabled={isParsing || !rawText.trim()}
                        className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs px-5 py-2.5 rounded-lg font-bold uppercase flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all"
                    >
                        {isParsing ? 'Processing Stream...' : 'Execute Extraction'}
                        {isParsing && <Sparkles className="w-3 h-3 animate-spin" />}
                    </button>
                </div>
            </div>
          )}

          {/* Section 3: Evidence Drop Zone */}
          <div className="bg-slate-900/30 border-2 border-dashed border-slate-700 rounded-xl p-6 relative hover:border-slate-600 transition-colors">
              <div className="flex justify-between items-center mb-4">
                   <div className="flex items-center gap-2 text-indigo-400">
                       <Upload className="w-4 h-4" />
                       <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Multimodal Evidence Feed Ingestion</h3>
                   </div>
                   <div className="flex gap-2">
                        {/* Image Upload Trigger */}
                        <input 
                            type="file" 
                            accept="image/*" 
                            ref={fileInputRef} 
                            onChange={handleImageUpload} 
                            className="hidden" 
                        />
                        <button 
                            type="button" 
                            onClick={() => fileInputRef.current?.click()} 
                            className="text-xs flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-lg font-bold uppercase transition-all border border-slate-600"
                        >
                            <ImageIcon className="w-3 h-3" /> Upload Visual
                        </button>
                        <button 
                            type="button" 
                            onClick={() => setShowSourceInput(true)} 
                            className="text-xs flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-bold uppercase transition-all shadow-[0_0_15px_rgba(79,70,229,0.3)]"
                        >
                            <FilePlus className="w-3 h-3" /> Add Text Record
                        </button>
                   </div>
              </div>

              <div className="space-y-3 min-h-[50px]">
                  {data.ingestionSources.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-8 text-slate-600">
                          <p className="text-xs italic mb-1">No intelligence sources linked.</p>
                          <p className="text-[10px] font-mono opacity-50">Drag files or use 'Add File' to populate feed.</p>
                      </div>
                  ) : (
                      <div className="grid grid-cols-1 gap-2">
                          {data.ingestionSources.map((s) => (
                              <div key={s.id} className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex gap-4 hover:border-indigo-500/30 transition-all group items-start">
                                  <div className="mt-1 p-2 bg-slate-900 rounded border border-slate-800 shrink-0">
                                      {s.type === 'CCTV Log' ? <Video className="w-4 h-4 text-amber-500" /> : 
                                      s.type === 'OSINT' ? <Globe className="w-4 h-4 text-cyan-500" /> : 
                                      s.type === 'Image' ? <ImageIcon className="w-4 h-4 text-pink-500" /> :
                                      <FileText className="w-4 h-4 text-indigo-500" />}
                                  </div>
                                  <div className="flex-grow min-w-0">
                                      <div className="flex justify-between items-center mb-1">
                                          <span className="text-xs font-bold text-slate-200 uppercase tracking-wide">{s.type}</span>
                                          <span className="text-[10px] text-slate-600 font-mono">{new Date(s.timestamp).toLocaleTimeString()}</span>
                                      </div>
                                      
                                      {/* Image Preview */}
                                      {s.base64Data ? (
                                          <div className="mt-2">
                                              <p className="text-xs text-slate-400 font-mono mb-2">{s.content}</p>
                                              <img src={s.base64Data} alt="Evidence" className="h-16 rounded border border-slate-700 opacity-80 hover:opacity-100 transition-opacity" />
                                          </div>
                                      ) : (
                                          <p className="text-xs text-slate-400 line-clamp-2 font-mono leading-relaxed truncate">{s.content}</p>
                                      )}
                                  </div>
                                  <button type="button" onClick={() => removeSource(s.id)} className="text-slate-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity px-2">
                                      <X className="w-4 h-4" />
                                  </button>
                              </div>
                          ))}
                      </div>
                  )}
              </div>

              {/* Add Source Modal (Inline) */}
              {showSourceInput && (
                  <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 z-20 rounded-xl animate-fade-in">
                      <div className="w-full max-w-lg bg-slate-900 border border-slate-700 p-6 rounded-xl shadow-2xl">
                          <h4 className="text-xs font-bold text-white uppercase mb-4 flex items-center gap-2 pb-2 border-b border-slate-800">
                              <Plus className="w-3 h-3" /> New Intelligence Record
                          </h4>
                          <div className="space-y-4">
                              <select 
                                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-xs text-slate-200 outline-none focus:border-indigo-500 font-bold"
                                  value={newSource.type}
                                  onChange={(e) => setNewSource({...newSource, type: e.target.value as any})}
                              >
                                  <option>Police Report</option>
                                  <option>Witness Statement</option>
                                  <option>CCTV Log</option>
                                  <option>OSINT</option>
                                  <option>Forensic Report</option>
                              </select>
                              <textarea 
                                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-4 text-sm text-slate-200 outline-none h-40 font-mono focus:border-indigo-500 custom-scrollbar placeholder:text-slate-600"
                                  placeholder="Input raw content here. Be as descriptive as possible..."
                                  value={newSource.content}
                                  onChange={(e) => setNewSource({...newSource, content: e.target.value})}
                              />
                              <div className="flex gap-3 pt-2">
                                  <button 
                                      type="button" 
                                      onClick={addSource}
                                      className="flex-grow bg-indigo-600 hover:bg-indigo-500 text-white text-xs py-3 rounded-lg font-bold uppercase tracking-wider"
                                  >
                                      Ingest Data
                                  </button>
                                  <button 
                                      type="button" 
                                      onClick={() => setShowSourceInput(false)}
                                      className="flex-grow bg-slate-800 hover:bg-slate-700 text-slate-400 text-xs py-3 rounded-lg font-bold uppercase tracking-wider"
                                  >
                                      Cancel
                                  </button>
                              </div>
                          </div>
                      </div>
                  </div>
              )}
          </div>

           {/* Section 4: Persons of Interest */}
           <div className="bg-slate-900/30 border border-slate-800 rounded-xl p-6 hover:border-amber-500/20 transition-colors">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2 text-amber-500">
                       <Users className="w-4 h-4" />
                       <h3 className="text-xs font-bold uppercase tracking-widest">Persons of Interest (POI)</h3>
                   </div>
                   {!showSuspectInput && (
                       <button 
                          type="button" 
                          onClick={() => setShowSuspectInput(true)} 
                          className="text-xs flex items-center gap-1 text-slate-400 hover:text-amber-400 border border-slate-700 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 transition-all"
                       >
                           <Plus className="w-3 h-3" /> Add Subject
                       </button>
                   )}
                </div>

                <div className="space-y-3">
                    {data.suspects?.map((s, i) => (
                        <div key={i} className="flex justify-between items-center bg-slate-950 p-4 rounded-lg border border-slate-800 hover:border-amber-900/50 transition-all">
                            <div>
                                <span className="text-sm font-bold text-slate-200 block mb-1">{s.name}</span>
                                <span className="text-xs text-slate-500 truncate max-w-[400px] block font-mono">{s.description}</span>
                            </div>
                            <button type="button" onClick={() => removeSuspect(i)} className="text-slate-600 hover:text-red-500 p-2">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                    {(data.suspects?.length ?? 0) === 0 && !showSuspectInput && (
                         <p className="text-xs text-slate-600 italic text-center py-2">No suspects identified in current scope.</p>
                    )}
                </div>

                {showSuspectInput && (
                    <div className="mt-4 p-5 bg-slate-950 rounded-xl border border-slate-800 animate-fade-in shadow-xl">
                        <input 
                            type="text" 
                            placeholder="Subject Name / Alias" 
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm text-slate-200 mb-3 focus:border-amber-500 outline-none transition-all"
                            value={newSuspect.name}
                            onChange={(e) => setNewSuspect({...newSuspect, name: e.target.value})}
                        />
                        <textarea 
                            placeholder="Reason for suspicion, relationship to victim, or observed behavior..." 
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm text-slate-200 h-24 mb-4 focus:border-amber-500 outline-none transition-all"
                            value={newSuspect.description}
                            onChange={(e) => setNewSuspect({...newSuspect, description: e.target.value})}
                        />
                        <div className="flex gap-3">
                            <button 
                                type="button" 
                                onClick={addSuspect} 
                                className="bg-amber-700 text-white text-xs px-4 py-2.5 rounded-lg hover:bg-amber-600 font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(245,158,11,0.3)] transition-all"
                            >
                                Confirm Subject
                            </button>
                            <button 
                                type="button" 
                                onClick={() => setShowSuspectInput(false)} 
                                className="text-slate-400 text-xs px-4 py-2.5 hover:text-white"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
           </div>

          {/* Submit Action */}
          <div className="pt-4">
            <button 
              type="submit" 
              disabled={isLoading}
              className={`w-full py-5 rounded-xl font-bold tracking-[0.2em] uppercase transition-all flex items-center justify-center gap-3 relative overflow-hidden group
                ${isLoading 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_30px_rgba(79,70,229,0.4)] border border-indigo-400/50 hover:scale-[1.01]'
                }`}
            >
              {isLoading ? (
                <>
                  <Sparkles className="w-5 h-5 animate-spin" />
                  INITIALIZING NEURAL LINK...
                </>
              ) : (
                <>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  <PlayCircle className="w-5 h-5" />
                  INITIATE PROFILE GENERATION
                  <ChevronRight className="w-5 h-5 opacity-50 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>

      </div>
    </form>
  );
};

export default CaseForm;
