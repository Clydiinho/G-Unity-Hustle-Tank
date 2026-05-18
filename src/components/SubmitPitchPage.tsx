import { useState } from 'react';
import { X, Award, FileText, Play, CheckCircle, UploadCloud, Link as LinkIcon, ShieldCheck } from 'lucide-react';

interface SubmitPitchPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SubmitPitchPage({ isOpen, onClose }: SubmitPitchPageProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    projectName: '',
    school: 'Kashmere High School',
    founders: '',
    videoLink: '',
    deckUploaded: false,
    deckName: '',
    summary: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  if (!isOpen) return null;

  const schools = [
    "Kashmere High School",
    "Wheatley High School",
    "Worthing High School",
    "North Forest High School",
    "Washington High School",
    "Yates High School",
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const simulateDeckUpload = () => {
    setFormData(prev => ({
      ...prev,
      deckUploaded: true,
      deckName: `${formData.projectName ? formData.projectName.replace(/\s+/g, '_') : 'STUDENT_VENTURE'}_PITCH_DECK.PDF`
    }));
    if (errors.deck) {
      setErrors(prev => ({ ...prev, deck: '' }));
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.projectName.trim()) newErrors.projectName = 'Project / Company Name is required';
    if (!formData.founders.trim()) newErrors.founders = 'Founder Name(s) are required';
    if (!formData.deckUploaded) newErrors.deck = 'You must upload your Slide Deck (PDF)';
    if (!formData.summary.trim() || formData.summary.length < 20) {
      newErrors.summary = 'Summary must be at least 20 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
    }
  };

  const resetForm = () => {
    setFormData({
      projectName: '',
      school: 'Kashmere High School',
      founders: '',
      videoLink: '',
      deckUploaded: false,
      deckName: '',
      summary: ''
    });
    setIsSubmitted(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 overflow-y-auto bg-black/85 backdrop-blur-2xl animate-fade-in select-none">
      <div className="relative w-full max-w-4xl bg-neutral-950/95 border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(230,0,40,0.25)] overflow-hidden flex flex-col my-auto max-h-[90vh]">
        
        {/* Top Glow boundary */}
        <div className="h-[4px] w-full bg-gradient-to-r from-red-600 via-neutral-900 to-[#d9f800]"></div>
        
        {/* Navigation/Header Bar inside Overlay */}
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-black/40">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#d9f800]" />
            <span className="text-xs font-black tracking-widest text-[#e60028]">PITCH SUBMISSION DESK</span>
          </div>
          <button 
            onClick={() => { onClose(); resetForm(); }}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-[#e60028] hover:text-white transition-all duration-300 group cursor-pointer"
            aria-label="Close desk"
          >
            <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-thin scrollbar-thumb-white/10">
          
          {!isSubmitted ? (
            /* Submission Mode */
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
              
              {/* Form Col */}
              <div className="lg:col-span-3 space-y-6 text-left">
                <div className="space-y-2">
                  <span className="inline-block px-3 py-1 bg-red-600/10 border border-red-500/20 text-red-500 text-[10px] font-bold rounded-full tracking-widest uppercase">
                    SUBMIT TO JUDGES EVALUATION
                  </span>
                  <h2 className="text-3xl font-black tracking-tight text-white uppercase">SUBMIT YOUR VENTURE</h2>
                  <p className="text-[10px] font-semibold text-neutral-400 tracking-wider uppercase leading-relaxed">
                    Provide your slide deck, team details, and elevator description. Live pitches take place at NRG Arena on Wednesday, May 20, 2026.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">PROJECT / COMPANY NAME</label>
                    <input 
                      type="text" 
                      name="projectName"
                      value={formData.projectName}
                      onChange={handleInputChange}
                      placeholder="ENTER COMPANY NAME"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white placeholder-neutral-600 focus:outline-none focus:border-[#e60028] focus:bg-white/10 transition-all uppercase"
                    />
                    {errors.projectName && <p className="text-[9px] font-black text-red-500 tracking-widest">{errors.projectName.toUpperCase()}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">SCHOOL LAB LABELS</label>
                      <select 
                        name="school"
                        value={formData.school}
                        onChange={handleInputChange}
                        className="w-full bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white focus:outline-none focus:border-[#e60028] focus:bg-neutral-800 transition-all"
                      >
                        {schools.map((sch, i) => (
                          <option key={i} value={sch} className="bg-neutral-950 uppercase">{sch.toUpperCase()}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">FOUNDER NAME(S)</label>
                      <input 
                        type="text" 
                        name="founders"
                        value={formData.founders}
                        onChange={handleInputChange}
                        placeholder="ENTER FOUNDERS NAMES"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white placeholder-neutral-600 focus:outline-none focus:border-[#e60028] focus:bg-white/10 transition-all uppercase"
                      />
                      {errors.founders && <p className="text-[9px] font-black text-red-500 tracking-widest">{errors.founders.toUpperCase()}</p>}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">SLIDE DECK PITCH (PDF ONLY)</label>
                    <div 
                      onClick={simulateDeckUpload}
                      className={`w-full border-2 border-dashed rounded-2xl p-5 text-center transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-2 ${
                        formData.deckUploaded 
                          ? 'border-emerald-500/40 bg-emerald-500/5 text-emerald-400' 
                          : 'border-white/10 bg-white/2 hover:bg-white/5 hover:border-white/20'
                      }`}
                    >
                      <UploadCloud className={`w-8 h-8 ${formData.deckUploaded ? 'text-emerald-400' : 'text-neutral-500'}`} />
                      <span className="text-[10px] font-black tracking-widest uppercase">
                        {formData.deckUploaded ? 'SLIDE DECK UPLOADED SUCCESSFULLY!' : 'CLICK TO UPLOAD SLIDE DECK'}
                      </span>
                      <span className="text-[8px] font-bold text-neutral-500 tracking-widest uppercase block mt-1">
                        {formData.deckUploaded ? formData.deckName : 'MAX FILE SIZE: 20MB (REQUIRED)'}
                      </span>
                    </div>
                    {errors.deck && <p className="text-[9px] font-black text-red-500 tracking-widest">{errors.deck.toUpperCase()}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">ELEVATOR VIDEO pitch LINK (OPTIONAL)</label>
                    <div className="relative">
                      <input 
                        type="url" 
                        name="videoLink"
                        value={formData.videoLink}
                        onChange={handleInputChange}
                        placeholder="HTTPS://DRIVE.GOOGLE.COM/FILE/... OR YOUTUBE.COM/WATCH"
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-xs font-bold tracking-wider text-white placeholder-neutral-600 focus:outline-none focus:border-[#e60028] focus:bg-white/10 transition-all"
                      />
                      <LinkIcon className="w-4 h-4 text-neutral-600 absolute left-4 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-neutral-400 tracking-widest block uppercase">EXECUTIVE VENTURE SUMMARY</label>
                    <textarea 
                      name="summary"
                      value={formData.summary}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="DESCRIBE YOUR PRODUCT, PROBLEM SOLVED, TARGET MARKET, AND REVENUE SCHEMES IN DETAIL..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-white placeholder-neutral-600 focus:outline-none focus:border-[#e60028] focus:bg-white/10 transition-all uppercase resize-none"
                    />
                    {errors.summary && <p className="text-[9px] font-black text-red-500 tracking-widest">{errors.summary.toUpperCase()}</p>}
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#e60028] hover:bg-[#ff2a4a] hover:shadow-[0_0_25px_rgba(230,0,40,0.4)] text-white text-[10px] font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 tracking-[0.15em] cursor-pointer mt-6"
                  >
                    SUBMIT TO HUSTLE TANK COMMISSION
                  </button>
                </form>
              </div>

              {/* Side Protocol Guidelines */}
              <div className="lg:col-span-2 space-y-4 text-left">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                  <h3 className="text-xs font-black tracking-widest text-[#a0a0a0] border-b border-white/5 pb-2">
                    SUBMISSION PROTOCOLS
                  </h3>

                  <div className="space-y-4">
                    <div className="p-3 bg-neutral-900 border border-white/5 rounded-xl space-y-1">
                      <span className="text-[9px] font-black text-white tracking-widest block uppercase">01 / SCHOOL ELIGIBILITY</span>
                      <p className="text-[8.5px] font-bold text-neutral-400 leading-relaxed uppercase tracking-wider">
                        MUST BE REGISTERED IN AN HISTORIC G-UNITY BUSINESS LAB WITHIN KASHMERE, WHEATLEY, WORTHING, NORTH FOREST, WASHINGTON, OR YATES HIGH SCHOOLS.
                      </p>
                    </div>

                    <div className="p-3 bg-neutral-900 border border-white/5 rounded-xl space-y-1">
                      <span className="text-[9px] font-black text-white tracking-widest block uppercase">02 / DECK SPECIFICATIONS</span>
                      <p className="text-[8.5px] font-bold text-neutral-400 leading-relaxed uppercase tracking-wider">
                        10-SLIDE MAXIMUM IN PDF FORMAT. SLIDES MUST LOGICALLY OUTLINE: PROBLEM, SOLUTION, MARKET SIZE, REVENUE PROJECTIONS, AND SOCIAL TARGETS.
                      </p>
                    </div>

                    <div className="p-3 bg-neutral-900 border border-white/5 rounded-xl space-y-1">
                      <span className="text-[9px] font-black text-white tracking-widest block uppercase">03 / JUDGES STANDARDS</span>
                      <p className="text-[8.5px] font-bold text-neutral-400 leading-relaxed uppercase tracking-wider">
                        EACH COMPANY SUBMITTING WILL HAVE THEIR COMPLETE DOSSIERS TRANSFERRED SECURELY TO THE EXECUTIVE PANEL LED BY CURTIS "50 CENT" JACKSON III.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Secure Badge */}
                <div className="bg-neutral-900 border border-white/5 rounded-2xl p-4 flex items-center gap-3 text-red-500">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <span className="text-[8.5px] font-black tracking-widest uppercase leading-snug">
                    ALL PITCH DATA IS PROTECTED UNDER CURATORS NDA EDUCATION PROVISIONS.
                  </span>
                </div>
              </div>

            </div>
          ) : (
            /* Success confirmation certificate view */
            <div className="flex flex-col items-center justify-center space-y-6 text-center animate-scale-up py-8">
              
              {/* Premium digital certificate badge */}
              <div className="relative max-w-lg w-full bg-gradient-to-br from-neutral-900 to-black border-2 border-[#d9f800] rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#d9f800]/10 rounded-full blur-2xl pointer-events-none"></div>
                
                <div className="space-y-6">
                  <div className="flex justify-center">
                    <CheckCircle className="w-12 h-12 text-[#d9f800] animate-bounce" />
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[9px] font-black text-[#d9f800] tracking-widest uppercase block">
                      OFFICIAL ACCREDITATION
                    </span>
                    <h3 className="text-2xl font-black text-white tracking-tight uppercase leading-none">
                      PITCH COMMITTED
                    </h3>
                    <span className="text-[9px] font-bold text-neutral-500 tracking-widest block mt-0.5">
                      G-UNITY HUSTLE TANK COMMISSION
                    </span>
                  </div>

                  {/* Divider line */}
                  <div className="h-[1px] bg-white/10 my-3"></div>

                  <div className="grid grid-cols-2 gap-4 text-left">
                    <div>
                      <span className="text-[7.5px] font-bold text-neutral-500 tracking-widest uppercase block">VENTURE</span>
                      <span className="text-[10px] font-black text-white tracking-wide uppercase truncate block">{formData.projectName}</span>
                    </div>
                    <div>
                      <span className="text-[7.5px] font-bold text-neutral-500 tracking-widest uppercase block">AFFILIATED SCHOOL</span>
                      <span className="text-[10px] font-black text-[#d9f800] tracking-wide uppercase truncate block">{formData.school}</span>
                    </div>
                    <div>
                      <span className="text-[7.5px] font-bold text-neutral-500 tracking-widest uppercase block">LEAD FOUNDERS</span>
                      <span className="text-[10px] font-black text-white tracking-wide uppercase truncate block">{formData.founders}</span>
                    </div>
                    <div>
                      <span className="text-[7.5px] font-bold text-neutral-500 tracking-widest uppercase block">SLIDE FILE DECK</span>
                      <span className="text-[10px] font-black text-neutral-400 tracking-wide uppercase truncate block">{formData.deckName}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/5 flex flex-col items-center gap-2">
                    <span className="text-[7.5px] font-bold text-neutral-500 tracking-widest uppercase">ENCRYPTED RECEIPT HASH</span>
                    <span className="text-[9px] font-mono font-black text-white tracking-widest uppercase">
                      #GUP-2026-HT9874-{formData.projectName.length}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 max-w-md">
                <p className="text-[9px] font-semibold text-neutral-400 tracking-wider uppercase leading-relaxed">
                  Congratulations to your team on submitting your company pitch deck! Your plans have been securely uploaded to the judges portal. The semi-finalist roster evaluations will conclude on Friday, May 15, 2026, at 5:00 PM.
                </p>
              </div>

              <div className="flex gap-4 pt-2">
                <button 
                  onClick={resetForm}
                  className="bg-white text-black hover:bg-neutral-200 text-[10px] font-black px-8 py-4 rounded-xl tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-md"
                >
                  SUBMIT A SECOND VENTURE CONCEPT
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
