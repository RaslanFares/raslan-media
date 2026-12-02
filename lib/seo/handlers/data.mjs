import { corsHeaders, getBlobsStore } from "../config.mjs";
import { isAdminAuthenticated } from "./admin-auth.mjs";

export default async function dataHandler(req, context) {
  const headers = corsHeaders({ "Cache-Control": "no-cache, no-store, must-revalidate" });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  const store = getBlobsStore("site-data", context);
  const url = new URL(req.url);

  if (req.method === "GET") {
    try {
      const siteData = (await store.get("content", { type: "json" })) || { portfolio: [], blog: [] };
      const scope = url.searchParams.get("scope");
      if (scope === "blog") {
        const publicPosts = (siteData.blog || [])
          .filter(a => a && a.slug && !a.redirect_to && a.status !== "draft")
          .sort((a, b) => new Date(b.published_at || b.date || 0) - new Date(a.published_at || a.date || 0))
          .map(a => ({
            id: a.id,
            title: a.title,
            title_en: a.title_en || "",
            slug: a.slug,
            category: a.category || "",
            type: a.type || "article",
            excerpt: a.excerpt || "",
            excerpt_en: a.excerpt_en || "",
            image: a.image || "/assets/stills/still-camera.webp",
            date: a.date || (a.published_at ? a.published_at.split("T")[0] : "")
          }));
        return new Response(JSON.stringify({ success: true, blog: publicPosts }), { headers });
      }
      return new Response(JSON.stringify(siteData), { headers });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message, blog: [] }), { status: 500, headers });
    }
  }

  if (req.method === "DELETE") {
    if (!isAdminAuthenticated(req)) {
      return new Response(JSON.stringify({ success: false, message: "Unauthorized" }), { status: 401, headers });
    }
    try {
      const body = await req.json().catch(() => ({}));
      const siteData = (await store.get("content", { type: "json" })) || { portfolio: [], blog: [] };
      const before = (siteData.blog || []).length;
      siteData.blog = (siteData.blog || []).filter(a => a.id !== body.id && a.slug !== body.slug);
      if (siteData.blog.length === before) {
        return new Response(JSON.stringify({ success: false, message: "المقال غير موجود" }), { status: 404, headers });
      }
      await store.setJSON("content", siteData);
      return new Response(JSON.stringify({ success: true, total: siteData.blog.length }), { headers });
    } catch (err) {
      return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
    }
  }

  return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });
}
