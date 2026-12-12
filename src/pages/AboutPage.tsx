/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE } from '../content/site';
import { PageHero } from '../components/PageHero';

export const AboutPage: React.FC = () => {
  const [photoFailed, setPhotoFailed] = useState(false);

  const code = 'num text-[12px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5';
  const h2 = 'font-serif text-2xl sm:text-[1.75rem] font-semibold leading-snug tracking-[-0.015em] text-slate-950 dark:text-white';
  const kicker = 'text-sm text-slate-600 dark:text-slate-400';

  return (
    <>
      <PageHero slot="johannesburg-skyline" eyebrow="About Ospreyn" title={SITE.aboutTitle} intro={SITE.aboutIntro} />
    <div className="frame mt-12 pb-4">
      <section className="mb-16 grid md:grid-cols-3 md:divide-x divide-slate-200 dark:divide-slate-800 gap-y-8 border-t-2 border-slate-950 dark:border-slate-200 pt-6" aria-label="Editorial purpose">
        <div className="md:pr-8">
          <h2 className="font-serif text-2xl font-semibold text-slate-950 dark:text-white">Research focus</h2>
          <p className="mt-3 text-slate-700 dark:text-slate-300 leading-relaxed">South African economic developments, public finance, monetary policy and the regulation of the financial sector.</p>
        </div>
        <div className="md:px-8">
          <h2 className="font-serif text-2xl font-semibold text-slate-950 dark:text-white">Editorial purpose</h2>
          <p className="mt-3 text-slate-700 dark:text-slate-300 leading-relaxed">To give readers the data and the written analysis side by side, kept clearly apart, so each can be checked on its own.</p>
        </div>
        <div className="md:pl-8">
          <h2 className="font-serif text-2xl font-semibold text-slate-950 dark:text-white">Accountability</h2>
          <p className="mt-3 text-slate-700 dark:text-slate-300 leading-relaxed">Every figure links to its source. Errors are published in the <Link to="/corrections" className="underline underline-offset-4 text-accent">corrections register</Link> and checked in the <Link to="/verify" className="underline underline-offset-4 text-accent">verification register</Link>.</p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-14">
        {/* Rail: who publishes this */}
        <div className="lg:col-span-4 space-y-10">
          <section className="border-t border-slate-950 dark:border-slate-200 pt-4" aria-label={SITE.name}>
            {photoFailed ? (
              <div className="w-24 h-24 bg-slate-950 dark:bg-slate-100 flex items-center justify-center text-slate-50 dark:text-slate-950 font-serif font-semibold text-4xl mb-4">
                {SITE.name.charAt(0)}
              </div>
            ) : (
              <img
                src={`${import.meta.env.BASE_URL}profile.jpg`}
                alt={SITE.name}
                onError={() => setPhotoFailed(true)}
                className="w-24 h-24 object-cover object-top border border-slate-300 dark:border-slate-700 mb-4"
              />
            )}

            <h2 className="font-serif text-2xl font-semibold text-slate-950 dark:text-white">
              {SITE.name}
            </h2>
            <div className="text-sm font-medium text-accent mt-0.5">
              {SITE.tagline}
            </div>

            <p className="mt-4 text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
              {SITE.aboutCard}
            </p>

            {SITE.contactEmail && (
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 text-sm">
                <a
                  href={`mailto:${SITE.contactEmail}`}
                  className="inline-flex items-center gap-2 text-slate-800 dark:text-slate-200 hover:text-accent"
                >
                  <Mail size={14} aria-hidden="true" />
                  <span className="underline underline-offset-4">{SITE.contactEmail}</span>
                </a>
              </div>
            )}
          </section>

          <section className="border-t border-slate-950 dark:border-slate-200 pt-3">
            <h2 className="font-serif text-lg font-semibold text-slate-950 dark:text-white">Data Audit Register</h2>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Review every raw source URL, retrieval date, and hand-verification status log in our audit registry.
            </p>
            <Link to="/verify" className="mt-3 inline-block text-sm font-semibold text-accent underline underline-offset-4">
              Open verification register →
            </Link>
          </section>
        </div>

        {/* Main column: standards, formulas, sources, disclaimer */}
        <div className="lg:col-span-8 space-y-14 min-w-0">
          <section className="border-t-2 border-slate-950 dark:border-slate-200 pt-4">
            <p className={kicker}>Empirical Standards</p>
            <h2 className={`mt-1 mb-5 ${h2}`}>
              Data Sourcing Methodology & Integrity Rules
            </h2>

            <div className="space-y-4 text-base text-slate-800 dark:text-slate-200 leading-relaxed max-w-[68ch]">
              <p>
                <strong className="font-semibold">Sourced data:</strong> Every quantitative metric on Ospreyn comes from a cited public source. If a figure cannot be checked against its primary source, it is marked with status <code className={code}>TO_VERIFY</code> and listed in the verification register (VERIFY.md).
              </p>
              <p>
                <strong className="font-semibold">Separation of Data and Analysis:</strong> Quantitative series are retrieved directly via <code className={code}>/scripts/fetch-data.ts</code> into normalized JSON schemas. All policy conclusions, risk assessments, and executive summaries are authored as distinct qualitative commentary in <code className={code}>/content/*.md</code>.
              </p>
              <p>
                <strong className="font-semibold">No scraped market data:</strong> Ospreyn does not scrape websites, commercial exchange feeds or proprietary index data. The only live market figures shown (rates, currencies, precious metals, oil and the JSE All Share index, where available) are read from the Reserve Bank’s own public Web API, labelled with the Reserve Bank’s date and shown as published, not as tick-by-tick prices. All other metrics come from open government and multilateral public data sources.</p>
            </div>
          </section>

          <section className="border-t border-slate-950 dark:border-slate-200 pt-4">
            <p className={kicker}>Formulas & Calculations</p>
            <h2 className={`mt-1 mb-5 ${h2}`}>
              Derived Economic Formulas
            </h2>

            <div className="space-y-7">
              <div className="border-l-2 border-slate-300 dark:border-slate-700 pl-5">
                <h3 className="font-semibold text-slate-950 dark:text-slate-100 mb-1.5">
                  1. Percentage Delta (% Change)
                </h3>
                <p className="num text-[13px] sm:text-sm text-slate-950 dark:text-slate-50 mb-1.5 break-words">
                  % Delta = ((Value_t - Value_t-1) / |Value_t-1|) × 100
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Measures the proportional shift between consecutive reporting periods (annual or quarterly).
                </p>
              </div>

              <div className="border-l-2 border-slate-300 dark:border-slate-700 pl-5">
                <h3 className="font-semibold text-slate-950 dark:text-slate-100 mb-1.5">
                  2. Fisher Real Interest Rate Equation
                </h3>
                <p className="num text-[13px] sm:text-sm text-slate-950 dark:text-slate-50 mb-1.5 break-words">
                  r = [ (1 + i / 100) / (1 + π / 100) - 1 ] × 100
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Where <em>i</em> is the nominal SARB Repo Rate and <em>π</em> is the headline CPI inflation rate. Preferred over the simple linear approximation (i - π) for higher fidelity in emerging markets.
                </p>
              </div>

              <div className="border-l-2 border-slate-300 dark:border-slate-700 pl-5">
                <h3 className="font-semibold text-slate-950 dark:text-slate-100 mb-1.5">
                  3. Simple Moving Average (3-Period SMA)
                </h3>
                <p className="num text-[13px] sm:text-sm text-slate-950 dark:text-slate-50 mb-1.5 break-words">
                  SMA_t = (Y_t + Y_t-1 + Y_t-2) / 3
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Smooths high-frequency cyclical volatility in commodity price spikes and currency swings.
                </p>
              </div>
            </div>
          </section>

          <section className="border-t border-slate-950 dark:border-slate-200 pt-4">
            <p className={kicker}>Data Catalog</p>
            <h2 className={`mt-1 mb-5 ${h2}`}>
              Official Data Sources & Terms of Attribution
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse min-w-[36rem]">
                <thead>
                  <tr className="border-y border-slate-950 dark:border-slate-300 text-slate-700 dark:text-slate-300">
                    <th className="py-2.5 pr-3 font-semibold">Dataset</th>
                    <th className="py-2.5 px-3 font-semibold">Institution</th>
                    <th className="py-2.5 px-3 font-semibold">Identifier / Series</th>
                    <th className="py-2.5 pl-3 font-semibold">License / Terms</th>
                  </tr>
                </thead>
                <tbody className="[&_tr]:border-b [&_tr]:border-slate-200 dark:[&_tr]:border-slate-800 [&_td]:py-2.5 [&_td]:px-3 [&_td:first-child]:pl-0 [&_td:last-child]:pr-0">
                  <tr>
                    <td className="font-semibold text-slate-950 dark:text-slate-100">GDP Growth</td>
                    <td>World Bank</td>
                    <td className="num text-xs">NY.GDP.MKTP.KD.ZG</td>
                    <td className="text-slate-600 dark:text-slate-400">CC-BY 4.0 Open Data</td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-slate-950 dark:text-slate-100">CPI Inflation</td>
                    <td>World Bank / Stats SA</td>
                    <td className="num text-xs">FP.CPI.TOTL.ZG (P0141)</td>
                    <td className="text-slate-600 dark:text-slate-400">Open Public Release</td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-slate-950 dark:text-slate-100">Repo Rate</td>
                    <td>SARB</td>
                    <td className="num text-xs">SARB.REPO (MPC Statements)</td>
                    <td className="text-slate-600 dark:text-slate-400">Public Domain / SARB Act</td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-slate-950 dark:text-slate-100">Unemployment</td>
                    <td>World Bank / Stats SA</td>
                    <td className="num text-xs">SL.UEM.TOTL.ZS (P0211)</td>
                    <td className="text-slate-600 dark:text-slate-400">Official Statistics Act</td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-slate-950 dark:text-slate-100">ZAR / USD</td>
                    <td>World Bank / SARB</td>
                    <td className="num text-xs">PA.NUS.FCRF</td>
                    <td className="text-slate-600 dark:text-slate-400">IMF IFS / Open Data</td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-slate-950 dark:text-slate-100">Govt Debt % GDP</td>
                    <td>World Bank / Treasury</td>
                    <td className="num text-xs">GC.DOD.TOTL.GD.ZS</td>
                    <td className="text-slate-600 dark:text-slate-400">PFMA / Budget Review</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="border-y border-slate-950 dark:border-slate-200 py-5" aria-labelledby="disclaimer-heading">
            <h2 id="disclaimer-heading" className="font-serif text-lg font-semibold text-slate-950 dark:text-white mb-2">
              Statutory Legal & Policy Disclaimer
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 max-w-[72ch]">
              This publication and dashboard platform are developed strictly for educational, academic, and policy analysis purposes. The content does not constitute financial, investment, legal, or tax advice, nor should it be relied upon as a solicitation to execute transactions in financial instruments, currency pairs, or sovereign securities. Ospreyn and its contributors do not accept liability for losses arising from actions taken based on the information published herein.
            </p>
          </section>
        </div>
      </div>
    </div>
    </>
  );
};
