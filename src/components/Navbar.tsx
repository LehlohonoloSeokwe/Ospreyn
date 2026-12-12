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
    <header data-masthead className="sticky top-0 z-40 bg-slate-50 dark:bg-slate-950 border-b border-slate-950 dark:border-slate-200">
      {/* Dateline and utility links */}
      <div className="border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
        <div className="frame h-8 flex items-center justify-between gap-4 text-xs">
          <span className="hidden sm:block truncate num text-[11px]">{today}</span>
          <span className="sm:hidden">Independent economic research</span>
          <nav aria-label="Utility" className="flex items-center gap-5">
            <Link to="/corrections" className="hover:text-slate-950 dark:hover:text-white hidden sm:inline">Corrections</Link>
            <Link to="/verify" className="hover:text-slate-950 dark:hover:text-white hidden sm:inline">Verification</Link>
            <Link to="/feed" className="hover:text-slate-950 dark:hover:text-white inline-flex items-center gap-1.5"><Rss size={12} aria-hidden="true" />RSS</Link>
            <button
              onClick={() => setIsDark(!isDark)}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-1 -mr-1 hover:text-slate-950 dark:hover:text-white"
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </nav>
        </div>
      </div>

      {/* Masthead */}
      <div className="frame h-16 flex items-center justify-between gap-6">
        <Link to="/" aria-label="Ospreyn home" className="shrink-0"><Wordmark /></Link>

        <nav aria-label="Primary" className="hidden xl:flex items-stretch gap-6 h-full text-[13.5px]">
          {NAV_LINKS.map((l) => {
            const active = l.match(pathname);
            return (
              <NavLink
                key={l.to}
                to={l.to}
                aria-current={active ? 'page' : undefined}
                className={`relative flex items-center whitespace-nowrap ${
                  active
                    ? 'text-slate-950 dark:text-white font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {l.label}
                {active && <span className="absolute inset-x-0 -bottom-px h-0.5 bg-accent" aria-hidden="true" />}
              </NavLink>
            );
          })}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="xl:hidden p-2 -mr-2 text-slate-950 dark:text-white"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="xl:hidden fixed inset-x-0 top-24 bottom-0 z-50 bg-slate-50 dark:bg-slate-950 overflow-y-auto">
          <nav aria-label="Mobile" className="frame py-4">
            <ul className="border-t border-slate-950 dark:border-slate-200">
              {NAV_LINKS.map((l) => {
                const active = l.match(pathname);
                return (
                  <li key={l.to} className="border-b border-slate-200 dark:border-slate-800">
                    <NavLink
                      to={l.to}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center py-3.5 font-serif text-2xl ${active ? 'text-accent border-l-2 border-accent pl-4' : 'text-slate-950 dark:text-white pl-0'}`}
                    >
                      {l.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
              <Link to="/corrections" className="underline underline-offset-4">Corrections</Link>
              <Link to="/verify" className="underline underline-offset-4">Verification register</Link>
              <Link to="/compare" className="underline underline-offset-4">Compare indicators</Link>
              <Link to="/feed" className="underline underline-offset-4">RSS feed</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
