/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface DefinitionNoteProps {
  title?: string;
  definition: string;
  methodologyDetail?: string;
}

/** A margin note on how a series is defined: a short rule, a serif title, plain text. */
export const DefinitionNote: React.FC<DefinitionNoteProps> = ({
  title = 'Institutional Methodology & Definition Note',
  definition,
  methodologyDetail,
}) => {
  return (
    <aside className="border-t border-slate-950 dark:border-slate-200 pt-3 text-sm" aria-label={title}>
      <h3 className="font-serif text-base font-semibold leading-snug text-slate-950 dark:text-white">{title}</h3>

      <p className="mt-2 text-slate-700 dark:text-slate-300 leading-relaxed">
        {definition}
      </p>

      {methodologyDetail && (
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-200 dark:border-slate-800 pt-2.5 mt-3">
          <strong className="font-semibold text-slate-800 dark:text-slate-200">Technical Note:</strong> {methodologyDetail}
        </p>
      )}
    </aside>
  );
};
