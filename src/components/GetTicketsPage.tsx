import { useState } from 'react';
import { X, Calendar, MapPin, CheckCircle, Ticket, Download, ArrowRight, Sparkles } from 'lucide-react';

interface GetTicketsPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GetTicketsPage({ isOpen, onClose }: GetTicketsPageProps) {
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    school: 'General Public',
    ticketType: 'General Admission',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  if (!isOpen) return null;

  const ticketTypes = [
    { name: "General Admission", desc: "Access to main arena seating & Youth Venture Showcase.", price: "FREE (RSVP REQUIRED)" },
    { name: "VIP Access", desc: "Front row reserved seating, VIP lounge access, and exclusive showcase brochure.", price: "INVITATION ONLY" },
    { name: "Student/Educator Pass", desc: "Reserved seating block for active HISD students, teachers, and school staff.", price: "FREE (ID REQUIRED)" },
  ];

  const schools = [
    "General Public",
    "Kashmere High School",
    "Wheatley High School",
    "Worthing High School",
    "North Forest High School",
    "Washington High School",
    "Yates High School",
    "Sponsor / Partner Organization"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSuccess(true);
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      school: 'General Public',
      ticketType: 'General Admission',
    });
    setIsSuccess(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 overflow-y-auto bg-black/80 backdrop-blur-2xl animate-fade-in select-none">
      {/* Animated container box */}
      <div className="relative w-full max-w-4xl bg-neutral-950/95 border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(230,0,40,0.25)] overflow-hidden flex flex-col my-auto max-h-[90vh]">
        
        {/* Top Glow bar */}
        <div className="h-[4px] w-full bg-gradient-to-r from-red-600 via-neutral-900 to-[#d9f800]"></div>
        
        {/* Navigation/Header Bar inside Overlay */}
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-black/40">
          <div className="flex items-center gap-3">
            <img src="/logo/G-Unity G symbol_1.svg" alt="G-Unity" className="h-6 w-auto" />
            <span className="text-xs font-black tracking-widest text-[#e60028]">TICKET ACQUISITION</span>
          </div>
          <button 
            onClick={() => { onClose(); resetForm(); }}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-[#e60028] hover:text-white transition-all duration-300 group cursor-pointer"
            aria-label="Close ticket desk"
          >
            <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-thin scrollbar-thumb-white/10">
          
          {!isSuccess ? (
            /* Booking Form View */
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
              
              {/* Form Col: Inputs */}
              <div className="lg:col-span-3 space-y-6">
                <div className="space-y-2">
                  <span className="inline-block px-3 py-1 bg-red-600/10 border border-red-500/20 text-[#ff2a4a] text-[10px] font-bold rounded-full tracking-widest uppercase animate-pulse">
                    GET YOUR TICKETS TODAY
                  </span>
                  <h2 className="text-3xl font-black tracking-tight text-white uppercase">SECURE YOUR PASS</h2>
                  <p className="text-[10px] font-semibold text-neutral-400 tracking-wider uppercase">
                    Registration is free but strictly limited due to arena capacity limits. Fill out the credentials below to secure your entry pass.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">FULL NAME</label>
                    <input 
                      type="text" 
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="ENTER YOUR FULL NAME"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white placeholder-neutral-600 focus:outline-none focus:border-[#e60028] focus:bg-white/10 transition-all uppercase"
                    />
                    {errors.fullName && <p className="text-[9px] font-black text-red-500 tracking-widest">{errors.fullName.toUpperCase()}</p>}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">EMAIL ADDRESS</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="ENTER YOUR EMAIL ADDRESS"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white placeholder-neutral-600 focus:outline-none focus:border-[#e60028] focus:bg-white/10 transition-all"
                    />
                    {errors.email && <p className="text-[9px] font-black text-red-500 tracking-widest">{errors.email.toUpperCase()}</p>}
                  </div>

                  {/* School Affiliation */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">SCHOOL / LAB AFFILIATION</label>
                    <select
                      name="school"
                      value={formData.school}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white focus:outline-none focus:border-[#e60028] focus:bg-neutral-800 transition-all"
                    >
                      {schools.map((school, idx) => (
                        <option key={idx} value={school} className="bg-neutral-950 font-bold uppercase">{school.toUpperCase()}</option>
                      ))}
                    </select>
                  </div>

                  {/* Ticket selector */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">SELECT ENTRY LEVEL</label>
                    <select
                      name="ticketType"
                      value={formData.ticketType}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white focus:outline-none focus:border-[#e60028] focus:bg-neutral-800 transition-all"
                    >
                      {ticketTypes.map((ticket, idx) => (
                        <option key={idx} value={ticket.name} className="bg-neutral-950 font-bold uppercase">{ticket.name.toUpperCase()}</option>
                      ))}
                    </select>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#e60028] hover:bg-[#ff2a4a] hover:shadow-[0_0_25px_rgba(230,0,40,0.5)] text-white text-[10px] font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 tracking-[0.15em] cursor-pointer mt-6"
                  >
                    CONFIRM & REGISTER SECURE PASS
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Side Col: Pass tier breakdowns */}
              <div className="lg:col-span-2 space-y-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                  <h3 className="text-xs font-black tracking-widest text-[#a0a0a0] border-b border-white/5 pb-2">
                    ENTRY LEVEL DETAILS
                  </h3>

                  <div className="space-y-4">
                    {ticketTypes.map((ticket, idx) => (
                      <div 
                        key={idx} 
                        onClick={() => setFormData(prev => ({ ...prev, ticketType: ticket.name }))}
                        className={`p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                          formData.ticketType === ticket.name 
                            ? 'bg-[#e60028]/10 border-[#e60028]/50 shadow-[0_0_15px_rgba(230,0,40,0.15)]' 
                            : 'bg-white/2 border-white/5 hover:bg-white/5 hover:border-white/10'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] font-black text-white tracking-wide uppercase">{ticket.name}</span>
                          <span className={`text-[8px] font-black tracking-wider px-2 py-0.5 rounded ${
                            ticket.price.includes("VIP") ? "bg-[#d9f800] text-black" : "bg-white/10 text-white"
                          }`}>{ticket.price}</span>
                        </div>
                        <p className="text-[9px] font-bold text-neutral-400 mt-1.5 leading-relaxed uppercase tracking-wider">{ticket.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Secure Badge */}
                <div className="bg-neutral-900 border border-white/5 rounded-2xl p-4 flex items-center gap-3 text-[#d9f800]">
                  <Ticket className="w-5 h-5 shrink-0" />
                  <span className="text-[8.5px] font-black tracking-widest uppercase leading-snug">
                    THIS SYSTEM GENERATES A SECURE ENCRYPTED 2D DIGIPASS COMPATIBLE WITH APPLE WALLET.
                  </span>
                </div>
              </div>

            </div>
          ) : (
            /* Ticket Success Preview View */
            <div className="flex flex-col items-center justify-center space-y-8 animate-scale-up py-4">
              
              <div className="text-center space-y-2 max-w-md">
                <CheckCircle className="w-12 h-12 text-[#d9f800] mx-auto animate-bounce" />
                <h2 className="text-2xl font-black tracking-tight text-white uppercase">PASS SECURED SUCCESSFULLY!</h2>
                <p className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase leading-relaxed">
                  Your secure pass has been generated and queued for entry. A digital confirmation receipt has been sent to <span className="text-white">{formData.email.toUpperCase()}</span>.
                </p>
              </div>

              {/* STUNNING PREMIUM DIGIPASS CARD */}
              <div className="relative w-[340px] bg-gradient-to-b from-neutral-900 via-neutral-950 to-black border border-white/10 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.9)] overflow-hidden font-mono flex flex-col">
                {/* Red metallic reflection top bar */}
                <div className="h-[5px] w-full bg-[#e60028]"></div>

                {/* Card Header */}
                <div className="p-4 border-b border-white/5 flex justify-between items-center bg-black/40">
                  <div className="flex items-center gap-1.5">
                    <img src="/logo/G-Unity G symbol_1.svg" alt="" className="h-4 w-auto" />
                    <span className="text-[8px] font-black tracking-widest text-[#e60028]">G-UNITY BUSINESS LAB</span>
                  </div>
                  <span className="text-[7.5px] font-black text-[#d9f800] border border-[#d9f800]/30 rounded px-1.5 py-0.5 tracking-wider bg-[#d9f800]/5 uppercase">
                    {formData.ticketType}
                  </span>
                </div>

                {/* Ticket Details Panel */}
                <div className="p-5 space-y-4 text-left">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[7.5px] font-bold text-neutral-500 tracking-widest uppercase block">HUSTLER CARD</span>
                      <span className="text-[11px] font-black text-white tracking-wide uppercase truncate block">{formData.fullName}</span>
                    </div>
                    <div>
                      <span className="text-[7.5px] font-bold text-neutral-500 tracking-widest uppercase block">AFFILIATION</span>
                      <span className="text-[10px] font-black text-white tracking-wide uppercase truncate block">{formData.school}</span>
                    </div>
                  </div>

                  <div className="h-[1px] bg-white/5 my-1"></div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[7.5px] font-bold text-neutral-500 tracking-widest uppercase block">VENUE</span>
                      <span className="text-[10px] font-black text-white tracking-wide uppercase block">NRG ARENA</span>
                      <span className="text-[8px] text-neutral-400 block tracking-wider leading-none mt-0.5">HOUSTON, TX</span>
                    </div>
                    <div>
                      <span className="text-[7.5px] font-bold text-neutral-500 tracking-widest uppercase block">DATE / TIME</span>
                      <span className="text-[10px] font-black text-white tracking-wide uppercase block">05/20/2026</span>
                      <span className="text-[8px] text-neutral-400 block tracking-wider leading-none mt-0.5">6:00 PM - 9:00 PM</span>
                    </div>
                  </div>
                </div>

                {/* Barcode/Scan area */}
                <div className="bg-white p-4 mx-5 mb-5 rounded-lg flex flex-col items-center justify-center gap-1.5 shadow-inner">
                  {/* Faux generated barcode layout */}
                  <div className="flex gap-[2px] items-stretch h-10 w-full px-2">
                    {[1,2,4,1,2,1,4,2,3,1,2,1,4,1,2,1,2,3,4,1,2,1,4,2,1,4,1,3,2,1,4,2,1].map((w, i) => (
                      <div 
                        key={i} 
                        className="bg-black flex-1" 
                        style={{ opacity: w === 4 ? 0 : 1, transform: `scaleX(${w === 3 ? 1.5 : 1})` }}
                      ></div>
                    ))}
                  </div>
                  <span className="text-[8px] font-bold tracking-[0.4em] text-black">PASS-837482-GUNITY</span>
                </div>

                {/* Side punch hole aesthetic cuts */}
                <div className="absolute top-1/2 -translate-y-1/2 -left-3 w-6 h-6 rounded-full bg-neutral-950 border border-white/5 shadow-inner z-10"></div>
                <div className="absolute top-1/2 -translate-y-1/2 -right-3 w-6 h-6 rounded-full bg-neutral-950 border border-white/5 shadow-inner z-10"></div>
              </div>

              {/* Actions Grid */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="bg-white text-black hover:bg-neutral-200 text-[10px] font-black px-6 py-3.5 rounded-xl tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-300 shadow-md cursor-pointer">
                  <Download className="w-4 h-4 shrink-0" />
                  DOWNLOAD DIGITAL PASS (PDF)
                </button>
                <button 
                  onClick={resetForm}
                  className="border border-white/10 hover:border-white text-white text-[10px] font-black px-6 py-3.5 rounded-xl tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
                >
                  ACQUIRE ANOTHER TICKET
                </button>
              </div>

            </div>
          )}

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
