# SpecScout — product search, spec comparison & Amazon affiliate discovery

React 18 + Vite + Tailwind CSS. Works out of the box with a fictional mock catalogue (10 products, 6 categories),
country auto-detection, Tier A / Tier B shipping logic, side-by-side compare (up to 3), and the Amazon Associates
compliance elements (disclosure in header + footer, price timestamps, Affiliate Disclosure / Privacy / About pages).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs /dist
```

## Project map

| File | Purpose |
|---|---|
| `src/config/affiliate.js` | **Your Associates tags per country**, fallback marketplaces, site name/email |
| `src/config/countries.js` | Country list + **Tier A (ships) / Tier B (restricted)** classification |
| `src/services/productService.js` | The only data layer: mock now, PA-API 5.0 later; builds all buy links |
| `src/data/mockProducts.js` | Mock catalogue (same shape you'll map PA-API items into) |
| `src/hooks/useCountry.js` | Detection: saved choice → `/api/geo` (IP header) → timezone → locale → US |
| `api/geo.js` | Vercel Edge Function reading `x-vercel-ip-country` |
| `functions/api/geo.js` | Cloudflare Pages Function reading `CF-IPCountry` |
| `src/components/LegalPage.jsx` | Affiliate Disclosure, Privacy Policy, About / How We Compare |

## 1. Where to put your Amazon Associates Store IDs (tags)

Open **`src/config/affiliate.js`** and fill `AMAZON_STORES`:

```js
US: { domain: 'amazon.com',   tag: 'yourname-20' },
CA: { domain: 'amazon.ca',    tag: 'yourname0d-20' },
GB: { domain: 'amazon.co.uk', tag: 'yourname-21' },
```

- Each marketplace is a **separate Associates program** with its own tracking ID — a US tag earns nothing on `amazon.co.uk`.
  Join the regional programs you want and paste each ID. Empty tag = the link works but earns nothing.
- Tier A visitors get their local store's link; Tier B visitors (and Amazon-Global countries) get **amazon.com + your US tag**.
- Optional: enable **Amazon OneLink** in Associates Central and add its script to `index.html` to auto-localise links.
- Replace `SITE.contactEmail` and `SITE.domain` — the legal pages and Amazon's account review need real contact details.
- Replace the fallback search provider for Tier B (`DEFAULT_FALLBACK` / `FALLBACK_BY_COUNTRY`), e.g. a Mercado Libre domain
  for a country where it operates.

> Mock products use placeholder ASINs (`B0MOCK00xx`), so Amazon links will 404 until you replace them with real ASINs
> or switch to PA-API.

## 2. Connecting the Amazon PA-API 5.0 (after your 3 qualifying sales)

PA-API access is granted only once your Associates account is approved (3 qualifying sales within 180 days).

1. Associates Central → **Tools → Product Advertising API → Add credentials**. Copy the Access Key and Secret Key.
2. Add them as **server-side** env vars (`PAAPI_ACCESS_KEY`, `PAAPI_SECRET_KEY`) in Vercel/Cloudflare. **Never** use a `VITE_` prefix —
   that would ship your secret to the browser.
3. Create a serverless function `/api/products` that calls `SearchItems` / `GetItems` (use the official SDK or sign with AWS SigV4),
   requests the resources listed at the top of `productService.js`, and returns `Product[]` using `mapPaapiItem()`.
4. In `productService.js` set `USE_MOCK = false`.
5. Keep compliance: store the **time each price was fetched** (`priceFetchedAt`), cache briefly, refresh stale prices, use the API's
   `DetailPageURL` and images, and never scrape Amazon.

Full step-by-step comments live at the top of `src/services/productService.js`.

## 3. Deploy free with automatic country detection

### Vercel
1. Push the repo to GitHub → vercel.com → **Add New Project** → import it (framework preset: Vite).
2. Deploy. `api/geo.js` runs as an Edge Function and reads `x-vercel-ip-country` — nothing to configure.
3. Test: open `https://your-site.vercel.app/api/geo` → `{"country":"US"}`.

### Cloudflare Pages
1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
2. Build command `npm run build`, output directory `dist`.
3. `functions/api/geo.js` is deployed automatically as a Pages Function and reads `CF-IPCountry`
   (IP Geolocation is on by default; check **Network → IP Geolocation**).
4. Test: `https://your-site.pages.dev/api/geo`.

Locally (`npm run dev`) there is no IP header, so detection falls back to timezone → browser locale. Use the country dropdown
in the header to test any country; a manual choice is remembered in the browser.

## Before you apply for / go live with Associates

- Replace placeholder email/domain and have the Privacy Policy reviewed for your jurisdiction.
- Keep the disclosure sentence exactly as Amazon requires: *"As an Amazon Associate I earn from qualifying purchases."*
- Don't show prices without the timestamp, and don't display Amazon prices in emails/PDFs/offline.
- Amazon shipping eligibility changes — review `src/config/countries.js` periodically.
