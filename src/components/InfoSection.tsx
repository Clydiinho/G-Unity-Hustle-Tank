import { ArrowUpRight } from 'lucide-react';

interface InfoSectionProps {
  onClick?: () => void;
}

export default function InfoSection({ onClick }: InfoSectionProps) {
  return (
    <div className="bg-[#d9f800] p-8 flex flex-col justify-between h-full min-h-[300px] rounded-2xl border border-[#d9f800]/25 shadow-[0_12px_40px_rgba(217,248,0,0.12)] text-black select-none transition-all duration-300 hover:brightness-105">
      <div className="flex flex-col gap-6 text-[10.5px] font-black tracking-widest leading-relaxed text-black">
        {/* Date and Time Panel */}
        <div>
          <span className="text-black/50 text-[9px] font-bold block mb-1">DATE & TIME</span>
          <div className="text-xl font-black text-black tracking-tight">WEDNESDAY 05/20/2026</div>
          <div className="font-extrabold text-black/75 mt-0.5">6:00 PM - 9:00 PM</div>
        </div>

        {/* Custom Divider */}
        <div className="h-[1px] bg-black/15 my-1"></div>

        {/* Venue Location Panel */}
        <div>
          <span className="text-black/50 text-[9px] font-bold block mb-1">VENUE LOCATION</span>
          <div className="text-xl font-black text-black tracking-tight leading-none">NRG ARENA</div>
          <div className="font-extrabold text-black/75 mt-1.5 leading-normal">
            1 NRG PKWY.<br />
            HOUSTON, TX 77054
          </div>
        </div>
      </div>
      
      {/* Submit Pitch Button with custom white-glow hover effect and animated arrow icon */}
      <button 
        onClick={onClick}
        className="w-full bg-black text-[#d9f800] border border-black hover:bg-white hover:text-black hover:border-white hover:shadow-[0_0_25px_rgba(255,255,255,0.7)] text-[10px] font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 tracking-[0.15em] cursor-pointer mt-8 group/pitch"
        aria-label="How to Submit Pitch"
      >
        HOW TO SUBMIT PITCH
        <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover/pitch:rotate-45 group-hover/pitch:scale-110" strokeWidth={3} />
      </button>
    </div>
  );
}
