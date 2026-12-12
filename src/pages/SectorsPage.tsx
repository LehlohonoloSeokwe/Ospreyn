/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { SectorProfile } from '../types';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { SECTOR_PHOTO } from '../content/photos';

export const SectorsPage: React.FC = () => {
  const [sectors, setSectors] = useState<SectorProfile[]>([]);
  const [params, setParams] = useSearchParams();
  const activeSectorId = params.get('sector') || 'banking';
  const setActiveSectorId = (id: string) => setParams({ sector: id }, { replace: true });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/sectors.json')
      .then((res) => res.json())
      .then((data) => {
        setSectors(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load sectors', err);
        setLoading(false);
      });
  }, []);

  const activeSector = sectors.find((s) => s.id === activeSectorId) || sectors[0];

  return (
    <>
      <PageHero
        slot={SECTOR_PHOTO[activeSector?.id ?? activeSectorId] ?? 'johannesburg-skyline'}
        eyebrow="Sector coverage"
        title="Sectors and regulatory frameworks"
        intro="Policy and regulatory profiles of banking, mining, retail and information and communications technology: who regulates, under which laws, and what is being debated."
      />
      <div className="frame mt-10">
      {loading ? (
        <div className="h-96 border-t border-slate-950 dark:border-slate-200 bg-slate-200/50 dark:bg-slate-800/40" />
      ) : (
        <div className="grid grid-cols-1 gap-10">
          <div role="tablist" aria-label="Sectors" className="flex flex-wrap gap-x-8 gap-y-2 border-b border-slate-200 dark:border-slate-800">
            {sectors.map((sec) => (
              <button
                key={sec.id}
                role="tab"
                aria-selected={sec.id === activeSectorId}
                onClick={() => setActiveSectorId(sec.id)}
                className={`pb-3 -mb-px border-b-2 text-base ${
                  sec.id === activeSectorId
                    ? 'border-accent text-slate-950 dark:text-white font-semibold'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {sec.name}
              </button>
            ))}
          </div>

          {activeSector && (
            <>
              {/* Sector summary and the two headline figures */}
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-14">
                <div className="lg:col-span-7">
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">{activeSector.name}</h2>
                  <p className="mt-4 font-serif text-xl sm:text-[1.375rem] leading-relaxed text-slate-700 dark:text-slate-300 max-w-[56ch]">{activeSector.headlineSummary}</p>
                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">Source: <a href={activeSector.gdpSourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 text-accent">{activeSector.gdpSource}</a> · Period <span className="num">{activeSector.lastPeriod}</span> · Retrieved <span className="num">{activeSector.retrievalDate}</span></p>
                </div>
                <dl className="lg:col-span-5 grid grid-cols-2 gap-6 border-t border-slate-950 dark:border-slate-200 pt-4 self-start">
                  <div>
                    <dt className="text-sm text-slate-600 dark:text-slate-400">Share of national GDP</dt>
                    <dd className="figure mt-1 text-4xl font-semibold text-slate-950 dark:text-white">{activeSector.gdpSharePercent !== null ? `${activeSector.gdpSharePercent}%` : 'To be verified'}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-slate-600 dark:text-slate-400">Formal employment</dt>
                    <dd className="mt-1 text-base font-semibold text-slate-950 dark:text-white">{activeSector.formalEmployment}</dd>
                  </div>
                </dl>
              </div>

              <div className="grid lg:grid-cols-12 gap-x-14 gap-y-12">
                {/* Dominant column: the live debates */}
                <section className="lg:col-span-8 border-t-2 border-slate-950 dark:border-slate-200 pt-4" aria-labelledby="issues-heading">
                  <h3 id="issues-heading" className="font-serif text-2xl font-semibold tracking-[-0.015em] text-slate-950 dark:text-white">Active Regulatory Debates & Policy Issues</h3>
                  <div className="mt-2">
                    {activeSector.policyIssues.map((issue, idx) => (
                      <div key={idx} className="py-6 border-b border-slate-200 dark:border-slate-800 last:border-b-0">
                        <h4 className="font-serif text-xl font-semibold leading-snug text-slate-950 dark:text-slate-50 mb-1.5">
                          {issue.topic}
                        </h4>
                        <p className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed mb-2 max-w-[68ch]">
                          {issue.summary}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          <strong className="font-semibold text-slate-800 dark:text-slate-200">Key Stakeholders:</strong> {issue.stakeholders}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Rail: who regulates, under what law, what to read */}
                <aside className="lg:col-span-4 lg:pl-8 lg:border-l border-slate-200 dark:border-slate-800 space-y-10" aria-label="Regulators, legislation and publications">
                  <section className="border-t border-slate-950 dark:border-slate-200 pt-3">
                    <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-white">Primary Regulatory Authorities</h3>
                    <ul className="mt-3 text-sm text-slate-800 dark:text-slate-200 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                      {activeSector.keyRegulators.map((reg, idx) => (
                        <li key={idx} className="py-2">{reg}</li>
                      ))}
                    </ul>
                  </section>

                  <section className="border-t border-slate-950 dark:border-slate-200 pt-3">
                    <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-white">Key Governing Legislation & Codes</h3>
                    <ul className="mt-3 text-sm text-slate-800 dark:text-slate-200 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                      {activeSector.keyLegislation.map((leg, idx) => (
                        <li key={idx} className="py-2">{leg}</li>
                      ))}
                    </ul>
                  </section>

                  <section className="border-t border-slate-950 dark:border-slate-200 pt-3">
                    <h3 className="font-serif text-lg font-semibold text-slate-950 dark:text-white">
                      Curated Official Publications & Regulators Whitepapers
                    </h3>
                    <ul className="mt-3 text-sm divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                      {activeSector.officialPublications.map((pub, idx) => (
                        <li key={idx}>
                          <a
                            href={pub.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-2.5 flex items-start justify-between gap-3 group"
                          >
                            <span>
                              <span className="font-medium text-slate-950 dark:text-slate-100 group-hover:text-accent group-hover:underline underline-offset-2">
                                {pub.title}
                              </span>
                              <span className="block num text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                                ({pub.publisher} · {pub.date})
                              </span>
                            </span>
                            <ExternalLink size={13} className="shrink-0 mt-1 text-slate-500 group-hover:text-accent" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                </aside>
              </div>
            </>
          )}
        </div>
      )}
      </div>
    </>
  );
};
