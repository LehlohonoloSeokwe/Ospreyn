/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { IndicatorDataset } from '../types';
import { IndicatorChart } from '../components/IndicatorChart';
import { DefinitionNote } from '../components/DefinitionNote';
import { QualityBadge } from '../components/QualityBadge';
import { formatNumber } from '../utils/formatters';
import { ANALYSES } from '../content/analyses';
import { PageHero } from '../components/PageHero';
import { INDICATOR_PHOTO } from '../content/photos';


const ALL_INDICATORS_NAV = [
  { id: 'gdp', name: 'Real GDP Growth' },
  { id: 'inflation', name: 'CPI Inflation' },
  { id: 'interest-rates', name: 'SARB Repo Rate' },
  { id: 'unemployment', name: 'Unemployment' },
  { id: 'rand', name: 'ZAR / USD' },
  { id: 'debt', name: 'Govt Debt % GDP' },
];

export const IndicatorDetailPage: React.FC = () => {
  const { indicatorId } = useParams<{ indicatorId: string }>();
  const id = indicatorId || 'gdp';

  const [indicator, setIndicator] = useState<IndicatorDataset | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const filename = id === 'interest-rates' ? 'interest_rates.json' : id === 'debt' ? 'debt_gdp.json' : `${id}.json`;

    fetch(`/data/${filename}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load dataset for ${id}`);
        return res.json();
      })
      .then((data: IndicatorDataset) => {
        setIndicator(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(`Unable to load dataset for indicator "${id}".`);
        setLoading(false);
      });
  }, [id]);

  const analysis = ANALYSES[id] || {
    trend: 'Trend analysis undergoing review.',
    whyItMatters: 'Policy relevance details in progress.',
    whoIsAffected: 'Key stakeholders under assessment.',
    title: '',
    sources: [],
  };

  const navName = ALL_INDICATORS_NAV.find((i) => i.id === id)?.name ?? id.toUpperCase();

  return (
    <>
      <PageHero
        slot={INDICATOR_PHOTO[id] ?? 'johannesburg-skyline'}
        eyebrow="Economic indicators"
        title={indicator?.indicatorName ?? navName}
        intro={indicator ? `${indicator.unit} · ${indicator.frequency} · last verified period ${indicator.lastPeriod}` : undefined}
      >
        {indicator && (
          <div className="flex flex-wrap items-end gap-x-10 gap-y-4">
            <div>
              <p className="figure text-6xl sm:text-7xl font-semibold leading-none text-slate-950 dark:text-white">
                {formatNumber(indicator.latestValue, 2)}
                <span className="text-2xl text-slate-600 dark:text-slate-400 ml-2 font-normal">{indicator.unit}</span>
              </p>
              <p className="mt-3 num text-sm text-slate-600 dark:text-slate-300">
                Previous period {formatNumber(indicator.previousValue, 2)} {indicator.unit} ({indicator.changeAbsolute > 0 ? '+' : ''}{indicator.changeAbsolute})
              </p>
            </div>
            <QualityBadge status={indicator.qualityStatus} size="md" />
          </div>
        )}
      </PageHero>

      <div className="frame mt-8 pb-4">
        <nav aria-label="Indicators" className="mb-10 overflow-x-auto border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-8 min-w-max">
            {ALL_INDICATORS_NAV.map((item) => (
              <Link
                key={item.id}
                to={`/indicators/${item.id}`}
                aria-current={item.id === id ? 'page' : undefined}
                className={`pb-3 -mb-px border-b-2 text-sm ${
                  item.id === id ? 'border-accent text-slate-950 dark:text-white font-semibold' : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link to="/compare" className="pb-3 -mb-px border-b-2 border-transparent text-sm text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white">Compare two indicators</Link>
          </div>
        </nav>

        {loading ? (
          <div className="space-y-6">
            <div className="h-20 border-t border-slate-950 dark:border-slate-200 bg-slate-200/50 dark:bg-slate-800/40" />
            <div className="h-96 border-t border-slate-950 dark:border-slate-200 bg-slate-200/50 dark:bg-slate-800/40" />
          </div>
        ) : error || !indicator ? (
          <div className="border-t border-slate-950 dark:border-slate-200 pt-4 max-w-xl">
            <h2 className="font-serif text-2xl font-semibold text-slate-950 dark:text-white mb-2">Indicator Not Found</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{error || 'Unknown indicator ID.'}</p>
            <Link to="/" className="text-sm text-accent font-semibold underline underline-offset-4">
              ← Return to Overview
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-4">
            {/* Dominant column: the series and the reading of it */}
            <div className="lg:col-span-8 min-w-0">
              <IndicatorChart indicator={indicator} defaultTimeRange="10Y" />

              <section className="mt-12 border-t-2 border-slate-950 dark:border-slate-200 pt-4" aria-labelledby="analysis-heading">
                <p className="text-sm text-slate-600 dark:text-slate-400">Written Policy Analysis · Ospreyn</p>
                <h2 id="analysis-heading" className="mt-1 font-serif text-2xl sm:text-[1.75rem] font-semibold leading-snug tracking-[-0.015em] text-slate-950 dark:text-white">
                  What This Means: Three-Tier Strategic Assessment
                </h2>

                <div className="mt-6 grid md:grid-cols-3 gap-6 md:gap-0 md:divide-x divide-slate-200 dark:divide-slate-800">
                  <div className="md:pr-6">
                    <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-white">1. The Trend</h3>
                    <p className="mt-2 text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">{analysis.trend}</p>
                  </div>
                  <div className="md:px-6">
                    <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-white">2. Why It Matters</h3>
                    <p className="mt-2 text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">{analysis.whyItMatters}</p>
                  </div>
                  <div className="md:pl-6">
                    <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-white">3. Who Is Affected</h3>
                    <p className="mt-2 text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">{analysis.whoIsAffected}</p>
                  </div>
                </div>

                {analysis.sources.length > 0 && (
                  <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <h3 className="text-sm font-semibold text-slate-950 dark:text-slate-100 mb-2">Sources for this analysis</h3>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-400 marker:text-slate-400">
                      {analysis.sources.map((src) => (
                        <li key={src}>{src}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              {indicator.secondarySeries && (
                <section className="mt-12 border-t border-slate-950 dark:border-slate-200 pt-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400">Complementary Domestic Series · {indicator.secondarySeries.sourceName}</p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-slate-950 dark:text-white">
                    {indicator.secondarySeries.name}
                  </h3>
                  <p className="mt-2 mb-4 text-sm text-slate-600 dark:text-slate-400 max-w-[70ch]">
                    {indicator.secondarySeries.definitionNote}
                  </p>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-950 dark:border-slate-300 text-slate-700 dark:text-slate-300">
                          <th className="py-2 pr-3 font-semibold">Period</th>
                          <th className="py-2 px-3 text-right font-semibold">Value ({indicator.secondarySeries.unit})</th>
                          <th className="py-2 pl-3 font-semibold">Institutional Annotation</th>
                        </tr>
                      </thead>
                      <tbody>
                        {indicator.secondarySeries.data.slice(-8).map((row) => (
                          <tr key={row.period} className="border-b border-slate-200 dark:border-slate-800 even:bg-slate-100/70 dark:even:bg-slate-900/70">
                            <td className="num py-2 pr-3 pl-1 text-slate-950 dark:text-slate-50">{row.period}</td>
                            <td className="num py-2 px-3 text-right font-medium text-slate-950 dark:text-slate-50">
                              {formatNumber(row.value, 2)}
                            </td>
                            <td className="py-2 pl-3 text-slate-700 dark:text-slate-300">{row.annotation || '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </div>

            {/* Secondary rail: how to read it, where it came from */}
            <aside className="lg:col-span-4 lg:pl-8 lg:border-l border-slate-200 dark:border-slate-800 lg:mt-6" aria-label="Definition and source">
              <div className="lg:sticky lg:top-28 space-y-10">
                <DefinitionNote
                  definition={indicator.definitionNote}
                  methodologyDetail={indicator.methodologyDetail}
                />

                <section className="border-t border-slate-950 dark:border-slate-200 pt-3" aria-labelledby="source-panel-heading">
                  <h3 id="source-panel-heading" className="font-serif text-base font-semibold text-slate-950 dark:text-white">Primary Source Verification Panel</h3>
                  <dl className="mt-3 text-sm divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                    <div className="py-2 grid grid-cols-[7.5rem_1fr] gap-3">
                      <dt className="text-slate-600 dark:text-slate-400">Institution:</dt>
                      <dd className="font-medium text-slate-950 dark:text-slate-100">{indicator.sourceName}</dd>
                    </div>
                    <div className="py-2 grid grid-cols-[7.5rem_1fr] gap-3">
                      <dt className="text-slate-600 dark:text-slate-400">Catalog Code:</dt>
                      <dd className="num text-[13px] font-medium text-slate-950 dark:text-slate-100 break-all">{indicator.seriesCode || 'Domestic Official'}</dd>
                    </div>
                    <div className="py-2 grid grid-cols-[7.5rem_1fr] gap-3">
                      <dt className="text-slate-600 dark:text-slate-400">Harvest Date:</dt>
                      <dd className="num text-[13px] font-medium text-slate-950 dark:text-slate-100">{indicator.retrievalDate}</dd>
                    </div>
                    <div className="py-2 grid grid-cols-[7.5rem_1fr] gap-3">
                      <dt className="text-slate-600 dark:text-slate-400">Attribution Link:</dt>
                      <dd>
                        <a
                          href={indicator.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-accent underline underline-offset-4 inline-flex items-center gap-1"
                        >
                          <span>Open Official Source</span>
                          <ExternalLink size={11} aria-hidden="true" />
                        </a>
                      </dd>
                    </div>
                  </dl>
                </section>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
};
