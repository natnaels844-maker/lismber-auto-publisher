const { getSession, json, method, tiktok } = require("../_lib");
module.exports = async function handler(req, res) {
  if (!method(req, res, "POST")) return;
  const session = getSession(req);
  if (!session?.access_token) return json(res, 401, { error: "Connect TikTok first." });
  const { publish_id } = req.body || {};
  if (!publish_id) return json(res, 400, { error: "publish_id is required." });
  try {
    const data = await tiktok("/v2/post/publish/status/fetch/", session.access_token, { publish_id });
    json(res, 200, data);
  } catch (e) { json(res, e.status || 502, { error: e.message }); }
};
