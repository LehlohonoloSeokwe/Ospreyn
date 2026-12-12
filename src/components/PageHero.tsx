import React from 'react';
import { Photo } from './Photo';

interface PageHeroProps {
  slot: string;
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  /** Registry and reference pages set this to drop the photograph and give the text the full measure. */
  compact?: boolean;
}

/** Opening of every inner page: a heavy rule, the headline set on the page itself, and a photograph held to a side column. */
export const PageHero: React.FC<PageHeroProps> = ({ slot, eyebrow, title, intro, children, compact }) => (
  <header className="border-b border-slate-200 dark:border-slate-800">
    <div className="frame pt-8 pb-10 sm:pt-10 sm:pb-12">
      <div className="border-t-2 border-slate-950 dark:border-slate-200 pt-6 grid lg:grid-cols-12 gap-8 lg:gap-14 items-end">
        <div className={compact ? 'lg:col-span-9' : 'lg:col-span-7'}>
          {eyebrow && <p className="text-sm font-medium text-accent mb-3">{eyebrow}</p>}
          <h1 className="font-serif text-[2.25rem] sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.05] tracking-[-0.022em] text-slate-950 dark:text-white">{title}</h1>
          {intro && <p className="mt-5 text-[1.0625rem] sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-[62ch]">{intro}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>
        {!compact && (
          <div className="lg:col-span-5">
            <Photo slot={slot} priority sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/3] w-full" />
          </div>
        )}
      </div>
    </div>
  </header>
);
