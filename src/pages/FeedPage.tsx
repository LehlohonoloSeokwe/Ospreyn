/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { Check, Copy, ExternalLink, Rss } from 'lucide-react';
import { SITE } from '../content/site';
import { PUBLISHED_ARTICLES } from '../content/articles';

export const FeedPage: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const feedUrl = `${window.location.origin}/rss.xml`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(feedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
    <PageHero compact slot="cape-town-cbd" eyebrow="RSS feed" title="Follow Ospreyn in your reader" intro="An RSS feed lets a reader app such as Feedly or Inoreader check for new research for you." />
    <div className="frame mt-4 pb-4">
     <div className="max-w-2xl">
      <p className="mt-6 leading-relaxed text-slate-700 dark:text-slate-300">The feed address is meant for those apps, so opening it in a browser only shows code. Copy it and paste it into your reader.</p>
      <div className="mt-6 border-t border-slate-950 dark:border-slate-200 pt-3">
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-2">Feed address</p>
        <div className="flex flex-wrap items-stretch gap-0">
          <code className="flex-1 min-w-0 truncate border border-slate-950 dark:border-slate-300 border-r-0 bg-slate-100 dark:bg-slate-900 px-3 py-2 text-sm num text-slate-900 dark:text-slate-100">{feedUrl}</code>
          <button type="button" onClick={copy} className="btn">
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <a
          href={`https://feedly.com/i/subscription/feed/${encodeURIComponent(feedUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-sm text-accent underline underline-offset-4"
        >
          Open in Feedly <ExternalLink size={12} aria-hidden="true" />
        </a>
      </div>

      {SITE.subscribeUrl && (
        <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">
          Prefer email? Use the sign-up box on the <a href="/briefs" className="underline underline-offset-4 text-accent">Briefs page</a>.
        </p>
      )}

      {PUBLISHED_ARTICLES.length > 0 && (
        <section className="mt-12" aria-labelledby="in-feed-heading">
          <h2 id="in-feed-heading" className="font-serif text-xl font-semibold text-slate-950 dark:text-white border-t border-slate-950 dark:border-slate-200 pt-3">Currently in the feed</h2>
          <ul className="mt-2 text-[15px] divide-y divide-slate-200 dark:divide-slate-800">
            {PUBLISHED_ARTICLES.slice(0, 10).map((a) => (
              <li key={a.slug} className="py-2.5">
                <a href={`/briefs#${a.slug}`} className="text-slate-900 dark:text-slate-100 hover:text-accent hover:underline underline-offset-4">{a.title}</a>
              </li>
            ))}
          </ul>
        </section>
      )}
     </div>
    </div>
    </>
  );
};
