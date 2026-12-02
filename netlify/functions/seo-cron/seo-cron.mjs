export default async (req) => {
  const base = process.env.URL || process.env.DEPLOY_PRIME_URL || "https://seoraslan.netlify.app";
  const target = `${base}/.netlify/functions/seo-cron-worker-background`;
  try {
    const res = await fetch(target, { method: "POST" });
    return new Response(JSON.stringify({ success: true, background: true, status: res.status }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
