/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X, Rss } from 'lucide-react';
import { Wordmark } from './Logo';

const NAV_LINKS = [
  { to: '/', label: 'Home', match: (p: string) => p === '/' },
  { to: '/economy', label: 'Economy', match: (p: string) => p.startsWith('/economy') },
  { to: '/indicators/gdp', label: 'Indicators', match: (p: string) => p.startsWith('/indicators') || p.startsWith('/compare') },
  { to: '/sectors', label: 'Sectors', match: (p: string) => p.startsWith('/sectors') },
  { to: '/briefs', label: 'Research & Analysis', match: (p: string) => p.startsWith('/briefs') },
  { to: '/publications', label: 'Publications', match: (p: string) => p.startsWith('/publications') },
  { to: '/calendar', label: 'Economic Calendar', match: (p: string) => p.startsWith('/calendar') },
  { to: '/about', label: 'About Ospreyn', match: (p: string) => p.startsWith('/about') },
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('ospreyn-theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    localStorage.setItem('ospreyn-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const today = new Date().toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <header className="sticky top-0 z-40">
      {/* Utility bar */}
      <div className="bg-slate-950 text-slate-300 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <span className="hidden sm:block truncate">{today}</span>
          <span className="sm:hidden">Independent economic research</span>
          <nav aria-label="Utility" className="flex items-center gap-5">
            <Link to="/corrections" className="hover:text-white transition-colors hidden sm:inline">Corrections</Link>
            <Link to="/verify" className="hover:text-white transition-colors hidden sm:inline">Verification</Link>
            <Link to="/feed" className="hover:text-white transition-colors inline-flex items-center gap-1.5"><Rss size={12} />RSS</Link>
            <button
              onClick={() => setIsDark(!isDark)}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-1 hover:text-white transition-colors"
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </nav>
        </div>
      </div>

      {/* Main bar */}
      <div className="bg-white/95 dark:bg-slate-950/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
          <Link to="/" aria-label="Ospreyn home" className="shrink-0"><Wordmark /></Link>

          <nav aria-label="Primary" className="hidden xl:flex items-center gap-6 text-[14px] font-medium">
            {NAV_LINKS.map((l) => {
              const active = l.match(pathname);
              return (
                <NavLink
                  key={l.to}
                  to={l.to}
                  aria-current={active ? 'page' : undefined}
                  className={`whitespace-nowrap py-1.5 border-b-2 transition-colors ${
                    active
                      ? 'text-slate-950 dark:text-white border-bronze'
                      : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-slate-950 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  {l.label}
                </NavLink>
              );
            })}
          </nav>

          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="xl:hidden p-2 -mr-2 text-slate-900 dark:text-white"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="xl:hidden fixed inset-x-0 top-[108px] bottom-0 z-50 bg-slate-950 text-white overflow-y-auto">
          <nav aria-label="Mobile" className="px-6 py-6">
            <ul className="divide-y divide-white/10">
              {NAV_LINKS.map((l) => {
                const active = l.match(pathname);
                return (
                  <li key={l.to}>
                    <NavLink
                      to={l.to}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between py-4 font-serif text-2xl ${active ? 'text-amber-400' : 'text-white'}`}
                    >
                      {l.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
              <Link to="/corrections">Corrections</Link>
              <Link to="/verify">Verification register</Link>
              <Link to="/compare">Compare indicators</Link>
              <Link to="/feed">RSS feed</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
