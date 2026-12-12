import React from 'react';
import { Photo } from './Photo';

interface PageHeroProps {
  slot: string;
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}

/** The standard opening band for every inner page: photograph, serif headline, short introduction. */
export const PageHero: React.FC<PageHeroProps> = ({ slot, eyebrow, title, intro, children }) => (
  <section className="relative isolate bg-slate-950 text-white">
    <Photo slot={slot} priority sizes="100vw" className="absolute inset-0 -z-10" />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/30" aria-hidden="true" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
      <div className="max-w-3xl">
        {eyebrow && <p className="text-sm font-semibold text-amber-400 mb-3">{eyebrow}</p>}
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-tight">{title}</h1>
        {intro && <p className="mt-5 text-lg text-slate-200 leading-relaxed max-w-2xl">{intro}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </div>
  </section>
);
