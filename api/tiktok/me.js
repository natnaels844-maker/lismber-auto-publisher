const { getSession, json, method, tiktok } = require("../_lib");
module.exports = async function handler(req, res) {
  if (!method(req, res, "GET")) return;
  const session = getSession(req);
  if (!session?.access_token) return json(res, 401, { connected: false });
  try {
    const profile = await tiktok("/v2/user/info/?fields=open_id,avatar_url,display_name", session.access_token);
    json(res, 200, { connected: true, profile: profile.user || profile, scopes: session.scope || "" });
  } catch (e) { json(res, e.status || 502, { error: e.message, connected: false }); }
};
