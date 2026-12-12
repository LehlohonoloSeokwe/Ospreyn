/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PageHero } from '../components/PageHero';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { CORRECTIONS } from '../content/corrections';
import { SITE } from '../content/site';

const fmt = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
};

export const CorrectionsPage: React.FC = () => (
  <>
  <PageHero compact slot="banking-finance" eyebrow="Corrections and methods" title="Corrections and methods" intro="When a figure or statement on Ospreyn is wrong, it is corrected on the page and recorded here, with what it said before and why it changed." />
  <div className="frame mt-4 pb-4">
   <div className="max-w-3xl">

    <section className="mt-10" aria-labelledby="methods-heading">
      <h2 id="methods-heading" className="font-serif text-2xl font-semibold tracking-[-0.01em] text-slate-950 dark:text-white border-t border-slate-950 dark:border-slate-200 pt-3">How figures are sourced</h2>
      <ul className="mt-4 space-y-2.5 text-base text-slate-800 dark:text-slate-200 list-disc pl-5 leading-relaxed marker:text-slate-500">
        <li>Every indicator cites its source, the period it covers and the date it was checked.</li>
        <li>Live rates, currencies and market figures are read from the Reserve Bank’s public feed. They are the Reserve Bank’s published figures, not tick-by-tick prices.</li>
        <li>Some series are entered by hand after each release. If a series is overdue for an update, the Overview page says so.</li>
        <li>
          Anything that could not be checked against its primary source is flagged in the{' '}
          <Link to="/verify" className="underline underline-offset-4 text-accent">verification register</Link>. The full approach is in{' '}
          <Link to="/about" className="underline underline-offset-4 text-accent">Methodology and citations</Link>.
        </li>
      </ul>
    </section>

    <section className="mt-12" aria-labelledby="report-heading">
      <h2 id="report-heading" className="font-serif text-2xl font-semibold tracking-[-0.01em] text-slate-950 dark:text-white border-t border-slate-950 dark:border-slate-200 pt-3">Report an error</h2>
      {SITE.contactEmail ? (
        <p className="mt-4 text-base text-slate-800 dark:text-slate-200">
          Please say which page and figure, and where you checked it.{' '}
          <a href={`mailto:${SITE.contactEmail}`} className="inline-flex items-center gap-1 text-accent underline underline-offset-4"><Mail size={13} aria-hidden="true" />{SITE.contactEmail}</a>
        </p>
      ) : (
        <p className="mt-4 text-base text-slate-800 dark:text-slate-200">Contact details are not published yet.</p>
      )}
    </section>

    <section className="mt-12" aria-labelledby="log-heading">
      <h2 id="log-heading" className="font-serif text-2xl font-semibold tracking-[-0.01em] text-slate-950 dark:text-white border-t border-slate-950 dark:border-slate-200 pt-3">Corrections log</h2>
      {CORRECTIONS.length === 0 ? (
        <p className="mt-4 text-base text-slate-600 dark:text-slate-400">No corrections have been published.</p>
      ) : (
        <ol className="mt-2">
          {CORRECTIONS.map((c, i) => (
            <li key={`${c.date}-${i}`} className="py-5 border-b border-slate-200 dark:border-slate-800 text-[15px]">
              <p className="num text-xs text-slate-600 dark:text-slate-400">{fmt(c.date)} · {c.where}</p>
              {c.was && <p className="mt-2 text-slate-800 dark:text-slate-200"><strong className="font-semibold">Said:</strong> {c.was}</p>}
              {c.now && <p className="mt-1 text-slate-800 dark:text-slate-200"><strong className="font-semibold">Now says:</strong> {c.now}</p>}
              {c.reason && <p className="mt-1 text-slate-600 dark:text-slate-400"><strong className="font-semibold text-slate-800 dark:text-slate-200">Why:</strong> {c.reason}</p>}
            </li>
          ))}
        </ol>
      )}
    </section>
   </div>
  </div>
  </>
);
