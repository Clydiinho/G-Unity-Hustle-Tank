import { User, HeartHandshake } from 'lucide-react';

interface HeaderProps {
  onMenuOpen: () => void;
  onAuthOpen: () => void;
  onSponsorshipOpen: () => void;
  currentUser: any;
}

export default function Header({ onMenuOpen, onAuthOpen, onSponsorshipOpen, currentUser }: HeaderProps) {
  return (
    <div className="fixed top-5 left-5 right-5 h-[80px] z-40 bg-black/35 backdrop-blur-xl border border-white/10 border-b-red-500/15 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.55),_0_0_20px_rgba(230,0,40,0.08)] flex justify-between items-center px-8 transition-all duration-300 hover:bg-black/50 hover:border-white/20 select-none">
      
      {/* Brand logo */}
      <img src="/logo/G-Unity logo white_1.svg" alt="G-Unity Logo" className="h-[46px] max-h-[50px] w-auto object-contain select-none pointer-events-none" />
      
      <div className="flex items-center gap-4">
        {/* Become a Sponsor button */}
        <button 
          onClick={onSponsorshipOpen}
          className="h-10 px-4 rounded-xl border border-[#d9f800]/25 flex items-center gap-2 bg-[#d9f800]/5 text-[#d9f800] hover:bg-[#d9f800]/10 hover:border-[#d9f800]/50 hover:shadow-[0_0_15px_rgba(217,248,0,0.3)] active:scale-95 transition-all duration-300 group cursor-pointer"
        >
          <HeartHandshake className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span className="text-[10px] font-black tracking-widest uppercase block leading-none">
            SPONSOR
          </span>
        </button>

        {/* User shortcut avatar button */}
        <button 
          onClick={onAuthOpen}
          className="h-10 px-4 rounded-xl border border-white/10 flex items-center gap-2.5 bg-white/5 hover:bg-white/10 hover:border-white/25 active:scale-95 transition-all duration-300 group cursor-pointer"
        >
          <div className="w-5 h-5 rounded-full bg-[#e60028] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform duration-300 shadow">
            <User className="w-3.5 h-3.5" />
          </div>
          <span className="text-[10px] font-black text-white tracking-widest uppercase block max-w-[120px] truncate leading-none">
            {currentUser ? currentUser.fullName.split(' ')[0] : 'SIGN IN'}
          </span>
        </button>

        {/* Menu burger */}
        <button 
          onClick={onMenuOpen}
          className="flex flex-col gap-[5px] group cursor-pointer p-2 rounded-xl hover:bg-white/5 transition-colors" 
          aria-label="Toggle Menu"
        >
          <span className="w-6 h-[2px] bg-white group-hover:bg-[#e60028] transition-colors"></span>
          <span className="w-6 h-[2px] bg-white group-hover:bg-[#e60028] transition-colors"></span>
          <span className="w-6 h-[2px] bg-white group-hover:bg-[#e60028] transition-colors"></span>
        </button>
      </div>

    </div>
  );
}
