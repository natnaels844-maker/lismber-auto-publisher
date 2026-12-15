const { getSession, json, method, tiktok } = require("../_lib");
module.exports = async function handler(req, res) {
  if (!method(req, res, "POST")) return;
  const session = getSession(req);
  if (!session?.access_token) return json(res, 401, { error: "Connect TikTok first." });
  const { mode, title, privacy_level, video_size, chunk_size, total_chunk_count, disable_comment, disable_duet, disable_stitch } = req.body || {};
  if (!["direct", "draft"].includes(mode)) return json(res, 400, { error: "Choose direct post or upload as draft." });
  if (!Number.isInteger(video_size) || video_size < 1 || video_size > 50 * 1024 * 1024) return json(res, 400, { error: "Video must be no larger than 50 MB." });
  if (!Number.isInteger(chunk_size) || !Number.isInteger(total_chunk_count) || chunk_size < 1 || total_chunk_count < 1) return json(res, 400, { error: "Invalid video chunk details." });
  if (mode === "direct" && (!title || !privacy_level)) return json(res, 400, { error: "A caption and privacy choice are required for Direct Post." });
  try {
    const source_info = { source: "FILE_UPLOAD", video_size, chunk_size, total_chunk_count };
    const body = mode === "direct" ? {
      post_info: { title: String(title).slice(0, 2200), privacy_level, disable_comment: !!disable_comment, disable_duet: !!disable_duet, disable_stitch: !!disable_stitch },
      source_info
    } : { source_info };
    const path = mode === "direct" ? "/v2/post/publish/video/init/" : "/v2/post/publish/inbox/video/init/";
    const data = await tiktok(path, session.access_token, body);
    json(res, 200, data);
  } catch (e) { json(res, e.status || 502, { error: e.message }); }
};
