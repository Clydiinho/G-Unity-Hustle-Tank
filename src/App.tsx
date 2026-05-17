import { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, Facebook, Youtube, Twitter } from 'lucide-react';

const TARGET_DATE = new Date('2026-05-20T18:00:00');

const AudiRings = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 35" className={className}>
    <circle cx="17.5" cy="17.5" r="15" fill="none" stroke="currentColor" strokeWidth="4" />
    <circle cx="39.1" cy="17.5" r="15" fill="none" stroke="currentColor" strokeWidth="4" />
    <circle cx="60.8" cy="17.5" r="15" fill="none" stroke="currentColor" strokeWidth="4" />
    <circle cx="82.5" cy="17.5" r="15" fill="none" stroke="currentColor" strokeWidth="4" />
  </svg>
);

export default function App() {
  const [timeLeft, setTimeLeft] = useState(() => Math.max(0, TARGET_DATE.getTime() - new Date().getTime()));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(Math.max(0, TARGET_DATE.getTime() - new Date().getTime()));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24).toString().padStart(2, '0');
  const minutes = Math.floor((timeLeft / 1000 / 60) % 60).toString().padStart(2, '0');
  const seconds = Math.floor((timeLeft / 1000) % 60).toString().padStart(2, '0');

  return (
    <div className="min-h-screen w-full bg-black flex flex-col font-sans uppercase text-white selection:bg-red-600 overflow-x-hidden min-w-[1024px]">
      {/* Main Grid Dashboard */}
      <div className="flex-1 grid grid-cols-[28fr_28fr_44fr] grid-rows-[56px_1fr_1fr_1fr] gap-[2px] bg-neutral-900 border-[2px] border-neutral-900 m-[4px] min-h-[800px]">
        
        {/* Top Header / Nav Panel (Spans all columns, Row 1) */}
        <div className="col-span-3 row-start-1 bg-black flex justify-between items-center px-8 z-20">
          <AudiRings className="h-[14px] w-auto fill-white" />
          <button className="flex flex-col gap-[5px] group">
            <span className="w-6 h-[2px] bg-white group-hover:bg-[#e60028] transition-colors"></span>
            <span className="w-6 h-[2px] bg-white group-hover:bg-[#e60028] transition-colors"></span>
            <span className="w-6 h-[2px] bg-white group-hover:bg-[#e60028] transition-colors"></span>
          </button>
        </div>

        {/* Left Hero Panel (Spans Cols 1 & 2, Rows 2-3) */}
        <div className="col-span-2 row-start-2 row-span-2 bg-black relative p-10 flex flex-col justify-between group overflow-hidden">
          {/* Background Layer with blurred red gradient feel */}
          <div 
            className="absolute inset-0 mix-blend-screen opacity-90"
            style={{ 
              backgroundImage: 'radial-gradient(circle at 60% 60%, rgba(220,10,20,0.75) 0%, rgba(0,0,0,0.9) 80%), url("https://images.unsplash.com/photo-1614026480418-ba0ec4fa9445?q=80&w=1600")', 
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }} 
          />
          
          <div className="relative z-10 flex flex-col">
            <span className="text-[10px] font-bold tracking-widest text-[#a0a0a0] mb-6 whitespace-nowrap">FORMULA 1® AUSTRALIAN GRAND PRIX 2026</span>
            <h1 className="text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight">AUDI F1®.<br/>FEEL EVERY<br/>SECOND.</h1>
          </div>
          
          <div className="relative z-10 flex flex-col items-start gap-6 mt-8">
            <div className="text-[7rem] lg:text-[8rem] font-black leading-[0.8] tracking-tighter drop-shadow-lg">08.03.26</div>
            <button className="bg-[#e60028] hover:bg-white hover:text-black hover:shadow-[0_0_25px_rgba(255,255,255,0.7)] text-white text-[10px] lg:text-xs font-bold pl-6 pr-1.5 py-1.5 rounded-full flex items-center gap-6 transition-all duration-300 tracking-[0.1em] group/btn">
              REGISTER YOUR INTEREST 2027
              <div className="w-7 h-7 rounded-full border border-black/30 flex items-center justify-center bg-[#e60028] group-hover/btn:bg-black transition-colors duration-300">
                <ArrowUpRight className="w-4 h-4 group-hover/btn:text-white transition-all duration-300 group-hover/btn:rotate-45" strokeWidth={2.5} />
              </div>
            </button>
          </div>
        </div>

        {/* RT1 Panel (Col 3, Row 2) */}
        <div className="col-start-3 row-start-2 bg-black flex group cursor-pointer">
          <div 
            className="w-[55%] border-r-[2px] border-neutral-900 bg-cover bg-center brightness-90 grayscale-[0.2] transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1541344999736-83eca2720dbe?q=80&w=800")' }}
          ></div>
          <div className="w-[45%] p-6 flex flex-col justify-between relative z-10 bg-black">
            <div className="flex justify-between items-start">
              <span className="text-[9px] font-extrabold tracking-widest text-[#a0a0a0]">EVENT INFORMATION</span>
              <button className="w-8 h-8 rounded-full bg-[#e60028] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-white group-hover:text-black group-hover:shadow-[0_0_20px_rgba(255,255,255,0.7)] transition-all duration-300"><ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" strokeWidth={3}/></button>
            </div>
            <h3 className="text-[22px] font-black leading-none drop-shadow-md pr-2 tracking-tight transition-all duration-300 group-hover:[text-shadow:0_0_20px_rgba(255,255,255,0.8)] text-white">TRACKSIDE VIEWS AND WORLD-CLASS HOSPITALITY</h3>
          </div>
        </div>

        {/* RT2 Panel (Col 3, Row 3) */}
        <div className="col-start-3 row-start-3 bg-black flex group cursor-pointer">
          <div className="w-[45%] p-6 flex flex-col justify-between relative z-10 bg-black border-r-[2px] border-neutral-900">
            <div className="flex justify-between items-start">
              <span className="text-[9px] font-extrabold tracking-widest text-[#a0a0a0]">ABOUT AUDI F1®</span>
              <button className="w-8 h-8 rounded-full bg-[#e60028] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-white group-hover:text-black group-hover:shadow-[0_0_20px_rgba(255,255,255,0.7)] transition-all duration-300"><ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" strokeWidth={3}/></button>
            </div>
            <h3 className="text-[22px] font-black leading-none drop-shadow-md pr-2 tracking-tight transition-all duration-300 group-hover:[text-shadow:0_0_20px_rgba(255,255,255,0.8)] text-white">DISCOVER THE R26 AND MEET OUR TEAM</h3>
          </div>
          <div 
            className="w-[55%] bg-cover bg-center brightness-90 grayscale-[0.2] transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1532906806509-f5383a8b4175?q=80&w=800")' }}
          ></div>
        </div>

        {/* RT3 Panel (Col 3, Row 4) */}
        <div className="col-start-3 row-start-4 bg-black flex group cursor-pointer">
          <div 
            className="w-[55%] border-r-[2px] border-neutral-900 bg-cover bg-center brightness-90 grayscale-[0.2] transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1518242095996-5120d20d44e5?q=80&w=800")' }}
          ></div>
          <div className="w-[45%] p-6 flex flex-col justify-between relative z-10 bg-black">
            <div className="flex justify-between items-start">
              <span className="text-[9px] font-extrabold tracking-widest text-[#a0a0a0]">EXPERIENCE MELBOURNE</span>
              <button className="w-8 h-8 rounded-full bg-[#e60028] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-white group-hover:text-black group-hover:shadow-[0_0_20px_rgba(255,255,255,0.7)] transition-all duration-300"><ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" strokeWidth={3}/></button>
            </div>
            <h3 className="text-[22px] font-black leading-none drop-shadow-md pr-2 tracking-tight transition-all duration-300 group-hover:[text-shadow:0_0_20px_rgba(255,255,255,0.8)] text-white">RACE WEEK BEYOND ALBERT PARK</h3>
          </div>
        </div>

        {/* Bottom Left Info Panel (Col 1, Row 4) */}
        <div className="col-start-1 row-start-4 bg-black p-6 flex flex-col justify-between">
          <div className="flex gap-12 text-[10px] font-extrabold tracking-widest leading-[1.6]">
            <div>
              <div className="text-[#a0a0a0]">AEST</div>
              <div>17 MAY 2026</div>
              <div>02:51PM</div>
            </div>
            <div>
              <div className="text-[#a0a0a0]">FORMULA 1® AUSTRALIAN GRAND PRIX<br/>RACE 2026!</div>
              <div>08 MARCH 2026</div>
              <div>03:00PM AEDT</div>
            </div>
          </div>
          
          <div className="flex flex-col gap-2.5 mt-6 text-[9.5px] font-extrabold tracking-[0.15em]">
            <div className="flex items-center gap-3"><span className="w-[7px] h-[7px] border-[1.5px] border-[#e60028]"></span> OVER 100 YEARS OF RACING HERITAGE</div>
            <div className="flex items-center gap-3"><span className="w-[7px] h-[7px] border-[1.5px] border-[#e60028]"></span> PRECISION BUILT IN GERMANY</div>
            <div className="flex items-center gap-3"><span className="w-[7px] h-[7px] border-[1.5px] border-[#e60028]"></span> UNLEASHED IN MELBOURNE</div>
          </div>
        </div>

        {/* Bottom Center Countdown Panel (Col 2, Row 4) */}
        <div className="col-start-2 row-start-4 bg-black p-6 flex flex-col justify-between">
          <div className="text-[10px] font-black tracking-widest text-[#e60028]">DAYS/HOURS/MINUTES/SECONDS TO GO</div>
          <div className="text-[4.5rem] lg:text-[5rem] font-black text-[#ff2a4a] tracking-wider leading-none" 
               style={{ textShadow: '0 0 25px rgba(230,0,40,0.5)', fontVariantNumeric: 'tabular-nums' }}>
            {days}:{hours}:{minutes}:{seconds}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="h-[44px] shrink-0 bg-black flex items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <AudiRings className="h-[12px] w-auto fill-white mr-2" />
          <div className="flex gap-6">
            <a href="#" className="border-b-[2px] border-[#e60028] pb-1 text-[9px] font-extrabold tracking-widest hover:border-white transition-colors">TERMS AND CONDITIONS</a>
            <a href="#" className="border-b-[2px] border-transparent pb-1 text-[9px] font-extrabold tracking-widest text-[#a0a0a0] hover:text-white transition-colors">PRIVACY POLICY</a>
            <a href="#" className="border-b-[2px] border-transparent pb-1 text-[9px] font-extrabold tracking-widest text-[#a0a0a0] hover:text-white transition-colors">EVENT CONDITIONS</a>
            <a href="#" className="border-b-[2px] border-transparent pb-1 text-[9px] font-extrabold tracking-widest text-[#a0a0a0] hover:text-white transition-colors text-white">AUDI REVOLUT F1 TEAM</a>
            <a href="#" className="border-b-[2px] border-transparent pb-1 text-[9px] font-extrabold tracking-widest text-[#a0a0a0] hover:text-white transition-colors text-white">CONTACT US</a>
          </div>
        </div>
        <div className="flex items-center gap-8 text-[9px] font-extrabold tracking-widest text-[#a0a0a0]">
          <div className="flex gap-5">
            <Facebook className="w-3.5 h-3.5 hover:text-white cursor-pointer transition-colors" />
            <Youtube className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
            <Twitter className="w-3.5 h-3.5 hover:text-white cursor-pointer transition-colors" />
          </div>
          <div>© 2026 AUDI AG. ALL RIGHTS RESERVED</div>
        </div>
      </div>
    </div>
  );
}
