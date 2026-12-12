/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DataQualityStatus } from '../types';
import { CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

interface QualityBadgeProps {
  status: DataQualityStatus;
  size?: 'sm' | 'md';
}

export const QualityBadge: React.FC<QualityBadgeProps> = ({ status, size = 'sm' }) => {
  const isSm = size === 'sm';
  const iconSize = isSm ? 12 : 14;

  if (status === 'VERIFIED') {
    return (
      <span
        className={`inline-flex items-center gap-1 text-pos font-medium ${
          isSm ? 'text-[11.5px]' : 'text-xs'
        }`}
        title="Verified against primary institutional release (World Bank / SARB / Stats SA)"
      >
        <CheckCircle2 size={iconSize} className="shrink-0" />
        <span>Verified Primary Data</span>
      </span>
    );
  }

  if (status === 'STALE') {
    return (
      <span
        className={`inline-flex items-center gap-1 text-warn font-medium ${
          isSm ? 'text-[11.5px]' : 'text-xs'
        }`}
        title="Scheduled update pending official publication"
      >
        <Clock size={iconSize} className="shrink-0" />
        <span>Update Pending</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 text-neg font-medium ${
        isSm ? 'text-[11.5px]' : 'text-xs'
      }`}
      title="Figure pending manual hand verification against gazette"
    >
      <AlertTriangle size={iconSize} className="shrink-0" />
      <span>Pending Verification</span>
    </span>
  );
};
