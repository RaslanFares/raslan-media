import { corsHeaders } from "../config.mjs";

export default async function seoCronTriggerHandler(req) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST" && req.method !== "GET") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });
  }

  const ghToken = process.env.GITHUB_DISPATCH_TOKEN || process.env.GITHUB_TOKEN;
  const ghRepo = process.env.GITHUB_REPO; // e.g. "RaslanFares/raslan-media"

  if (ghToken && ghRepo) {
    try {
      const ghRes = await fetch(`https://api.github.com/repos/${ghRepo}/actions/workflows/seo-cron.yml/dispatches`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${ghToken}`,
          "Accept": "application/vnd.github+json",
          "User-Agent": "raslan-media-admin"
        },
        body: JSON.stringify({ ref: "main" })
      });
      if (ghRes.status === 204 || ghRes.ok) {
        return new Response(JSON.stringify({
          success: true,
          runner: "github-actions",
          status: ghRes.status,
          message: "تم إطلاق محرك التوليد والأرشفة عبر GitHub Actions (يعمل حتى 25 دقيقة). تابع السجل خلال دقائق."
        }), { status: 202, headers });
      }
      const errTxt = await ghRes.text().catch(() => "");
      console.warn("GitHub workflow dispatch failed:", ghRes.status, errTxt);
    } catch (err) {
      console.warn("GitHub workflow dispatch error:", err.message);
    }
  }

  // Fallback: trigger Netlify background worker on seoraslan.netlify.app if deployed
  const netlifyUrl = process.env.NETLIFY_WORKER_URL || "https://seoraslan.netlify.app/.netlify/functions/seo-cron-worker-background";
  try {
    const nRes = await fetch(netlifyUrl, { method: "POST" });
    if (nRes.status === 202 || nRes.ok) {
      return new Response(JSON.stringify({
        success: true,
        runner: "netlify-background",
        status: nRes.status,
        message: "تم إطلاق محرك التوليد في الخلفية عبر Netlify Background Function."
      }), { status: 202, headers });
    }
    return new Response(JSON.stringify({
      success: false,
      status: nRes.status,
      message: `تعذر تشغيل العامل التلقائي (HTTP ${nRes.status}).`
    }), { status: 502, headers });
  } catch (err) {
    return new Response(JSON.stringify({
      success: false,
      message: err.message
    }), { status: 500, headers });
  }
}
