import React from 'react';

/** Tier A → green badge. Tier B → amber notice. `compact` is used on cards. */
export default function ShippingBanner({ country, links, compact = false }) {
  if (links.shippable) {
    const viaGlobal = links.mode === 'global';
    return (
      <div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
          ✓ Ships to {country.name} via Amazon{viaGlobal ? ' Global' : ''}
        </span>
        {viaGlobal && !compact && (
          <p className="mt-1 text-xs text-slate-500">
            International shipping eligibility, fees and import duties vary by item and are shown at Amazon checkout.
          </p>
        )}
      </div>
    );
  }
  return (
    <div role="note" className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-amber-900">
      <p className={`${compact ? 'text-xs' : 'text-sm'} leading-snug`}>
        <strong>⚠️ Amazon cannot ship this item directly to {country.name}.</strong> However, you can still view the
        product on Amazon US/International and purchase it using an international package-forwarding address or a local marketplace.
      </p>
    </div>
  );
}
