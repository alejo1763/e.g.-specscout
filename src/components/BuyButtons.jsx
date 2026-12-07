import React from 'react';

// rel="sponsored" is required by Google for affiliate links; noopener for safety.
const REL = 'sponsored nofollow noopener noreferrer';

export default function BuyButtons({ links, stacked = true }) {
  return (
    <div className={`flex ${stacked ? 'flex-col' : 'flex-col sm:flex-row'} gap-2`}>
      <a
        href={links.primary.href}
        target="_blank"
        rel={REL}
        className="inline-flex items-center justify-center rounded-lg bg-cta px-4 py-3 text-center text-sm font-bold text-slate-900 shadow-sm transition hover:bg-cta-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
      >
        {links.primary.label} ↗
      </a>
      {links.secondary && (
        <a
          href={links.secondary.href}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-800 transition hover:border-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
        >
          {links.secondary.label} <span className="ml-1 text-slate-400">({links.secondary.providerName})</span>
        </a>
      )}
    </div>
  );
}
