import { runSeoCronWorker } from "../lib/seo/cron-worker.mjs";
import { ensureBlobsContextEnv } from "../lib/seo/config.mjs";

ensureBlobsContextEnv();

console.log("=================================================");
console.log("🚀 RASLAN MEDIA SEO CRON WORKER");
console.log("🕒 Time:", new Date().toISOString());
console.log("=================================================");

try {
  const req = new Request("https://raslanmedia.raslans.net/api/seo-cron-worker", { method: "POST" });
  const response = await runSeoCronWorker(req, {});
  const data = await response.json();
  console.log(`\n✅ WORKER COMPLETED (${response.status}):`, JSON.stringify(data, null, 2));
  process.exit(data.success ? 0 : 1);
} catch (err) {
  console.error("❌ CRON WORKER ERROR:", err);
  process.exit(1);
}
