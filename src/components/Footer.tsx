import { Facebook, Youtube, Twitter } from 'lucide-react';

interface FooterProps {
  onLinkClick?: (target: 'terms' | 'privacy' | 'event-cond' | 'overview' | 'contact') => void;
}

export default function Footer({ onLinkClick }: FooterProps) {
  return (
    <div className="h-[44px] shrink-0 bg-black flex items-center justify-between px-6">
      <div className="flex items-center gap-8">
        <img src="/logo/G-Unity G symbol_1.svg" alt="G-Unity G Symbol" className="h-[22px] w-auto object-contain mr-2" />
        <div className="flex gap-6">
          <button onClick={() => onLinkClick?.('terms')} className="border-b-[2px] border-[#e60028] pb-1 text-[9px] font-extrabold tracking-widest hover:border-white transition-colors cursor-pointer text-[#a0a0a0]">
            TERMS AND CONDITIONS
          </button>
          <button onClick={() => onLinkClick?.('privacy')} className="border-b-[2px] border-transparent pb-1 text-[9px] font-extrabold tracking-widest text-[#a0a0a0] hover:text-white transition-colors cursor-pointer">
            PRIVACY POLICY
          </button>
          <button onClick={() => onLinkClick?.('event-cond')} className="border-b-[2px] border-transparent pb-1 text-[9px] font-extrabold tracking-widest text-[#a0a0a0] hover:text-white transition-colors cursor-pointer">
            EVENT CONDITIONS
          </button>
          <button onClick={() => onLinkClick?.('overview')} className="border-b-[2px] border-transparent pb-1 text-[9px] font-extrabold tracking-widest text-[#a0a0a0] hover:text-white transition-colors text-white cursor-pointer">
            G-UNITY HUSTLE TANK
          </button>
          <button onClick={() => onLinkClick?.('contact')} className="border-b-[2px] border-transparent pb-1 text-[9px] font-extrabold tracking-widest text-[#a0a0a0] hover:text-white transition-colors text-white cursor-pointer">
            CONTACT US
          </button>
        </div>
      </div>
      <div className="flex items-center gap-8 text-[9px] font-extrabold tracking-widest text-[#a0a0a0]">
        <div className="flex gap-5">
          <Facebook className="w-3.5 h-3.5 hover:text-white cursor-pointer transition-colors" />
          <Youtube className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
          <Twitter className="w-3.5 h-3.5 hover:text-white cursor-pointer transition-colors" />
        </div>
        <div>© 2026 G-UNITY. ALL RIGHTS RESERVED</div>
      </div>
    </div>
  );
}
