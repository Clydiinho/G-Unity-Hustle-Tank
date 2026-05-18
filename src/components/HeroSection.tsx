import { useState, useRef } from 'react';
import { ArrowUpRight, Play, Volume2, VolumeX } from 'lucide-react';
import CountdownSection from './CountdownSection';

export default function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleVideoClick = () => {
    if (!videoRef.current) return;
    
    if (hasEnded) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = false;
      setIsMuted(false);
      videoRef.current.play().catch(err => console.log(err));
      setIsPlaying(true);
      setHasEnded(false);
    } else if (videoRef.current.paused) {
      videoRef.current.muted = isMuted;
      videoRef.current.play().catch(err => console.log(err));
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <div className="relative w-full min-h-[560px] lg:min-h-[620px] bg-black pt-36 px-10 pb-10 flex flex-col justify-between group overflow-hidden">
      {/* Background Layer with parallax feel & original backdrop image URL */}
      <div 
        className="absolute inset-0 z-[1] transition-transform duration-1000 group-hover:scale-[1.03]"
        style={{ 
          backgroundImage: 'linear-gradient(135deg, rgba(230,0,40,0.35) 0%, rgba(0,0,0,0.85) 100%), url("https://images.unsplash.com/photo-1614026480418-ba0ec4fa9445?q=80&w=1600")', 
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }} 
      />

      {/* Halftone dot pattern overlay with mix-blend-overlay */}
      <div 
        className="absolute inset-0 z-[2] pointer-events-none opacity-[0.22] mix-blend-overlay"
        style={{
          backgroundImage: 'radial-gradient(rgba(230,0,40,0.4) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.15) 1.5px, transparent 1.5px)',
          backgroundSize: '8px 8px, 8px 8px',
          backgroundPosition: '0 0, 4px 4px'
        }}
      />
      
      <div className="relative z-10 flex flex-col">
        <span className="text-[10px] font-bold tracking-widest text-[#a0a0a0] mb-6 whitespace-nowrap">G-UNITY BUSINESS LAB 2026</span>
        <h1 className="text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight">
          HUSTLE HARDER.<br />HUSTLE<br />SMARTER.
        </h1>
      </div>
      
      <div className="relative z-10 flex flex-col items-start gap-6 mt-8">
        <button className="bg-[#e60028] hover:bg-white hover:text-black hover:shadow-[0_0_25px_rgba(255,255,255,0.7)] text-white text-[10px] lg:text-xs font-bold pl-6 pr-1.5 py-1.5 rounded-full flex items-center gap-6 transition-all duration-300 tracking-[0.1em] group/btn cursor-pointer">
          ENTER THE TANK
          <div className="w-7 h-7 rounded-full border border-black/30 flex items-center justify-center bg-[#e60028] group-hover/btn:bg-black transition-colors duration-300">
            <ArrowUpRight className="w-4 h-4 group-hover/btn:text-white transition-all duration-300 group-hover/btn:rotate-45" strokeWidth={2.5} />
          </div>
        </button>
      </div>

      {/* Countdown Timer and iPhone 17 Pro Screen Mockup - Bottom Right Corner */}
      <div className="absolute bottom-10 right-10 z-20 flex flex-col items-end gap-5">
        {/* Apple iPhone 17 Pro Bezel Outline - Enlarged to w-[185px] h-[370px] */}
        <div 
          onClick={handleVideoClick}
          className="relative w-[185px] h-[370px] rounded-[40px] border-[3.5px] border-neutral-700 bg-[#0d0d0e] shadow-[0_25px_60px_rgba(0,0,0,0.85),_0_0_40px_rgba(230,0,40,0.15),_inset_0_0_4px_rgba(255,255,255,0.2)] select-none mr-4 transform hover:scale-[1.03] transition-transform duration-500 cursor-pointer overflow-hidden"
        >
          {/* Left Side Buttons (Volume keys) */}
          <div className="absolute -left-[4.5px] top-20 w-[1.5px] h-8 bg-neutral-600 rounded-l z-30" />
          <div className="absolute -left-[4.5px] top-30 w-[1.5px] h-8 bg-neutral-600 rounded-l z-30" />
          
          {/* Right Side Button (Power toggle) */}
          <div className="absolute -right-[4.5px] top-24 w-[1.5px] h-12 bg-neutral-600 rounded-r z-30" />
          
          {/* Ultra-slim Dynamic Island Screen Bezel */}
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-9 h-3 bg-black rounded-full z-30 flex items-center justify-center border border-neutral-900 shadow-inner">
            <div className="w-1 h-1 rounded-full bg-neutral-950 ml-auto mr-1.5" />
          </div>
          
          {/* Display Content Window */}
          <div className="absolute inset-0 w-full h-full overflow-hidden rounded-[36.5px] bg-neutral-950">
            {/* Sleek diagonal metallic reflection overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none z-20" />
            
            {/* Play/Unmute Screen Overlay (Displayed before clicking play) */}
            {!isPlaying && !hasEnded && (
              <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px] z-25 flex flex-col items-center justify-center gap-3 text-[9px] font-black tracking-widest text-white/90">
                <div className="w-12 h-12 rounded-full bg-[#e60028] border border-[#e60028]/35 flex items-center justify-center shadow-[0_0_20px_rgba(230,0,40,0.5)] scale-100 hover:scale-105 transition-transform duration-300">
                  <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                </div>
                <span className="text-center px-2 text-[8px] tracking-[0.2em] leading-normal mt-1">TAP TO PLAY<br />WITH SOUND</span>
              </div>
            )}

            {/* Replay Overlay (Fades in when video finishes playing) */}
            {hasEnded && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-xs z-25 flex flex-col items-center justify-center gap-2 text-[9px] font-black tracking-widest text-white/90">
                <div className="w-11 h-11 rounded-full bg-white/20 border border-white/30 flex items-center justify-center backdrop-blur-md shadow-lg scale-95 animate-pulse">
                  <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                </div>
                <span>REPLAY</span>
              </div>
            )}

            {/* Interactive Volume Mute Toggle Badge */}
            {isPlaying && !hasEnded && (
              <button 
                onClick={toggleMute}
                className="absolute bottom-4 right-4 z-30 bg-black/65 border border-white/10 hover:bg-black/95 text-white p-2 rounded-full backdrop-blur-md transition-all duration-300 flex items-center justify-center shadow-md scale-95"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#d9f800]" />}
              </button>
            )}
            
            {/* Fluid MP4 Video (Non-looping, starting unmuted) */}
            <video 
              ref={videoRef}
              src="/videos/Gunity 50 cent calling.mp4" 
              muted={isMuted}
              playsInline 
              onEnded={() => { setIsPlaying(false); setHasEnded(true); }}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Countdown Capsule */}
        <CountdownSection />
      </div>
    </div>
  );
}
