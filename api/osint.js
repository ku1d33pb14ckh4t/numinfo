export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const mobile = req.query.m;

  if (!mobile || !/^\d{10}$/.test(mobile)) {
    return res.status(400).json({ error: 'Invalid mobile number' });
  }

  const REAL_API = process.env.OSINT_REAL_API;

  if (!REAL_API) {
    return res.status(500).json({ error: 'API not configured' });
  }

  try {
    const response = await fetch(`${REAL_API}?mobile=${encodeURIComponent(mobile)}`);
    const data = await response.text();
    return res.status(response.status).send(data);
  } catch (error) {
    return res.status(502).json({ error: 'Upstream service unavailable' });
  }
}
