/**
 * Decode JWT segments without verification (debug tool).
 * Never trust output for auth decisions — use for inspection only.
 */

/**
 * @param {string} token
 * @returns {{ header: object, payload: object, signature: string, raw: { header: string, payload: string, signature: string } }}
 */
export function decodeJwt(token) {
  const cleaned = token.trim().replace(/^Bearer\s+/i, "");
  const parts = cleaned.split(".");
  if (parts.length !== 3) {
    throw new Error("JWT must have 3 segments (header.payload.signature)");
  }
  const [h, p, s] = parts;
  return {
    header: jsonParse(base64UrlDecode(h), "header"),
    payload: jsonParse(base64UrlDecode(p), "payload"),
    signature: s,
    raw: { header: h, payload: p, signature: s },
  };
}

/**
 * @param {object} payload
 * @param {number} [nowSec]
 */
export function expiryInfo(payload, nowSec = Math.floor(Date.now() / 1000)) {
  /** @type {Record<string, unknown>} */
  const info = {};
  if (typeof payload.exp === "number") {
    info.exp = payload.exp;
    info.exp_iso = new Date(payload.exp * 1000).toISOString();
    info.expired = nowSec >= payload.exp;
    info.expires_in_sec = payload.exp - nowSec;
  }
  if (typeof payload.iat === "number") {
    info.iat = payload.iat;
    info.iat_iso = new Date(payload.iat * 1000).toISOString();
    info.age_sec = nowSec - payload.iat;
  }
  if (typeof payload.nbf === "number") {
    info.nbf = payload.nbf;
    info.nbf_iso = new Date(payload.nbf * 1000).toISOString();
    info.not_before_ok = nowSec >= payload.nbf;
  }
  return info;
}

/**
 * @param {string} b64url
 */
export function base64UrlDecode(b64url) {
  const pad = 4 - (b64url.length % 4 || 4);
  const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/") + (pad < 4 ? "=".repeat(pad) : "");
  return Buffer.from(b64, "base64").toString("utf8");
}

function jsonParse(text, label) {
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Invalid JWT ${label} JSON`);
  }
}

/**
 * Build an unsigned demo JWT (alg none or fake HS256 bytes) for examples only.
 * @param {object} header
 * @param {object} payload
 */
export function encodeUnsigned(header, payload) {
  const h = base64UrlEncode(JSON.stringify(header));
  const p = base64UrlEncode(JSON.stringify(payload));
  return `${h}.${p}.`;
}

function base64UrlEncode(str) {
  return Buffer.from(str, "utf8")
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}
