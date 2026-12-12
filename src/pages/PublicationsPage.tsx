/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Rss } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PUBLISHED_ARTICLES, articleUrl, formatArticleDate } from '../content/articles';
import { GLOSSARY } from '../content/glossary';
import type { SectorProfile } from '../types';

export const PublicationsPage: React.FC = () => {
  const [sectors, setSectors] = useState<SectorProfile[]>([]);

  useEffect(() => {
    fetch('/data/sectors.json').then((r) => r.json()).then(setSectors).catch(() => setSectors([]));
  }, []);

  useEffect(() => {
    if (window.location.hash === '#glossary') document.getElementById('glossary')?.scrollIntoView();
  }, [sectors.length]);

  const official = sectors
    .flatMap((s) => s.officialPublications.map((p) => ({ ...p, sector: s.name })))
    .sort((a, b) => b.date.localeCompare(a.date));
  const terms = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));

  return (
    <>
      <PageHero
        slot="government-institutions"
        eyebrow="Publications"
        title="Publications library"
        intro="Ospreyn’s own research, and the official documents it relies on, in one place."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 space-y-20">
        <section aria-labelledby="own-pubs">
          <div className="border-t-2 border-bronze pt-5 mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 id="own-pubs" className="font-serif text-3xl font-semibold text-slate-950 dark:text-white">Ospreyn research</h2>
            <Link to="/feed" className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 decoration-bronze text-slate-900 dark:text-white"><Rss size={14} />Subscribe by RSS</Link>
          </div>
          <ul className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {PUBLISHED_ARTICLES.map((a) => (
              <li key={a.slug} className="py-4 grid sm:grid-cols-[170px_1fr] gap-x-6 gap-y-1">
                <span className="text-sm text-slate-500 dark:text-slate-400">{formatArticleDate(a.date)}</span>
                <Link to={articleUrl(a.slug)} className="font-serif text-lg font-semibold text-slate-950 dark:text-white hover:underline decoration-bronze underline-offset-4">{a.title}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="official-pubs">
          <div className="border-t-2 border-bronze pt-5 mb-2">
            <h2 id="official-pubs" className="font-serif text-3xl font-semibold text-slate-950 dark:text-white">Official publications we reference</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-2xl">Gazettes, regulatory frameworks and reports listed on the sector pages. Each links to the publisher.</p>
          </div>
          <ul className="mt-6 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {official.map((p) => (
              <li key={p.url} className="py-4 grid sm:grid-cols-[170px_1fr] gap-x-6 gap-y-1">
                <span className="text-sm text-slate-500 dark:text-slate-400">{p.date}</span>
                <div>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="font-serif text-lg font-semibold text-slate-950 dark:text-white hover:underline decoration-bronze underline-offset-4 inline-flex items-center gap-1.5">{p.title}<ExternalLink size={13} /></a>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">{p.publisher} · {p.type} · {p.sector}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="glossary" aria-labelledby="glossary-heading" className="scroll-mt-32">
          <div className="border-t-2 border-bronze pt-5 mb-6">
            <h2 id="glossary-heading" className="font-serif text-3xl font-semibold text-slate-950 dark:text-white">Glossary</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Plain-language definitions of the terms used across the site.</p>
          </div>
          <dl className="grid md:grid-cols-2 gap-x-12 gap-y-6">
            {terms.map((t) => (
              <div key={t.id} className="border-t border-slate-200 dark:border-slate-800 pt-3">
                <dt className="font-serif text-lg font-semibold text-slate-950 dark:text-white">{t.term}</dt>
                <dd className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{t.definition}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
};
