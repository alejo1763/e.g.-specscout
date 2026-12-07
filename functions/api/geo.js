// Cloudflare Pages Function — GET /api/geo → { "country": "HN" }
// Cloudflare adds `CF-IPCountry` automatically. Make sure "IP Geolocation" is ON in
// Cloudflare dashboard → Network (it is on by default).
export async function onRequestGet({ request }) {
  const country = request.headers.get('CF-IPCountry') || request.cf?.country || '';
  return new Response(JSON.stringify({ country }), {
    headers: { 'content-type': 'application/json', 'cache-control': 'private, no-store' },
  });
}
