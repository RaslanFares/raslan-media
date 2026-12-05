/**
 * Submits all existing live website pages (excluding AI-generated blog articles)
 * to Google Indexing API, Bing Webmaster Indexing API, and IndexNow.
 *
 * Usage:
 *   node scripts/index-existing-pages.mjs [https://raslanmedia.raslans.net]
 */
const BASE_URL = (process.argv[2] || "https://raslanmedia.raslans.net").replace(/\/+$/, "");

const STATIC_GUIDES = new Set([
  "cinematic-production.html",
  "commercial-video-production.html",
  "professional-video-editing.html",
  "ai-video-production.html",
  "commercial-photography.html",
  "social-media-content-production.html",
  "creative-direction.html",
  "brand-campaign-production.html"
]);

export function isGeneratedArticleUrl(url) {
  const m = String(url || "").match(/\/(?:en\/)?pages\/blog\/([^/?#]+)$/);
  if (!m) return false;
  return !STATIC_GUIDES.has(m[1]);
}

async function main() {
  const smRes = await fetch(`${BASE_URL}/sitemap.xml`);
  if (!smRes.ok) throw new Error(`Failed to fetch sitemap: HTTP ${smRes.status}`);
  const xml = await smRes.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

  const candidates = locs.filter(u => !isGeneratedArticleUrl(u));
  const excludedCount = locs.length - candidates.length;

  // Verify live HTTP 200 status before submission
  const liveUrls = [];
  let cursor = 0;
  await Promise.all(Array.from({ length: 15 }, async () => {
    while (true) {
      const i = cursor++;
      if (i >= candidates.length) break;
      const u = candidates[i];
      try {
        const r = await fetch(u, { method: "HEAD" });
        if (r.ok) liveUrls.push(u);
      } catch {}
    }
  }));

  console.log(`Sitemap URLs: ${locs.length} | Excluded generated articles: ${excludedCount} | Live 200 targets: ${liveUrls.length}`);
  if (!liveUrls.length) return;

  // 1. IndexNow + Bing Webmaster API in one priority-sorted batch
  const inRes = await fetch(`${BASE_URL}/api/index-now`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ urls: liveUrls, source: "cli-existing-pages" })
  });
  const inJson = await inRes.json().catch(() => ({}));
  console.log("IndexNow + Bing Webmaster:", JSON.stringify(inJson));

  // 2. Google Indexing API in safe batches of 15 URLs
  let gOk = 0;
  let gFail = 0;
  for (let i = 0; i < liveUrls.length; i += 15) {
    const chunk = liveUrls.slice(i, i + 15);
    const gRes = await fetch(`${BASE_URL}/api/google-index`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ urls: chunk, type: "URL_UPDATED" })
    });
    const gJson = await gRes.json().catch(() => ({ results: [] }));
    const ok = (gJson.results || []).filter(r => r.success).length;
    gOk += ok;
    gFail += chunk.length - ok;
  }

  console.log(`Google Indexing API: ${gOk}/${liveUrls.length} succeeded, ${gFail} failed`);
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, "/")}` || process.argv[1]?.endsWith("index-existing-pages.mjs")) {
  main().catch((err) => {
    console.error("Indexing failed:", err.message);
    process.exit(1);
  });
}
