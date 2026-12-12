/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Download, ArrowUpDown } from 'lucide-react';
import { IndicatorDataset, DatasetRecord } from '../types';
import { exportIndicatorToCsv } from '../utils/exportCsv';
import { formatNumber } from '../utils/formatters';

interface DataTableModalProps {
  isOpen: boolean;
  onClose: () => void;
  indicator: IndicatorDataset;
}

export const DataTableModal: React.FC<DataTableModalProps> = ({
  isOpen,
  onClose,
  indicator,
}) => {
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sortedData = [...indicator.data].sort((a, b) => {
    return sortOrder === 'desc'
      ? b.period.localeCompare(a.period)
      : a.period.localeCompare(b.period);
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="data-table-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60"
    >
      <div className="relative w-full max-w-3xl max-h-[85vh] bg-slate-50 dark:bg-slate-950 border border-slate-950 dark:border-slate-300 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-950 dark:border-slate-300 flex items-start justify-between gap-4">
          <div>
            <h3 id="data-table-title" className="font-serif text-xl font-semibold text-slate-950 dark:text-white">
              Raw Data Series: {indicator.shortName}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Unit: {indicator.unit} · Frequency: {indicator.frequency} · Source: {indicator.sourceName}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button onClick={() => exportIndicatorToCsv(indicator)} className="ctl">
              <Download size={13} aria-hidden="true" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close data table"
              className="p-1.5 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white border border-transparent hover:border-slate-950 dark:hover:border-slate-300"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Scrollable table */}
        <div className="flex-1 overflow-auto px-6 pb-4">
          <table className="w-full text-left border-collapse text-xs">
            <caption className="sr-only">
              Historical values and event annotations for {indicator.indicatorName}
            </caption>
            <thead className="sticky top-0 bg-slate-50 dark:bg-slate-950">
              <tr className="border-b border-slate-950 dark:border-slate-300 text-slate-700 dark:text-slate-300">
                <th scope="col" className="py-2.5 pr-3 font-semibold">
                  <button
                    onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
                    className="inline-flex items-center gap-1 hover:text-accent"
                  >
                    <span>Period</span>
                    <ArrowUpDown size={12} aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="py-2.5 px-3 text-right font-semibold">
                  Value ({indicator.unit})
                </th>
                <th scope="col" className="py-2.5 pl-3 font-semibold">
                  Historical Context / Annotation
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedData.map((row: DatasetRecord) => (
                <tr
                  key={row.period}
                  className="border-b border-slate-200 dark:border-slate-800 even:bg-slate-100/70 dark:even:bg-slate-900/70"
                >
                  <td className="num py-2 pr-3 pl-1 text-slate-950 dark:text-slate-50">
                    {row.period}
                  </td>
                  <td className="num py-2 px-3 text-right font-medium text-slate-950 dark:text-slate-50">
                    {formatNumber(row.value, 2)}
                  </td>
                  <td className="py-2 pl-3 text-slate-700 dark:text-slate-300">
                    {row.annotation || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-100 dark:bg-slate-900 border-t border-slate-300 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-400 flex items-center justify-between gap-4">
          <span><span className="num">{indicator.data.length}</span> historical observations recorded</span>
          <a
            href={indicator.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-4"
          >
            Direct Source Link ↗
          </a>
        </div>
      </div>
    </div>
  );
};
