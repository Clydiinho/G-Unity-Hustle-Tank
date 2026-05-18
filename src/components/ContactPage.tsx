import { useState } from 'react';
import { X, Mail, Send, CheckCircle, Phone } from 'lucide-react';

interface ContactPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactPage({ isOpen, onClose }: ContactPageProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 overflow-y-auto bg-black/85 backdrop-blur-2xl animate-fade-in select-none">
      <div className="relative w-full max-w-4xl bg-neutral-950/95 border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(230,0,40,0.25)] overflow-hidden flex flex-col my-auto max-h-[90vh]">
        
        <div className="h-[4px] w-full bg-gradient-to-r from-red-600 via-neutral-900 to-[#d9f800]"></div>
        
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-black/40">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-[#e60028]" />
            <span className="text-xs font-black tracking-widest text-[#e60028]">CONTACT US</span>
          </div>
          <button 
            onClick={handleClose}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-[#e60028] hover:text-white transition-all duration-300 group cursor-pointer"
            aria-label="Close page"
          >
            <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 scrollbar-thin scrollbar-thumb-white/10 text-left">
          
          {!isSubmitted ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-4xl font-black text-white tracking-tight uppercase">GET IN TOUCH</h2>
                  <p className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase leading-relaxed">
                    HAVE QUESTIONS ABOUT THE EVENT, SPONSORSHIPS, OR PRESS PASSES? REACH OUT TO OUR TEAM USING THE FORM.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4">
                    <Mail className="w-6 h-6 text-[#d9f800]" />
                    <div>
                      <span className="text-[9px] font-black tracking-widest text-neutral-500 block uppercase">EMAIL</span>
                      <span className="text-xs font-bold text-white tracking-wider uppercase">INFO@G-UNITYFOUNDATION.ORG</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4">
                    <Phone className="w-6 h-6 text-[#e60028]" />
                    <div>
                      <span className="text-[9px] font-black tracking-widest text-neutral-500 block uppercase">PHONE</span>
                      <span className="text-xs font-bold text-white tracking-wider uppercase">+1 (800) 555-0199</span>
                    </div>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">NAME</label>
                  <input type="text" required className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white focus:outline-none focus:border-[#e60028] transition-all uppercase" placeholder="YOUR FULL NAME" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">EMAIL ADDRESS</label>
                  <input type="email" required className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white focus:outline-none focus:border-[#e60028] transition-all uppercase" placeholder="YOUR@EMAIL.COM" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">INQUIRY TYPE</label>
                  <select className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white focus:outline-none focus:border-[#e60028] transition-all uppercase">
                    <option>GENERAL INQUIRY</option>
                    <option>PRESS & MEDIA</option>
                    <option>SPONSORSHIP</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">MESSAGE</label>
                  <textarea required rows={4} className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white focus:outline-none focus:border-[#e60028] transition-all uppercase resize-none" placeholder="HOW CAN WE HELP?"></textarea>
                </div>
                <button type="submit" className="w-full bg-[#e60028] hover:bg-[#ff2a4a] text-white text-[10px] font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 tracking-[0.15em] cursor-pointer mt-2">
                  SEND MESSAGE <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-6 text-center py-12 animate-scale-up">
              <CheckCircle className="w-16 h-16 text-[#d9f800] animate-bounce" />
              <div className="space-y-2">
                <h3 className="text-3xl font-black text-white tracking-tight uppercase">MESSAGE SENT</h3>
                <p className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase leading-relaxed max-w-sm mx-auto">
                  THANK YOU FOR REACHING OUT. OUR TEAM WILL GET BACK TO YOU AS SOON AS POSSIBLE.
                </p>
              </div>
              <button onClick={() => setIsSubmitted(false)} className="bg-white/10 hover:bg-white/20 text-white text-[10px] font-black px-8 py-3 rounded-xl tracking-widest uppercase transition-all duration-300 cursor-pointer">
                SEND ANOTHER MESSAGE
              </button>
            </div>
          )}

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
