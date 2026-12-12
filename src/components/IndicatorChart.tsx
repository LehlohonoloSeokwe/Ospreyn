/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import { Download, Image as ImageIcon, Table as TableIcon, SlidersHorizontal } from 'lucide-react';
import { IndicatorDataset } from '../types';
import { exportIndicatorToCsv } from '../utils/exportCsv';
import { exportChartImage } from '../utils/exportChartImage';
import { SITE } from '../content/site';
import { calculateMovingAverage, filterTimeRange } from '../utils/calculations';
import { formatNumber } from '../utils/formatters';
import { DataTableModal } from './DataTableModal';

interface IndicatorChartProps {
  indicator: IndicatorDataset;
  defaultTimeRange?: '1Y' | '5Y' | '10Y' | 'ALL';
}

export const IndicatorChart: React.FC<IndicatorChartProps> = ({
  indicator,
  defaultTimeRange = '10Y',
}) => {
  const [timeRange, setTimeRange] = useState<'1Y' | '5Y' | '10Y' | 'ALL'>(defaultTimeRange);
  const [showMovingAverage, setShowMovingAverage] = useState(false);
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  const shareImage = () => {
    if (!chartRef.current) return;
    setImageError(false);
    exportChartImage(chartRef.current, {
      title: `${indicator.shortName} (${indicator.unit})`,
      subtitle: `Last period: ${indicator.lastPeriod}`,
      source: indicator.sourceName,
      siteName: SITE.name,
      filename: `${SITE.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${indicator.id}.png`,
    }).catch(() => setImageError(true));
  };

  // Compute filtered dataset & moving average
  const chartData = useMemo(() => {
    const filtered = filterTimeRange(indicator.data, timeRange);
    const withMa = calculateMovingAverage(filtered, 3);
    return filtered.map((d, idx) => ({
      ...d,
      ma3: withMa[idx] ? withMa[idx].value : null,
    }));
  }, [indicator.data, timeRange]);

  // Collect annotations within current time range
  const visibleAnnotations = useMemo(() => {
    return chartData.filter((d) => d.annotation);
  }, [chartData]);

  // Compute min and max for chart domain
  const { minVal, maxVal } = useMemo(() => {
    const values = chartData.map((d) => d.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const padding = (max - min) * 0.12 || 1;
    return {
      minVal: Number((min - padding).toFixed(1)),
      maxVal: Number((max + padding).toFixed(1)),
    };
  }, [chartData]);

  const tick = { fill: 'var(--axis)', fontSize: 11, fontFamily: "'IBM Plex Mono', ui-monospace, monospace" };

  return (
    <figure className="my-6 border-t border-slate-950 dark:border-slate-200 pt-3">
      {/* Title block and controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b border-slate-200 dark:border-slate-800">
        <figcaption>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <h3 className="font-serif text-xl font-semibold leading-snug text-slate-950 dark:text-white">
              {indicator.shortName} Historical Time Series
            </h3>
            <span className="num text-xs text-slate-600 dark:text-slate-400">
              ({indicator.unit})
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Source: {indicator.sourceName} · Last Period: <span className="num">{indicator.lastPeriod}</span>
          </p>
        </figcaption>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {/* Time range: underlined tabs */}
          <div role="group" aria-label="Time range" className="inline-flex items-center gap-4 num text-xs">
            {(['5Y', '10Y', 'ALL'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                aria-pressed={timeRange === r}
                className={`py-1 border-b-2 ${
                  timeRange === r
                    ? 'border-accent text-slate-950 dark:text-white font-semibold'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowMovingAverage(!showMovingAverage)}
              aria-pressed={showMovingAverage}
              className="ctl"
              title="Toggle 3-period Simple Moving Average line"
            >
              <SlidersHorizontal size={12} aria-hidden="true" />
              <span className="hidden sm:inline">3-Yr MA</span>
              <span className="sm:hidden">MA</span>
            </button>

            <button onClick={() => setIsTableModalOpen(true)} className="ctl" title="Open accessible data table">
              <TableIcon size={12} aria-hidden="true" />
              <span>Data Table</span>
            </button>

            <button onClick={shareImage} className="ctl" title="Download this chart as an image with its title and source">
              <ImageIcon size={12} aria-hidden="true" />
              <span className="hidden sm:inline">Image</span>
            </button>

            <button onClick={() => exportIndicatorToCsv(indicator)} className="ctl" title="Download verified series CSV">
              <Download size={12} aria-hidden="true" />
              <span className="hidden sm:inline">CSV</span>
            </button>
          </div>
        </div>
      </div>

      {imageError && (
        <p role="alert" className="mt-3 text-xs text-neg">The image could not be created in this browser. The CSV download still works.</p>
      )}

      {/* The graphic */}
      <div ref={chartRef} className="w-full h-72 sm:h-88 pt-5">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{ top: 16, right: 20, left: -6, bottom: 0 }}
          >
            <CartesianGrid vertical={false} stroke="var(--grid)" strokeWidth={1} />
            <XAxis
              dataKey="period"
              tickLine={{ stroke: 'var(--axis)' }}
              axisLine={{ stroke: 'var(--ink)', strokeWidth: 1 }}
              tick={tick}
              tickSize={4}
              dy={4}
            />
            <YAxis
              domain={[minVal, maxVal]}
              tickLine={false}
              axisLine={false}
              tick={tick}
              tickFormatter={(v) => formatNumber(v, indicator.unit === '%' ? 1 : 0)}
              dx={-2}
            />
            <Tooltip
              cursor={{ stroke: 'var(--ink)', strokeWidth: 1 }}
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  const item = payload[0].payload;
                  return (
                    <div className="bg-slate-50 dark:bg-slate-900 text-slate-950 dark:text-slate-50 p-3 border border-slate-950 dark:border-slate-300 text-xs max-w-xs">
                      <div className="num text-slate-600 dark:text-slate-400 mb-1">Period: {label}</div>
                      <div className="num text-accent font-semibold text-base">
                        {formatNumber(item.value, 2)} {indicator.unit}
                      </div>
                      {item.ma3 !== null && showMovingAverage && (
                        <div className="num text-slate-700 dark:text-slate-300 text-[11px] mt-0.5">
                          3-Yr SMA: {formatNumber(item.ma3, 2)} {indicator.unit}
                        </div>
                      )}
                      {item.annotation && (
                        <div className="mt-2 pt-1.5 border-t border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-[11px] leading-snug">
                          <span className="font-semibold text-slate-950 dark:text-slate-50">Event:</span> {item.annotation}
                        </div>
                      )}
                    </div>
                  );
                }
                return null;
              }}
            />

            {/* Benchmarks: zero growth, inflation target */}
            {indicator.id === 'gdp' && (
              <ReferenceLine y={0} stroke="var(--ink)" strokeWidth={1} label={{ value: '0.0% Growth', fill: 'var(--axis)', fontSize: 10, position: 'right' }} />
            )}
            {indicator.id === 'inflation' && (
              <ReferenceLine y={3} stroke="var(--ink)" strokeDasharray="4 3" label={{ value: '3% SARB target (from Nov 2025)', fill: 'var(--ink-2)', fontSize: 10, position: 'right' }} />
            )}

            {/* Event markers */}
            {showAnnotations &&
              visibleAnnotations.map((anno) => (
                <ReferenceLine
                  key={anno.period}
                  x={anno.period}
                  stroke="var(--axis)"
                  strokeDasharray="1 3"
                  strokeWidth={1}
                />
              ))}

            {/* The series. Straight segments between observations: nothing is interpolated. */}
            <Line
              type="linear"
              dataKey="value"
              name={indicator.shortName}
              stroke="var(--accent)"
              strokeWidth={2}
              dot={{ r: 2.25, fill: 'var(--accent)', strokeWidth: 0 }}
              activeDot={{ r: 4.5, fill: 'var(--accent)', stroke: 'var(--canvas)', strokeWidth: 2 }}
            />

            {showMovingAverage && (
              <Line
                type="linear"
                dataKey="ma3"
                name="3-Yr Moving Average"
                stroke="var(--ink)"
                strokeWidth={1.25}
                strokeDasharray="5 3"
                dot={false}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Event key */}
      {visibleAnnotations.length > 0 && (
        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
          <p className="font-semibold text-slate-950 dark:text-slate-100 mb-2">
            Historical Event Milestones in Window:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5">
            {visibleAnnotations.map((item) => (
              <li key={item.period} className="flex items-baseline gap-2 text-slate-700 dark:text-slate-300">
                <span className="num text-accent font-semibold shrink-0">
                  [{item.period}]
                </span>
                <span className="text-[12px] leading-snug">{item.annotation}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <DataTableModal
        isOpen={isTableModalOpen}
        onClose={() => setIsTableModalOpen(false)}
        indicator={indicator}
      />
    </figure>
  );
};
