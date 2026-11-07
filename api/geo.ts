// Returns the visitor's country (from Vercel's edge geolocation) so the site can decide whether to
// ask for analytics consent. Nothing is stored or logged.
export const config = { runtime: "edge" };

export default function handler(request: Request): Response {
  const country = request.headers.get("x-vercel-ip-country");
  return new Response(JSON.stringify({ country: country || null }), {
    headers: { "content-type": "application/json", "cache-control": "private, no-store" },
  });
}
