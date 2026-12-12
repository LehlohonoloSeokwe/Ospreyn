/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SectionHeading } from '../components/SectionHeading';
import { MetricCard, MetricCardData } from '../components/MetricCard';
import { NowBanner } from '../components/NowBanner';
import { StaleNotice } from '../components/StaleNotice';
import { GlossaryText } from '../components/GlossaryText';
import { daysBetween, todaySA } from '../utils/now';
import { parse } from 'yaml';
import overviewRaw from '../../content/overview.yml?raw';

interface OverviewContent {
  updated: string;
  headline: string;
  summary: string;
  points: { title: string; text: string }[];
  /** Optional short note, written in the admin page, on what changed this week. */
  weekNote?: { date?: string; text?: string };
}
/** A weekly note older than this is hidden rather than shown as if it were current. */
const WEEK_NOTE_MAX_AGE_DAYS = 28;
const OVERVIEW = parse(overviewRaw) as OverviewContent;

export const EconomyPage: React.FC = () => {
  const [metrics, setMetrics] = useState<MetricCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/data/indicators.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load indicators dataset');
        return res.json();
      })
      .then((data) => {
        setMetrics(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Unable to load indicators from /data/indicators.json');
        setLoading(false);
      });
  }, []);

  const weekNote = (() => {
    const text = OVERVIEW.weekNote?.text?.trim();
    const date = OVERVIEW.weekNote?.date ? String(OVERVIEW.weekNote.date).slice(0, 10) : '';
    if (!text || !date) return null;
    const age = daysBetween(date, todaySA());
    if (Number.isNaN(age) || age > WEEK_NOTE_MAX_AGE_DAYS || age < -1) return null;
    const dateLabel = new Date(`${date}T00:00:00Z`).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    return { text, dateLabel };
  })();

  return (
    <>
      <PageHero
        slot="johannesburg-skyline"
        eyebrow="The South African economy"
        title="State of the South African economy"
        intro="Growth, inflation, interest rates, jobs, the rand and public debt, drawn from the World Bank, the Reserve Bank, Statistics South Africa and National Treasury. Every figure links to its source."
      >
        <p className="text-sm text-slate-700 dark:text-slate-300">
          <Link to="/about" className="underline underline-offset-4 decoration-accent decoration-2 hover:text-accent">Methodology and citations</Link>
          <span className="mx-3 text-slate-400" aria-hidden="true">|</span>
          <Link to="/verify" className="underline underline-offset-4 decoration-accent decoration-2 hover:text-accent">Verification register</Link>
        </p>
      </PageHero>

      <NowBanner metrics={metrics} />

      <div className="frame mt-12">
        {weekNote && (
          <aside className="mb-12 border-l-2 border-accent pl-5 py-1 max-w-3xl" aria-label="What changed this week">
            <p className="text-sm font-semibold text-slate-950 dark:text-white">What changed this week · <span className="num font-medium">{weekNote.dateLabel}</span></p>
            <p className="mt-1 text-slate-700 dark:text-slate-300 leading-relaxed"><GlossaryText text={weekNote.text} /></p>
          </aside>
        )}

        <StaleNotice metrics={metrics} />

        <section className="mb-20" aria-labelledby="core-indicators-heading">
          <SectionHeading id="core-indicators-heading" title="Headline economic indicators" intro="Select any indicator for its full time series, data table, download and written analysis." />
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
              {[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="h-52 border-t border-slate-950 dark:border-slate-200 bg-slate-200/50 dark:bg-slate-800/40" />)}
            </div>
          ) : error ? (
            <div className="border-l-2 border-neg pl-4 py-1 text-neg text-sm flex items-center gap-2">
              <AlertCircle size={16} aria-hidden="true" /><span>{error}</span>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
              {metrics.map((metric) => <MetricCard key={metric.id} metric={metric} />)}
            </div>
          )}
        </section>

        <section className="mb-20 grid lg:grid-cols-12 gap-10 lg:gap-14 border-t border-slate-950 dark:border-slate-200 pt-6" aria-labelledby="assessment-heading">
          <div className="lg:col-span-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">Written analysis · Updated <span className="num">{OVERVIEW.updated}</span></p>
            <h2 id="assessment-heading" className="mt-2 font-serif text-3xl sm:text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-slate-950 dark:text-white">{OVERVIEW.headline}</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="font-serif text-xl sm:text-[1.375rem] leading-relaxed text-slate-800 dark:text-slate-200 max-w-[62ch]"><GlossaryText text={OVERVIEW.summary} /></p>
            <div className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-8">
              {OVERVIEW.points.map((pt) => (
                <div key={pt.title} className="border-t border-slate-300 dark:border-slate-700 pt-4">
                  <h3 className="font-serif text-xl font-semibold leading-snug text-slate-950 dark:text-white">{pt.title}</h3>
                  <p className="mt-2 text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed"><GlossaryText text={pt.text} /></p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid md:grid-cols-3 md:divide-x divide-slate-200 dark:divide-slate-800 border-t-2 border-slate-950 dark:border-slate-200 pt-8" aria-label="Continue exploring">
          {[
            { to: '/compare', t: 'Compare two indicators', d: 'Plot any two series on a shared time axis, with a warning when their scales diverge.' },
            { to: '/sectors', t: 'Sector profiles and regulation', d: 'Banking, mining, retail and ICT: regulators, legislation and live policy debates.' },
            { to: '/calendar', t: 'Economic calendar', d: 'Reserve Bank decisions, statistical releases and budget milestones.' },
          ].map((c) => (
            <Link key={c.to} to={c.to} className="group block md:px-8 first:md:pl-0 last:md:pr-0 py-4 md:py-0">
              <h3 className="font-serif text-xl font-semibold leading-snug text-slate-950 dark:text-white group-hover:text-accent">{c.t}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{c.d}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-accent underline underline-offset-4">Open</span>
            </Link>
          ))}
        </section>
      </div>
    </>
  );
};
