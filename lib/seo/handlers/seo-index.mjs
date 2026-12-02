import { corsHeaders, getBlobsStore } from "../config.mjs";
import {
  notifyAllSearchEngines,
  submitUrlsToBingWebmaster,
  submitUrlsToGoogleIndexing,
  submitUrlsToIndexNow,
  submitUrlsToYandexWebmaster
} from "../indexing.mjs";

export async function seoIndexAllHandler(req, context) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });

  try {
    const body = await req.json();
    const urls = Array.isArray(body?.urls) ? body.urls : [];
    if (!urls.length) return new Response(JSON.stringify({ success: false, message: "URLs required" }), { status: 400, headers });

    const seoStore = getBlobsStore("seo-data", context);
    const report = await notifyAllSearchEngines(urls, seoStore, body.source || "manual");
    return new Response(JSON.stringify({ success: report.results.some(r => r.success), ...report }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
  }
}

export async function seoIndexNowHandler(req, context) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });

  try {
    const body = await req.json();
    const urls = Array.isArray(body?.urls) ? body.urls : [];
    if (!urls.length) return new Response(JSON.stringify({ success: false, message: "URLs required" }), { status: 400, headers });

    const seoStore = getBlobsStore("seo-data", context);
    const [inRes, bingWmRes, yandexRes] = await Promise.all([
      submitUrlsToIndexNow(urls),
      submitUrlsToBingWebmaster(urls),
      submitUrlsToYandexWebmaster(urls, seoStore)
    ]);
    const results = [
      ...inRes,
      { service: "Bing Webmaster API", status: bingWmRes.status, ok: bingWmRes.ok, error: bingWmRes.error || bingWmRes.detail },
      ...yandexRes
    ];
    return new Response(JSON.stringify({ success: results.some(r => r.ok), results }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
  }
}

export async function seoGoogleIndexHandler(req) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });

  try {
    const body = await req.json();
    const urls = Array.isArray(body?.urls) ? body.urls : [];
    if (!urls.length) return new Response(JSON.stringify({ success: false, message: "URLs required" }), { status: 400, headers });

    const results = await submitUrlsToGoogleIndexing(urls, body.type || "URL_UPDATED");
    return new Response(JSON.stringify({ success: results.every(r => r.success), results }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
  }
}
