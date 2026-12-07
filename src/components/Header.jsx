import React from 'react';
import CountrySelector from './CountrySelector.jsx';

export default function Header({ query, onQuery, country, onCountry, detectedFrom, compareMode, onToggleCompare }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="bg-slate-900 px-4 py-1.5 text-center text-xs text-slate-100">
        <strong className="font-semibold">As an Amazon Associate I earn from qualifying purchases.</strong>{' '}
        <span className="hidden sm:inline text-slate-400">Prices and availability are subject to change.</span>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
        <a href="/" className="flex items-center gap-2 font-serif text-xl font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-base font-extrabold text-white">S</span>
          SpecScout
        </a>
        <form role="search" onSubmit={(e) => e.preventDefault()} className="order-3 w-full md:order-none md:flex-1">
          <label htmlFor="q" className="sr-only">Search products</label>
          <input id="q" type="search" value={query} onChange={(e) => onQuery(e.target.value)}
            placeholder="Search products, brands or specs (e.g. “noise cancelling”, “4K”)…"
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-brand-600 focus:bg-white focus:ring-2 focus:ring-brand-600/20" />
        </form>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <button type="button" onClick={onToggleCompare} aria-pressed={compareMode}
            className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${compareMode ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 bg-white hover:border-slate-900'}`}>
            ⇄ <span className="hidden sm:inline">Compare Side-by-Side</span><span className="sm:hidden">Compare</span>
          </button>
          <CountrySelector country={country} onChange={onCountry} detectedFrom={detectedFrom} />
        </div>
      </div>
    </header>
  );
}
