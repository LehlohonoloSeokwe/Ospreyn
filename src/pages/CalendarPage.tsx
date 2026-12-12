/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CalendarEvent } from '../types';

const CATEGORIES = ['All', 'Monetary Policy', 'Statistical Release', 'Fiscal & Budget', 'Parliamentary Deadline'];
const CATEGORY_BAR: Record<string, string> = {
  'Monetary Policy': 'bg-accent',
  'Statistical Release': 'bg-slate-950 dark:bg-slate-100',
  'Fiscal & Budget': 'bg-warn',
  'Parliamentary Deadline': 'bg-slate-400',
};

export const CalendarPage: React.FC = () => {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selected, setSelected] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/calendar.json')
      .then((res) => res.json())
      .then((data) => { setEvents(data); setLoading(false); })
      .catch((err) => { console.error('Failed to load calendar events', err); setLoading(false); });
  }, []);

  const daysRemaining = (dateStr: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.ceil((new Date(dateStr).getTime() - today.getTime()) / 86400000);
  };

  const filtered = events
    .filter((ev) => selected === 'All' || ev.category === selected)
    .sort((a, b) => a.date.localeCompare(b.date));

  const months: { label: string; items: CalendarEvent[] }[] = [];
  filtered.forEach((ev) => {
    const label = new Date(`${ev.date}T00:00:00Z`).toLocaleDateString('en-ZA', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    const last = months[months.length - 1];
    if (last && last.label === label) last.items.push(ev);
    else months.push({ label, items: [ev] });
  });

  return (
    <>
      <PageHero
        slot="markets-trading"
        eyebrow="Economic calendar"
        title="South African economic and policy calendar"
        intro="Reserve Bank rate decisions, Statistics South Africa releases, Budget milestones and parliamentary deadlines. Dates marked confirmed have been checked against the institution’s own website."
      />
      <div className="frame mt-10">
      <div className="max-w-5xl">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2 pb-6 border-b border-slate-200 dark:border-slate-800">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              aria-pressed={selected === cat}
              className={`px-3.5 py-1.5 text-sm border ${
                selected === cat
                  ? 'bg-slate-100 dark:bg-slate-800 border-slate-950 dark:border-slate-200 text-slate-950 dark:text-white font-semibold'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-950 dark:hover:border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="mt-8 space-y-4">{[1, 2, 3].map((i) => <div key={i} className="h-28 border-t border-slate-300 dark:border-slate-700 bg-slate-200/50 dark:bg-slate-800/40" />)}</div>
        ) : filtered.length === 0 ? (
          <p className="mt-10 text-slate-600 dark:text-slate-300">No events in this category.</p>
        ) : (
          months.map((m) => (
            <section key={m.label} className="mt-12" aria-label={m.label}>
              <h2 className="font-serif text-2xl font-semibold tracking-[-0.01em] text-slate-950 dark:text-white border-b border-slate-950 dark:border-slate-200 pb-2">{m.label}</h2>
              <ol>
                {m.items.map((ev) => {
                  const left = daysRemaining(ev.date);
                  const d = new Date(`${ev.date}T00:00:00Z`);
                  return (
                    <li key={ev.id} className="grid grid-cols-[4rem_1fr] sm:grid-cols-[5.5rem_1fr_9rem] gap-x-6 gap-y-2 py-7 border-b border-slate-200 dark:border-slate-800">
                      <div>
                        <span className="figure block text-5xl font-semibold leading-none text-slate-950 dark:text-white">{d.toLocaleDateString('en-ZA', { day: 'numeric', timeZone: 'UTC' })}</span>
                        <span className="num block text-xs text-slate-600 dark:text-slate-400 mt-1.5">{d.toLocaleDateString('en-ZA', { weekday: 'short', timeZone: 'UTC' })}</span>
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                          <span className="inline-flex items-center gap-2">
                            <span className={`inline-block w-2.5 h-2.5 ${CATEGORY_BAR[ev.category] ?? 'bg-slate-500'}`} aria-hidden="true" />
                            {ev.category}
                          </span>
                          {ev.confirmed && <span className="inline-flex items-center gap-1 text-pos font-medium"><CheckCircle2 size={13} aria-hidden="true" />Date confirmed</span>}
                        </div>
                        <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold leading-snug tracking-[-0.01em] text-slate-950 dark:text-white">{ev.title}</h3>
                        <p className="mt-2 text-slate-700 dark:text-slate-300 leading-relaxed max-w-[64ch]">{ev.description}</p>
                        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                          {ev.institution}
                          <span className="mx-2 text-slate-400" aria-hidden="true">|</span>
                          <a href={ev.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent underline underline-offset-2">Institutional source<ExternalLink size={12} aria-hidden="true" /></a>
                        </p>
                      </div>
                      <p className={`num col-start-2 sm:col-start-3 sm:row-start-1 text-sm whitespace-nowrap sm:text-right ${left >= 0 && left <= 14 ? 'text-warn font-semibold' : 'text-slate-600 dark:text-slate-400'}`}>
                        {left < 0 ? 'Concluded' : left === 0 ? 'Today' : `${left} days away`}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))
        )}
      </div>
      </div>
    </>
  );
};
