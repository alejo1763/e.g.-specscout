import { useEffect, useState, useCallback } from 'react';
import { resolveCountry, DEFAULT_COUNTRY } from '../config/countries.js';

const STORAGE_KEY = 'specscout.country';

// Fallback #1: IANA timezone → country (covers the countries in our catalogue + common ones).
const TZ_TO_COUNTRY = {
  'America/Tegucigalpa': 'HN', 'America/Guatemala': 'GT', 'America/El_Salvador': 'SV',
  'America/Managua': 'NI', 'America/La_Paz': 'BO', 'America/Asuncion': 'PY',
  'America/Caracas': 'VE', 'America/Havana': 'CU', 'America/Guayaquil': 'EC',
  'America/Argentina/Buenos_Aires': 'AR', 'America/Buenos_Aires': 'AR',
  'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US',
  'America/Los_Angeles': 'US', 'America/Phoenix': 'US', 'America/Anchorage': 'US', 'Pacific/Honolulu': 'US',
  'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'America/Edmonton': 'CA', 'America/Halifax': 'CA',
  'America/Mexico_City': 'MX', 'America/Monterrey': 'MX', 'America/Cancun': 'MX',
  'America/Sao_Paulo': 'BR', 'America/Bogota': 'CO', 'America/Lima': 'PE', 'America/Santiago': 'CL',
  'America/Costa_Rica': 'CR', 'America/Panama': 'PA', 'America/Santo_Domingo': 'DO',
  'Europe/London': 'GB', 'Europe/Berlin': 'DE', 'Europe/Paris': 'FR', 'Europe/Madrid': 'ES',
  'Europe/Rome': 'IT', 'Europe/Amsterdam': 'NL', 'Europe/Brussels': 'BE', 'Europe/Dublin': 'IE',
  'Europe/Stockholm': 'SE', 'Europe/Warsaw': 'PL', 'Europe/Zurich': 'CH', 'Europe/Vienna': 'AT',
  'Europe/Lisbon': 'PT', 'Asia/Tokyo': 'JP', 'Asia/Seoul': 'KR', 'Asia/Singapore': 'SG',
  'Asia/Kolkata': 'IN', 'Asia/Calcutta': 'IN', 'Asia/Dubai': 'AE', 'Asia/Jerusalem': 'IL',
  'Asia/Manila': 'PH', 'Asia/Karachi': 'PK', 'Australia/Sydney': 'AU', 'Australia/Melbourne': 'AU',
  'Australia/Perth': 'AU', 'Australia/Brisbane': 'AU', 'Pacific/Auckland': 'NZ',
  'Africa/Johannesburg': 'ZA', 'Africa/Lagos': 'NG',
};

function fromTimezone() {
  try {
    return TZ_TO_COUNTRY[Intl.DateTimeFormat().resolvedOptions().timeZone] || null;
  } catch { return null; }
}

// Fallback #2: region subtag of the browser locale, e.g. "es-HN" → HN.
function fromLocale() {
  try {
    for (const lang of navigator.languages || [navigator.language]) {
      const region = new Intl.Locale(lang).region;
      if (region) return region;
    }
  } catch { /* noop */ }
  return null;
}

/**
 * PRODUCTION GEO HOOK
 * Calls /api/geo, an edge function that reads the CDN's IP-country header:
 *   • Vercel      → `x-vercel-ip-country`   (see /api/geo.js)
 *   • Cloudflare  → `CF-IPCountry`          (see /functions/api/geo.js)
 * Returns an ISO-3166 alpha-2 code or null (local dev has no such header → 404/empty).
 */
async function fromEdgeHeader() {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 1500);
    const res = await fetch('/api/geo', { signal: ctrl.signal, headers: { accept: 'application/json' } });
    clearTimeout(t);
    if (!res.ok) return null;
    const data = await res.json();
    const c = (data.country || '').toUpperCase();
    // Cloudflare returns XX / T1 for unknown / Tor
    return /^[A-Z]{2}$/.test(c) && c !== 'XX' && c !== 'T1' ? c : null;
  } catch { return null; }
}

function readSaved() {
  try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
}

/**
 * Priority: manual choice (saved) → edge IP header → timezone → locale → US.
 * Returns { country, setCountry, detectedFrom }.
 */
export function useCountry() {
  const [code, setCode] = useState(() => readSaved() || fromTimezone() || fromLocale() || DEFAULT_COUNTRY);
  const [source, setSource] = useState(() => (readSaved() ? 'manual' : 'locale'));

  useEffect(() => {
    if (readSaved()) return; // respect a manual choice
    let alive = true;
    fromEdgeHeader().then((c) => {
      if (alive && c && !readSaved()) { setCode(c); setSource('ip'); }
    });
    return () => { alive = false; };
  }, []);

  const setCountry = useCallback((next) => {
    setCode(next);
    setSource('manual');
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* noop */ }
  }, []);

  return { country: resolveCountry(code), setCountry, detectedFrom: source };
}
