/**
 * Country catalogue and shipping tiers.
 *
 *  Tier A — Amazon ships here:
 *     mode 'local'  → the country has its own Amazon marketplace (store = key in AMAZON_STORES)
 *     mode 'global' → no local store, but Amazon Global / international shipping is generally
 *                     available from amazon.com (eligibility varies PER ITEM — the banner says so).
 *  Tier B — Direct Amazon shipping unavailable/restricted → forwarder / local alternatives.
 *
 * ⚠ Amazon changes shipping eligibility often. Verify this list against
 *   https://www.amazon.com/gp/help/customer/display.html?nodeId=GZ8SGHQ62WC2HQQH
 *   (or the current "International shipping" help page) and edit freely.
 */

const local = (code, name, store) => ({ code, name, tier: 'A', mode: 'local', store });
const global = (code, name) => ({ code, name, tier: 'A', mode: 'global', store: 'US' });
const restricted = (code, name) => ({ code, name, tier: 'B', mode: 'none', store: 'US' });

export const COUNTRIES = [
  // Tier A — direct marketplaces
  local('US', 'United States', 'US'),
  local('CA', 'Canada', 'CA'),
  local('GB', 'United Kingdom', 'GB'),
  local('DE', 'Germany', 'DE'),
  local('FR', 'France', 'FR'),
  local('ES', 'Spain', 'ES'),
  local('IT', 'Italy', 'IT'),
  local('JP', 'Japan', 'JP'),
  local('AU', 'Australia', 'AU'),
  local('MX', 'Mexico', 'MX'),
  local('BR', 'Brazil', 'BR'),
  local('IN', 'India', 'IN'),
  local('AE', 'United Arab Emirates', 'AE'),

  // Tier A — Amazon Global / international shipping from amazon.com (examples)
  global('NL', 'Netherlands'),
  global('BE', 'Belgium'),
  global('IE', 'Ireland'),
  global('SE', 'Sweden'),
  global('PL', 'Poland'),
  global('CH', 'Switzerland'),
  global('AT', 'Austria'),
  global('PT', 'Portugal'),
  global('NZ', 'New Zealand'),
  global('SG', 'Singapore'),
  global('KR', 'South Korea'),
  global('IL', 'Israel'),
  global('CL', 'Chile'),
  global('CO', 'Colombia'),
  global('CR', 'Costa Rica'),
  global('PA', 'Panama'),
  global('PE', 'Peru'),
  global('DO', 'Dominican Republic'),
  global('ZA', 'South Africa'),
  global('PH', 'Philippines'),

  // Tier B — restricted / unavailable direct shipping
  restricted('HN', 'Honduras'),
  restricted('GT', 'Guatemala'),
  restricted('SV', 'El Salvador'),
  restricted('NI', 'Nicaragua'),
  restricted('BO', 'Bolivia'),
  restricted('PY', 'Paraguay'),
  restricted('VE', 'Venezuela'),
  restricted('CU', 'Cuba'),
  restricted('EC', 'Ecuador'),
  restricted('AR', 'Argentina'),
  restricted('NG', 'Nigeria'),
  restricted('PK', 'Pakistan'),
];

export const COUNTRY_BY_CODE = Object.fromEntries(COUNTRIES.map((c) => [c.code, c]));

export const DEFAULT_COUNTRY = 'US';

/** flagcdn.com serves small PNG flags — emoji flags don't render on Windows. */
export const flagUrl = (code, w = 24) => `https://flagcdn.com/w${w}/${code.toLowerCase()}.png`;

/** Unknown country codes (not in the catalogue) are treated as Tier B with a generic name. */
export function resolveCountry(code) {
  if (!code) return COUNTRY_BY_CODE[DEFAULT_COUNTRY];
  const upper = code.toUpperCase();
  if (COUNTRY_BY_CODE[upper]) return COUNTRY_BY_CODE[upper];
  let name = upper;
  try { name = new Intl.DisplayNames(['en'], { type: 'region' }).of(upper) || upper; } catch { /* noop */ }
  return restricted(upper, name);
}
