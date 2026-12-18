import React from 'react';

interface AdSlotProps {
  label?: string;
  className?: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({
  label = 'Ad Space • Supporting Free Tools',
  className = '',
}) => {
  return (
    <div
      className={`rounded-xl border border-slate-200 dark:border-white/[0.07] bg-slate-100/70 dark:bg-[#0D131D]/90 px-5 py-4 flex flex-col items-center justify-center text-center ${className}`}
    >
      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</span>
      <span className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
        (Google AdSense Placeholder)
      </span>
    </div>
  );
};
