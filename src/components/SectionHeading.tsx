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

/** Section title with a bronze rule, an optional one-line introduction and a "see all" link. */
export const SectionHeading: React.FC<Props> = ({ title, intro, to, linkLabel, inverted, id }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t-2 border-bronze pt-5">
    <div className="max-w-2xl">
      <h2 id={id} className={`font-serif text-3xl sm:text-4xl font-semibold tracking-tight ${inverted ? 'text-white' : 'text-slate-950 dark:text-white'}`}>{title}</h2>
      {intro && <p className={`mt-2 text-base leading-relaxed ${inverted ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}`}>{intro}</p>}
    </div>
    {to && linkLabel && (
      <Link to={to} className={`text-sm font-semibold underline underline-offset-4 decoration-bronze hover:decoration-2 ${inverted ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
        {linkLabel}
      </Link>
    )}
  </div>
);
