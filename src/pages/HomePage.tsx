/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { parse } from 'yaml';
import overviewRaw from '../../content/overview.yml?raw';
import { Photo } from '../components/Photo';
import { SectionHeading } from '../components/SectionHeading';
import { MetricCard, MetricCardData } from '../components/MetricCard';
import { NowBanner } from '../components/NowBanner';
import { StaleNotice } from '../components/StaleNotice';
import { GlossaryText } from '../components/GlossaryText';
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
      {/* Ticker: live and scheduled figures */}
      <NowBanner metrics={metrics} />

      {/* Opening statement */}
      <section className="frame pt-10 pb-14 sm:pb-16" aria-labelledby="home-heading">
        <div className="border-t-2 border-slate-950 dark:border-slate-200 pt-6 grid lg:grid-cols-12 gap-8 lg:gap-14 items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-accent">South African economy, public policy and financial regulation</p>
            <h1 id="home-heading" className="mt-3 font-serif text-[2.6rem] sm:text-6xl lg:text-[4.25rem] font-semibold leading-[1.02] tracking-[-0.025em] text-slate-950 dark:text-white">
              Independent economic research for South Africa
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-[56ch]">
              Ospreyn publishes cited data, interactive indicators and written analysis on the economy, the Reserve Bank, Treasury and the regulators that shape South African finance.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link to={lead ? articleUrl(lead.slug) : '/briefs'} className="btn">
                Read the latest analysis
              </Link>
              <Link to="/indicators/gdp" className="text-sm font-semibold text-slate-950 dark:text-white underline underline-offset-4 decoration-accent decoration-2">
                Explore the indicators
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Photo slot="johannesburg-skyline" priority sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/3] w-full" />
          </div>
        </div>
      </section>

      {/* Featured analysis: one dominant story, one rail */}
      <section className="frame" aria-labelledby="featured-heading">
        <SectionHeading id="featured-heading" title="Latest research and analysis" to="/briefs" linkLabel="All research and analysis" />
        {lead && (
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-14">
            <article className="lg:col-span-8 group relative">
              <Photo slot={photoForArticle(lead)} alt={articleAlt(lead)} sizes="(min-width:1024px) 66vw, 100vw" className="aspect-[16/9] w-full" />
              <p className="mt-5 text-sm font-medium text-accent">{shortTopic(lead.topic)}</p>
              <h3 className="mt-2 font-serif text-3xl sm:text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.02em] text-slate-950 dark:text-white">
                <Link to={articleUrl(lead.slug)} className="after:absolute after:inset-0 group-hover:underline decoration-accent decoration-2 underline-offset-4">{lead.title}</Link>
              </h3>
              <p className="mt-3 text-lg text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 max-w-[64ch]">{lead.summary}</p>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-400"><span className="num">{formatArticleDate(lead.date)}</span> · By {lead.author || 'Ospreyn'}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-accent underline underline-offset-4">Read the analysis</span>
            </article>

            <div className="lg:col-span-4 divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800 lg:border-t-0 lg:border-l lg:pl-10">
              {supporting.map((a) => (
                <article key={a.slug} className="group relative py-6 first:pt-0 lg:first:pt-0 last:pb-0">
                  <div className="grid grid-cols-[1fr_6.5rem] gap-5 items-start">
                    <div>
                      <p className="text-xs font-medium text-accent">{shortTopic(a.topic)}</p>
                      <h3 className="mt-1 font-serif text-xl font-semibold leading-snug tracking-[-0.01em] text-slate-950 dark:text-white">
                        <Link to={articleUrl(a.slug)} className="after:absolute after:inset-0 group-hover:underline decoration-accent underline-offset-4">{a.title}</Link>
                      </h3>
                      <p className="mt-2 num text-xs text-slate-600 dark:text-slate-400">{formatArticleDate(a.date)}</p>
                    </div>
                    <Photo slot={photoForArticle(a)} alt={articleAlt(a)} sizes="104px" className="aspect-square w-full" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* The South African economy: the one tinted band on the page */}
      <section className="mt-20 sm:mt-24 bg-slate-100 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 py-14" aria-labelledby="economy-heading">
        <div className="frame">
          <SectionHeading id="economy-heading" title="The South African economy" to="/economy" linkLabel="State of the economy" />
          <StaleNotice metrics={metrics} />
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="text-sm text-slate-600 dark:text-slate-400">Written analysis · Updated <span className="num">{OVERVIEW.updated}</span></p>
              <h3 className="mt-2 font-serif text-2xl sm:text-[1.75rem] font-semibold leading-snug tracking-[-0.015em] text-slate-950 dark:text-white">{OVERVIEW.headline}</h3>
              <p className="mt-4 text-base text-slate-700 dark:text-slate-300 leading-relaxed"><GlossaryText text={OVERVIEW.summary} /></p>
              <Link to="/economy" className="mt-6 inline-block text-sm font-semibold text-accent underline underline-offset-4">
                Read the full assessment
              </Link>
            </div>
            <div className="lg:col-span-8">
              {metricsError ? (
                <p className="text-sm text-neg">The indicator data could not be loaded. Reload the page, or open an indicator directly from the Indicators menu.</p>
              ) : (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-10">
                  {metrics.length === 0
                    ? [1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="h-48 border-t border-slate-950 dark:border-slate-200 bg-slate-200/50 dark:bg-slate-800/40" />)
                    : metrics.map((m) => <MetricCard key={m.id} metric={m} />)}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Developments: one lead item, three in a ruled list */}
      <section className="frame mt-20 sm:mt-24" aria-labelledby="insights-heading">
        <SectionHeading id="insights-heading" title="Economic developments and policy questions" intro="Four developments shaping the outlook, each with the source to check it against." />
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          {OVERVIEW.points.slice(0, 1).map((pt) => (
            <article key={pt.title} className="lg:col-span-5 group relative">
              <Photo slot={THEME_PHOTOS[0] ?? 'johannesburg-skyline'} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/3] w-full" />
              <h3 className="mt-5 font-serif text-2xl font-semibold leading-snug tracking-[-0.015em] text-slate-950 dark:text-white">
                <Link to={THEME_LINKS[0] ?? '/economy'} className="after:absolute after:inset-0 group-hover:underline decoration-accent underline-offset-4">{pt.title}</Link>
              </h3>
              <p className="mt-2 text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-6"><GlossaryText text={pt.text} /></p>
            </article>
          ))}
          <div className="lg:col-span-7 border-t border-slate-200 dark:border-slate-800 lg:border-t-0">
            {OVERVIEW.points.slice(1, 4).map((pt, j) => {
              const i = j + 1;
              return (
                <article key={pt.title} className="group relative grid sm:grid-cols-[1fr_9rem] gap-x-6 gap-y-3 py-6 border-b border-slate-200 dark:border-slate-800 first:pt-0 lg:first:pt-0 last:border-b-0">
                  <div>
                    <h3 className="font-serif text-xl font-semibold leading-snug tracking-[-0.01em] text-slate-950 dark:text-white">
                      <Link to={THEME_LINKS[i] ?? '/economy'} className="after:absolute after:inset-0 group-hover:underline decoration-accent underline-offset-4">{pt.title}</Link>
                    </h3>
                    <p className="mt-2 text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-4"><GlossaryText text={pt.text} /></p>
                  </div>
                  <Photo slot={THEME_PHOTOS[i] ?? 'johannesburg-skyline'} sizes="144px" className="aspect-[4/3] w-full sm:order-last" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sectors: a ruled index, not a wall of tiles */}
      <section className="frame mt-20 sm:mt-24" aria-labelledby="sectors-heading">
        <SectionHeading id="sectors-heading" title="Sector coverage" intro="Policy, regulation and the economics of four sectors that carry the South African economy." to="/sectors" linkLabel="All sectors" />
        <ul className="border-t border-slate-200 dark:border-slate-800">
          {sectors.map((s) => (
            <li key={s.id} className="group relative grid md:grid-cols-[13rem_1fr_11rem] gap-x-10 gap-y-3 py-6 border-b border-slate-200 dark:border-slate-800 items-start">
              <h3 className="font-serif text-2xl font-semibold tracking-[-0.015em] text-slate-950 dark:text-white">
                <Link to={`/sectors?sector=${s.id}`} className="after:absolute after:inset-0 group-hover:text-accent group-hover:underline decoration-1 underline-offset-4">{s.name}</Link>
              </h3>
              <p className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed line-clamp-4 max-w-[64ch]">{s.headlineSummary}</p>
              <Photo slot={SECTOR_PHOTO[s.id] ?? 'johannesburg-skyline'} sizes="176px" className="aspect-[3/2] w-full md:order-last" />
            </li>
          ))}
        </ul>
      </section>

      {/* Calendar */}
      <section className="frame mt-20 sm:mt-24" aria-labelledby="calendar-heading">
        <SectionHeading id="calendar-heading" title="Economic calendar" intro="Reserve Bank decisions, statistical releases and budget milestones." to="/calendar" linkLabel="Full calendar" />
        {upcoming.length === 0 ? (
          <p className="text-slate-600 dark:text-slate-300">No upcoming events are listed. <Link to="/calendar" className="underline underline-offset-4 text-accent">Open the calendar</Link> for past events.</p>
        ) : (
          <ol className="border-t border-slate-200 dark:border-slate-800">
            {upcoming.map((ev) => {
              const p = eventParts(ev.date);
              return (
                <li key={ev.id} className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[7rem_1fr_14rem] gap-x-6 gap-y-1 py-5 items-baseline border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <span className="figure block text-4xl font-semibold leading-none text-slate-950 dark:text-white">{p.day}</span>
                    <span className="num block text-xs text-slate-600 dark:text-slate-400 mt-1.5">{p.month} {p.year}</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold leading-snug text-slate-950 dark:text-white">{ev.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{ev.institution}</p>
                  </div>
                  <p className="col-start-2 sm:col-start-3 text-sm font-medium text-accent sm:text-right">{ev.category}{ev.confirmed ? ' · Date confirmed' : ''}</p>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </>
  );
};
