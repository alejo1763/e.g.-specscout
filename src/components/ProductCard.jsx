import React from 'react';
import { Stars, PriceBlock } from './Shared.jsx';
import ShippingBanner from './ShippingBanner.jsx';
import BuyButtons from './BuyButtons.jsx';
import { buildBuyLinks } from '../services/productService.js';

export default function ProductCard({ product, country, compareMode, selected, selectDisabled, onToggleCompare, onOpen }) {
  const links = buildBuyLinks(product, country);
  return (
    <article className={`flex flex-col overflow-hidden rounded-xl border bg-white transition ${selected ? 'border-brand-600 ring-2 ring-brand-600/30' : 'border-slate-200 hover:shadow-md'}`}>
      <button type="button" onClick={() => onOpen(product)} className="relative block aspect-[4/3] w-full bg-slate-100 text-left" aria-label={`View details for ${product.title}`}>
        <img src={product.image} alt={product.title} loading="lazy" className="h-full w-full object-cover" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600 ring-1 ring-slate-200">
          {product.category}
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{product.brand}</p>
          <h3 className="mt-0.5 font-serif text-lg font-bold leading-snug">
            <button type="button" onClick={() => onOpen(product)} className="text-left hover:underline">{product.title}</button>
          </h3>
          <div className="mt-1"><Stars rating={product.rating} count={product.reviewCount} /></div>
        </div>

        <ul className="space-y-1 text-sm text-slate-700">
          {product.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex gap-2"><span className="text-brand-600">•</span><span>{h}</span></li>
          ))}
        </ul>

        <PriceBlock product={product} />
        <ShippingBanner country={country} links={links} compact />

        <div className="mt-auto space-y-2 pt-1">
          <BuyButtons links={links} />
          <div className="flex items-center justify-between">
            <button type="button" onClick={() => onOpen(product)} className="text-sm font-semibold text-brand-600 hover:underline">Specs &amp; details</button>
            {compareMode && (
              <label className={`flex items-center gap-2 text-sm font-medium ${selectDisabled ? 'opacity-50' : 'cursor-pointer'}`}>
                <input type="checkbox" className="h-4 w-4 accent-blue-700" checked={selected} disabled={selectDisabled} onChange={() => onToggleCompare(product.id)} />
                Compare
              </label>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
