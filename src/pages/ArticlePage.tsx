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
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-4xl font-semibold text-slate-950 dark:text-white">Article not found</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">It may have been unpublished or moved.</p>
        <Link to="/briefs" className="mt-6 inline-block font-semibold underline decoration-bronze underline-offset-4">Back to research and analysis</Link>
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
      <header className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <Link to="/briefs" className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"><ArrowLeft size={14} />Research and analysis</Link>
        <p className="mt-8 text-sm font-semibold text-emerald-700 dark:text-emerald-400">{shortTopic(article.topic)}</p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-slate-950 dark:text-white">{article.title}</h1>
        {article.summary && <p className="mt-6 font-serif text-xl sm:text-2xl leading-relaxed text-slate-600 dark:text-slate-300">{article.summary.split('\n')[0]}</p>}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 dark:border-slate-800 py-4 text-sm">
          <p className="text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-white">By {article.author || 'Ospreyn'}</span>
            <span className="mx-2" aria-hidden="true">|</span>{formatArticleDate(article.date)}
            <span className="mx-2" aria-hidden="true">|</span>{readMinutes(article.body)} min read
          </p>
          <div className="flex gap-3">
            <button onClick={() => copy('link')} className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              {copied === 'link' ? <Check size={14} /> : <Link2 size={14} />}{copied === 'link' ? 'Link copied' : 'Copy link'}
            </button>
            <button onClick={() => copy('cite')} className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              {copied === 'cite' ? <Check size={14} /> : <Quote size={14} />}{copied === 'cite' ? 'Citation copied' : 'Copy citation'}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <Photo slot={photoForArticle(article)} alt={articleAlt(article)} credit={article.imageCredit} priority sizes="(min-width:1152px) 1100px, 100vw" className="aspect-[16/8] w-full" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {article.takeaways.length > 0 && (
          <aside className="mb-12 border-l-4 border-bronze bg-slate-100 dark:bg-slate-900 px-6 py-5" aria-labelledby="takeaways">
            <h2 id="takeaways" className="font-serif text-xl font-semibold text-slate-950 dark:text-white">Key takeaways</h2>
            <ul className="mt-3 space-y-3 text-slate-800 dark:text-slate-200 leading-relaxed list-disc pl-5">
              {article.takeaways.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </aside>
        )}

        <div className="article-body"><ReactMarkdown components={MD}>{article.body}</ReactMarkdown></div>

        {article.sources.length > 0 && (
          <section className="mt-16 border-t-2 border-slate-900 dark:border-slate-200 pt-6" aria-labelledby="refs">
            <h2 id="refs" className="font-serif text-2xl font-semibold text-slate-950 dark:text-white">References</h2>
            <ol className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-decimal pl-5">
              {article.sources.map((c, i) => (
                <li key={i}>{c.org} ({c.year}). <em>{c.title}</em>. {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-emerald-700 dark:text-emerald-400 underline underline-offset-2 break-all">{c.url}</a>}</li>
              ))}
            </ol>
          </section>
        )}
        <p className="mt-10 text-sm text-slate-500 dark:text-slate-400">Found an error? See the <Link to="/corrections" className="underline">corrections register</Link>. This is educational analysis, not financial, investment or legal advice.</p>
      </div>

      {more.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24" aria-labelledby="more">
          <h2 id="more" className="font-serif text-3xl font-semibold text-slate-950 dark:text-white border-t-2 border-bronze pt-5 mb-8">More research and analysis</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {more.map((a) => (
              <Link key={a.slug} to={articleUrl(a.slug)} className="group block">
                <Photo slot={photoForArticle(a)} alt={articleAlt(a)} sizes="(min-width:768px) 33vw, 100vw" className="aspect-[16/10] w-full" />
                <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-slate-950 dark:text-white group-hover:underline decoration-bronze underline-offset-4">{a.title}</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{formatArticleDate(a.date)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
