import { ensureBlobsContextEnv } from "../lib/seo/config.mjs";
import seoSearchConsoleHandler from "../lib/seo/handlers/seo-search-console.mjs";

ensureBlobsContextEnv();

console.log("🚀 Starting RASLAN MEDIA Google Search Console Sync...");

try {
  const req = new Request("https://raslanmedia.raslans.net/api/search-console?days=28", { method: "GET" });
  const res = await seoSearchConsoleHandler(req, {});
  const data = await res.json();
  console.log("✅ GSC Sync Result:", JSON.stringify({
    success: data.success,
    property: data.property,
    total_queries: data.total_queries,
    opportunities: (data.opportunities || []).length
  }, null, 2));

  if (data.success && process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    const topTxt = (data.top_keywords || []).slice(0, 5).map((k, i) => `${i + 1}. \`${k.keyword}\` (${k.clicks} نقرة / ${k.impressions} ظهور)`).join("\n") || "لا توجد بيانات كافية بعد";
    const msg = `📊 *مزامنة Google Search Console — رسلان ميديا*\n\n📅 *الفترة:* \`${data.period}\`\n🌐 *الملكية:* \`${data.property}\`\n📈 *إجمالي الاستعلامات:* ${data.total_queries}\n\n🔥 *أعلى الكلمات:*\n${topTxt}`;
    await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text: msg, parse_mode: "Markdown" })
    });
  }
  process.exit(data.success ? 0 : 1);
} catch (err) {
  console.error("❌ GSC Sync Error:", err);
  process.exit(1);
}
