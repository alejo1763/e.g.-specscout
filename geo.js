// Vercel Edge Function — GET /api/geo → { "country": "HN" }
// Vercel sets `x-vercel-ip-country` on every request in production (absent in `vite dev`).
export const config = { runtime: 'edge' };

export default function handler(request) {
  const country = request.headers.get('x-vercel-ip-country') || '';
  return new Response(JSON.stringify({ country }), {
    headers: { 'content-type': 'application/json', 'cache-control': 'private, no-store' },
  });
}
