export default async function handler(req, res) {
  // CORS allow karein (taaki frontend bina error ke call kar sake)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const mobile = req.query.m;

  // Input validation (Check karein ki 10 digit ka number aaya hai ya nahi)
  if (!mobile || !/^\d{10}$/.test(mobile)) {
    return res.status(400).json({ error: 'Invalid mobile number' });
  }

  // Asli API ka pata Vercel environment variable se padhein
  const REAL_API = process.env.OSINT_REAL_API;

  if (!REAL_API) {
    return res.status(500).json({ error: 'API not configured in Vercel' });
  }

  try {
    const response = await fetch(`${REAL_API}?mobile=${encodeURIComponent(mobile)}`);
    
    // Data ko JSON format mein le rahe hain
    let data = await response.json();
    
    // 👇 YAHAN DEVELOPER KA NAAM BADLA GAYA HAI 👇
    if (data && data.developer) {
      data.developer = "Kuldeep Chauhan"; 
    }
    
    // Modified data wapas frontend ko bhej rahe hain
    return res.status(response.status).json(data);
    
  } catch (error) {
    return res.status(502).json({ error: 'Upstream service unavailable' });
  }
}
