import { X, Clock, Award, Users, ShieldAlert, Sparkles, BookOpen } from 'lucide-react';

interface EventInfoPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EventInfoPage({ isOpen, onClose }: EventInfoPageProps) {
  if (!isOpen) return null;

  const schedule = [
    { time: "05:30 PM", title: "DOORS OPEN & NETWORKING", desc: "Arrive early to view the student showcase and network with local business leaders." },
    { time: "06:00 PM", title: "OPENING REMARKS", desc: "Welcome address from HISD representatives and the G-Unity Foundation leadership team." },
    { time: "06:20 PM", title: "ROUND 1 PITCHES", desc: "Pitches from Kashmere, Wheatley, and Worthing High School companies." },
    { time: "07:10 PM", title: "INTERMISSION & EXHIBITION", desc: "Explore the live Student Venture Showcase and interactive products." },
    { time: "07:30 PM", title: "ROUND 2 PITCHES", desc: "Pitches from North Forest, Washington, and Yates High School companies." },
    { time: "08:20 PM", title: "JUDGES DELIBERATION", desc: "The executive panel deliberates on business viability, creativity, and presentation." },
    { time: "08:45 PM", title: "AWARDS CEREMONY", desc: "Presentation of seed funding and trophies to the G-Unity Hustle Tank champions!" },
  ];

  const judges = [
    { name: "Curtis '50 Cent' Jackson", title: "Founder, G-Unity Foundation", desc: "Award-winning entrepreneur, investor, and entertainment mogul." },
    { name: "Dr. Laura Thompson", title: "Dean of Business, UH", desc: "Expert in youth entrepreneurship and business incubation." },
    { name: "Marcus Sterling", title: "Managing Partner, Sterling Capital", desc: "Venture capitalist specializing in early-stage social impact startups." },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 overflow-y-auto bg-black/80 backdrop-blur-2xl animate-fade-in select-none">
      {/* Animated container box */}
      <div className="relative w-full max-w-5xl bg-neutral-950/95 border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(230,0,40,0.25)] overflow-hidden flex flex-col my-auto max-h-[90vh]">
        
        {/* Top Glow bar */}
        <div className="h-[4px] w-full bg-gradient-to-r from-red-600 via-neutral-900 to-[#d9f800]"></div>
        
        {/* Navigation/Header Bar inside Overlay */}
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-black/40">
          <div className="flex items-center gap-3">
            <img src="/logo/G-Unity G symbol_1.svg" alt="G-Unity" className="h-6 w-auto" />
            <span className="text-xs font-black tracking-widest text-[#e60028]">EVENT COMPENDIUM</span>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-[#e60028] hover:text-white transition-all duration-300 group cursor-pointer"
            aria-label="Close details"
          >
            <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-8 lg:p-12 space-y-12 scrollbar-thin scrollbar-thumb-white/10">
          
          {/* Top Hero Heading */}
          <div className="space-y-4 max-w-3xl">
            <span className="inline-block px-3 py-1 bg-[#d9f800]/10 border border-[#d9f800]/20 text-[#d9f800] text-[10px] font-bold rounded-full tracking-widest uppercase">
              LIVE MBA-STYLE COMPETITION
            </span>
            <h2 className="text-4xl lg:text-5xl font-black tracking-tight leading-none text-white uppercase">
              HUSTLE TANK EVENT INFO
            </h2>
            <p className="text-xs font-extrabold text-neutral-400 tracking-wider leading-relaxed uppercase">
              The culmination of HISD's most rigorous entrepreneurship initiative. Over the second semester, students have developed comprehensive business models, financial projections, and prototypes. Today, they present their concepts live to a panel of executive judges.
            </p>
          </div>

          {/* Core Info Panels Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Col: Interactive Timeline / Schedule */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                <Clock className="w-5 h-5 text-[#e60028]" />
                <h3 className="text-base font-black tracking-widest text-white uppercase">OFFICIAL ITINERARY</h3>
              </div>

              <div className="relative border-l border-white/10 pl-6 ml-3 space-y-6">
                {schedule.map((item, idx) => (
                  <div key={idx} className="relative group">
                    {/* Bullet marker */}
                    <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-neutral-800 border-2 border-neutral-600 group-hover:bg-[#e60028] group-hover:border-white transition-all duration-300"></div>
                    
                    <div className="space-y-1 bg-white/2 border border-white/5 p-4 rounded-xl hover:bg-white/5 hover:border-white/10 transition-all duration-300">
                      <span className="text-[10px] font-black text-[#e60028] tracking-widest block">{item.time}</span>
                      <h4 className="text-xs font-black text-white tracking-wide uppercase">{item.title}</h4>
                      <p className="text-[10px] font-semibold text-neutral-400 tracking-wider uppercase leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Col: Judges panel & Event Rules */}
            <div className="space-y-8">
              
              {/* Executive Judges panel */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6 backdrop-blur-md">
                <div className="flex items-center gap-3 border-b border-white/5 pb-3">
                  <Award className="w-5 h-5 text-[#d9f800]" />
                  <h3 className="text-xs font-black tracking-widest text-white uppercase">EXECUTIVE JUDGES</h3>
                </div>

                <div className="space-y-5">
                  {judges.map((judge, idx) => (
                    <div key={idx} className="space-y-1 group">
                      <h4 className="text-[11px] font-black text-[#d9f800] tracking-wide uppercase group-hover:text-white transition-colors">
                        {judge.name}
                      </h4>
                      <span className="text-[9px] font-bold text-neutral-400 block tracking-widest uppercase">
                        {judge.title}
                      </span>
                      <p className="text-[9.5px] font-medium text-neutral-500 tracking-wider uppercase leading-snug">
                        {judge.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Event Protocol info box */}
              <div className="bg-gradient-to-br from-neutral-900 to-black border border-white/5 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3 text-red-500">
                  <ShieldAlert className="w-5 h-5 shrink-0" />
                  <h3 className="text-xs font-black tracking-widest uppercase">ATTENDEE NOTICE</h3>
                </div>
                <ul className="space-y-2.5 text-[9.5px] font-bold text-neutral-400 tracking-wider uppercase leading-normal list-disc list-inside">
                  <li>SEATING IS FIRST-COME, FIRST-SERVED REGARDLESS OF RSVP.</li>
                  <li>DOORS SECURE PROMPTLY AT 06:00 PM FOR PITCH RECORDINGS.</li>
                  <li>PHOTOGRAPHY AND VIDEO ARE STRICTLY REGULATED.</li>
                  <li>DRESS CODE: DRESS TO IMPRESS / SEMI-FORMAL.</li>
                </ul>
              </div>

            </div>

          </div>

          {/* Showcase Callout */}
          <div className="bg-gradient-to-r from-red-600/10 via-neutral-900/40 to-[#d9f800]/10 border border-white/10 rounded-2xl p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 text-white shrink-0 mt-1">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-black text-white tracking-widest uppercase flex items-center gap-2">
                  STUDENT VENTURE SHOWCASE <Sparkles className="w-4 h-4 text-[#d9f800] animate-pulse" />
                </h4>
                <p className="text-[10px] font-semibold text-neutral-400 tracking-wider uppercase leading-relaxed max-w-xl">
                  Explore the lobby showcase starting at 5:30 PM! Meet the brilliant students behind the concepts, interact with functional prototypes, and purchase limited-edition products designed during the lab.
                </p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="bg-white text-black hover:bg-[#e60028] hover:text-white font-black text-[9px] tracking-widest px-6 py-3.5 rounded-xl uppercase transition-all duration-300 shrink-0 shadow-lg cursor-pointer"
            >
              CLOSE INFO & GET TICKETS
            </button>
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
