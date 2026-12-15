const crypto = require("crypto");

const COOKIE = "lismber_tiktok_session";
const STATE_COOKIE = "lismber_tiktok_state";
const BASE = process.env.APP_BASE_URL || "https://lismber-auto-publisher.vercel.app";
const REDIRECT = process.env.TIKTOK_REDIRECT_URI || BASE + "/api/tiktok/callback";

function secret() {
  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
    throw new Error("SESSION_SECRET must be set to a random value of at least 32 characters.");
  }
  return crypto.createHash("sha256").update(process.env.SESSION_SECRET).digest();
}
function cookieValue(req, name) {
  const raw = req.headers.cookie || "";
  const part = raw.split(";").map(v => v.trim()).find(v => v.startsWith(name + "="));
  return part ? decodeURIComponent(part.slice(name.length + 1)) : "";
}
function seal(value) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", secret(), iv);
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(value), "utf8"), cipher.final()]);
  return [iv.toString("base64url"), cipher.getAuthTag().toString("base64url"), encrypted.toString("base64url")].join(".");
}
function unseal(value) {
  try {
    const [iv, tag, data] = value.split(".");
    const decipher = crypto.createDecipheriv("aes-256-gcm", secret(), Buffer.from(iv, "base64url"));
    decipher.setAuthTag(Buffer.from(tag, "base64url"));
    return JSON.parse(Buffer.concat([decipher.update(Buffer.from(data, "base64url")), decipher.final()]).toString("utf8"));
  } catch { return null; }
}
function appendCookie(res, value) {
  const current = res.getHeader("Set-Cookie");
  const list = current ? (Array.isArray(current) ? current : [current]) : [];
  res.setHeader("Set-Cookie", [...list, value]);
}
function setCookie(res, name, value, maxAge) {
  appendCookie(res, name + "=" + encodeURIComponent(value) + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=" + maxAge);
}
function clearCookie(res, name) {
  appendCookie(res, name + "=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0");
}
function getSession(req) {
  const value = cookieValue(req, COOKIE);
  return value ? unseal(value) : null;
}
function saveSession(res, data) {
  setCookie(res, COOKIE, seal(data), Math.max(60, Math.min(data.expires_in || 86400, 86400)));
}
function json(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}
function method(req, res, expected) {
  if (req.method !== expected) { json(res, 405, { error: "Method not allowed" }); return false; }
  return true;
}
async function tiktok(path, token, body) {
  const response = await fetch("https://open.tiktokapis.com" + path, {
    method: body ? "POST" : "GET",
    headers: { Authorization: "Bearer " + token, ...(body ? { "Content-Type": "application/json; charset=UTF-8" } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  const data = await response.json();
  if (!response.ok || (data.error && data.error.code && data.error.code !== "ok")) {
    const error = new Error(data.error?.message || data.message || "TikTok API request failed");
    error.status = response.status || 502;
    throw error;
  }
  return data.data || data;
}
module.exports = { BASE, REDIRECT, COOKIE, STATE_COOKIE, cookieValue, setCookie, clearCookie, getSession, saveSession, json, method, tiktok };
