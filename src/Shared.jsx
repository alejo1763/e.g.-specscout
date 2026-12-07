import React from 'react';

export function Stars({ rating, count }) {
  if (rating == null) return null;
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <div className="flex items-center gap-2 text-sm" aria-label={`${rating} out of 5 stars`}>
      <span className="relative inline-block leading-none text-slate-300 text-base" aria-hidden="true">
        ★★★★★
        <span className="absolute inset-0 overflow-hidden text-amber-500" style={{ width: `${pct}%` }}>★★★★★</span>
      </span>
      <span className="font-semibold">{rating.toFixed(1)}</span>
      {count != null && <span className="text-slate-500">({count.toLocaleString()})</span>}
    </div>
  );
}

export function formatPrice(amount, currency = 'USD') {
  if (amount == null) return 'See price on Amazon';
  try { return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount); }
  catch { return `${amount} ${currency}`; }
}

export function formatStamp(iso) {
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short', timeZoneName: 'short' }).format(new Date(iso));
  } catch { return iso; }
}

/** Mandatory price + timestamp label (Amazon Associates compliance). */
export function PriceBlock({ product, size = 'md' }) {
  return (
    <div>
      <div className={`font-extrabold tracking-tight ${size === 'lg' ? 'text-3xl' : 'text-2xl'}`}>
        {formatPrice(product.price, product.currency)}
      </div>
      <p className="mt-1 text-[11px] leading-snug text-slate-500">
        Price accurate as of {formatStamp(product.priceFetchedAt)} — prices and availability are subject to change.
        Any price displayed on Amazon at the time of purchase will apply.
      </p>
    </div>
  );
}

export function SpecTable({ specs }) {
  return (
    <table className="w-full text-sm">
      <tbody>
        {Object.entries(specs).map(([k, v]) => (
          <tr key={k} className="border-b border-slate-100 last:border-0">
            <th scope="row" className="w-2/5 py-2 pr-3 text-left font-medium text-slate-500 align-top">{k}</th>
            <td className="py-2 font-medium">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
