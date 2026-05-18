import { useEffect, useState, useCallback } from 'react';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [phase, setPhase] = useState<'intro' | 'expand' | 'dissolve'>('intro');

  const handleComplete = useCallback(() => {
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    // Phase 1: Intro spin + gentle scale (0 - 2.2s)
    // Phase 2: Expand — logo scales massively, fills viewport (2.2s - 3.4s)
    const expandTimer = setTimeout(() => setPhase('expand'), 2200);
    // Phase 3: Dissolve — background morphs into hero, logo fades (3.4s - 4.2s)
    const dissolveTimer = setTimeout(() => setPhase('dissolve'), 3400);
    // Done
    const completeTimer = setTimeout(() => handleComplete(), 4200);

    return () => {
      clearTimeout(expandTimer);
      clearTimeout(dissolveTimer);
      clearTimeout(completeTimer);
    };
  }, [handleComplete]);

  return (
    <div
      className="fixed inset-0 z-[100] overflow-hidden"
      style={{ willChange: 'opacity' }}
    >
      <style>{`
        /* ── Phase 1: Gentle spin + breathe scale ── */
        @keyframes cinematicSpin {
          0%   { transform: rotate(0deg)   scale(1);   }
          30%  { transform: rotate(108deg) scale(1.08); }
          60%  { transform: rotate(360deg) scale(1.15); }
          100% { transform: rotate(720deg) scale(1.2);  }
        }

        /* ── Phase 2: Explosive scale-up to fill viewport ── */
        @keyframes cinematicExpand {
          0%   { transform: rotate(720deg) scale(1.2);  opacity: 1; }
          40%  { transform: rotate(900deg) scale(8);    opacity: 0.85; }
          100% { transform: rotate(1080deg) scale(55);  opacity: 0.6; }
        }

        /* ── Phase 3: Final dissolve ── */
        @keyframes cinematicDissolve {
          0%   { opacity: 0.6; }
          100% { opacity: 0;   }
        }

        /* ── Subtle ambient glow pulse behind logo ── */
        @keyframes glowPulse {
          0%, 100% { opacity: 0.15; transform: scale(1);   }
          50%      { opacity: 0.35; transform: scale(1.25); }
        }

        /* ── Neon loading line ── */
        @keyframes loadLine {
          0%   { width: 0%;   background: #e60028; box-shadow: 0 0 8px #e60028,  0 0 20px #e60028;  }
          35%  { width: 35%;  background: #ff4a2e; box-shadow: 0 0 12px #ff4a2e, 0 0 25px #ff4a2e; }
          70%  { width: 70%;  background: #ff8800; box-shadow: 0 0 14px #ff8800, 0 0 30px #ff8800; }
          100% { width: 100%; background: #d9f800; box-shadow: 0 0 18px #d9f800, 0 0 40px #d9f800; }
        }

        /* ── Background morph to hero ── */
        @keyframes bgMorph {
          0%   { opacity: 0; }
          100% { opacity: 1; }
        }

        .loader-logo {
          will-change: transform, opacity;
          animation: cinematicSpin 2.2s cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
        }
        .loader-logo.phase-expand {
          animation: cinematicSpin 2.2s cubic-bezier(0.25, 0.1, 0.25, 1) forwards,
                     cinematicExpand 1.2s cubic-bezier(0.4, 0, 0.2, 1) 0s forwards;
          animation-delay: 0s, 0s;
          /* Override: just run expand from current state */
          animation: cinematicExpand 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        .loader-logo.phase-dissolve {
          animation: cinematicDissolve 0.8s ease-out forwards;
          transform: rotate(1080deg) scale(55);
        }

        .loader-glow {
          animation: glowPulse 2s ease-in-out infinite;
          will-change: opacity, transform;
        }

        .loader-line {
          animation: loadLine 3.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          will-change: width, background, box-shadow;
        }

        .loader-bg-morph {
          animation: bgMorph 1s ease-out forwards;
          will-change: opacity;
        }
      `}</style>

      {/* Base black background */}
      <div className="absolute inset-0 bg-black z-[1]" />

      {/* Hero background that fades in during dissolve phase */}
      {phase === 'dissolve' && (
        <div
          className="absolute inset-0 z-[2] loader-bg-morph"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgba(230,0,40,0.35) 0%, rgba(0,0,0,0.85) 100%), url("https://images.unsplash.com/photo-1614026480418-ba0ec4fa9445?q=80&w=1600")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}

      {/* Subtle radial vignette */}
      <div
        className="absolute inset-0 z-[3] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      {/* Ambient glow behind logo */}
      <div className="absolute inset-0 z-[4] flex items-center justify-center pointer-events-none">
        <div
          className="w-40 h-40 md:w-56 md:h-56 rounded-full loader-glow"
          style={{
            background: 'radial-gradient(circle, rgba(230,0,40,0.3) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Center Logo */}
      <div className="absolute inset-0 z-[5] flex items-center justify-center">
        <img
          src="/logo/G-Unity G symbol_1.svg"
          alt="G-Unity"
          className={`w-24 h-24 md:w-32 md:h-32 object-contain loader-logo ${
            phase === 'expand' ? 'phase-expand' : ''
          } ${phase === 'dissolve' ? 'phase-dissolve' : ''}`}
          style={{
            filter:
              phase === 'intro'
                ? 'brightness(2) drop-shadow(0 0 20px rgba(255,255,255,0.4))'
                : phase === 'expand'
                ? 'brightness(1.5) drop-shadow(0 0 40px rgba(230,0,40,0.6)) hue-rotate(-10deg)'
                : 'brightness(1) drop-shadow(0 0 60px rgba(217,248,0,0.5))',
            transition: 'filter 1.2s ease-out',
          }}
        />
      </div>

      {/* Neon progress line at the bottom */}
      {phase !== 'dissolve' && (
        <div className="absolute bottom-0 left-0 w-full h-[2px] z-[6] bg-white/5">
          <div className="h-full loader-line rounded-r-full" />
        </div>
      )}
    </div>
  );
}
