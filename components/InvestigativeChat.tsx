
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, CaseData, CriminalProfile } from '../types';
import { sendInvestigativeMessage } from '../services/gemini';
import { MessageSquare, Send, User, Bot, Loader, Shield, Mic, MicOff } from 'lucide-react';

interface InvestigativeChatProps {
  caseData: CaseData;
  profile: CriminalProfile;
}

const InvestigativeChat: React.FC<InvestigativeChatProps> = ({ caseData, profile }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: `I've analyzed the case "${caseData.title}". Based on the psychological profile, I believe we are looking for a ${profile.estimatedDemographics}. I'm ready to discuss the motive, timeline, or cross-reference with global criminal history. Where should we focus?`,
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Init Voice Recognition
  useEffect(() => {
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
          const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
          recognitionRef.current = new SpeechRecognition();
          recognitionRef.current.continuous = false;
          recognitionRef.current.interimResults = false;
          recognitionRef.current.lang = 'en-US';

          recognitionRef.current.onresult = (event: any) => {
              const transcript = event.results[0][0].transcript;
              setInput(transcript);
              setIsListening(false);
              // Auto-submit could be enabled here, but filling input is safer for user review
          };

          recognitionRef.current.onerror = (event: any) => {
              console.error("Speech recognition error", event.error);
              setIsListening(false);
          };

          recognitionRef.current.onend = () => {
              setIsListening(false);
          };
      }
  }, []);

  const toggleListening = () => {
      if (!recognitionRef.current) {
          alert("Voice recognition not supported in this browser.");
          return;
      }
      if (isListening) {
          recognitionRef.current.stop();
          setIsListening(false);
      } else {
          recognitionRef.current.start();
          setIsListening(true);
      }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const apiKey = process.env.API_KEY || ''; 
      if(!apiKey) throw new Error("API Key missing");

      // Structured Request Injection logic
      let structuredInput = input;
      const lowerInput = input.toLowerCase();
      const needsCCTV = lowerInput.includes('cctv') || lowerInput.includes('footage') || lowerInput.includes('camera') || lowerInput.includes('video');
      const needsCDR = lowerInput.includes('phone') || lowerInput.includes('call') || lowerInput.includes('tower') || lowerInput.includes('cdr') || lowerInput.includes('mobile');
      const needsFinance = lowerInput.includes('bank') || lowerInput.includes('money') || lowerInput.includes('finance') || lowerInput.includes('transaction') || lowerInput.includes('upi');
      const needsOSINT = lowerInput.includes('search') || lowerInput.includes('online') || lowerInput.includes('social') || lowerInput.includes('web') || lowerInput.includes('profile');
      const needsForensic = lowerInput.includes('dna') || lowerInput.includes('fingerprint') || lowerInput.includes('blood') || lowerInput.includes('lab') || lowerInput.includes('residue');

      const injections = [];
      if (needsCCTV) injections.push('REQUEST.CCTV(location, timeframe, object_of_interest)');
      if (needsCDR) injections.push('REQUEST.CDR(target_number, duration)');
      if (needsFinance) injections.push('REQUEST.FINANCIAL(account_id, pattern)');
      if (needsOSINT) injections.push('REQUEST.OSINT(keyword, platform)');
      if (needsForensic) injections.push('REQUEST.FORENSICS(evidence_id, test_type)');

      if (injections.length > 0) {
          structuredInput = `${input}\n\n[SYSTEM OVERRIDE]: User intent implies data retrieval. Suggested Module Execution:\n${injections.join('\n')}`;
      }

      const responseText = await sendInvestigativeMessage(
        apiKey,
        messages, 
        structuredInput,
        caseData,
        profile
      );

      const botMsg: ChatMessage = { role: 'model', text: responseText, timestamp: Date.now() };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      const errorMsg: ChatMessage = { role: 'model', text: "Secure connection interrupted. Unable to access database.", timestamp: Date.now() };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col h-[600px] mt-8 transition-colors duration-300">
      {/* Header */}
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between transition-colors duration-300">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-900/50 rounded-lg relative">
             <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse border border-slate-900"></div>
             <Bot className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h2 className="font-mono font-bold text-slate-200 text-lg">LIVE INVESTIGATOR</h2>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <Shield className="w-3 h-3" />
              Connected to Global Criminology DB
            </p>
          </div>
        </div>
        {/* Voice Status Indicator */}
        {isListening && (
            <div className="flex items-center gap-2 text-red-400 animate-pulse bg-red-950/20 px-3 py-1 rounded-full border border-red-900/50">
                <Mic className="w-3 h-3" /> <span className="text-[10px] font-bold uppercase">Recording</span>
            </div>
        )}
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-grow overflow-y-auto p-4 space-y-4 custom-scrollbar bg-gradient-to-b from-slate-900 to-slate-950 transition-colors duration-300"
      >
        {messages.map((msg, idx) => {
          const isUser = msg.role === 'user';
          return (
            <div key={idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] md:max-w-[75%] rounded-2xl p-4 ${
                isUser 
                  ? 'bg-indigo-600 text-white rounded-br-none shadow-[0_0_15px_rgba(79,70,229,0.3)]' 
                  : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'
              }`}>
                {!isUser && (
                   <div className="text-[10px] uppercase tracking-widest text-slate-400 mb-2 font-mono flex items-center gap-2">
                      <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                      MindHunter Agent
                   </div>
                )}
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          );
        })}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-slate-800 rounded-2xl rounded-bl-none p-4 flex items-center gap-3 border border-slate-700">
                <Loader className="w-4 h-4 text-indigo-400 animate-spin" />
                <span className="text-xs text-slate-400 font-mono animate-pulse">Analyzing patterns...</span>
             </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-4 bg-slate-950 border-t border-slate-800 flex gap-3 transition-colors duration-300 items-center">
        <button
            type="button"
            onClick={toggleListening}
            className={`p-3 rounded-lg transition-all ${isListening ? 'bg-red-600 text-white animate-pulse shadow-[0_0_15px_red]' : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'}`}
            title="Voice Command"
        >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about motive, suspect age, or request CCTV/CDR data..."
          className="flex-grow bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm text-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-500 font-mono"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-lg transition-colors shadow-lg"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};

export default InvestigativeChat;
