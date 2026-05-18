import { X, Lock, ShieldAlert, Key } from 'lucide-react';

interface PrivacyPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyPage({ isOpen, onClose }: PrivacyPageProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 overflow-y-auto bg-black/85 backdrop-blur-2xl animate-fade-in select-none">
      <div className="relative w-full max-w-4xl bg-neutral-950/95 border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(230,0,40,0.25)] overflow-hidden flex flex-col my-auto max-h-[90vh]">
        
        <div className="h-[4px] w-full bg-gradient-to-r from-red-600 via-neutral-900 to-[#d9f800]"></div>
        
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-black/40">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-[#e60028]" />
            <span className="text-xs font-black tracking-widest text-[#e60028]">PRIVACY POLICY</span>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-[#e60028] hover:text-white transition-all duration-300 group cursor-pointer"
            aria-label="Close page"
          >
            <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 scrollbar-thin scrollbar-thumb-white/10 text-left">
          <div className="space-y-2">
            <span className="text-[10px] font-black text-[#d9f800] tracking-widest uppercase">DATA PROTECTION</span>
            <h2 className="text-3xl font-black text-white tracking-tight uppercase">YOUR PRIVACY & SECURITY</h2>
            <p className="text-[10.5px] font-bold text-neutral-400 tracking-wider uppercase leading-relaxed">
              AT THE G-UNITY FOUNDATION, WE ARE COMMITTED TO PROTECTING THE PERSONAL DATA OF OUR STUDENTS, SPONSORS, AND ATTENDEES.
            </p>
          </div>

          <div className="h-[1px] bg-white/5"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <section className="space-y-2.5">
                <h3 className="text-sm font-black text-white tracking-wider flex items-center gap-2">
                  <span className="text-[#e60028] font-mono">01.</span> DATA COLLECTION
                </h3>
                <p className="text-[10.5px] font-bold text-neutral-400 uppercase tracking-wide leading-relaxed">
                  We collect information you provide directly to us when you register for the Hustle Tank, submit a pitch, or engage with our platform. This includes contact details, academic affiliation, and business venture information.
                </p>
              </section>
              <section className="space-y-2.5">
                <h3 className="text-sm font-black text-white tracking-wider flex items-center gap-2">
                  <span className="text-[#e60028] font-mono">02.</span> USAGE OF INFORMATION
                </h3>
                <p className="text-[10.5px] font-bold text-neutral-400 uppercase tracking-wide leading-relaxed">
                  Your data is strictly utilized to facilitate the Hustle Tank event, evaluate student ventures, and process ticketing or sponsorship transactions. We do not sell or rent your personal information to third parties.
                </p>
              </section>
              <section className="space-y-2.5">
                <h3 className="text-sm font-black text-white tracking-wider flex items-center gap-2">
                  <span className="text-[#e60028] font-mono">03.</span> SECURITY PROTOCOLS
                </h3>
                <p className="text-[10.5px] font-bold text-neutral-400 uppercase tracking-wide leading-relaxed">
                  We employ enterprise-grade encryption and secure servers to protect your data against unauthorized access. Pitch decks and intellectual property are handled with utmost confidentiality under NDAs with our judging panel.
                </p>
              </section>
            </div>

            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                <h4 className="text-xs font-black tracking-widest text-[#a0a0a0] border-b border-white/5 pb-2">
                  KEY COMMITMENTS
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Key className="w-4 h-4 shrink-0" />
                    <span className="text-[9px] font-black tracking-widest uppercase">ENCRYPTED DATA</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#d9f800]">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span className="text-[9px] font-black tracking-widest uppercase">STRICT NON-DISCLOSURE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-black border-t border-white/5 flex flex-wrap justify-between items-center gap-4">
          <div className="text-[9px] font-bold text-neutral-500 tracking-widest uppercase">
            © 2026 G-UNITY FOUNDATION. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </div>
  );
}
