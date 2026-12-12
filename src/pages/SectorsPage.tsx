/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Building2, Pickaxe, ShoppingBag, Radio, ExternalLink, ShieldCheck, FileText, Scale } from 'lucide-react';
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

  const getSectorIcon = (id: string) => {
    switch (id) {
      case 'banking':
        return <Building2 size={18} />;
      case 'mining':
        return <Pickaxe size={18} />;
      case 'retail':
        return <ShoppingBag size={18} />;
      case 'telecoms':
        return <Radio size={18} />;
      default:
        return <Building2 size={18} />;
    }
  };

  return (
    <>
      <PageHero
        slot={SECTOR_PHOTO[activeSector?.id ?? activeSectorId] ?? 'johannesburg-skyline'}
        eyebrow="Sector coverage"
        title="Sectors and regulatory frameworks"
        intro="Policy and regulatory profiles of banking, mining, retail and information and communications technology: who regulates, under which laws, and what is being debated."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
      {loading ? (
        <div className="h-96 bg-slate-100 dark:bg-slate-800 animate-pulse" />
      ) : (
        <div className="grid grid-cols-1 gap-8">
          <div role="tablist" aria-label="Sectors" className="flex flex-wrap gap-x-8 gap-y-2 border-b border-slate-200 dark:border-slate-800">
            {sectors.map((sec) => (
              <button
                key={sec.id}
                role="tab"
                aria-selected={sec.id === activeSectorId}
                onClick={() => setActiveSectorId(sec.id)}
                className={`flex items-center gap-2 pb-3 -mb-px border-b-2 text-base font-semibold transition-colors ${
                  sec.id === activeSectorId
                    ? 'border-bronze text-slate-950 dark:text-white'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {getSectorIcon(sec.id)}
                <span>{sec.name}</span>
              </button>
            ))}
          </div>

          <div className="col-span-1 space-y-8">
            {activeSector && (
              <>
                {/* Sector summary */}
                <div className="grid lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7">
                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-950 dark:text-white">{activeSector.name}</h2>
                    <p className="mt-4 font-serif text-xl leading-relaxed text-slate-700 dark:text-slate-300">{activeSector.headlineSummary}</p>
                    <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Source: <a href={activeSector.gdpSourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{activeSector.gdpSource}</a> · Period {activeSector.lastPeriod} · Retrieved {activeSector.retrievalDate}</p>
                  </div>
                  <dl className="lg:col-span-5 grid grid-cols-2 gap-6 border-t-2 border-slate-900 dark:border-slate-200 pt-4 self-start">
                    <div>
                      <dt className="text-sm text-slate-500 dark:text-slate-400">Share of national GDP</dt>
                      <dd className="mt-1 font-serif text-3xl font-semibold text-slate-950 dark:text-white">{activeSector.gdpSharePercent !== null ? `${activeSector.gdpSharePercent}%` : 'To be verified'}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-slate-500 dark:text-slate-400">Formal employment</dt>
                      <dd className="mt-1 text-base font-semibold text-slate-900 dark:text-white">{activeSector.formalEmployment}</dd>
                    </div>
                  </dl>
                </div>

                {/* Key Regulators & Governing Statutes Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Regulators */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                      <ShieldCheck size={14} className="text-emerald-700 dark:text-emerald-400" />
                      <span>Primary Regulatory Authorities</span>
                    </div>

                    <ul className="space-y-2 text-sm text-slate-800 dark:text-slate-200 font-sans">
                      {activeSector.keyRegulators.map((reg, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs mt-0.5">•</span>
                          <span>{reg}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Statutes */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                      <Scale size={14} className="text-indigo-600 dark:text-indigo-400" />
                      <span>Key Governing Legislation & Codes</span>
                    </div>

                    <ul className="space-y-2 text-sm text-slate-800 dark:text-slate-200 font-sans">
                      {activeSector.keyLegislation.map((leg, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-indigo-600 dark:text-indigo-400 font-mono text-xs mt-0.5">•</span>
                          <span>{leg}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Current Regulatory & Policy Issues */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                    <FileText size={14} className="text-amber-600 dark:text-amber-400" />
                    <span>Active Regulatory Debates & Policy Issues</span>
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-slate-800 space-y-6">
                    {activeSector.policyIssues.map((issue, idx) => (
                      <div key={idx} className={idx > 0 ? 'pt-6' : ''}>
                        <h4 className="text-base font-serif font-bold text-slate-900 dark:text-slate-100 mb-1">
                          {issue.topic}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed mb-2">
                          {issue.summary}
                        </p>
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          <strong className="text-slate-700 dark:text-slate-300">Key Stakeholders:</strong> {issue.stakeholders}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Official Regulator & Industry Publications */}
                <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-6 text-xs font-mono">
                  <h4 className="font-semibold text-slate-900 dark:text-slate-200 uppercase tracking-wider mb-3">
                    Curated Official Publications & Regulators Whitepapers
                  </h4>

                  <div className="space-y-2">
                    {activeSector.officialPublications.map((pub, idx) => (
                      <a
                        key={idx}
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-lg hover:border-slate-300 flex items-center justify-between gap-4 transition-colors group"
                      >
                        <div className="truncate">
                          <span className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                            {pub.title}
                          </span>
                          <span className="text-slate-400 ml-2">
                            ({pub.publisher} · {pub.date})
                          </span>
                        </div>
                        <ExternalLink size={13} className="shrink-0 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100" />
                      </a>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      </div>
    </>
  );
};
