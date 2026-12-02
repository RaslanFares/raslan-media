import crypto from "node:crypto";
import { corsHeaders } from "../config.mjs";

const COOKIE_NAME = "rm_admin_session";

function getSecret() {
  return process.env.ADMIN_AUTH_SECRET || process.env.NETLIFY_AUTH_TOKEN || "raslan-media-session-key";
}

function signToken(username) {
  const exp = Date.now() + 7 * 24 * 60 * 60 * 1000;
  const payload = Buffer.from(JSON.stringify({ user: username, exp })).toString("base64url");
  const sig = crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  const expected = crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!parsed?.user || !parsed?.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function extractTokenFromRequest(req) {
  const auth = req.headers.get("authorization") || "";
  if (auth.startsWith("Bearer ")) return auth.slice(7).trim();
  const cookieHeader = req.headers.get("cookie") || "";
  for (const part of cookieHeader.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === COOKIE_NAME) return decodeURIComponent(v.join("="));
  }
  return null;
}

export function isAdminAuthenticated(req) {
  const token = extractTokenFromRequest(req);
  return Boolean(verifySessionToken(token));
}

export default async function adminAuthHandler(req) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  const url = new URL(req.url);
  const action = url.searchParams.get("action") || "verify";

  if (req.method === "GET" && action === "verify") {
    const session = verifySessionToken(extractTokenFromRequest(req));
    return new Response(
      JSON.stringify({ authenticated: Boolean(session), user: session?.user || null }),
      { status: session ? 200 : 401, headers }
    );
  }

  if (req.method === "POST" && action === "logout") {
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        ...headers,
        "Set-Cookie": `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
      }
    });
  }

  if (req.method === "POST" && action === "login") {
    try {
      const body = await req.json().catch(() => ({}));
      const username = String(body.username || "").trim();
      const password = String(body.password || "").trim();

      const expectedUser = process.env.ADMIN_USER || "raslan";
      const expectedPass = process.env.ADMIN_PASSWORD;

      if (!expectedPass) {
        return new Response(
          JSON.stringify({ success: false, message: "ADMIN_PASSWORD is not configured on the server" }),
          { status: 500, headers }
        );
      }

      if (username !== expectedUser || password !== expectedPass) {
        return new Response(
          JSON.stringify({ success: false, message: "اسم المستخدم أو كلمة المرور غير صحيحة" }),
          { status: 401, headers }
        );
      }

      const token = signToken(username);
      const isHttps = url.protocol === "https:";
      const cookie = `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}${isHttps ? "; Secure" : ""}`;

      return new Response(JSON.stringify({ success: true, user: username, token }), {
        status: 200,
        headers: { ...headers, "Set-Cookie": cookie }
      });
    } catch (err) {
      return new Response(JSON.stringify({ success: false, message: err.message }), { status: 400, headers });
    }
  }

  return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });
}
