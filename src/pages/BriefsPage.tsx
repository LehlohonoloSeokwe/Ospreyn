/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { SubscribeBox } from '../components/SubscribeBox';
import { PUBLISHED_ARTICLES, articleUrl, formatArticleDate, readMinutes, shortTopic } from '../content/articles';
import { photoForArticle, articleAlt } from '../content/photos';

export const BriefsPage: React.FC = () => {
  const navigate = useNavigate();

  // Old links and the RSS feed use /briefs#<slug>. Send them to the article page.
  useEffect(() => {
    const raw = window.location.hash.replace(/^#/, '');
    if (!raw) return;
    let slug = raw;
    try { slug = decodeURIComponent(raw); } catch { /* keep raw */ }
    if (PUBLISHED_ARTICLES.some((a) => a.slug === slug)) navigate(articleUrl(slug), { replace: true });
  }, [navigate]);

  const [lead, ...rest] = PUBLISHED_ARTICLES;

  return (
    <>
      <PageHero
        slot="cape-town-cbd"
        eyebrow="Research and analysis"
        title="Research and analysis"
        intro="Policy briefs and commentary on South African financial regulation, public finance and the economy, with the sources behind every claim."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        {PUBLISHED_ARTICLES.length === 0 && <p className="text-slate-600 dark:text-slate-400">No articles have been published yet.</p>}

        {lead && (
          <article className="group grid lg:grid-cols-12 gap-8 lg:gap-12 pb-14 border-b border-slate-200 dark:border-slate-800">
            <Link to={articleUrl(lead.slug)} className="lg:col-span-7 block"><Photo slot={photoForArticle(lead)} alt={articleAlt(lead)} sizes="(min-width:1024px) 58vw, 100vw" className="aspect-[16/10] w-full" /></Link>
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">{shortTopic(lead.topic)}</p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-tight text-slate-950 dark:text-white">
                <Link to={articleUrl(lead.slug)} className="group-hover:underline decoration-bronze underline-offset-4 decoration-2">{lead.title}</Link>
              </h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-4">{lead.summary}</p>
              <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">{formatArticleDate(lead.date)} · {readMinutes(lead.body)} min read · By {lead.author || 'Ospreyn'}</p>
            </div>
          </article>
        )}

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
          {rest.map((a) => (
            <article key={a.slug} className="group">
              <Link to={articleUrl(a.slug)} className="block">
                <Photo slot={photoForArticle(a)} alt={articleAlt(a)} sizes="(min-width:1024px) 33vw, 50vw" className="aspect-[16/10] w-full" />
                <p className="mt-4 text-sm font-semibold text-emerald-700 dark:text-emerald-400">{shortTopic(a.topic)}</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-slate-950 dark:text-white group-hover:underline decoration-bronze underline-offset-4">{a.title}</h3>
                <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">{a.summary}</p>
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{formatArticleDate(a.date)} · {readMinutes(a.body)} min read</p>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-20 max-w-2xl"><SubscribeBox /></div>
        <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">Looking for official documents we reference? See <Link to="/publications" className="underline">Publications</Link>.</p>
      </div>
    </>
  );
};
