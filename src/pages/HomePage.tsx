/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { parse } from 'yaml';
import overviewRaw from '../../content/overview.yml?raw';
import { Photo } from '../components/Photo';
import { SectionHeading } from '../components/SectionHeading';
import { MetricCard, MetricCardData } from '../components/MetricCard';
import { NowBanner } from '../components/NowBanner';
import { StaleNotice } from '../components/StaleNotice';
import { GlossaryText } from '../components/GlossaryText';
import { SubscribeBox } from '../components/SubscribeBox';
import { PUBLISHED_ARTICLES, articleUrl, formatArticleDate, shortTopic } from '../content/articles';
import { photoForArticle, articleAlt, SECTOR_PHOTO } from '../content/photos';
import { todaySA } from '../utils/now';
import type { CalendarEvent, SectorProfile } from '../types';

interface OverviewContent {
  updated: string;
  headline: string;
  summary: string;
  points: { title: string; text: string }[];
}
const OVERVIEW = parse(overviewRaw) as OverviewContent;

const THEME_PHOTOS = ['banking-finance', 'port-container-terminal', 'cape-town-cbd', 'government-institutions'];
const THEME_LINKS = ['/indicators/interest-rates', '/indicators/gdp', '/indicators/unemployment', '/briefs'];

const eventParts = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return {
    day: d.toLocaleDateString('en-ZA', { day: 'numeric', timeZone: 'UTC' }),
    month: d.toLocaleDateString('en-ZA', { month: 'short', timeZone: 'UTC' }),
    year: d.toLocaleDateString('en-ZA', { year: 'numeric', timeZone: 'UTC' }),
  };
};

export const HomePage: React.FC = () => {
  const [metrics, setMetrics] = useState<MetricCardData[]>([]);
  const [metricsError, setMetricsError] = useState(false);
  const [sectors, setSectors] = useState<SectorProfile[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  useEffect(() => {
    fetch('/data/indicators.json').then((r) => (r.ok ? r.json() : Promise.reject())).then(setMetrics).catch(() => setMetricsError(true));
    fetch('/data/sectors.json').then((r) => r.json()).then(setSectors).catch(() => setSectors([]));
    fetch('/data/calendar.json').then((r) => r.json()).then(setEvents).catch(() => setEvents([]));
  }, []);

  const [lead, ...rest] = PUBLISHED_ARTICLES;
  const supporting = rest.slice(0, 3);
  const today = todaySA();
  const upcoming = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate bg-slate-950 text-white">
        <Photo slot="johannesburg-skyline" priority sizes="100vw" className="absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/95 via-slate-950/70 to-slate-950/20" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-40 -z-10 bg-gradient-to-t from-slate-950/70 to-transparent" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pt-36 lg:pb-40">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-amber-400">South African economy, public policy and financial regulation</p>
            <h1 className="mt-4 font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.04] tracking-tight">
              Independent economic research for South Africa
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
              Ospreyn publishes cited data, interactive indicators and written analysis on the economy, the Reserve Bank, Treasury and the regulators that shape South African finance.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to={lead ? articleUrl(lead.slug) : '/briefs'} className="inline-flex items-center gap-2 bg-white text-slate-950 px-6 py-3.5 text-sm font-semibold hover:bg-amber-400 transition-colors">
                Read the latest analysis <ArrowRight size={16} />
              </Link>
              <Link to="/indicators/gdp" className="inline-flex items-center gap-2 border border-white/60 text-white px-6 py-3.5 text-sm font-semibold hover:bg-white hover:text-slate-950 transition-colors">
                Explore the indicators
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live figures */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-10">
        <NowBanner metrics={metrics} />
      </div>

      {/* Featured analysis */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16" aria-labelledby="featured-heading">
        <SectionHeading id="featured-heading" title="Latest research and analysis" to="/briefs" linkLabel="All research and analysis" />
        {lead && (
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            <article className="lg:col-span-8 group">
              <Link to={articleUrl(lead.slug)} className="block">
                <Photo slot={photoForArticle(lead)} alt={articleAlt(lead)} sizes="(min-width:1024px) 66vw, 100vw" className="aspect-[16/10] w-full" />
                <p className="mt-5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">{shortTopic(lead.topic)}</p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold leading-tight text-slate-950 dark:text-white group-hover:underline decoration-bronze underline-offset-4 decoration-2">
                  {lead.title}
                </h3>
                <p className="mt-3 text-lg text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">{lead.summary}</p>
                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{formatArticleDate(lead.date)} · By {lead.author || 'Ospreyn'}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-slate-900 dark:text-white underline underline-offset-4 decoration-bronze">Read the analysis</span>
              </Link>
            </article>

            <div className="lg:col-span-4 divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800 lg:border-t-0">
              {supporting.map((a) => (
                <article key={a.slug} className="group py-6 first:pt-0 lg:first:pt-0">
                  <Link to={articleUrl(a.slug)} className="grid grid-cols-[110px_1fr] sm:grid-cols-[160px_1fr] lg:grid-cols-1 gap-4">
                    <Photo slot={photoForArticle(a)} alt={articleAlt(a)} sizes="(min-width:1024px) 33vw, 160px" className="aspect-[4/3] lg:aspect-[16/9] w-full" />
                    <div>
                      <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">{shortTopic(a.topic)}</p>
                      <h3 className="mt-1 font-serif text-xl font-semibold leading-snug text-slate-950 dark:text-white group-hover:underline decoration-bronze underline-offset-4">{a.title}</h3>
                      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{formatArticleDate(a.date)}</p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* The South African economy */}
      <section className="mt-24 bg-slate-100 dark:bg-slate-900/50 py-16" aria-labelledby="economy-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading id="economy-heading" title="The South African economy" to="/economy" linkLabel="State of the economy" />
          <StaleNotice metrics={metrics} />
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Written analysis · Updated {OVERVIEW.updated}</p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold leading-snug text-slate-950 dark:text-white">{OVERVIEW.headline}</h3>
              <p className="mt-4 text-base text-slate-700 dark:text-slate-300 leading-relaxed"><GlossaryText text={OVERVIEW.summary} /></p>
              <Link to="/economy" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white underline underline-offset-4 decoration-bronze">
                Read the full assessment <ArrowRight size={15} />
              </Link>
            </div>
            <div className="lg:col-span-8">
              {metricsError ? (
                <p className="text-sm text-rose-700 dark:text-rose-400">The indicator data could not be loaded. Reload the page, or open an indicator directly from the Indicators menu.</p>
              ) : (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-10">
                  {metrics.length === 0
                    ? [1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="h-48 bg-slate-200/60 dark:bg-slate-800/50 animate-pulse" />)
                    : metrics.map((m) => <MetricCard key={m.id} metric={m} />)}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Economic developments */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24" aria-labelledby="insights-heading">
        <SectionHeading id="insights-heading" title="Economic developments and policy questions" intro="Four developments shaping the outlook, each with the source to check it against." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {OVERVIEW.points.slice(0, 4).map((pt, i) => (
            <article key={pt.title} className="group">
              <Link to={THEME_LINKS[i] ?? '/economy'} className="block">
                <Photo slot={THEME_PHOTOS[i] ?? 'johannesburg-skyline'} sizes="(min-width:1024px) 25vw, 50vw" className="aspect-[4/3] w-full" />
                <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-slate-950 dark:text-white group-hover:underline decoration-bronze underline-offset-4">{pt.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-5"><GlossaryText text={pt.text} /></p>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Sectors */}
      <section className="mt-24 bg-slate-950 text-white py-16" aria-labelledby="sectors-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading id="sectors-heading" inverted title="Sector coverage" intro="Policy, regulation and the economics of four sectors that carry the South African economy." to="/sectors" linkLabel="All sectors" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectors.map((s) => (
              <Link key={s.id} to={`/sectors?sector=${s.id}`} className="group block">
                <Photo slot={SECTOR_PHOTO[s.id] ?? 'johannesburg-skyline'} sizes="(min-width:1024px) 25vw, 50vw" className="aspect-[4/5] w-full" />
                <h3 className="mt-4 font-serif text-xl font-semibold group-hover:underline decoration-bronze underline-offset-4">{s.name}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed line-clamp-4">{s.headlineSummary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Calendar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24" aria-labelledby="calendar-heading">
        <SectionHeading id="calendar-heading" title="Economic calendar" intro="Reserve Bank decisions, statistical releases and budget milestones." to="/calendar" linkLabel="Full calendar" />
        {upcoming.length === 0 ? (
          <p className="text-slate-600 dark:text-slate-300">No upcoming events are listed. <Link to="/calendar" className="underline">Open the calendar</Link> for past events.</p>
        ) : (
          <ol className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {upcoming.map((ev) => {
              const p = eventParts(ev.date);
              return (
                <li key={ev.id} className="grid grid-cols-[72px_1fr] sm:grid-cols-[110px_1fr_auto] gap-x-6 gap-y-1 py-5 items-baseline">
                  <div className="font-serif">
                    <span className="block text-4xl font-semibold leading-none text-slate-950 dark:text-white tabular-nums">{p.day}</span>
                    <span className="block text-sm text-slate-500 dark:text-slate-400 mt-1">{p.month} {p.year}</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-slate-950 dark:text-white">{ev.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{ev.institution}</p>
                  </div>
                  <p className="col-start-2 sm:col-start-3 text-sm font-semibold text-emerald-700 dark:text-emerald-400">{ev.category}{ev.confirmed ? ' · Date confirmed' : ''}</p>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-24"><SubscribeBox /></section>
    </>
  );
};
