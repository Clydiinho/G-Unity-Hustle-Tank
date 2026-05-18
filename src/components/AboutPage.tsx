import { X, Calendar, MapPin, Clock, Award, Users, Trophy } from 'lucide-react';

interface AboutPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AboutPage({ isOpen, onClose }: AboutPageProps) {
  if (!isOpen) return null;

  const schools = [
    { name: "Kashmere High School", year: "Since 2021" },
    { name: "Wheatley High School", year: "Since 2021" },
    { name: "Worthing High School", year: "Since 2021" },
    { name: "North Forest High School", year: "Expansion" },
    { name: "Washington High School", year: "Expansion" },
    { name: "Yates High School", year: "Expansion" },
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
            <span className="text-xs font-black tracking-widest text-[#e60028]">G-UNITY HUSTLE TANK</span>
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
          
          {/* Hero Banner Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <span className="inline-block px-3 py-1 bg-red-600/10 border border-red-500/20 text-[#ff2a4a] text-[10px] font-bold rounded-full tracking-widest uppercase">
                G-UNITY BUSINESS LAB 2026
              </span>
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight leading-none text-white">
                WHAT IS THIS EVENT?
              </h2>
              <p className="text-sm font-extrabold text-neutral-400 tracking-wide leading-relaxed uppercase">
                An accelerated MBA-style business experience where extraordinary young high school entrepreneurs present their comprehensive business plans, competing live.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button className="bg-[#e60028] hover:bg-[#ff2a4a] text-white text-[10px] font-black px-6 py-3.5 rounded-xl tracking-widest uppercase shadow-[0_0_20px_rgba(230,0,40,0.3)] hover:shadow-[0_0_30px_rgba(230,0,40,0.5)] transition-all duration-300 cursor-pointer">
                  GET YOUR TICKETS TODAY
                </button>
              </div>
            </div>

            {/* Quick Facts glass card */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 lg:p-8 space-y-6 backdrop-blur-md relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl pointer-events-none"></div>
              
              <h3 className="text-xs font-black tracking-widest text-[#a0a0a0] border-b border-white/5 pb-3">
                EVENT SPECIFICATIONS
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-600/10 rounded-xl border border-red-500/15">
                    <Calendar className="w-5 h-5 text-[#e60028]" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-neutral-500 block tracking-widest">DATE</span>
                    <span className="text-sm font-black text-white tracking-wide">WEDNESDAY 05/20/2026</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-600/10 rounded-xl border border-red-500/15">
                    <Clock className="w-5 h-5 text-[#e60028]" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-neutral-500 block tracking-widest">TIME</span>
                    <span className="text-sm font-black text-white tracking-wide">6:00 PM - 9:00 PM</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#d9f800]/10 rounded-xl border border-[#d9f800]/15">
                    <MapPin className="w-5 h-5 text-[#d9f800]" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-neutral-500 block tracking-widest">VENUE</span>
                    <span className="text-sm font-black text-[#d9f800] tracking-wide leading-none">NRG ARENA</span>
                    <span className="text-xs font-bold text-neutral-400 block mt-1 tracking-wider">1 NRG PKWY, HOUSTON, TX 77054</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Narrative block */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="md:col-span-2 space-y-6">
              <h3 className="text-lg font-black tracking-widest text-white border-l-4 border-[#e60028] pl-4">
                THE BUSINESS LAB JOURNEY
              </h3>
              <div className="space-y-4 text-xs font-bold text-neutral-400 tracking-wider leading-relaxed uppercase">
                <p>
                  In 2021, the G-Unity Foundation launched a groundbreaking educational intervention program within the Houston Independent School District, beginning with Kashmere, Wheatley, and Worthing High Schools.
                </p>
                <p>
                  Now in its fourth year of expansion, the G-Unity Business Lab has grown to include North Forest, Washington, and Yates High Schools.
                </p>
                <p>
                  This year’s program was accelerated, taking place only during the second semester—challenging students to quickly immerse themselves in the rigorous, real-world experience of an MBA-style business environment. In the latter phase of the program, students formed companies and developed business concepts.
                </p>
                <p>
                  You will be hearing from the semi-finalists representing all six participating schools. Each judge has received comprehensive business plans that provide deeper insights to support their final evaluations.
                </p>
              </div>
            </div>

            {/* Motivational Quote glass panel */}
            <div className="bg-gradient-to-br from-neutral-900 to-black border border-white/5 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-[#d9f800]/5 rounded-full blur-2xl pointer-events-none"></div>
              <div className="space-y-4">
                <Award className="w-8 h-8 text-[#d9f800]" />
                <h4 className="text-sm font-extrabold tracking-widest text-[#a0a0a0]">THE VISION</h4>
                <p className="text-xs font-black text-white italic leading-relaxed tracking-wider">
                  "WE INVITE YOU TO ENJOY THIS GLIMPSE INTO THE FUTURE THROUGH THE EYES OF THESE EXTRAORDINARY YOUNG ENTREPRENEURS—AND TO JOIN US IN ENCOURAGING THEM TO 'HUSTLE HARDER, HUSTLE SMARTER'."
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 text-[9px] font-black tracking-widest text-[#e60028]">
                — G-UNITY FOUNDATION
              </div>
            </div>
          </div>

          {/* Participating Schools section */}
          <div className="space-y-6 pt-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-[#d9f800]" />
                <h3 className="text-lg font-black tracking-widest text-white">
                  PARTICIPATING HISD SCHOOLS
                </h3>
              </div>
              <span className="text-[10px] font-extrabold text-[#d9f800] tracking-widest">
                6 PRESTIGIOUS LABS
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {schools.map((school, index) => (
                <div 
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-xl p-4 text-center transition-all duration-300 hover:bg-[#e60028]/10 hover:border-[#e60028]/35 hover:-translate-y-1 cursor-default group"
                >
                  <Trophy className="w-5 h-5 text-[#a0a0a0] mx-auto mb-3 group-hover:text-[#e60028] transition-colors" />
                  <h4 className="text-[10px] font-black text-white tracking-wider uppercase leading-snug">
                    {school.name}
                  </h4>
                  <span className="text-[8px] font-extrabold text-[#a0a0a0] block mt-1 tracking-widest group-hover:text-white/80">
                    {school.year}
                  </span>
                </div>
              ))}
            </div>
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
