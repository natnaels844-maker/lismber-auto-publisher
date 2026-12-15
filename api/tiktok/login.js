const crypto = require("crypto");
const { REDIRECT, STATE_COOKIE, setCookie, json } = require("../_lib");

module.exports = function handler(req, res) {
  if (req.method !== "GET") return json(res, 405, { error: "Method not allowed" });
  if (!process.env.TIKTOK_CLIENT_KEY) return json(res, 500, { error: "Add TIKTOK_CLIENT_KEY in Vercel environment variables." });
  try {
    const state = crypto.randomBytes(24).toString("hex");
    setCookie(res, STATE_COOKIE, state, 600);
    const params = new URLSearchParams({
      client_key: process.env.TIKTOK_CLIENT_KEY,
      response_type: "code",
      scope: "user.info.basic,video.publish,video.upload",
      redirect_uri: REDIRECT,
      state
    });
    res.statusCode = 302;
    res.setHeader("Location", "https://www.tiktok.com/v2/auth/authorize/?" + params.toString());
    res.end();
  } catch (e) { json(res, 500, { error: e.message }); }
};
