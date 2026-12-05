import { corsHeaders, getBlobsStore } from "../config.mjs";

export default async function seoDataHandler(req, context) {
  const headers = corsHeaders({ "Cache-Control": "no-cache" });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  const url = new URL(req.url);
  const key = url.searchParams.get("key");
  if (!key) {
    return new Response(JSON.stringify({
      error: "Parameter key is required",
      available: ["index-log", "cron-log", "keywords", "search-console-data", "article-stats", "last-landing-published-at", "last-article-published-at", "last-batch-reindex-at"]
    }), { status: 400, headers });
  }

  try {
    const seoStore = getBlobsStore("seo-data", context);
    const data = await seoStore.get(key, { type: "json" });
    return new Response(JSON.stringify(data ?? (key.includes("log") || key === "keywords" ? [] : null)), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500, headers });
  }
}
