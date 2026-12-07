import React from 'react';
import Modal from './Modal.jsx';
import { Stars, PriceBlock } from './Shared.jsx';
import BuyButtons from './BuyButtons.jsx';
import ShippingBanner from './ShippingBanner.jsx';
import { buildBuyLinks, collectSpecKeys } from '../services/productService.js';

export default function CompareTable({ products, country, onClose, onRemove }) {
  const keys = collectSpecKeys(products);
  return (
    <Modal title={`Compare ${products.length} products`} onClose={onClose} wide>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr>
              <th className="w-36 p-2" />
              {products.map((p) => (
                <th key={p.id} className="p-2 align-top text-left font-normal">
                  <img src={p.image} alt="" className="mb-2 aspect-[4/3] w-full rounded-lg border border-slate-200 object-cover" />
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{p.brand}</p>
                  <p className="font-serif font-bold leading-snug">{p.title}</p>
                  <div className="mt-1"><Stars rating={p.rating} count={p.reviewCount} /></div>
                  <button onClick={() => onRemove(p.id)} className="mt-1 text-xs text-slate-500 underline">Remove</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-slate-200">
              <th scope="row" className="p-2 text-left align-top font-medium text-slate-500">Price</th>
              {products.map((p) => <td key={p.id} className="p-2 align-top"><PriceBlock product={p} /></td>)}
            </tr>
            {keys.map((k) => (
              <tr key={k} className="border-t border-slate-100 odd:bg-slate-50/60">
                <th scope="row" className="p-2 text-left align-top font-medium text-slate-500">{k}</th>
                {products.map((p) => <td key={p.id} className="p-2 align-top font-medium">{p.specs[k] ?? <span className="text-slate-300">—</span>}</td>)}
              </tr>
            ))}
            <tr className="border-t border-slate-200">
              <th scope="row" className="p-2 text-left align-top font-medium text-slate-500">Buy</th>
              {products.map((p) => {
                const links = buildBuyLinks(p, country);
                return (
                  <td key={p.id} className="space-y-2 p-2 align-top">
                    <ShippingBanner country={country} links={links} compact />
                    <BuyButtons links={links} />
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-slate-500">As an Amazon Associate I earn from qualifying purchases.</p>
    </Modal>
  );
}
