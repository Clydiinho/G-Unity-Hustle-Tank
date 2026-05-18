import { X, AlertTriangle, Info, MapPin } from 'lucide-react';

interface EventConditionsPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EventConditionsPage({ isOpen, onClose }: EventConditionsPageProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 overflow-y-auto bg-black/85 backdrop-blur-2xl animate-fade-in select-none">
      <div className="relative w-full max-w-4xl bg-neutral-950/95 border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(230,0,40,0.25)] overflow-hidden flex flex-col my-auto max-h-[90vh]">
        
        <div className="h-[4px] w-full bg-gradient-to-r from-red-600 via-neutral-900 to-[#d9f800]"></div>
        
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-black/40">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-[#e60028]" />
            <span className="text-xs font-black tracking-widest text-[#e60028]">EVENT CONDITIONS</span>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-[#e60028] hover:text-white transition-all duration-300 group cursor-pointer"
            aria-label="Close page"
          >
            <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 scrollbar-thin scrollbar-thumb-white/10 text-left">
          <div className="space-y-2">
            <span className="text-[10px] font-black text-[#d9f800] tracking-widest uppercase">ATTENDEE GUIDELINES</span>
            <h2 className="text-3xl font-black text-white tracking-tight uppercase">NRG ARENA POLICIES</h2>
            <p className="text-[10.5px] font-bold text-neutral-400 tracking-wider uppercase leading-relaxed">
              REVIEW THE FOLLOWING POLICIES TO ENSURE A SMOOTH EXPERIENCE AT THE LIVE HUSTLE TANK SHOWCASE ON MAY 20, 2026.
            </p>
          </div>

          <div className="h-[1px] bg-white/5"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <section className="space-y-2.5">
                <h3 className="text-sm font-black text-white tracking-wider flex items-center gap-2">
                  <span className="text-[#e60028] font-mono">01.</span> ADMISSION & TICKETING
                </h3>
                <p className="text-[10.5px] font-bold text-neutral-400 uppercase tracking-wide leading-relaxed">
                  All attendees must present a valid digital ticket or RSVP confirmation at the door. VIP sponsors will have expedited entry via the designated VIP lanes.
                </p>
              </section>
              <section className="space-y-2.5">
                <h3 className="text-sm font-black text-white tracking-wider flex items-center gap-2">
                  <span className="text-[#e60028] font-mono">02.</span> BAG POLICY
                </h3>
                <p className="text-[10.5px] font-bold text-neutral-400 uppercase tracking-wide leading-relaxed">
                  NRG Arena enforces a strict clear bag policy. Backpacks, oversized totes, and large purses are strictly prohibited. Small clutch bags (no larger than 4.5" x 6.5") are permitted.
                </p>
              </section>
              <section className="space-y-2.5">
                <h3 className="text-sm font-black text-white tracking-wider flex items-center gap-2">
                  <span className="text-[#e60028] font-mono">03.</span> MEDIA CAPTURE
                </h3>
                <p className="text-[10.5px] font-bold text-neutral-400 uppercase tracking-wide leading-relaxed">
                  Professional cameras with detachable lenses and tripods are not permitted without approved press credentials. Mobile phone photography is allowed, but flash must be disabled during the student pitches.
                </p>
              </section>
            </div>

            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                <h4 className="text-xs font-black tracking-widest text-[#a0a0a0] border-b border-white/5 pb-2">
                  LOCATION DETAILS
                </h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-white">
                    <MapPin className="w-5 h-5 text-[#d9f800] mt-0.5" />
                    <div>
                      <span className="text-[10px] font-black tracking-widest uppercase block">NRG ARENA</span>
                      <span className="text-[8.5px] font-bold text-neutral-400 uppercase mt-1 block">1 NRG PKWY, HOUSTON, TX 77054</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-black border-t border-white/5 flex flex-wrap justify-between items-center gap-4">
          <div className="text-[9px] font-bold text-neutral-500 tracking-widest uppercase">
            © 2026 G-UNITY FOUNDATION. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </div>
  );
}
