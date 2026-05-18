import { X, ShieldCheck, Scale, FileText } from 'lucide-react';

interface TermsPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TermsPage({ isOpen, onClose }: TermsPageProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 overflow-y-auto bg-black/85 backdrop-blur-2xl animate-fade-in select-none">
      <div className="relative w-full max-w-4xl bg-neutral-950/95 border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(230,0,40,0.25)] overflow-hidden flex flex-col my-auto max-h-[90vh]">
        
        {/* Top Glow Accent */}
        <div className="h-[4px] w-full bg-gradient-to-r from-red-600 via-neutral-900 to-[#d9f800]"></div>
        
        {/* Navigation/Header Bar */}
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-black/40">
          <div className="flex items-center gap-3">
            <Scale className="w-5 h-5 text-[#e60028]" />
            <span className="text-xs font-black tracking-widest text-[#e60028]">TERMS & CONDITIONS</span>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-[#e60028] hover:text-white transition-all duration-300 group cursor-pointer"
            aria-label="Close page"
          >
            <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 scrollbar-thin scrollbar-thumb-white/10 text-left">
          
          <div className="space-y-2">
            <span className="text-[10px] font-black text-[#d9f800] tracking-widest uppercase">G-UNITY FOUNDATION LABS</span>
            <h2 className="text-3xl font-black text-white tracking-tight uppercase">ACADEMIC & INCUBATION RULES</h2>
            <p className="text-[10.5px] font-bold text-neutral-400 tracking-wider uppercase leading-relaxed">
              LAST UPDATED: MAY 01, 2026. BY PARTICIPATING IN THE G-UNITY BUSINESS LAB OR REGISTERING FOR HUSTLE TANK EVENTS, YOU AGREE TO THE FOLLOWING REGULATIONS.
            </p>
          </div>

          <div className="h-[1px] bg-white/5"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left Main Terms */}
            <div className="md:col-span-2 space-y-6">
              
              <section className="space-y-2.5">
                <h3 className="text-sm font-black text-white tracking-wider flex items-center gap-2">
                  <span className="text-[#e60028] font-mono">01.</span> INTELLECTUAL PROPERTY & PROPRIETARY RIGHTS
                </h3>
                <p className="text-[10.5px] font-bold text-neutral-400 uppercase tracking-wide leading-relaxed">
                  All business plans, logo designs, product concepts, and technology decks created by HISD student venture teams remain the exclusive intellectual property of the student founders. G-Unity Foundation acts solely as an educational incubator and does not claim ownership or equity in these businesses.
                </p>
              </section>

              <section className="space-y-2.5">
                <h3 className="text-sm font-black text-white tracking-wider flex items-center gap-2">
                  <span className="text-[#e60028] font-mono">02.</span> FUNDING DISTRIBUTION & DISBURSEMENT
                </h3>
                <p className="text-[10.5px] font-bold text-neutral-400 uppercase tracking-wide leading-relaxed">
                  Incubation prize pools and seed investments won during the G-Unity Hustle Tank showcase are disbursed under strict compliance frameworks. Funds must be utilized exclusively for approved business development purposes, including supply chain setup, legal formation, prototyping, or marketing.
                </p>
              </section>

              <section className="space-y-2.5">
                <h3 className="text-sm font-black text-white tracking-wider flex items-center gap-2">
                  <span className="text-[#e60028] font-mono">03.</span> ACADEMIC INTEGRITY & CODE OF CONDUCT
                </h3>
                <p className="text-[10.5px] font-bold text-neutral-400 uppercase tracking-wide leading-relaxed">
                  All student participants are expected to uphold the highest standards of integrity. Plagiarism of business concepts, financial reports, or code bases will result in immediate disqualification from the accelerator program and the live NRG Arena Hustle Tank.
                </p>
              </section>

              <section className="space-y-2.5">
                <h3 className="text-sm font-black text-white tracking-wider flex items-center gap-2">
                  <span className="text-[#e60028] font-mono">04.</span> MEDIA RELEASE & LIVE INCORPORATION
                </h3>
                <p className="text-[10.5px] font-bold text-neutral-400 uppercase tracking-wide leading-relaxed">
                  By attending the live G-Unity Hustle Tank semi-finals, you consent to being photographed, filmed, and recorded for educational and promotional use by the G-Unity Foundation across official broadcast networks and promotional channels.
                </p>
              </section>

            </div>

            {/* Right Quick Legal Box */}
            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                <h4 className="text-xs font-black tracking-widest text-[#a0a0a0] border-b border-white/5 pb-2">
                  COMPLIANCE SUMMARY
                </h4>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span className="text-[9px] font-black tracking-widest uppercase">100% STUDENT OWNED</span>
                  </div>
                  <p className="text-[8.5px] font-bold text-neutral-400 leading-normal uppercase">
                    STUDENT IDEAS AND TRADEMARKS ARE PROTECTED THROUGHOUT THE INCUBATION TIMELINE.
                  </p>

                  <div className="h-[1px] bg-white/5 my-2"></div>

                  <div className="flex items-center gap-2 text-[#d9f800]">
                    <FileText className="w-4 h-4 shrink-0" />
                    <span className="text-[9px] font-black tracking-widest uppercase">SEED DISTRIBUTIONS</span>
                  </div>
                  <p className="text-[8.5px] font-bold text-neutral-400 leading-normal uppercase">
                    ALL PRIZES ARE MANAGED UNDER G-UNITY BUSINESS LAB TRUSTS AND HOUSTON INDEPENDENT SCHOOL DISTRICT OVERSIGHT.
                  </p>
                </div>
              </div>

              <div className="bg-[#e60028]/10 border border-[#e60028]/25 rounded-2xl p-4 text-[#ff2a4a]">
                <h4 className="text-[9px] font-black tracking-widest uppercase mb-1">GOVERNING LAW</h4>
                <p className="text-[8px] font-bold leading-relaxed uppercase">
                  THESE TERMS ARE CONFIGURED IN ACCORDANCE WITH THE EDUCATION CODES AND CIVIL PROVISIONS OF THE STATE OF TEXAS, UNITED STATES.
                </p>
              </div>
            </div>
          </div>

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
