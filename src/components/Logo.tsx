import React from 'react';

/** Ospreyn mark: an osprey's wing as a chevron over a carbon square, with one crimson baseline. Original artwork. */
export const LogoMark: React.FC<{ size?: number; className?: string; inverted?: boolean }> = ({ size = 34, className = '', inverted }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
    <rect width="40" height="40" style={{ fill: inverted ? 'var(--canvas)' : 'var(--ink)' }} />
    <path d="M6 27 L20 11 L34 27 L27 27 L20 19 L13 27Z" style={{ fill: inverted ? 'var(--ink)' : 'var(--canvas)' }} />
    <path d="M6 33H34" strokeWidth="2" style={{ stroke: 'var(--accent)' }} fill="none" />
  </svg>
);

export const Wordmark: React.FC<{ inverted?: boolean }> = () => (
  <span className="flex items-center">
    <span className="leading-none">
      <span className="block font-serif text-[1.65rem] font-semibold tracking-[-0.02em] text-slate-950 dark:text-slate-50">Ospreyn</span>
      <span className="block mt-1 text-[11px] font-medium text-slate-600 dark:text-slate-400">Economic research & policy</span>
    </span>
  </span>
);
