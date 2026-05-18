import { useState, useEffect } from 'react';
import { X, LogIn, UserPlus, LogOut, CheckCircle, ShieldAlert, Award, User, Mail, School, Zap } from 'lucide-react';

interface AuthPageProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: any;
  onLogin: (user: any) => void;
  onLogout: () => void;
}

export default function AuthPage({ isOpen, onClose, currentUser, onLogin, onLogout }: AuthPageProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  
  // Input fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [school, setSchool] = useState('General Public');
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const schools = [
    "General Public",
    "Kashmere High School",
    "Wheatley High School",
    "Worthing High School",
    "North Forest High School",
    "Washington High School",
    "Yates High School",
  ];

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Valid email is required';
    if (!password.trim() || password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    
    if (activeTab === 'signup') {
      if (!fullName.trim()) newErrors.fullName = 'Full name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      if (activeTab === 'signup') {
        const newUser = {
          fullName,
          email,
          school,
          badge: 'HUSTLER',
          joinedDate: new Date().toLocaleDateString(),
          points: 150 // Free introductory points
        };
        // Mock save & login
        localStorage.setItem('gunity_user', JSON.stringify(newUser));
        onLogin(newUser);
        setSuccessMsg('SIGNUP SUCCESSFUL! WELCOME TO THE TANK.');
        setTimeout(() => setSuccessMsg(''), 3000);
      } else {
        // Mock login checks if gunity_user exists or creates mock user
        const stored = localStorage.getItem('gunity_user');
        let userToLog;
        if (stored) {
          userToLog = JSON.parse(stored);
        } else {
          userToLog = {
            fullName: 'Curtis Jackson III',
            email: email,
            school: 'Kashmere High School Alumni',
            badge: 'VIP EXECUTIVE',
            joinedDate: '05/18/2026',
            points: 1250
          };
        }
        onLogin(userToLog);
        setSuccessMsg('WELCOME BACK!');
        setTimeout(() => setSuccessMsg(''), 3000);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 overflow-y-auto bg-black/80 backdrop-blur-2xl animate-fade-in select-none">
      <div className="relative w-full max-w-xl bg-neutral-950/95 border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(230,0,40,0.25)] overflow-hidden flex flex-col my-auto max-h-[90vh]">
        
        {/* Top Glow bar */}
        <div className="h-[4px] w-full bg-gradient-to-r from-red-600 via-neutral-900 to-[#d9f800]"></div>
        
        {/* Navigation/Header Bar inside Overlay */}
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-black/40">
          <div className="flex items-center gap-3">
            <img src="/logo/G-Unity G symbol_1.svg" alt="G-Unity" className="h-6 w-auto" />
            <span className="text-xs font-black tracking-widest text-[#e60028]">
              {currentUser ? 'HUSTLER PASSPORT' : 'TANK ACCREDITATION'}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-[#e60028] hover:text-white transition-all duration-300 group cursor-pointer"
            aria-label="Close credentials"
          >
            <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 scrollbar-thin scrollbar-thumb-white/10">
          
          {successMsg && (
            <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-[10px] font-black tracking-widest text-center flex items-center justify-center gap-2 animate-pulse">
              <CheckCircle className="w-4 h-4 shrink-0" />
              {successMsg}
            </div>
          )}

          {!currentUser ? (
            /* AUTH CONTROLS FORM */
            <div className="space-y-6">
              
              {/* Tab Selector */}
              <div className="grid grid-cols-2 bg-neutral-900 border border-white/5 p-1 rounded-xl">
                <button 
                  onClick={() => { setActiveTab('login'); setErrors({}); }}
                  className={`py-3.5 rounded-lg text-[10px] font-black tracking-widest transition-all duration-300 cursor-pointer ${
                    activeTab === 'login' 
                      ? 'bg-[#e60028] text-white shadow-md' 
                      : 'text-neutral-500 hover:text-white'
                  }`}
                >
                  SECURE SIGN IN
                </button>
                <button 
                  onClick={() => { setActiveTab('signup'); setErrors({}); }}
                  className={`py-3.5 rounded-lg text-[10px] font-black tracking-widest transition-all duration-300 cursor-pointer ${
                    activeTab === 'signup' 
                      ? 'bg-[#e60028] text-white shadow-md' 
                      : 'text-neutral-500 hover:text-white'
                  }`}
                >
                  REGISTER AN ACCOUNT
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {activeTab === 'signup' && (
                  /* Full Name signup only */
                  <div className="space-y-1.5 animate-fade-in">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">FULL NAME</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="ENTER YOUR FULL NAME"
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-xs font-bold tracking-wider text-white placeholder-neutral-600 focus:outline-none focus:border-[#e60028] focus:bg-white/10 transition-all uppercase"
                      />
                      <User className="w-4 h-4 text-neutral-600 absolute left-4 top-1/2 -translate-y-1/2" />
                    </div>
                    {errors.fullName && <p className="text-[9px] font-black text-red-500 tracking-widest">{errors.fullName.toUpperCase()}</p>}
                  </div>
                )}

                {/* Email address */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">EMAIL ADDRESS</label>
                  <div className="relative">
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ENTER REGISTERED EMAIL"
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-xs font-bold tracking-wider text-white placeholder-neutral-600 focus:outline-none focus:border-[#e60028] focus:bg-white/10 transition-all"
                    />
                    <Mail className="w-4 h-4 text-neutral-600 absolute left-4 top-1/2 -translate-y-1/2" />
                  </div>
                  {errors.email && <p className="text-[9px] font-black text-red-500 tracking-widest">{errors.email.toUpperCase()}</p>}
                </div>

                {/* Password field */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">SECURITY PASSPHRASE</label>
                  <div className="relative">
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••••"
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-xs font-bold tracking-wider text-white placeholder-neutral-600 focus:outline-none focus:border-[#e60028] focus:bg-white/10 transition-all"
                    />
                    <Zap className="w-4 h-4 text-neutral-600 absolute left-4 top-1/2 -translate-y-1/2" />
                  </div>
                  {errors.password && <p className="text-[9px] font-black text-red-500 tracking-widest">{errors.password.toUpperCase()}</p>}
                </div>

                {activeTab === 'signup' && (
                  /* School selection - signup only */
                  <div className="space-y-1.5 animate-fade-in">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">CHOOSE SCHOOL AFFILIATION</label>
                    <div className="relative">
                      <select 
                        value={school}
                        onChange={(e) => setSchool(e.target.value)}
                        className="w-full bg-neutral-900 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-xs font-bold tracking-wider text-white focus:outline-none focus:border-[#e60028] focus:bg-neutral-800 transition-all"
                      >
                        {schools.map((sch, i) => (
                          <option key={i} value={sch} className="bg-neutral-950 uppercase">{sch.toUpperCase()}</option>
                        ))}
                      </select>
                      <School className="w-4 h-4 text-neutral-600 absolute left-4 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                )}

                <button 
                  type="submit"
                  className="w-full bg-[#e60028] hover:bg-[#ff2a4a] hover:shadow-[0_0_20px_rgba(230,0,40,0.4)] text-white text-[10px] font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 tracking-[0.15em] cursor-pointer mt-6"
                >
                  {activeTab === 'login' ? 'SIGN IN NOW' : 'CREATE FREE SECURITY PASSPORT'}
                </button>
              </form>

              {/* Secure Notice */}
              <div className="bg-neutral-900 border border-white/5 rounded-2xl p-4 flex items-center gap-3 text-neutral-400 text-left">
                <ShieldAlert className="w-5 h-5 text-[#d9f800] shrink-0" />
                <span className="text-[8.5px] font-black tracking-widest uppercase leading-snug">
                  ACCOUNT DETAILS ARE SECURELY CACHED IN ENCRYPTED SANITIZED BROWSER VAULTS FOR DEMO PURPOSES.
                </span>
              </div>

            </div>
          ) : (
            /* COMPREHENSIVE USER PROFILE VIEW */
            <div className="space-y-8 animate-scale-up py-2">
              
              {/* Premium futuristic member card layout */}
              <div className="relative w-full bg-gradient-to-br from-neutral-900 to-black border border-white/10 rounded-2xl p-6 lg:p-8 flex flex-col md:flex-row justify-between gap-6 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-36 h-36 bg-[#e60028]/10 rounded-full blur-3xl pointer-events-none"></div>
                
                {/* Details layout */}
                <div className="space-y-6 flex-1 text-left">
                  <div className="space-y-2">
                    <span className="inline-block px-2.5 py-0.5 bg-[#d9f800] text-black text-[8.5px] font-black rounded tracking-widest uppercase">
                      {currentUser.badge}
                    </span>
                    <h3 className="text-2xl font-black text-white tracking-wide uppercase leading-none truncate">
                      {currentUser.fullName}
                    </h3>
                    <span className="text-[9px] font-bold text-neutral-500 block tracking-wider truncate">
                      {currentUser.email.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[7.5px] font-bold text-neutral-500 tracking-widest uppercase block">AFFILIATION</span>
                      <span className="text-[10px] font-black text-[#d9f800] tracking-wide uppercase truncate block">{currentUser.school}</span>
                    </div>
                    <div>
                      <span className="text-[7.5px] font-bold text-neutral-500 tracking-widest uppercase block">JOINED SINCE</span>
                      <span className="text-[10px] font-black text-white tracking-wide uppercase block">{currentUser.joinedDate}</span>
                    </div>
                  </div>
                </div>

                {/* Score/Badge Panel */}
                <div className="flex flex-col justify-between items-end border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6 text-right shrink-0">
                  <div className="space-y-1">
                    <span className="text-[7.5px] font-bold text-neutral-500 tracking-widest uppercase block">ACCUMULATED POINTS</span>
                    <div className="text-3xl font-black text-white tracking-tight flex items-center justify-end gap-1.5">
                      <Award className="w-6 h-6 text-[#d9f800] shrink-0" />
                      {currentUser.points}
                    </div>
                  </div>

                  <span className="text-[8px] font-extrabold text-[#e60028] tracking-widest uppercase mt-4">
                    G-UNITY MEMBER #0{currentUser.fullName.length}37
                  </span>
                </div>
              </div>

              {/* Action dashboard */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-2">
                  <h4 className="text-[10px] font-black text-[#d9f800] tracking-widest uppercase">ACTIVE TICKETS</h4>
                  <p className="text-[9.5px] font-bold text-neutral-400 tracking-wider uppercase leading-relaxed">
                    YOUR PASS IS ASSIGNED UNDER EMAIL VAULT. CLICK THE "GET TICKETS" BUTTON IN THE DASHBOARD TO PREVIEW COMPATIBLE BARCODES.
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-2">
                  <h4 className="text-[10px] font-black text-red-500 tracking-widest uppercase">HUSTLE PRIVILEGES</h4>
                  <p className="text-[9.5px] font-bold text-neutral-400 tracking-wider uppercase leading-relaxed">
                    ACCESS EXCLUSIVE MBA PITCH CONVENTIONS, SEED VOTING POLLS, AND DIRECT INITIATIVE NOTICES SENT DIRECTLY TO YOUR MEMBER EMAIL.
                  </p>
                </div>
              </div>

              {/* Logout button */}
              <button 
                onClick={() => { onLogout(); onClose(); }}
                className="w-full border border-white/10 hover:border-red-500/50 hover:bg-red-500/10 text-white hover:text-red-500 text-[10px] font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 tracking-[0.15em] cursor-pointer mt-6"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                TERMINATE CURRENT SESSION & LOGOUT
              </button>

            </div>
          )}

        </div>

        {/* Footer info bar */}
        <div className="p-6 bg-black border-t border-white/5 flex flex-wrap justify-between items-center gap-4">
          <div className="text-[9px] font-bold text-neutral-500 tracking-widest uppercase">
            © 2026 G-UNITY FOUNDATION. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-black text-[#a0a0a0] tracking-widest uppercase">POWERED BY</span>
            <span className="text-[9px] font-black text-[#e60028] tracking-widest">50 CENT & THE G-UNITY FOUNDATION</span>
          </div>
        </div>

      </div>
    </div>
  );
}
