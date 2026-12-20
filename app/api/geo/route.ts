// Visitor country from Cloudflare. CF-IPCountry is set by Cloudflare on
// every request through its network. No IP is stored or returned.
export async function GET(req: Request) {
  const cf = (req as Request & { cf?: { country?: string } }).cf;
  const country =
    req.headers.get('cf-ipcountry') ??
    cf?.country ??
    req.headers.get('x-vercel-ip-country') ??
    null;
  const clean = country && /^[A-Za-z]{2}$/.test(country) && country.toUpperCase() !== 'XX'
    ? country.toUpperCase()
    : null;
  return Response.json(
    { country: clean },
    { headers: { 'cache-control': 'private, no-store' } },
  );
}
