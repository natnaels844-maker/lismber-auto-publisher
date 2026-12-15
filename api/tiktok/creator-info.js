const { getSession, json, method, tiktok } = require("../_lib");
module.exports = async function handler(req, res) {
  if (!method(req, res, "GET")) return;
  const session = getSession(req);
  if (!session?.access_token) return json(res, 401, { error: "Connect TikTok first." });
  try {
    const data = await tiktok("/v2/post/publish/creator_info/query/", session.access_token, {});
    json(res, 200, data);
  } catch (e) { json(res, e.status || 502, { error: e.message }); }
};
