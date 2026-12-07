/**
 * ============================================================
 *  AFFILIATE CONFIG — put YOUR Amazon Associates Store IDs here
 * ============================================================
 * Each Amazon marketplace has its OWN Associates program/account.
 * A US tag (e.g. "mysite-20") does NOT earn on amazon.co.uk, amazon.de, etc.
 * Sign up for each regional program you want to earn from (Associates Central
 * in each region), then paste the tracking ID below.
 *
 * Any marketplace left as '' falls back to the US tag when linking to amazon.com,
 * and gets NO tag on other domains (the link still works, you just don't earn).
 *
 * Tip: Amazon OneLink (Associates Central > Tools > OneLink) can auto-redirect
 * visitors to their local store. If you use it, add the OneLink script to
 * index.html. Keep these explicit tags as well — they are the source of truth.
 */
export const AMAZON_STORES = {
  US: { domain: 'amazon.com',     tag: 'YOUR_TAG-20' },   // ← replace
  CA: { domain: 'amazon.ca',      tag: '' },              // e.g. 'YOUR_TAG-20'
  GB: { domain: 'amazon.co.uk',   tag: '' },
  DE: { domain: 'amazon.de',      tag: '' },
  FR: { domain: 'amazon.fr',      tag: '' },
  ES: { domain: 'amazon.es',      tag: '' },
  IT: { domain: 'amazon.it',      tag: '' },
  JP: { domain: 'amazon.co.jp',   tag: '' },
  AU: { domain: 'amazon.com.au',  tag: '' },
  MX: { domain: 'amazon.com.mx',  tag: '' },
  BR: { domain: 'amazon.com.br',  tag: '' },
  IN: { domain: 'amazon.in',      tag: '' },
  AE: { domain: 'amazon.ae',      tag: '' },
};

/**
 * Fallback search for Tier B visitors ("Search Local / Alternative Options").
 * `{q}` is replaced with the URL-encoded product query.
 * Override per country with a local marketplace. Non-affiliate by default —
 * add your eBay Partner Network / Mercado Libre affiliate params if you join them.
 */
export const DEFAULT_FALLBACK = {
  name: 'eBay',
  url: 'https://www.ebay.com/sch/i.html?_nkw={q}',
};

export const FALLBACK_BY_COUNTRY = {
  // Examples — verify the marketplace actually operates in the country before enabling:
  // HN: { name: 'Mercado Libre', url: 'https://listado.mercadolibre.com.hn/{q}' },
  // GT: { name: 'Mercado Libre', url: 'https://listado.mercadolibre.com.gt/{q}' },
  // PY: { name: 'Mercado Libre', url: 'https://listado.mercadolibre.com.py/{q}' },
};

export const SITE = {
  name: 'SpecScout',
  contactEmail: 'hello@your-domain.com', // ← replace (required on legal pages)
  domain: 'your-domain.com',             // ← replace
};
