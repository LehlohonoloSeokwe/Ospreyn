/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { IndicatorDataset } from '../types';
import { formatNumber } from '../utils/formatters';

interface DualAxisCompareProps {
  seriesA: IndicatorDataset;
  seriesB: IndicatorDataset;
}

export const DualAxisCompare: React.FC<DualAxisCompareProps> = ({
  seriesA,
  seriesB,
}) => {
  // Join data on shared period
  const mapB = new Map(seriesB.data.map((d) => [d.period, d.value]));
  
  const mergedData = seriesA.data
    .filter((dA) => mapB.has(dA.period))
    .map((dA) => ({
      period: dA.period,
      valA: dA.value,
      valB: mapB.get(dA.period)!,
      annotationA: dA.annotation,
    }));

  const tick = { fill: 'var(--axis)', fontSize: 11, fontFamily: "'IBM Plex Mono', ui-monospace, monospace" };

  return (
    <figure className="my-6 border-t border-slate-950 dark:border-slate-200 pt-3">
      <figcaption className="mb-4">
        <h3 className="font-serif text-xl font-semibold leading-snug text-slate-950 dark:text-white">
          Comparative Analysis: {seriesA.shortName} vs. {seriesB.shortName}
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Shared historical time axis (<span className="num">{mergedData[0]?.period} – {mergedData[mergedData.length - 1]?.period}</span>)
        </p>
      </figcaption>

      {/* Mandatory dual-axis warning */}
      <div className="border-l-2 border-warn pl-4 py-0.5 text-[13px] text-slate-800 dark:text-slate-200 mb-5 max-w-[78ch]">
        <p className="leading-relaxed">
          <strong className="font-semibold text-warn">Dual-Axis Scale Caution:</strong> The left Y-axis plots{' '}
          <span className="text-accent font-semibold">{seriesA.shortName} ({seriesA.unit})</span>,
          while the right Y-axis plots{' '}
          <span className="text-slate-950 dark:text-white font-semibold underline decoration-1 underline-offset-4">{seriesB.shortName} ({seriesB.unit})</span>.
          Axes are independently scaled to illustrate directional co-movement; absolute values must not be compared directly.
        </p>
      </div>

      <div className="w-full h-72 sm:h-88">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={mergedData}
            margin={{ top: 10, right: 6, left: -6, bottom: 0 }}
          >
            <CartesianGrid vertical={false} stroke="var(--grid)" strokeWidth={1} />
            <XAxis
              dataKey="period"
              tickLine={{ stroke: 'var(--axis)' }}
              axisLine={{ stroke: 'var(--ink)' }}
              tick={tick}
              tickSize={4}
              dy={4}
            />
            {/* Left axis: series A */}
            <YAxis
              yAxisId="left"
              tickLine={false}
              axisLine={false}
              tick={{ ...tick, fill: 'var(--accent)' }}
              tickFormatter={(v) => formatNumber(v, 1)}
              dx={-2}
            />
            {/* Right axis: series B */}
            <YAxis
              yAxisId="right"
              orientation="right"
              tickLine={false}
              axisLine={false}
              tick={{ ...tick, fill: 'var(--ink)' }}
              tickFormatter={(v) => formatNumber(v, 1)}
              dx={2}
            />
            <Tooltip
              cursor={{ stroke: 'var(--ink)', strokeWidth: 1 }}
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-slate-50 dark:bg-slate-900 text-slate-950 dark:text-slate-50 p-3 border border-slate-950 dark:border-slate-300 text-xs">
                      <div className="num text-slate-600 dark:text-slate-400 mb-1.5">Period: {label}</div>
                      <div className="num text-accent font-semibold mb-1">
                        {seriesA.shortName}: {formatNumber(payload[0]?.value as number, 2)} {seriesA.unit}
                      </div>
                      <div className="num font-semibold">
                        {seriesB.shortName}: {formatNumber(payload[1]?.value as number, 2)} {seriesB.unit}
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend
              verticalAlign="top"
              align="left"
              wrapperStyle={{ paddingBottom: '12px', fontSize: '12px', fontFamily: "'IBM Plex Sans Variable', 'IBM Plex Sans', sans-serif" }}
            />
            <Line
              yAxisId="left"
              type="linear"
              dataKey="valA"
              name={`${seriesA.shortName} (${seriesA.unit})`}
              stroke="var(--accent)"
              strokeWidth={2}
              dot={{ r: 2.25, fill: 'var(--accent)', strokeWidth: 0 }}
            />
            <Line
              yAxisId="right"
              type="linear"
              dataKey="valB"
              name={`${seriesB.shortName} (${seriesB.unit})`}
              stroke="var(--ink)"
              strokeWidth={2}
              strokeDasharray="6 3"
              dot={{ r: 2.25, fill: 'var(--ink)', strokeWidth: 0 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
};
