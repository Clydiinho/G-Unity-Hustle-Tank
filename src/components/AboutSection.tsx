import { ArrowUpRight } from 'lucide-react';

interface AboutSectionProps {
  onClick?: () => void;
}

export default function AboutSection({ onClick }: AboutSectionProps) {
  return (
    <div 
      onClick={onClick}
      className="relative flex flex-col justify-end h-full min-h-[300px] group cursor-pointer overflow-hidden rounded-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.37)]"
    >
      {/* Background Image Layer - Fills the entire card height */}
      <div 
        className="absolute inset-0 bg-cover bg-center brightness-[0.75] grayscale-[0.1] transition-transform duration-700 group-hover:scale-105"
        style={{ backgroundImage: 'url("/images/2.jpg")' }}
      />
      
      {/* Liquid Glass Content Panel Overlay */}
      <div className="relative z-10 p-6 bg-black/45 backdrop-blur-md border-t border-white/15 transition-all duration-500 group-hover:bg-black/60 flex flex-col justify-between h-[160px]">
        <div className="flex justify-between items-start">
          <span className="text-[9px] font-extrabold tracking-widest text-[#a0a0a0]">G-UNITY BUSINESS LAB</span>
          <button 
            className="w-8 h-8 rounded-full bg-[#e60028] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-white group-hover:text-black group-hover:shadow-[0_0_20px_rgba(255,255,255,0.7)] transition-all duration-300"
            aria-label="About the G-Unity Business Lab"
          >
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" strokeWidth={3} />
          </button>
        </div>
        <h3 className="text-[20px] font-black leading-none drop-shadow-md pr-2 tracking-tight transition-all duration-300 group-hover:[text-shadow:0_0_20px_rgba(255,255,255,0.8)] text-white mt-4">
          EMPOWERING EXTRAORDINARY YOUNG ENTREPRENEURS
        </h3>
      </div>
    </div>
  );
}
