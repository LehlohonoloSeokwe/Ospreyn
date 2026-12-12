/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { SITE } from '../content/site';
import { Wordmark } from './Logo';
import { SubscribeBox } from './SubscribeBox';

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

const linkCls = 'text-slate-700 dark:text-slate-300 hover:text-accent hover:underline underline-offset-4';

export const Footer: React.FC = () => (
  <footer className="mt-24 border-t-2 border-slate-950 dark:border-slate-200 bg-slate-100 dark:bg-slate-900">
    <div className="frame pt-12 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5">
          <Link to="/" aria-label="Ospreyn home"><Wordmark /></Link>
          <p className="mt-5 text-sm leading-relaxed max-w-[44ch] text-slate-700 dark:text-slate-300">
            Ospreyn is an independent publication of economic research and policy analysis on South Africa. Every figure carries its source, and every correction is recorded in public.
          </p>
          {SITE.contactEmail ? (
            <a href={`mailto:${SITE.contactEmail}`} className="mt-5 inline-flex items-center gap-2 text-sm text-accent underline underline-offset-4">
              <Mail size={15} aria-hidden="true" />{SITE.contactEmail}
            </a>
          ) : (
            <p className="mt-5 text-sm text-slate-600 dark:text-slate-400">Contact details are not published yet. <Link to="/corrections" className="underline underline-offset-4 hover:text-accent">See how to report an error.</Link></p>
          )}
        </div>
        <div className="lg:col-span-7">
          <SubscribeBox />
        </div>
      </div>

      <nav aria-label="Footer" className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 border-t border-slate-300 dark:border-slate-700 pt-8">
        {COLS.map((c) => (
          <div key={c.title}>
            <h2 className="font-serif text-base font-semibold text-slate-950 dark:text-white mb-3">{c.title}</h2>
            <ul className="space-y-2 text-sm">
              {c.links.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a href={l.to} className={linkCls}>{l.label}</a>
                  ) : (
                    <Link to={l.to} className={linkCls}>{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="mt-10 pt-6 border-t border-slate-300 dark:border-slate-700 grid gap-6 md:grid-cols-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
        <p className="md:col-span-2 max-w-3xl">
          <strong className="text-slate-950 dark:text-slate-100 font-semibold">Disclaimer.</strong> {SITE.disclaimer}
        </p>
        <p className="md:text-right">
          Data are drawn from the World Bank, the South African Reserve Bank, Statistics South Africa and National Treasury. Verify any figure against the primary source linked beside it.
        </p>
      </div>
      <div className="mt-6 flex flex-col sm:flex-row sm:justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
        <span>© {new Date().getFullYear()} Ospreyn. All rights reserved. Articles and analysis may not be republished without permission.</span>
        <span>Original illustrations and logo © Ospreyn. Photography credits are listed in the asset attribution record.</span>
      </div>
    </div>
  </footer>
);
