/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { SITE } from '../content/site';
import { Wordmark } from './Logo';

const COLS: { title: string; links: { to: string; label: string; external?: boolean }[] }[] = [
  {
    title: 'Research & analysis',
    links: [
      { to: '/briefs', label: 'Latest analysis' },
      { to: '/economy', label: 'State of the economy' },
      { to: '/sectors', label: 'Sector coverage' },
      { to: '/compare', label: 'Compare indicators' },
    ],
  },
  {
    title: 'Economic indicators',
    links: [
      { to: '/indicators/gdp', label: 'Real GDP growth' },
      { to: '/indicators/inflation', label: 'CPI inflation' },
      { to: '/indicators/interest-rates', label: 'Repo rate' },
      { to: '/indicators/unemployment', label: 'Unemployment' },
      { to: '/indicators/rand', label: 'Rand exchange rate' },
      { to: '/indicators/debt', label: 'Government debt' },
    ],
  },
  {
    title: 'Publications',
    links: [
      { to: '/publications', label: 'Publications library' },
      { to: '/publications#glossary', label: 'Glossary' },
      { to: '/calendar', label: 'Economic calendar' },
      { to: '/feed', label: 'RSS feed' },
    ],
  },
  {
    title: 'About & standards',
    links: [
      { to: '/about', label: 'About Ospreyn' },
      { to: '/corrections', label: 'Corrections register' },
      { to: '/verify', label: 'Verification register' },
      { to: '/admin/', label: 'Editorial sign-in', external: true },
    ],
  },
];

export const Footer: React.FC = () => (
  <footer className="mt-24 bg-slate-950 text-slate-300">
    <div className="h-1 bg-bronze" aria-hidden="true" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <Link to="/" aria-label="Ospreyn home"><Wordmark inverted /></Link>
          <p className="mt-5 text-sm leading-relaxed max-w-sm">
            Ospreyn is an independent publication of economic research and policy analysis on South Africa. Every figure carries its source, and every correction is recorded in public.
          </p>
          {SITE.contactEmail ? (
            <a href={`mailto:${SITE.contactEmail}`} className="mt-5 inline-flex items-center gap-2 text-sm text-white hover:text-amber-400 transition-colors">
              <Mail size={15} />{SITE.contactEmail}
            </a>
          ) : (
            <p className="mt-5 text-sm text-slate-400">Contact details are not published yet. <Link to="/corrections" className="underline hover:text-white">See how to report an error.</Link></p>
          )}
        </div>

        <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {COLS.map((c) => (
            <div key={c.title}>
              <h2 className="font-serif text-base font-semibold text-white mb-4">{c.title}</h2>
              <ul className="space-y-2.5 text-sm">
                {c.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.to} className="hover:text-white transition-colors">{l.label}</a>
                    ) : (
                      <Link to={l.to} className="hover:text-white transition-colors">{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-white/10 grid gap-6 md:grid-cols-3 text-xs leading-relaxed text-slate-400">
        <p className="md:col-span-2 max-w-3xl">
          <strong className="text-slate-200 font-semibold">Disclaimer.</strong> {SITE.disclaimer}
        </p>
        <p className="md:text-right">
          Data are drawn from the World Bank, the South African Reserve Bank, Statistics South Africa and National Treasury. Verify any figure against the primary source linked beside it.
        </p>
      </div>
      <div className="mt-6 flex flex-col sm:flex-row sm:justify-between gap-2 text-xs text-slate-500">
        <span>© {new Date().getFullYear()} Ospreyn. All rights reserved. Articles and analysis may not be republished without permission.</span>
        <span>Original illustrations and logo © Ospreyn. Photography credits are listed in the asset attribution record.</span>
      </div>
    </div>
  </footer>
);
