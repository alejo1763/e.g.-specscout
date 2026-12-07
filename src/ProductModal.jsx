import React from 'react';
import Modal from './Modal.jsx';
import { Stars, PriceBlock, SpecTable } from './Shared.jsx';
import ShippingBanner from './ShippingBanner.jsx';
import BuyButtons from './BuyButtons.jsx';
import { buildBuyLinks } from '../services/productService.js';

export default function ProductModal({ product, country, onClose }) {
  const links = buildBuyLinks(product, country);
  return (
    <Modal title={product.title} onClose={onClose}>
      <div className="grid gap-6 md:grid-cols-2">
        <img src={product.image} alt={product.title} className="w-full rounded-xl border border-slate-200 object-cover" />
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{product.brand} · {product.category}</p>
            <div className="mt-2"><Stars rating={product.rating} count={product.reviewCount} /></div>
          </div>
          <PriceBlock product={product} size="lg" />
          <ShippingBanner country={country} links={links} />
          <BuyButtons links={links} />
          <p className="text-xs text-slate-500">As an Amazon Associate I earn from qualifying purchases.</p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <section>
          <h3 className="mb-3 font-serif text-lg font-bold">Key features</h3>
          <ul className="space-y-2 text-sm">
            {product.highlights.map((h) => (
              <li key={h} className="flex gap-2"><span className="text-emerald-600">✓</span><span>{h}</span></li>
            ))}
          </ul>
        </section>
        <section>
          <h3 className="mb-3 font-serif text-lg font-bold">Technical specifications</h3>
          <SpecTable specs={product.specs} />
        </section>
      </div>
    </Modal>
  );
}
