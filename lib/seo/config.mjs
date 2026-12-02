import { getStore } from "@netlify/blobs";

export const SITE_URL = "https://raslanmedia.raslans.net";
export const SITE_HOST = "raslanmedia.raslans.net";
export const BRAND_NAME_AR = "رسلان ميديا للإنتاج السينمائي";
export const BRAND_NAME_EN = "RASLAN MEDIA";
export const WHATSAPP_DIGITS = "201123300266";
export const WHATSAPP_DISPLAY = "+20 112 330 0266";
export const CONTACT_EMAIL = "raslan_media@raslans.net";
export const GTM_ID = "GTM-PRP9WTVN";
export const GA4_ID = "G-2QBM58YRV2";

export const SOCIAL_LINKS = [
  "https://x.com/Raslan_media",
  "https://www.pinterest.com/mediaraslan/",
  "https://www.facebook.com/raslanmedia/",
  "https://www.instagram.com/raslan_media_production",
  "https://www.youtube.com/@raslans_marketing"
];

export const STATIC_BLOG_SLUGS = [
  "cinematic-production",
  "commercial-video-production",
  "professional-video-editing",
  "ai-video-production",
  "commercial-photography",
  "social-media-content-production",
  "creative-direction",
  "brand-campaign-production"
];

export const CORE_SERVICES = [
  {
    slug: "cinematic-production",
    ar: "الإنتاج السينمائي والأفلام التعريفية 4K",
    en: "Cinematic Production & 4K Brand Films",
    urlAr: "/pages/blog/cinematic-production.html",
    urlEn: "/en/pages/blog/cinematic-production.html",
    thumb: "/assets/stills/still-camera.webp"
  },
  {
    slug: "commercial-video-production",
    ar: "تصوير وإنتاج الإعلانات التجارية",
    en: "Commercial Video Production",
    urlAr: "/pages/blog/commercial-video-production.html",
    urlEn: "/en/pages/blog/commercial-video-production.html",
    thumb: "/assets/stills/still-director-monitor.webp"
  },
  {
    slug: "professional-video-editing",
    ar: "المونتاج الاحترافي وتصحيح الألوان",
    en: "Professional Video Editing & Color Grading",
    urlAr: "/pages/blog/professional-video-editing.html",
    urlEn: "/en/pages/blog/professional-video-editing.html",
    thumb: "/assets/stills/still-color-suite.webp"
  },
  {
    slug: "ai-video-production",
    ar: "إنتاج الفيديو والإعلانات بالذكاء الاصطناعي",
    en: "AI Video Production",
    urlAr: "/pages/blog/ai-video-production.html",
    urlEn: "/en/pages/blog/ai-video-production.html",
    thumb: "/assets/stills/still-node-graph.webp"
  },
  {
    slug: "commercial-photography",
    ar: "التصوير التجاري وتصوير المنتجات",
    en: "Commercial & Product Photography",
    urlAr: "/pages/blog/commercial-photography.html",
    urlEn: "/en/pages/blog/commercial-photography.html",
    thumb: "/assets/stills/still-commercial-bottle.webp"
  },
  {
    slug: "social-media-content-production",
    ar: "تصوير وإنتاج الريلز ومحتوى السوشيال ميديا",
    en: "Social Media Content & Reels Production",
    urlAr: "/pages/blog/social-media-content-production.html",
    urlEn: "/en/pages/blog/social-media-content-production.html",
    thumb: "/assets/stills/still-splash-finale.webp"
  },
  {
    slug: "creative-direction",
    ar: "التوجيه والإدارة الإبداعية وكتابة السكربت",
    en: "Creative Direction & Scriptwriting",
    urlAr: "/pages/blog/creative-direction.html",
    urlEn: "/en/pages/blog/creative-direction.html",
    thumb: "/assets/stills/still-lens-iris.webp"
  },
  {
    slug: "brand-campaign-production",
    ar: "إنتاج الحملات الإعلانية المتكاملة",
    en: "Integrated Brand Campaign Production",
    urlAr: "/pages/blog/brand-campaign-production.html",
    urlEn: "/en/pages/blog/brand-campaign-production.html",
    thumb: "/assets/stills/still-soundstage.webp"
  }
];

export function ensureBlobsContextEnv() {
  if (!process.env.NETLIFY_BLOBS_CONTEXT) {
    const siteID = process.env.NETLIFY_SITE_ID;
    const token = process.env.NETLIFY_AUTH_TOKEN;
    if (siteID && token) {
      process.env.NETLIFY_BLOBS_CONTEXT = Buffer.from(JSON.stringify({ siteID, token })).toString("base64");
    }
  }
}

export function getBlobsStore(name, context = null, options = {}) {
  if (context?.seoStore && name === "seo-data") return context.seoStore;
  if (context?.siteStore && name === "site-data") return context.siteStore;
  if (context?.stores?.[name]) return context.stores[name];

  ensureBlobsContextEnv();
  const storeOpts = options?.strong ? { name, consistency: "strong" } : name;
  try {
    return getStore(storeOpts);
  } catch (e) {
    const siteID = process.env.NETLIFY_SITE_ID;
    const token = process.env.NETLIFY_AUTH_TOKEN;
    if (!siteID || !token) {
      throw new Error("NETLIFY_SITE_ID and NETLIFY_AUTH_TOKEN environment variables are required for Netlify Blobs.");
    }
    return getStore({
      name,
      siteID,
      token,
      ...(options?.strong ? { consistency: "strong" } : {})
    });
  }
}

export function parseServiceAccountEnv(rawValue) {
  if (!rawValue) return null;
  if (typeof rawValue === "object") return rawValue;
  const trimmed = String(rawValue).trim();
  if (!trimmed) return null;
  try {
    if (trimmed.startsWith("{")) {
      return JSON.parse(trimmed);
    }
    const decoded = Buffer.from(trimmed, "base64").toString("utf8");
    return JSON.parse(decoded);
  } catch (e) {
    console.warn("Failed to parse Google Service Account JSON env:", e.message);
    return null;
  }
}

export async function getGoogleAccessToken(serviceAccount, scope) {
  if (!serviceAccount?.client_email || !serviceAccount?.private_key) {
    throw new Error("Google Service Account credentials missing or invalid.");
  }
  const nowSec = Math.floor(Date.now() / 1000);
  const header = btoa(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = btoa(
    JSON.stringify({
      iss: serviceAccount.client_email,
      scope,
      aud: "https://oauth2.googleapis.com/token",
      iat: nowSec,
      exp: nowSec + 3600
    })
  );

  const signInput = `${header}.${payload}`;
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToArrayBuffer(serviceAccount.private_key),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(signInput));
  const jwt = `${signInput}.${arrayBufferToBase64Url(signature)}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`
  });

  const tokenData = await tokenRes.json();
  if (!tokenData.access_token) {
    throw new Error(`Failed to obtain Google access token: ${JSON.stringify(tokenData)}`);
  }
  return tokenData.access_token;
}

function pemToArrayBuffer(pem) {
  const b64 = String(pem)
    .replace(/-----BEGIN PRIVATE KEY-----/g, "")
    .replace(/-----END PRIVATE KEY-----/g, "")
    .replace(/\\n/g, "")
    .replace(/\s+/g, "");
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

function arrayBufferToBase64Url(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function escapeJson(str = "") {
  return String(str || "")
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\n/g, "\\n")
    .replace(/\r/g, "");
}

export function corsHeaders(extra = {}) {
  return {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    ...extra
  };
}
