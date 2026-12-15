const { getSession, json, method, tiktok } = require("../_lib");

module.exports = async function handler(req, res) {
  if (!method(req, res, "GET")) return;

  const session = getSession(req);

  // No session is a normal disconnected state, not an API failure.
  // Returning 200 lets the dashboard show the Connect button instead of
  // displaying a misleading generic "Request failed (401)" message.
  if (!session?.access_token) {
    return json(res, 200, {
      connected: false,
      reason: "session_missing",
      message: "No TikTok session was found in this browser. Please connect again."
    });
  }

  try {
    const profile = await tiktok(
      "/v2/user/info/?fields=open_id,avatar_url,display_name",
      session.access_token
    );
    return json(res, 200, {
      connected: true,
      profile: profile.user || profile,
      scopes: session.scope || ""
    });
  } catch (e) {
    return json(res, e.status || 502, {
      error: e.message,
      connected: false,
      reason: "profile_request_failed"
    });
  }
};
