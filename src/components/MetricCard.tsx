/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDownRight, Minus, ExternalLink } from 'lucide-react';
import { QualityBadge } from './QualityBadge';
import { Sparkline } from './Sparkline';
import { formatNumber } from '../utils/formatters';
import { DataQualityStatus } from '../types';

export interface MetricCardData {
  id: string;
  name: string;
  shortName: string;
  unit: string;
  latestValue: number;
  previousValue: number;
  changeAbsolute: number;
  changePercentage: number;
  directionFavorable: 'up' | 'down' | 'neutral';
  lastPeriod: string;
  retrievalDate: string;
  sourceName: string;
  sourceUrl: string;
  qualityStatus: DataQualityStatus;
  sparkline: number[];
}

interface MetricCardProps {
  metric: MetricCardData;
}

/** One headline figure, set like a statistic in a printed economic review rather than a dashboard tile. */
export const MetricCard: React.FC<MetricCardProps> = ({ metric }) => {
  const isPositiveDelta = metric.changeAbsolute > 0;
  const isNegativeDelta = metric.changeAbsolute < 0;
  const isZeroDelta = metric.changeAbsolute === 0;

  let isFavorable = false;
  if (metric.directionFavorable === 'up') isFavorable = isPositiveDelta;
  else if (metric.directionFavorable === 'down') isFavorable = isNegativeDelta;

  const deltaColorClass = isZeroDelta
    ? 'text-slate-600 dark:text-slate-400'
    : isFavorable
    ? 'text-pos'
    : 'text-neg';
  const sparklineColor = isZeroDelta ? 'var(--ink-3)' : isFavorable ? 'var(--pos)' : 'var(--neg)';

  let displayValue = formatNumber(metric.latestValue, metric.unit === '%' || metric.unit.includes('ZAR') ? 2 : 1);
  if (metric.unit.includes('ZAR')) displayValue = `R ${displayValue}`;
  else if (metric.unit === '%') displayValue = `${displayValue}%`;

  const deltaText = `${isPositiveDelta ? '+' : ''}${formatNumber(metric.changeAbsolute, 2)} (${isPositiveDelta ? '+' : ''}${formatNumber(metric.changePercentage, 1)}%)`;

  return (
    <article className="group flex flex-col justify-between border-t border-slate-950 dark:border-slate-200 pt-3">
      <div>
        <div className="flex items-start justify-between gap-3">
          <Link to={`/indicators/${metric.id}`} className="font-serif text-lg font-semibold leading-snug text-slate-950 dark:text-slate-50 hover:text-accent">
            {metric.shortName}
          </Link>
          <QualityBadge status={metric.qualityStatus} size="sm" />
        </div>

        <div className="flex items-end justify-between gap-4 mt-3">
          <div>
            <span className="figure block whitespace-nowrap text-[2.75rem] font-semibold text-slate-950 dark:text-white leading-none">
              {displayValue}
            </span>
            <span className="num block text-[11px] text-slate-600 dark:text-slate-400 mt-2">
              {metric.lastPeriod} · {metric.unit}
            </span>
          </div>
          <div className="shrink-0 pb-1" title="Recent historical trajectory">
            <Sparkline data={metric.sparkline} color={sparklineColor} width={96} height={36} />
          </div>
        </div>

        <div className="mt-3 text-[13px] font-medium">
          {isPositiveDelta && (
            <span className={`inline-flex flex-wrap items-baseline gap-x-1.5 ${deltaColorClass}`}>
              <ArrowUpRight size={14} aria-hidden="true" className="self-center" />
              <span>Higher than previous period</span>
              <span className="num text-xs font-normal text-slate-600 dark:text-slate-400">{deltaText}</span>
            </span>
          )}
          {isNegativeDelta && (
            <span className={`inline-flex flex-wrap items-baseline gap-x-1.5 ${deltaColorClass}`}>
              <ArrowDownRight size={14} aria-hidden="true" className="self-center" />
              <span>Lower than previous period</span>
              <span className="num text-xs font-normal text-slate-600 dark:text-slate-400">{deltaText}</span>
            </span>
          )}
          {isZeroDelta && (
            <span className="inline-flex flex-wrap items-baseline gap-x-1.5 text-slate-600 dark:text-slate-400">
              <Minus size={13} aria-hidden="true" className="self-center" />
              <span>Unchanged</span>
              <span className="num text-xs font-normal">0.00 (0.0%)</span>
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 pt-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
        <a
          href={metric.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="truncate hover:text-slate-950 dark:hover:text-slate-100 inline-flex items-center gap-1"
          title={`Source: ${metric.sourceName}`}
        >
          <span className="truncate">{metric.sourceName}</span>
          <ExternalLink size={10} className="shrink-0" aria-hidden="true" />
        </a>
        <Link to={`/indicators/${metric.id}`} className="text-accent hover:underline underline-offset-4 font-medium shrink-0">
          Full series
        </Link>
      </div>
    </article>
  );
};
