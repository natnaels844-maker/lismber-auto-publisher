const { clearCookie, COOKIE, json, method } = require("../_lib");
module.exports = function handler(req, res) {
  if (!method(req, res, "POST")) return;
  clearCookie(res, COOKIE);
  json(res, 200, { ok: true });
};
