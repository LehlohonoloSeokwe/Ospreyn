/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useId, useState } from 'react';
import { GLOSSARY_BY_ID } from '../content/glossary';

interface TermProps {
  id: string;
  children?: React.ReactNode;
}

/** A word with a plain-language definition on hover, focus or tap. Definitions live in content/glossary.yml. */
export const Term: React.FC<TermProps> = ({ id, children }) => {
  const entry = GLOSSARY_BY_ID[id];
  const [open, setOpen] = useState(false);
  const tipId = useId();
  if (!entry) return <>{children}</>;

  return (
    <span className="relative inline-block" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-describedby={open ? tipId : undefined}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
        }}
        className="cursor-help underline decoration-dotted decoration-slate-500 underline-offset-[3px] hover:decoration-accent hover:text-accent text-inherit font-inherit text-left"
      >
        {children ?? entry.term}
      </button>
      {open && (
        <span
          role="tooltip"
          id={tipId}
          className="absolute left-0 top-full z-30 mt-1.5 w-64 max-w-[80vw] border border-slate-950 dark:border-slate-300 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-left text-xs font-sans font-normal normal-case tracking-normal leading-snug text-slate-800 dark:text-slate-200"
        >
          <span className="block font-serif text-sm font-semibold text-slate-950 dark:text-slate-50 mb-0.5">{entry.term}</span>
          {entry.definition}
        </span>
      )}
    </span>
  );
};
