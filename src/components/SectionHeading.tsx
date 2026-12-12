import React from 'react';
import { Link } from 'react-router-dom';

interface Props {
  title: string;
  intro?: string;
  to?: string;
  linkLabel?: string;
  inverted?: boolean;
  id?: string;
}

/** Section opener: a strong hairline, a serif title, an optional one-line introduction and a "see all" link. */
export const SectionHeading: React.FC<Props> = ({ title, intro, to, linkLabel, inverted, id }) => (
  <div className={`mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-t pt-3 ${inverted ? 'border-white' : 'border-slate-950 dark:border-slate-200'}`}>
    <div className="max-w-2xl">
      <h2 id={id} className={`font-serif text-[1.75rem] sm:text-3xl font-semibold leading-tight tracking-[-0.015em] ${inverted ? 'text-white' : 'text-slate-950 dark:text-white'}`}>{title}</h2>
      {intro && <p className={`mt-1.5 text-[15px] leading-relaxed ${inverted ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'}`}>{intro}</p>}
    </div>
    {to && linkLabel && (
      <Link to={to} className={`text-sm font-medium underline underline-offset-4 decoration-1 hover:decoration-2 ${inverted ? 'text-white' : 'text-accent'}`}>
        {linkLabel}
      </Link>
    )}
  </div>
);
