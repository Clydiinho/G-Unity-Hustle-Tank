import { X, Trophy, Target, TrendingUp } from 'lucide-react';

interface HustleTankOverviewPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HustleTankOverviewPage({ isOpen, onClose }: HustleTankOverviewPageProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 overflow-y-auto bg-black/85 backdrop-blur-2xl animate-fade-in select-none">
      <div className="relative w-full max-w-5xl bg-neutral-950/95 border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(230,0,40,0.25)] overflow-hidden flex flex-col my-auto max-h-[90vh]">
        
        <div className="h-[4px] w-full bg-gradient-to-r from-red-600 via-neutral-900 to-[#d9f800]"></div>
        
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-black/40">
          <div className="flex items-center gap-3">
            <Trophy className="w-5 h-5 text-[#d9f800]" />
            <span className="text-xs font-black tracking-widest text-[#e60028]">PROGRAM OVERVIEW</span>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-[#e60028] hover:text-white transition-all duration-300 group cursor-pointer"
            aria-label="Close page"
          >
            <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-10 scrollbar-thin scrollbar-thumb-white/10 text-left">
          
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase">
              THE <span className="text-[#e60028]">HUSTLE</span> TANK
            </h2>
            <p className="text-xs font-bold text-neutral-400 tracking-wider uppercase leading-relaxed">
              Launched by the G-Unity Foundation, the Hustle Tank is an intensive MBA-style business education program that challenges high school students to rapidly master business planning, financial modeling, and pitch delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center space-y-3">
              <Target className="w-8 h-8 text-[#d9f800] mx-auto" />
              <h3 className="text-3xl font-black text-white">6</h3>
              <span className="text-[10px] font-bold text-neutral-400 tracking-widest uppercase block">PARTICIPATING SCHOOLS</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center space-y-3">
              <Trophy className="w-8 h-8 text-[#e60028] mx-auto" />
              <h3 className="text-3xl font-black text-white">15+</h3>
              <span className="text-[10px] font-bold text-neutral-400 tracking-widest uppercase block">STUDENT VENTURES</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center space-y-3">
              <TrendingUp className="w-8 h-8 text-[#d9f800] mx-auto" />
              <h3 className="text-3xl font-black text-white">$100K+</h3>
              <span className="text-[10px] font-bold text-neutral-400 tracking-widest uppercase block">SEED FUNDING POOL</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-neutral-900 to-black border border-white/10 rounded-2xl p-8 relative overflow-hidden group">
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-red-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <h3 className="text-lg font-black text-white uppercase tracking-wider mb-4 border-l-4 border-[#e60028] pl-4">CURTIS "50 CENT" JACKSON'S VISION</h3>
            <p className="text-xs font-bold text-neutral-300 leading-relaxed uppercase tracking-wide">
              "Entrepreneurship isn't just about making money; it's about solving problems and creating opportunities. The Hustle Tank provides young minds with the resources, mentorship, and platform to turn their ideas into reality, empowering the next generation of leaders."
            </p>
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
