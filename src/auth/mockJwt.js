// A structurally correct JWT: header.payload.signature, each part
// base64url-encoded JSON (except signature, which is a mock HMAC since
// there's no real backend here — this demonstrates the JWT *shape* and
// decode flow, which is the point of the exercise).

function base64UrlEncode(obj) {
  const json = JSON.stringify(obj);
  const base64 = btoa(unescape(encodeURIComponent(json)));
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlDecode(str) {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) base64 += "=";
  const json = decodeURIComponent(escape(atob(base64)));
  return JSON.parse(json);
}

// Mock signature: NOT cryptographically secure. A real backend would sign
// with HMAC-SHA256 and a secret key. This is here only so the token has
// three dot-separated parts like a real JWT.
function mockSign(headerEncoded, payloadEncoded) {
  const raw = `${headerEncoded}.${payloadEncoded}.mock-secret`;
  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    hash = (hash * 31 + raw.charCodeAt(i)) >>> 0;
  }
  return hash.toString(16);
}

export function createToken(payload, expiresInSeconds = 3600) {
  const header = { alg: "MOCK-HS256", typ: "JWT" };
  const fullPayload = {
    ...payload,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + expiresInSeconds,
  };
  const headerEncoded = base64UrlEncode(header);
  const payloadEncoded = base64UrlEncode(fullPayload);
  const signature = mockSign(headerEncoded, payloadEncoded);
  return `${headerEncoded}.${payloadEncoded}.${signature}`;
}

export function decodeToken(token) {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    return base64UrlDecode(parts[1]);
  } catch {
    return null;
  }
}

export function isTokenExpired(token) {
  const payload = decodeToken(token);
  if (!payload || !payload.exp) return true;
  return Date.now() / 1000 > payload.exp;
}
