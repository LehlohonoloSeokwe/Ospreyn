import React from 'react';

/** Ospreyn mark: an osprey's wing in a bronze chevron over a navy square. Original artwork. */
export const LogoMark: React.FC<{ size?: number; className?: string }> = ({ size = 36, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
    <rect width="40" height="40" fill="#0b1d3b" />
    <path d="M6 27 L20 11 L34 27 L27 27 L20 19 L13 27Z" fill="#c9a45c" />
    <path d="M6 33H34" stroke="#c9a45c" strokeWidth="2" />
  </svg>
);

export const Wordmark: React.FC<{ inverted?: boolean }> = ({ inverted }) => (
  <span className="flex items-center gap-3">
    <LogoMark />
    <span className="leading-none">
      <span className={`block font-serif text-2xl font-semibold tracking-tight ${inverted ? 'text-white' : 'text-slate-950 dark:text-white'}`}>Ospreyn</span>
      <span className={`block mt-1 text-[11px] font-medium tracking-wide ${inverted ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>Economic research & policy</span>
    </span>
  </span>
);
