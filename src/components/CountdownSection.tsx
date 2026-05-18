import { useState, useEffect } from 'react';

// You can customize the target date of the countdown timer here!
const TARGET_DATE = new Date('2026-05-20T18:00:00');

export default function CountdownSection() {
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
    <div className="bg-black/35 backdrop-blur-xl border border-white/10 border-r-red-500/15 border-b-red-500/15 p-4 px-5 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.55),_0_0_20px_rgba(230,0,40,0.1)] flex flex-col gap-1.5 min-w-[260px] select-none">
      <div className="text-[8px] font-black tracking-[0.2em] text-[#e60028]">
        DAYS / HOURS / MINUTES / SECONDS
      </div>
      <div 
        className="text-2xl lg:text-3xl font-black text-[#ff2a4a] tracking-widest leading-none" 
        style={{ textShadow: '0 0 15px rgba(230,0,40,0.6)', fontVariantNumeric: 'tabular-nums' }}
      >
        {days}:{hours}:{minutes}:{seconds}
      </div>
    </div>
  );
}
