/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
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
      <div className="frame mt-12">
        {PUBLISHED_ARTICLES.length === 0 && <p className="text-slate-600 dark:text-slate-400">No articles have been published yet.</p>}

        {lead && (
          <article className="group relative grid lg:grid-cols-12 gap-8 lg:gap-14 pb-12 border-b border-slate-950 dark:border-slate-200">
            <div className="lg:col-span-7"><Photo slot={photoForArticle(lead)} alt={articleAlt(lead)} sizes="(min-width:1024px) 58vw, 100vw" className="aspect-[16/10] w-full" /></div>
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-sm font-medium text-accent">{shortTopic(lead.topic)}</p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-slate-950 dark:text-white">
                <Link to={articleUrl(lead.slug)} className="after:absolute after:inset-0 group-hover:underline decoration-accent decoration-2 underline-offset-4">{lead.title}</Link>
              </h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-4">{lead.summary}</p>
              <p className="mt-5 text-sm text-slate-600 dark:text-slate-400"><span className="num">{formatArticleDate(lead.date)}</span> · <span className="num">{readMinutes(lead.body)}</span> min read · By {lead.author || 'Ospreyn'}</p>
            </div>
          </article>
        )}

        {/* The rest, in order of date: an archive, not a grid of tiles */}
        <div>
          {rest.map((a) => (
            <article key={a.slug} className="group relative grid md:grid-cols-12 gap-x-8 gap-y-3 py-8 border-b border-slate-200 dark:border-slate-800 items-start">
              <p className="md:col-span-2 text-xs text-slate-600 dark:text-slate-400 md:pt-2 order-last md:order-none"><span className="num">{formatArticleDate(a.date)}</span><span className="block mt-0.5"><span className="num">{readMinutes(a.body)}</span> min read</span></p>
              <div className="md:col-span-7">
                <p className="text-sm font-medium text-accent">{shortTopic(a.topic)}</p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold leading-snug tracking-[-0.015em] text-slate-950 dark:text-white">
                  <Link to={articleUrl(a.slug)} className="after:absolute after:inset-0 group-hover:underline decoration-accent underline-offset-4">{a.title}</Link>
                </h3>
                <p className="mt-2.5 text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 max-w-[64ch]">{a.summary}</p>
              </div>
              <div className="md:col-span-3"><Photo slot={photoForArticle(a)} alt={articleAlt(a)} sizes="(min-width:768px) 25vw, 100vw" className="aspect-[4/3] w-full" /></div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm text-slate-600 dark:text-slate-400">Looking for official documents we reference? See <Link to="/publications" className="underline underline-offset-4 text-accent">Publications</Link>.</p>
      </div>
    </>
  );
};
