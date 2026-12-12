/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Link2, Quote } from 'lucide-react';
import ReactMarkdown, { Components } from 'react-markdown';
import { Photo } from '../components/Photo';
import { PUBLISHED_ARTICLES, articleUrl, formatArticleDate, readMinutes, shortTopic } from '../content/articles';
import { photoForArticle, articleAlt } from '../content/photos';

const MD: Components = {
  a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
};

export const ArticlePage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const article = PUBLISHED_ARTICLES.find((a) => a.slug === slug);
  const [copied, setCopied] = useState<'cite' | 'link' | null>(null);

  if (!article) {
    return (
      <div className="frame py-24">
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl font-semibold text-slate-950 dark:text-white">Article not found</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">It may have been unpublished or moved.</p>
          <Link to="/briefs" className="mt-6 inline-block font-semibold text-accent underline underline-offset-4">Back to research and analysis</Link>
        </div>
      </div>
    );
  }

  const more = PUBLISHED_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const url = `${window.location.origin}${articleUrl(article.slug)}`;
  const copy = (kind: 'cite' | 'link') => {
    const text = kind === 'cite'
      ? `${article.author || 'Ospreyn'} (${article.date.getUTCFullYear()}). "${article.title}". Ospreyn. ${url}`
      : url;
    navigator.clipboard?.writeText(text);
    setCopied(kind);
    setTimeout(() => setCopied(null), 2500);
  };

  return (
    <article>
      <header className="frame pt-8 sm:pt-12">
        <Link to="/briefs" className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 hover:text-accent"><ArrowLeft size={14} aria-hidden="true" />Research and analysis</Link>
        <div className="mt-8 max-w-4xl">
          <p className="text-sm font-medium text-accent">{shortTopic(article.topic)}</p>
          <h1 className="mt-3 font-serif text-[2.4rem] sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-[-0.025em] text-slate-950 dark:text-white">{article.title}</h1>
          {article.summary && <p className="mt-6 font-serif text-xl sm:text-2xl leading-[1.45] text-slate-600 dark:text-slate-300 max-w-[52ch]">{article.summary.split('\n')[0]}</p>}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-950 dark:border-slate-200 border-b border-b-slate-200 dark:border-b-slate-800 py-3 text-sm">
          <p className="text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-slate-950 dark:text-white">By {article.author || 'Ospreyn'}</span>
            <span className="mx-2 text-slate-400" aria-hidden="true">|</span><span className="num">{formatArticleDate(article.date)}</span>
            <span className="mx-2 text-slate-400" aria-hidden="true">|</span><span className="num">{readMinutes(article.body)}</span> min read
          </p>
          <div className="flex gap-2">
            <button onClick={() => copy('link')} className="ctl">
              {copied === 'link' ? <Check size={14} aria-hidden="true" /> : <Link2 size={14} aria-hidden="true" />}{copied === 'link' ? 'Link copied' : 'Copy link'}
            </button>
            <button onClick={() => copy('cite')} className="ctl">
              {copied === 'cite' ? <Check size={14} aria-hidden="true" /> : <Quote size={14} aria-hidden="true" />}{copied === 'cite' ? 'Citation copied' : 'Copy citation'}
            </button>
          </div>
        </div>
      </header>

      <div className="frame mt-8">
        <Photo slot={photoForArticle(article)} alt={articleAlt(article)} credit={article.imageCredit} priority sizes="(min-width:1152px) 1100px, 100vw" className="aspect-[16/8] w-full" />
      </div>

      <div className="frame mt-12 grid lg:grid-cols-12 gap-x-12">
        <div className="lg:col-start-3 lg:col-span-7 min-w-0">
          {article.takeaways.length > 0 && (
            <aside className="mb-12 border-y border-slate-950 dark:border-slate-200 py-5" aria-labelledby="takeaways">
              <h2 id="takeaways" className="font-serif text-xl font-semibold text-slate-950 dark:text-white">Key takeaways</h2>
              <ul className="mt-3 space-y-2.5 font-serif text-[1.0625rem] text-slate-800 dark:text-slate-200 leading-relaxed list-disc pl-5 marker:text-slate-500">
                {article.takeaways.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </aside>
          )}

          <div className="article-body"><ReactMarkdown components={MD}>{article.body}</ReactMarkdown></div>

          {article.sources.length > 0 && (
            <section className="mt-16 border-t border-slate-950 dark:border-slate-200 pt-4" aria-labelledby="refs">
              <h2 id="refs" className="font-serif text-2xl font-semibold text-slate-950 dark:text-white">References</h2>
              <ol className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-decimal pl-5 marker:font-mono marker:text-slate-500">
                {article.sources.map((c, i) => (
                  <li key={i}>{c.org} (<span className="num">{c.year}</span>). <em>{c.title}</em>. {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2 break-all">{c.url}</a>}</li>
                ))}
              </ol>
            </section>
          )}
          <p className="mt-10 text-sm text-slate-600 dark:text-slate-400">Found an error? See the <Link to="/corrections" className="underline underline-offset-4 text-accent">corrections register</Link>. This is educational analysis, not financial, investment or legal advice.</p>
        </div>
      </div>

      {more.length > 0 && (
        <section className="frame mt-24" aria-labelledby="more">
          <h2 id="more" className="font-serif text-[1.75rem] sm:text-3xl font-semibold tracking-[-0.015em] text-slate-950 dark:text-white border-t border-slate-950 dark:border-slate-200 pt-3 mb-2">More research and analysis</h2>
          <div>
            {more.map((a) => (
              <article key={a.slug} className="group relative grid sm:grid-cols-[1fr_9rem] gap-x-8 gap-y-3 py-6 border-b border-slate-200 dark:border-slate-800 items-start">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold leading-snug tracking-[-0.015em] text-slate-950 dark:text-white">
                    <Link to={articleUrl(a.slug)} className="after:absolute after:inset-0 group-hover:underline decoration-accent underline-offset-4">{a.title}</Link>
                  </h3>
                  <p className="mt-1.5 num text-sm text-slate-600 dark:text-slate-400">{formatArticleDate(a.date)}</p>
                </div>
                <Photo slot={photoForArticle(a)} alt={articleAlt(a)} sizes="144px" className="aspect-[4/3] w-full sm:order-last" />
              </article>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
