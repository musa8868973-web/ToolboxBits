import React, { useEffect, useState } from 'react';

export const SplashPopup: React.FC = () => {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible');

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase('fading'), 950);
    const doneTimer = setTimeout(() => setPhase('done'), 1200);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#060A0F]/85 backdrop-blur-md transition-opacity duration-250 pointer-events-none ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className={`relative flex flex-col items-center justify-center p-7 rounded-3xl border border-emerald-500/25 bg-[#0F1722]/95 shadow-[0_0_60px_rgba(16,185,129,0.25)] transition-transform duration-300 ${
          phase === 'fading' ? 'scale-95' : 'scale-100 animate-fade-in-up'
        }`}
      >
        <div className="absolute inset-0 rounded-3xl bg-emerald-500/10 blur-xl -z-10" />
        <img
          src="/favicon.png"
          alt="ToolboxBits"
          className="w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-[0_0_18px_rgba(16,185,129,0.45)]"
          draggable={false}
        />
      </div>
    </div>
  );
};
