const { REDIRECT, STATE_COOKIE, cookieValue, clearCookie, saveSession, json } = require("../_lib");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") return json(res, 405, { error: "Method not allowed" });
  const q = req.query || {};
  const expected = cookieValue(req, STATE_COOKIE);
  clearCookie(res, STATE_COOKIE);
  if (q.error) { res.statusCode = 302; res.setHeader("Location", "/?tiktok_error=" + encodeURIComponent(q.error_description || q.error)); return res.end(); }
  if (!q.code || !q.state || !expected || q.state !== expected) return json(res, 400, { error: "TikTok authorization state did not match. Please try connecting again." });
  if (!process.env.TIKTOK_CLIENT_KEY || !process.env.TIKTOK_CLIENT_SECRET) return json(res, 500, { error: "TikTok client credentials are missing from Vercel environment variables." });
  try {
    const form = new URLSearchParams({
      client_key: process.env.TIKTOK_CLIENT_KEY,
      client_secret: process.env.TIKTOK_CLIENT_SECRET,
      code: q.code,
      grant_type: "authorization_code",
      redirect_uri: REDIRECT
    });
    const response = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
      method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: form
    });
    const result = await response.json();
    if (!response.ok || result.error) throw new Error(result.error_description || result.message || "Could not exchange TikTok authorization code.");
    const token = result.data || result;
    saveSession(res, token);
    res.statusCode = 302; res.setHeader("Location", "/?connected=1"); res.end();
  } catch (e) { json(res, 502, { error: e.message }); }
};
