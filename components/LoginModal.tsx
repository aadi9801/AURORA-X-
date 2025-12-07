
import React, { useState, useEffect } from 'react';
import { UserRole, UserProfile } from '../types';
import { ShieldCheck, Fingerprint, Eye, Lock, Activity, Key, AlertTriangle, Terminal, Save } from 'lucide-react';

interface LoginModalProps {
  onLogin: (user: UserProfile) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [sessionConflict, setSessionConflict] = useState(false);
  
  // New state to track if we are registering a new password
  const [isRegistering, setIsRegistering] = useState(false);

  useEffect(() => {
      // Check for existing active session on mount (Auto-Login)
      const existingSession = localStorage.getItem('aurora_active_session');
      if (existingSession) {
          try {
              const session: UserProfile = JSON.parse(existingSession);
              // Session validity check (e.g., 24 hours)
              if (Date.now() - session.sessionStart < 86400000) {
                  onLogin(session);
              } else {
                  // Expired
                  localStorage.removeItem('aurora_active_session');
              }
          } catch (e) {
              localStorage.removeItem('aurora_active_session');
          }
      }
  }, [onLogin]);

  const handleRoleSelect = (role: UserRole) => {
      setSelectedRole(role);
      setError(null);
      setPassword('');
      setSessionConflict(false);

      // Check if a password has ever been set for this role on this device
      const storedPassword = localStorage.getItem(`aurora_auth_${role}`);
      if (!storedPassword) {
          setIsRegistering(true);
      } else {
          setIsRegistering(false);
      }
  };

  const handleLoginAttempt = () => {
    if (!selectedRole) return;
    if (!password.trim()) {
        setError("ACCESS CODE CANNOT BE EMPTY.");
        return;
    }

    setIsAuthenticating(true);
    setError(null);

    // Simulate Network/Processing Delay
    setTimeout(() => {
        // --- REGISTRATION FLOW ---
        if (isRegistering) {
            // Save the new password
            localStorage.setItem(`aurora_auth_${selectedRole}`, password);
            completeLogin(selectedRole);
            return;
        }

        // --- LOGIN FLOW ---
        const storedPassword = localStorage.getItem(`aurora_auth_${selectedRole}`);

        // 1. Password Check
        if (password !== storedPassword) {
            setError("INVALID ACCESS CODE. AUTHORIZATION FAILED.");
            setIsAuthenticating(false);
            return;
        }

        // 2. Session Concurrency Check
        const activeSession = localStorage.getItem(`session_lock_${selectedRole}`);
        
        // If a session lock exists and it's not ours (we are logging in fresh), flag it.
        if (activeSession && !sessionConflict) {
            setSessionConflict(true);
            setError("CONCURRENT SESSION DETECTED. IDENTITY ALREADY ACTIVE ON GRID.");
            setIsAuthenticating(false);
            return;
        }

        // 3. Success / Force Override
        completeLogin(selectedRole);

    }, 1500);
  };

  const completeLogin = (role: UserRole) => {
      const sessionToken = Math.random().toString(36).substr(2) + Date.now().toString(36);
      
      // Set Session Lock
      localStorage.setItem(`session_lock_${role}`, sessionToken);
      
      const profile: UserProfile = {
          id: Math.random().toString(36).substr(2, 9),
          name: role === 'COMMANDER' ? 'DIRECTOR ADAMA' : role === 'ANALYST' ? 'AGENT STARLING' : 'GUEST OBSERVER',
          role: role,
          clearanceLevel: role === 'COMMANDER' ? 5 : role === 'ANALYST' ? 3 : 1,
          sessionStart: Date.now()
      };
      
      // Persist Session for Auto-Login
      localStorage.setItem('aurora_active_session', JSON.stringify(profile));
      
      onLogin(profile);
  };

  const handleResetIdentity = () => {
      if (!selectedRole) return;
      if (confirm("WARNING: This will wipe the stored credentials for this role. Are you sure?")) {
          localStorage.removeItem(`aurora_auth_${selectedRole}`);
          setIsRegistering(true);
          setError("IDENTITY CREDENTIALS FLUSHED. SET NEW PASSKEY.");
          setPassword("");
      }
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-[#020617] flex items-center justify-center p-4">
      {/* Background FX */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 animate-scan-line"></div>

      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-0 relative z-10 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          
          {/* Visual Side */}
          <div className="hidden md:flex flex-col justify-center items-center text-center p-12 bg-slate-900/50 backdrop-blur relative">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
              <div className="relative mb-8">
                  <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full animate-pulse"></div>
                  <Fingerprint className="w-32 h-32 text-cyan-500 relative z-10 animate-pulse" />
              </div>
              <h1 className="text-4xl font-black font-mono text-white tracking-tighter mb-2">AURORA-X</h1>
              <p className="text-cyan-400 font-mono text-sm tracking-[0.3em] uppercase">Secure Intelligence Gateway</p>
              
              <div className="mt-12 space-y-2 w-full max-w-xs">
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono uppercase">
                      <span>Encryption</span>
                      <span className="text-emerald-500">AES-256</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono uppercase">
                      <span>Gateway Node</span>
                      <span className="text-cyan-500">HK-47-ALPHA</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono uppercase">
                      <span>Status</span>
                      <span className="text-emerald-500 animate-pulse">ONLINE</span>
                  </div>
              </div>
          </div>

          {/* Auth Side */}
          <div className="flex flex-col justify-center p-12 bg-slate-950 relative">
              
              {!selectedRole ? (
                  <div className="space-y-6 animate-fade-in">
                      <h2 className="text-xl text-white font-mono uppercase tracking-widest border-b border-slate-800 pb-4 mb-6 flex items-center gap-2">
                          <Terminal className="w-5 h-5 text-cyan-500" /> Select Identity
                      </h2>

                      {/* Commander */}
                      <button 
                          onClick={() => handleRoleSelect('COMMANDER')}
                          className="w-full group relative p-4 bg-slate-900/50 border border-red-900/30 hover:border-red-500 rounded-xl transition-all hover:bg-red-950/10 text-left overflow-hidden"
                      >
                          <div className="flex items-center gap-4">
                              <div className="p-3 bg-red-950/30 rounded-lg border border-red-900/50 text-red-500 group-hover:text-white group-hover:bg-red-600 transition-all">
                                  <ShieldCheck className="w-6 h-6" />
                              </div>
                              <div>
                                  <h3 className="text-sm font-bold text-slate-200 group-hover:text-red-400 font-mono tracking-wider">COMMANDER</h3>
                                  <p className="text-[10px] text-slate-500 font-mono mt-1">Full System Control • Level 5</p>
                              </div>
                          </div>
                      </button>

                      {/* Analyst */}
                      <button 
                          onClick={() => handleRoleSelect('ANALYST')}
                          className="w-full group relative p-4 bg-slate-900/50 border border-indigo-900/30 hover:border-indigo-500 rounded-xl transition-all hover:bg-indigo-950/10 text-left overflow-hidden"
                      >
                          <div className="flex items-center gap-4">
                              <div className="p-3 bg-indigo-950/30 rounded-lg border border-indigo-900/50 text-indigo-500 group-hover:text-white group-hover:bg-indigo-600 transition-all">
                                  <Activity className="w-6 h-6" />
                              </div>
                              <div>
                                  <h3 className="text-sm font-bold text-slate-200 group-hover:text-indigo-400 font-mono tracking-wider">ANALYST</h3>
                                  <p className="text-[10px] text-slate-500 font-mono mt-1">Operations & Forensics • Level 3</p>
                              </div>
                          </div>
                      </button>

                      {/* Observer */}
                      <button 
                          onClick={() => handleRoleSelect('OBSERVER')}
                          className="w-full group relative p-4 bg-slate-900/50 border border-emerald-900/30 hover:border-emerald-500 rounded-xl transition-all hover:bg-emerald-950/10 text-left overflow-hidden"
                      >
                          <div className="flex items-center gap-4">
                              <div className="p-3 bg-emerald-950/30 rounded-lg border border-emerald-900/50 text-emerald-500 group-hover:text-white group-hover:bg-emerald-600 transition-all">
                                  <Eye className="w-6 h-6" />
                              </div>
                              <div>
                                  <h3 className="text-sm font-bold text-slate-200 group-hover:text-emerald-400 font-mono tracking-wider">OBSERVER</h3>
                                  <p className="text-[10px] text-slate-500 font-mono mt-1">Read-Only Access • Level 1</p>
                              </div>
                          </div>
                      </button>
                  </div>
              ) : (
                  <div className="space-y-6 animate-fade-in">
                      <button 
                        onClick={() => setSelectedRole(null)}
                        className="text-[10px] text-slate-500 hover:text-cyan-400 font-mono mb-4 flex items-center gap-1"
                      >
                          ← RETURN TO IDENTITY SELECT
                      </button>

                      <div className="text-center mb-8">
                          <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center border-2 mb-4 ${
                              selectedRole === 'COMMANDER' ? 'border-red-500 text-red-500 bg-red-950/30' :
                              selectedRole === 'ANALYST' ? 'border-indigo-500 text-indigo-500 bg-indigo-950/30' :
                              'border-emerald-500 text-emerald-500 bg-emerald-950/30'
                          }`}>
                              <Lock className="w-8 h-8" />
                          </div>
                          <h2 className="text-xl font-bold text-white font-mono tracking-widest">{selectedRole}</h2>
                          <p className="text-xs text-slate-500 mt-1">
                              {isRegistering 
                                  ? "NEW IDENTITY DETECTED. INITIALIZE PASSPHRASE." 
                                  : "IDENTITY CONFIRMED. ENTER PASSKEY."}
                          </p>
                      </div>

                      <div className="space-y-4">
                          <div className="relative">
                              <Key className="absolute left-3 top-3 w-5 h-5 text-slate-600" />
                              <input 
                                  type="password" 
                                  value={password}
                                  onChange={(e) => setPassword(e.target.value)}
                                  placeholder={isRegistering ? "SET NEW ACCESS CODE" : "ENTER ACCESS CODE"}
                                  className={`w-full bg-slate-900 border rounded-lg py-3 pl-10 pr-4 text-center font-mono text-white tracking-[0.5em] outline-none placeholder:tracking-normal placeholder:text-slate-700 transition-all ${
                                      isRegistering ? 'border-cyan-500/50 focus:border-cyan-400' : 'border-slate-700 focus:border-cyan-500'
                                  }`}
                                  autoFocus
                                  onKeyDown={(e) => e.key === 'Enter' && handleLoginAttempt()}
                              />
                          </div>

                          {error && (
                              <div className="bg-red-950/30 border border-red-900/50 p-3 rounded text-center">
                                  <div className="flex items-center justify-center gap-2 text-red-500 font-bold text-xs mb-1">
                                      <AlertTriangle className="w-4 h-4" /> ACCESS DENIED
                                  </div>
                                  <p className="text-[10px] text-red-400 font-mono">{error}</p>
                              </div>
                          )}

                          <button 
                              onClick={handleLoginAttempt}
                              disabled={isAuthenticating}
                              className={`w-full py-4 rounded-lg font-bold font-mono uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                                  sessionConflict 
                                  ? 'bg-red-600 hover:bg-red-700 text-white' 
                                  : isRegistering
                                    ? 'bg-emerald-900/20 hover:bg-emerald-900/40 border border-emerald-500/50 text-emerald-400 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                                    : 'bg-cyan-900/20 hover:bg-cyan-900/40 border border-cyan-500/50 text-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                              }`}
                          >
                              {isAuthenticating ? (
                                  <span className="animate-pulse">VERIFYING HASH...</span>
                              ) : sessionConflict ? (
                                  "FORCE SESSION OVERRIDE"
                              ) : isRegistering ? (
                                  <>
                                    <Save className="w-4 h-4" /> REGISTER IDENTITY
                                  </>
                              ) : (
                                  "AUTHENTICATE"
                              )}
                          </button>

                          {!isRegistering && !isAuthenticating && (
                              <button 
                                onClick={handleResetIdentity}
                                className="w-full text-[10px] text-slate-600 hover:text-red-500 hover:underline transition-all mt-2"
                              >
                                  [RESET STORED CREDENTIALS]
                              </button>
                          )}
                      </div>
                  </div>
              )}
          </div>
      </div>
    </div>
  );
};

export default LoginModal;
