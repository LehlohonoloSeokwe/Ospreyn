/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Rss } from 'lucide-react';
import { SITE } from '../content/site';

/** RSS link always; an email sign-up form only when a form address is set in Site settings. */
export const SubscribeBox: React.FC = () => (
  <section className="border-t border-slate-950 dark:border-slate-200 pt-4" aria-labelledby="subscribe-heading">
    <h2 id="subscribe-heading" className="font-serif text-2xl font-semibold tracking-[-0.01em] text-slate-950 dark:text-white">
      Get new briefs
    </h2>
    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
      {SITE.subscribeUrl ? 'Join the email list, or follow the feed in your reader.' : 'Follow the feed in your news reader.'}
    </p>
    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
      {SITE.subscribeUrl && (
        <form action={SITE.subscribeUrl} method="post" target="_blank" className="flex flex-wrap items-stretch gap-0">
          <label htmlFor="subscribe-email" className="sr-only">Email address</label>
          <input
            id="subscribe-email"
            type="email"
            name="email"
            required
            placeholder="you@example.com"
            className="h-10 w-60 max-w-full border border-slate-950 dark:border-slate-300 border-r-0 bg-slate-50 dark:bg-slate-950 px-3 text-sm text-slate-950 dark:text-slate-100 placeholder:text-slate-500"
          />
          <input type="hidden" name="embed" value="1" />
          <button type="submit" className="btn h-10">
            <Mail size={14} aria-hidden="true" /> Subscribe
          </button>
        </form>
      )}
      <Link to="/feed" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline underline-offset-4 decoration-1 hover:decoration-2">
        <Rss size={14} aria-hidden="true" /> RSS feed
      </Link>
    </div>
  </section>
);
