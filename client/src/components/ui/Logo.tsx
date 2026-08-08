import React from 'react';

export const Logo: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'md' }) => {
  return (
    <div className="flex items-center gap-3 select-none">
      <svg
        width={size === 'sm' ? 34 : 42}
        height={size === 'sm' ? 34 : 42}
        viewBox="0 0 64 64"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="12" fill="#0e1114" stroke="#d4a92e" strokeWidth="1.5" />
        <path
          d="M14 18h36M14 26h36M14 34h36M14 42h36M14 50h36"
          stroke="#d4a92e"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M14 20h10M40 20h10"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-none">
        <div className="font-display text-lg font-bold tracking-widest2 text-white">
          NAMANGAN
        </div>
        <div className="font-display text-xs font-semibold tracking-[0.4em] text-gold-400">
          STEEL
        </div>
      </div>
    </div>
  );
};
