import React, { useEffect, useState } from 'react';

export const SplashPopup: React.FC = () => {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible');

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase('fading'), 1200);
    const doneTimer = setTimeout(() => setPhase('done'), 1500);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center pointer-events-none transition-opacity duration-300 ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <img
        src="/favicon.png"
        alt="ToolboxBits"
        className={`w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_0_24px_rgba(16,185,129,0.5)] transition-transform duration-300 ${
          phase === 'fading' ? 'scale-95' : 'scale-100 animate-fade-in-up'
        }`}
        draggable={false}
      />
    </div>
  );
};
