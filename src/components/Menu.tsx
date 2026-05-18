import { useState } from 'react';
import { X, ArrowRight, User } from 'lucide-react';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: any;
  onNavigate: (target: 'about' | 'info' | 'pitch' | 'tickets' | 'sponsorship' | 'auth') => void;
}

export default function Menu({ isOpen, onClose, currentUser, onNavigate }: MenuProps) {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLinkClick = (target: 'about' | 'info' | 'pitch' | 'tickets' | 'sponsorship' | 'auth') => {
    onNavigate(target);
    onClose();
  };

  const navLinks = [
    { 
      num: "01",
      label: "ABOUT THE LABS", 
      target: 'about' as const,
      image: "/images/2.jpg"
    },
    { 
      num: "02",
      label: "EVENT INFORMATION", 
      target: 'info' as const,
      image: "/images/1.jpg"
    },
    { 
      num: "03",
      label: "HOW TO SUBMIT PITCH", 
      target: 'pitch' as const,
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1200"
    },
    { 
      num: "04",
      label: "GET TICKETS", 
      target: 'tickets' as const,
      image: "/images/3.jpg"
    },
    { 
      num: "05",
      label: "SPONSORSHIP PORTAL", 
      target: 'sponsorship' as const,
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200"
    },
    { 
      num: "06",
      label: currentUser ? "MEMBERSHIP PASSPORT" : "LOGIN / SIGN UP", 
      target: 'auth' as const,
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200"
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between p-8 md:p-16 bg-neutral-950 text-white select-none overflow-hidden animate-fade-in">
      
      {/* Full-bleed Hover Background Image Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out z-[1] pointer-events-none opacity-25 blur-xs scale-102"
        style={{ 
          backgroundImage: hoveredImage ? `linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.95) 100%), url("${hoveredImage}")` : 'none',
        }}
      />

      {/* Decorative digital overlay pattern */}
      <div className="absolute inset-0 z-[2] bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

      {/* Top Header Row inside Full Page Menu */}
      <div className="relative z-10 flex justify-between items-center w-full">
        <div className="flex items-center gap-3">
          <img src="/logo/G-Unity G symbol_1.svg" alt="G-Unity" className="h-8 w-auto" />
          <span className="text-xs font-black tracking-widest text-[#e60028]">G-UNITY HUSTLE TANK</span>
        </div>
        
        <button 
          onClick={onClose}
          className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-[#e60028] hover:text-white transition-all duration-300 group cursor-pointer"
          aria-label="Close menu"
        >
          <X className="w-6 h-6 transition-transform duration-300 group-hover:rotate-90" />
        </button>
      </div>

      {/* Center Large Nav Options */}
      <div className="relative z-10 my-4 flex flex-col justify-center items-start space-y-4 max-w-4xl w-full">
        <span className="text-[9px] font-black tracking-[0.3em] text-[#a0a0a0] mb-1 uppercase">SELECT DESTINATION</span>
        
        <nav className="flex flex-col space-y-1.5 md:space-y-2 w-full group/nav">
          {navLinks.map((link, idx) => (
            <div 
              key={idx}
              onClick={() => handleLinkClick(link.target)}
              onMouseEnter={() => setHoveredImage(link.image)}
              onMouseLeave={() => setHoveredImage(null)}
              className="flex items-baseline gap-3 md:gap-5 cursor-pointer transition-all duration-300 transform hover:translate-x-4 group-hover/nav:opacity-35 hover:!opacity-100 py-0.5"
            >
              {/* Number prefix */}
              <span className="text-[10px] md:text-xs font-black text-[#e60028] font-mono tracking-widest select-none">
                {link.num} /
              </span>
              
              {/* Menu Text */}
              <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase transition-all duration-300 hover:[text-shadow:0_0_30px_rgba(255,255,255,0.7)] text-white hover:text-white leading-none">
                {link.label}
              </h2>

              <ArrowRight className="w-4 h-4 md:w-6 md:h-6 opacity-0 group-hover:opacity-100 text-[#d9f800] ml-3 transition-all duration-300 self-center animate-pulse" />
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Footer Info Row */}
      <div className="relative z-10 flex flex-col sm:flex-row justify-between items-center w-full gap-4 border-t border-white/5 pt-6">
        
        {/* User shortcut badge */}
        {currentUser ? (
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full py-1.5 pl-3 pr-4">
            <div className="w-6 h-6 rounded-full bg-[#e60028] flex items-center justify-center text-white text-[10px] font-black shadow">
              <User className="w-3 h-3" />
            </div>
            <span className="text-[9px] font-black text-white tracking-widest uppercase">
              ACCREDITED HUSTLER: {currentUser.fullName}
            </span>
          </div>
        ) : (
          <div className="text-[9px] font-extrabold text-[#a0a0a0] tracking-widest uppercase">
            SIGN IN TO ACCUMULATE MEMBERSHIP CREDITS
          </div>
        )}

        {/* Footer legalities */}
        <div className="flex items-center gap-6 text-[9px] font-black tracking-widest text-[#a0a0a0]">
          <span className="hover:text-white transition-colors cursor-pointer">TERMS</span>
          <span className="hover:text-white transition-colors cursor-pointer">PRIVACY</span>
          <span className="hover:text-white transition-colors cursor-pointer">COORDINATION</span>
          <span>© 2026 G-UNITY FOUNDATION</span>
        </div>

      </div>

    </div>
  );
}
