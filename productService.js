/**
 * productService.js — the ONLY file the UI uses to get products and build buy links.
 * Swap the mock implementation for PA-API 5.0 here and nothing else in the app changes.
 *
 * ───────────────────────────────────────────────────────────────────────────
 *  PLUGGING IN THE OFFICIAL AMAZON PRODUCT ADVERTISING API (PA-API 5.0)
 * ───────────────────────────────────────────────────────────────────────────
 *  Prereqs: an approved Associates account (3 qualifying sales in 180 days), then
 *  Associates Central → Tools → Product Advertising API → Add credentials.
 *
 *  1. NEVER call PA-API from the browser. Requests are signed with your secret key.
 *     Create a serverless function (e.g. /api/products on Vercel, /functions/api/products on
 *     Cloudflare) that holds PAAPI_ACCESS_KEY / PAAPI_SECRET_KEY as server env vars and signs
 *     requests (AWS Signature V4, service "ProductAdvertisingAPI") — or use the official SDK:
 *     https://webservices.amazon.com/paapi5/documentation/
 *  2. Endpoint per marketplace (host / region / marketplace):
 *       US  webservices.amazon.com        us-east-1  www.amazon.com
 *       CA  webservices.amazon.ca         us-east-1  www.amazon.ca
 *       GB  webservices.amazon.co.uk      eu-west-1  www.amazon.co.uk
 *       DE  webservices.amazon.de         eu-west-1  www.amazon.de
 *       (full table in the PA-API docs "Locale Reference")
 *     Your credentials are tied to the marketplace's Associates account — use the matching
 *     PartnerTag from config/affiliate.js for each region.
 *  3. Use SearchItems (query + category) and GetItems (ASINs). Request Resources:
 *       ItemInfo.Title, ItemInfo.ByLineInfo, ItemInfo.Features, ItemInfo.TechnicalInfo,
 *       ItemInfo.ProductInfo, Images.Primary.Large, Offers.Listings.Price,
 *       CustomerReviews.Count, CustomerReviews.StarRating
 *  4. Map each response item with mapPaapiItem() below, and ALWAYS record the time the price
 *     was retrieved (priceFetchedAt). The UI shows it — an Associates requirement.
 *  5. Cache responses briefly (PA-API is rate limited). Prices older than ~24h must be refreshed
 *     or hidden — the Operating Agreement does not allow stale prices without a timestamp.
 *  6. Use the DetailPageURL returned by the API for links — it already contains your tag.
 *     buildBuyLinks() below builds /dp/ASIN links only for the mock phase.
 *  7. Review count/star rating: the PA-API's CustomerReviews may be restricted for your account;
 *     if unavailable, remove the rating UI rather than inventing values.
 * ───────────────────────────────────────────────────────────────────────────
 */

import { MOCK_PRODUCTS, CATEGORIES } from '../data/mockProducts.js';
import { AMAZON_STORES, DEFAULT_FALLBACK, FALLBACK_BY_COUNTRY } from '../config/affiliate.js';

export { CATEGORIES };

const USE_MOCK = true; // ← set false once /api/products exists

/* ------------------------------------------------------------------ */
/*  Data access                                                        */
/* ------------------------------------------------------------------ */

/**
 * @param {{query?: string, category?: string, country?: string}} params
 * @returns {Promise<Product[]>}
 */
export async function searchProducts({ query = '', category = 'All', country = 'US' } = {}) {
  if (!USE_MOCK) {
    // Your serverless proxy: it calls PA-API SearchItems and returns Product[] (see mapPaapiItem).
    const qs = new URLSearchParams({ q: query, category, country });
    const res = await fetch(`/api/products?${qs}`);
    if (!res.ok) throw new Error(`Product API error ${res.status}`);
    return res.json();
  }

  await new Promise((r) => setTimeout(r, 120)); // simulate latency
  const q = query.trim().toLowerCase();
  return MOCK_PRODUCTS.filter((p) => {
    if (category !== 'All' && p.category !== category) return false;
    if (!q) return true;
    const haystack = [p.title, p.brand, p.category, ...p.highlights, ...Object.values(p.specs)].join(' ').toLowerCase();
    return q.split(/\s+/).every((word) => haystack.includes(word));
  });
}

/**
 * Map a PA-API 5.0 item into the app's Product shape. Fill this in when you connect the API.
 * (Field paths follow the PA-API 5.0 SearchItems/GetItems response.)
 */
export function mapPaapiItem(item, categoryLabel = 'Electronics') {
  const listing = item.Offers?.Listings?.[0];
  const info = item.ItemInfo ?? {};
  const tech = info.TechnicalInfo ?? {};
  return {
    id: item.ASIN,
    asin: item.ASIN,
    detailPageUrl: item.DetailPageURL, // contains your tag — prefer it for buy links
    category: categoryLabel,
    title: info.Title?.DisplayValue,
    brand: info.ByLineInfo?.Brand?.DisplayValue ?? info.ByLineInfo?.Manufacturer?.DisplayValue ?? '',
    rating: item.CustomerReviews?.StarRating?.Value ?? null,
    reviewCount: item.CustomerReviews?.Count ?? null,
    price: listing?.Price?.Amount ?? null,
    currency: listing?.Price?.Currency ?? 'USD',
    priceFetchedAt: new Date().toISOString(), // ← the time YOU called the API
    image: item.Images?.Primary?.Large?.URL,
    highlights: info.Features?.DisplayValues ?? [],
    specs: {
      ...(info.ProductInfo?.Color && { Color: info.ProductInfo.Color.DisplayValue }),
      ...Object.fromEntries(Object.entries(tech).filter(([, v]) => v?.DisplayValue).map(([k, v]) => [k, v.DisplayValue])),
    },
  };
}

/* ------------------------------------------------------------------ */
/*  Buy links & shipping logic                                         */
/* ------------------------------------------------------------------ */

const withTag = (domain, path, tag) => `https://www.${domain}${path}${tag ? `?tag=${encodeURIComponent(tag)}` : ''}`;

/** Tag for a store key (falls back to the US tag only when linking to amazon.com). */
function tagFor(storeKey) {
  return AMAZON_STORES[storeKey]?.tag || '';
}

/**
 * Resolve what the visitor sees for one product + country.
 * @returns {{
 *   shippable: boolean,
 *   mode: 'local'|'global'|'none',
 *   storeDomain: string,
 *   primary: {label: string, href: string},
 *   secondary: {label: string, href: string} | null
 * }}
 */
export function buildBuyLinks(product, country) {
  const dp = `/dp/${product.asin}`;
  const usDomain = AMAZON_STORES.US.domain;
  const usTag = tagFor('US');

  if (country.tier === 'A') {
    const store = AMAZON_STORES[country.store] ?? AMAZON_STORES.US;
    const href =
      // With PA-API prefer the API's own link when the product is for the visitor's marketplace.
      product.detailPageUrl && country.store === 'US'
        ? product.detailPageUrl
        : withTag(store.domain, dp, tagFor(country.store));
    return {
      shippable: true,
      mode: country.mode,
      storeDomain: store.domain,
      primary: { label: `Check Price & Buy on Amazon (${store.domain})`, href },
      secondary: null,
    };
  }

  // Tier B — send to the US store (forwarder / friend / family) + a local alternative search.
  const fb = FALLBACK_BY_COUNTRY[country.code] ?? DEFAULT_FALLBACK;
  return {
    shippable: false,
    mode: 'none',
    storeDomain: usDomain,
    primary: {
      label: 'View Product on Amazon.com (US Store)',
      href: product.detailPageUrl ?? withTag(usDomain, dp, usTag),
    },
    secondary: {
      label: 'Search Local / Alternative Options',
      href: fb.url.replace('{q}', encodeURIComponent(`${product.brand} ${product.title}`.slice(0, 80))),
      providerName: fb.name,
    },
  };
}

/** Spec rows for the compare table: union of keys, preserving first-seen order. */
export function collectSpecKeys(products) {
  const keys = [];
  products.forEach((p) => Object.keys(p.specs).forEach((k) => { if (!keys.includes(k)) keys.push(k); }));
  return keys;
}

/** @typedef {{id:string, asin:string, category:string, title:string, brand:string, rating:number|null, reviewCount:number|null, price:number|null, currency:string, priceFetchedAt:string, image:string, highlights:string[], specs:Record<string,string>, detailPageUrl?:string}} Product */
