import React from 'react';

export default function Footer({ onOpenPage }) {
  const link = 'text-slate-300 hover:text-white underline-offset-2 hover:underline';
  return (
    <footer className="mt-16 bg-slate-900 text-sm text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-md">
            <p className="font-serif text-lg font-bold text-white">SpecScout</p>
            <p className="mt-2">Independent spec comparisons to help you pick the right product.</p>
            <p className="mt-3 font-semibold text-white">As an Amazon Associate I earn from qualifying purchases.</p>
          </div>
          <nav className="flex flex-col gap-2" aria-label="Legal">
            <button className={`${link} text-left`} onClick={() => onOpenPage('about')}>About / How We Compare Products</button>
            <button className={`${link} text-left`} onClick={() => onOpenPage('disclosure')}>Affiliate Disclosure</button>
            <button className={`${link} text-left`} onClick={() => onOpenPage('privacy')}>Privacy Policy</button>
          </nav>
        </div>
        <p className="mt-8 border-t border-slate-700 pt-6 text-xs text-slate-400">
          Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates. SpecScout is not affiliated with or endorsed by Amazon.
          Product prices and availability are accurate as of the date/time indicated and are subject to change. Any price displayed on the
          Amazon site at the time of purchase will apply to the purchase of this product.
        </p>
      </div>
    </footer>
  );
}
