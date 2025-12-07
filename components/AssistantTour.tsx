
import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, ChevronRight, ChevronLeft, Volume2, VolumeX } from 'lucide-react';

interface TourStep {
  targetId: string;
  title: string;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right' | 'center';
}

const TOUR_STEPS: TourStep[] = [
  {
    targetId: 'header-main',
    title: 'System Interface Initialized',
    content: 'Welcome to AURORA-X. I am your AI tactical assistant. This platform is designed for advanced criminal profiling and threat assessment.',
    position: 'bottom'
  },
  {
    targetId: 'status-indicator',
    title: 'Network Status',
    content: 'This indicator monitors your connection to global intelligence grids. Green indicates a secure, encrypted uplink is active.',
    position: 'bottom'
  },
  {
    targetId: 'daily-feed-panel',
    title: 'Global Intelligence Feed',
    content: 'Here, the system automatically ingests and analyzes emerging criminal patterns from around the world in real-time.',
    position: 'bottom'
  },
  {
    targetId: 'case-intake-form',
    title: 'Case Ingestion',
    content: 'This is your primary workspace. Input case details manually, or use the AI Auto-Extract feature to parse raw police reports and unstructured text.',
    position: 'right'
  },
  {
    targetId: 'osint-console-panel',
    title: 'OSINT Terminal',
    content: 'Once a target is identified, use this console to scan the surface and dark web for digital footprints, leaked credentials, and associates.',
    position: 'top'
  },
  {
    targetId: 'case-history-panel',
    title: 'Mission Archives',
    content: 'Access your previous operations and generated profiles here. The system maintains a local encrypted cache of your work.',
    position: 'top'
  },
  {
    targetId: 'reference-archives-panel',
    title: 'Knowledge Base',
    content: 'Cross-reference your investigation against our library of known offender profiles, terror groups, and agency methodologies.',
    position: 'top'
  }
];

interface AssistantTourProps {
  startTrigger: boolean;
  onClose: () => void;
}

const AssistantTour: React.FC<AssistantTourProps> = ({ startTrigger, onClose }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [highlightStyle, setHighlightStyle] = useState<React.CSSProperties>({});
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Start Tour
  useEffect(() => {
    if (startTrigger) {
      setIsActive(true);
      setCurrentStepIndex(0);
      processStep(0);
    }
  }, [startTrigger]);

  // Handle Step Changes
  const processStep = (index: number) => {
    // Check bounds
    if (index >= TOUR_STEPS.length) {
      endTour();
      return;
    }
    if (index < 0) return;

    const step = TOUR_STEPS[index];
    const element = document.getElementById(step.targetId);

    // Skip if element not visible in DOM or has 0 dimensions (hidden on mobile)
    if (!element || element.offsetParent === null) {
        // Recursively find next valid step
        const nextIndex = index + 1;
        if (nextIndex < TOUR_STEPS.length) {
            // Need to update state to match the recursion logic flow
            setCurrentStepIndex(nextIndex);
            setTimeout(() => processStep(nextIndex), 0); // Short timeout to break call stack
        } else {
            endTour();
        }
        return;
    }

    // Scroll to element
    element.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });

    // Calculate Positions after a slight delay to allow scroll to finish
    setTimeout(() => {
        const rect = element.getBoundingClientRect();
        setHighlightStyle({
            top: rect.top + window.scrollY,
            left: rect.left + window.scrollX,
            width: rect.width,
            height: rect.height,
        });
        speak(step.content);
    }, 500);
  };

  useEffect(() => {
      // Trigger process step whenever index changes if active
      if (isActive && currentStepIndex >= 0 && currentStepIndex < TOUR_STEPS.length) {
          // We rely on processStep calling itself for skips, or manual calls from handlers
          // But to ensure sync with state updates:
          const step = TOUR_STEPS[currentStepIndex];
          const element = document.getElementById(step.targetId);
          if (element && element.offsetParent !== null) {
             processStep(currentStepIndex);
          }
      }
  }, [currentStepIndex, isActive]); // Depend on index

  const speak = (text: string) => {
      if (isMuted) return;
      
      window.speechSynthesis.cancel(); // Stop previous
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.1; // Slightly faster for tech feel
      utterance.pitch = 1.0;
      
      // Try to find a good voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => v.name.includes('Google US English') || v.name.includes('Samantha'));
      if (preferredVoice) utterance.voice = preferredVoice;

      speechRef.current = utterance;
      window.speechSynthesis.speak(utterance);
  };

  const handleNext = () => {
      window.speechSynthesis.cancel();
      setCurrentStepIndex(prev => prev + 1);
  };

  const handlePrev = () => {
      window.speechSynthesis.cancel();
      setCurrentStepIndex(prev => prev - 1);
  };

  const endTour = () => {
      window.speechSynthesis.cancel();
      setIsActive(false);
      onClose();
  };

  const toggleMute = () => {
      setIsMuted(!isMuted);
      if (!isMuted) window.speechSynthesis.cancel();
  };

  if (!isActive) return null;

  const currentStep = TOUR_STEPS[currentStepIndex];

  // Calculate HUD Style based on device
  const getHudStyle = (): React.CSSProperties => {
      const isMobile = windowSize.width < 768;

      if (isMobile) {
          // Mobile: Fixed bottom sheet
          return {
              position: 'fixed',
              bottom: '20px',
              left: '16px',
              right: '16px',
              width: 'auto',
              maxWidth: '100%',
              zIndex: 10000,
          };
      } else {
          // Desktop: Float near highlight
          if (!highlightStyle.top) return { display: 'none' }; // Not calculated yet

          const boxHeight = 250; // Approx max height
          const boxWidth = 400;
          
          let top = (highlightStyle.top as number) + (highlightStyle.height as number) + 20;
          // Check bottom edge
          if (top + boxHeight > window.scrollY + windowSize.height) {
              top = (highlightStyle.top as number) - boxHeight - 20;
          }

          let left = (highlightStyle.left as number) + (highlightStyle.width as number) / 2 - (boxWidth / 2);
          // Clamp Horizontal
          left = Math.max(20, left);
          left = Math.min(windowSize.width - boxWidth - 20, left);

          return {
              position: 'absolute',
              top: top,
              left: left,
              width: `${boxWidth}px`,
              zIndex: 10000,
          };
      }
  };

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden">
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 transition-opacity duration-500"></div>

      {/* Highlight Box */}
      <div 
        className="absolute border-2 border-cyan-500 rounded-lg shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all duration-500 ease-in-out pointer-events-none"
        style={{
            ...highlightStyle,
            transition: 'all 0.5s ease-in-out'
        }}
      >
          {/* Decorative Corners */}
          <div className="absolute -top-1 -left-1 w-4 h-4 border-t-4 border-l-4 border-cyan-400"></div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-4 border-r-4 border-cyan-400"></div>
      </div>

      {/* Assistant HUD */}
      <div 
        className="pointer-events-auto transition-all duration-500"
        style={getHudStyle()}
      >
          <div className="bg-slate-900/90 backdrop-blur-xl border border-cyan-500/50 rounded-xl p-6 shadow-2xl relative overflow-hidden group">
              {/* Scanline BG */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none"></div>
              
              <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                          <div className="p-2 bg-cyan-950/50 rounded-full border border-cyan-500 animate-pulse">
                              <Bot className="w-6 h-6 text-cyan-400" />
                          </div>
                          <div>
                              <h3 className="text-sm font-bold text-white font-mono uppercase tracking-widest">{currentStep?.title || "System"}</h3>
                              <p className="text-[10px] text-cyan-400 font-mono">ASSISTANT_MODE_ACTIVE</p>
                          </div>
                      </div>
                      <div className="flex gap-2">
                          <button onClick={toggleMute} className="text-slate-400 hover:text-white p-1">
                              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                          </button>
                          <button onClick={endTour} className="text-slate-400 hover:text-red-400 p-1">
                              <X className="w-4 h-4" />
                          </button>
                      </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed font-mono mb-6 min-h-[60px]">
                      {currentStep?.content}
                  </p>

                  <div className="flex justify-between items-center border-t border-slate-800 pt-4">
                      <span className="text-[10px] text-slate-500 font-mono">
                          STEP {currentStepIndex + 1} / {TOUR_STEPS.length}
                      </span>
                      <div className="flex gap-2">
                          <button 
                            onClick={handlePrev} 
                            disabled={currentStepIndex === 0}
                            className="p-2 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white transition-colors"
                          >
                              <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={handleNext}
                            className="px-4 py-2 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                          >
                              {currentStepIndex === TOUR_STEPS.length - 1 ? 'Finish' : 'Next'} <ChevronRight className="w-3 h-3" />
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      </div>

    </div>
  );
};

export default AssistantTour;
