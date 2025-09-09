// api/reviews.js
export default async function handler(req, res) {
  // 🎯 ADD THESE CORS HEADERS AT THE TOP
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  
  const API_KEY = process.env.GOOGLE_API_KEY;
  const PLACE_ID = process.env.PLACE_ID;
  const SQUARESPACE_DOMAIN = process.env.SQUARESPACE_DOMAIN || "*";

  if (!API_KEY || !PLACE_ID) {
    return res.status(500).json({ error: "Missing GOOGLE_API_KEY or PLACE_ID" });
  }

  const url = `https://places.googleapis.com/v1/places/${PLACE_ID}?fields=reviews`;

  try {
    const response = await fetch(url, {
      headers: {
        "X-Goog-Api-Key": API_KEY,
        "X-Goog-FieldMask": "reviews"
      }
    });

    const data = await response.json();

    if (data.error) {
      return res.status(500).json({ error: data.error.message || "Google API error" });
    }

    res.setHeader("Access-Control-Allow-Origin", SQUARESPACE_DOMAIN);
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.status(200).json(data.reviews || []);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
