import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '' }) => {
  return (
    <span className={`inline-flex items-center overflow-hidden h-8 w-[132px] select-none ${className}`}>
      <img
        src="/logo.png"
        alt="ToolboxBits"
        className="w-[132px] h-[132px] max-w-none object-contain dark:brightness-100 brightness-75 contrast-125"
        draggable={false}
      />
    </span>
  );
};
