import { useState } from 'react';
import { X, Award, ShieldCheck, Mail, HeartHandshake, CheckCircle } from 'lucide-react';

interface SponsorshipPageProps {
  isOpen: boolean;
  onClose: () => void;
  onSponsorshipSubmit?: (company: string, tier: string) => void;
}

export default function SponsorshipPage({ isOpen, onClose, onSponsorshipSubmit }: SponsorshipPageProps) {
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    tier: 'Seed Founder',
    message: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  if (!isOpen) return null;

  const tiers = [
    { name: "Seed Founder", price: "$10,000", desc: "Directly funds student startup capital. Elite logo placement, VIP judges lounge access, and center-stage acknowledgement.", color: "border-[#d9f800] text-[#d9f800]" },
    { name: "Lab Sponsor", price: "$5,000", desc: "Funds lab equipment & resources for a specific HISD school. Showcase booth space & listing in all brochures.", color: "border-red-500 text-red-500" },
    { name: "Community Supporter", price: "$1,000", desc: "Supports operational costs & student event rewards. Digital program guide placement and 4 premium general tickets.", color: "border-white/20 text-white" }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.contactName.trim()) newErrors.contactName = 'Contact name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSuccess(true);
      if (onSponsorshipSubmit) {
        onSponsorshipSubmit(formData.companyName, formData.tier);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      companyName: '',
      contactName: '',
      email: '',
      tier: 'Seed Founder',
      message: ''
    });
    setIsSuccess(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 overflow-y-auto bg-black/80 backdrop-blur-2xl animate-fade-in select-none">
      <div className="relative w-full max-w-4xl bg-neutral-950/95 border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(230,0,40,0.25)] overflow-hidden flex flex-col my-auto max-h-[90vh]">
        
        {/* Top Glow bar */}
        <div className="h-[4px] w-full bg-gradient-to-r from-red-600 via-neutral-900 to-[#d9f800]"></div>
        
        {/* Navigation/Header Bar inside Overlay */}
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-black/40">
          <div className="flex items-center gap-3">
            <HeartHandshake className="w-5 h-5 text-[#d9f800]" />
            <span className="text-xs font-black tracking-widest text-[#e60028]">SPONSORSHIP PORTAL</span>
          </div>
          <button 
            onClick={() => { onClose(); resetForm(); }}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-[#e60028] hover:text-white transition-all duration-300 group cursor-pointer"
            aria-label="Close portal"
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
                  <span className="inline-block px-3 py-1 bg-[#d9f800]/10 border border-[#d9f800]/20 text-[#d9f800] text-[10px] font-bold rounded-full tracking-widest uppercase">
                    INVEST IN OUR FUTURE LEADERS
                  </span>
                  <h2 className="text-3xl font-black tracking-tight text-white uppercase">BECOME A SUPPORTER</h2>
                  <p className="text-[10px] font-semibold text-neutral-400 tracking-wider uppercase leading-relaxed">
                    Sponsoring G-Unity Hustle Tank is a direct investment in social equity and entrepreneurship. 100% of seed funding goes directly to student ventures.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">COMPANY OR ORGANIZATIONAL NAME</label>
                    <input 
                      type="text" 
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder="ENTER COMPANY NAME"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white placeholder-neutral-600 focus:outline-none focus:border-[#e60028] focus:bg-white/10 transition-all uppercase"
                    />
                    {errors.companyName && <p className="text-[9px] font-black text-red-500 tracking-widest">{errors.companyName.toUpperCase()}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">CONTACT PERSON NAME</label>
                    <input 
                      type="text" 
                      name="contactName"
                      value={formData.contactName}
                      onChange={handleInputChange}
                      placeholder="ENTER NAME"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white placeholder-neutral-600 focus:outline-none focus:border-[#e60028] focus:bg-white/10 transition-all uppercase"
                    />
                    {errors.contactName && <p className="text-[9px] font-black text-red-500 tracking-widest">{errors.contactName.toUpperCase()}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">EMAIL ADDRESS</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="ENTER EMAIL ADDRESS"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white placeholder-neutral-600 focus:outline-none focus:border-[#e60028] focus:bg-white/10 transition-all"
                    />
                    {errors.email && <p className="text-[9px] font-black text-red-500 tracking-widest">{errors.email.toUpperCase()}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">CHOOSE LEVEL</label>
                    <select
                      name="tier"
                      value={formData.tier}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white focus:outline-none focus:border-[#e60028] focus:bg-neutral-800 transition-all"
                    >
                      {tiers.map((tier, idx) => (
                        <option key={idx} value={tier.name} className="bg-neutral-950 font-bold uppercase">{tier.name.toUpperCase()} — {tier.price}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">INQUIRY OR SPECIAL REQUISITIONS</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="TELL US IF YOU WOULD LIKE TO ALLOCATE FUNDS TO A SPECIFIC HISD LAB..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white placeholder-neutral-600 focus:outline-none focus:border-[#e60028] focus:bg-white/10 transition-all uppercase resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#e60028] hover:bg-[#ff2a4a] hover:shadow-[0_0_25px_rgba(230,0,40,0.5)] text-white text-[10px] font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 tracking-[0.15em] cursor-pointer mt-6"
                  >
                    SUBMIT SPONSORSHIP INQUIRY PLEDGE
                  </button>
                </form>
              </div>

              {/* Side Col: Tier breakdowns */}
              <div className="lg:col-span-2 space-y-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                  <h3 className="text-xs font-black tracking-widest text-[#a0a0a0] border-b border-white/5 pb-2">
                    SPONSORSHIP TIERS
                  </h3>

                  <div className="space-y-4">
                    {tiers.map((tier, idx) => (
                      <div 
                        key={idx} 
                        onClick={() => setFormData(prev => ({ ...prev, tier: tier.name }))}
                        className={`p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                          formData.tier === tier.name 
                            ? 'bg-white/10 border-white/40 shadow-lg' 
                            : 'bg-white/2 border-white/5 hover:bg-white/5 hover:border-white/10'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] font-black text-white tracking-wide uppercase">{tier.name}</span>
                          <span className={`text-[9px] font-black tracking-wider border-b-[2px] pb-0.5 ${tier.color}`}>{tier.price}</span>
                        </div>
                        <p className="text-[9px] font-semibold text-neutral-400 mt-1.5 leading-relaxed uppercase tracking-wider">{tier.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tax-exempt Notice */}
                <div className="bg-neutral-900 border border-white/5 rounded-2xl p-4 flex items-center gap-3 text-emerald-400">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <span className="text-[8.5px] font-black tracking-widest uppercase leading-snug">
                    ALL CONTRIBUTIONS ARE FULLY TAX-DEDUCTIBLE UNDER 501(C)(3) EDUCATIONAL PROVISIONS.
                  </span>
                </div>
              </div>

            </div>
          ) : (
            /* Success confirmation View */
            <div className="flex flex-col items-center justify-center space-y-6 text-center animate-scale-up py-10">
              <CheckCircle className="w-16 h-16 text-[#d9f800] animate-bounce" />
              <div className="space-y-3 max-w-md">
                <h2 className="text-3xl font-black text-white tracking-tight uppercase">PLEDGE COMMITTED!</h2>
                <p className="text-sm font-black text-[#d9f800] tracking-widest uppercase">
                  THANK YOU, {formData.companyName.toUpperCase()}!
                </p>
                <p className="text-[10px] font-semibold text-neutral-400 tracking-wider uppercase leading-relaxed">
                  We are extremely honored by your pledge as a <span className="text-white">{formData.tier.toUpperCase()}</span>. A G-Unity executive coordinator will email you at <span className="text-white">{formData.email.toUpperCase()}</span> within 2 hours to finalize your logo integration and board seat.
                </p>
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  onClick={resetForm}
                  className="bg-white text-black hover:bg-neutral-200 text-[10px] font-black px-8 py-4 rounded-xl tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-md"
                >
                  MAKE ANOTHER CONTRIBUTORY PLEDGE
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
