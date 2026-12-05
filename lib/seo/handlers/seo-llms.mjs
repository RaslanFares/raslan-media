import {
  BRAND_NAME_AR,
  BRAND_NAME_EN,
  CONTACT_EMAIL,
  CORE_SERVICES,
  SITE_URL,
  SOCIAL_LINKS,
  WHATSAPP_DISPLAY,
  getBlobsStore
} from "../config.mjs";
import { PROGRAMMATIC_CITIES, PROGRAMMATIC_SERVICES } from "./seo-sitemap.mjs";

export default async function seoLlmsHandler(_req, context) {
  let dynamicArticles = [];
  try {
    const store = getBlobsStore("site-data", context);
    const siteData = (await store.get("content", { type: "json" })) || { blog: [] };
    dynamicArticles = (siteData.blog || [])
      .filter(a => a && a.slug && !a.redirect_to && a.status !== "draft")
      .slice(0, 60);
  } catch {}

  const serviceLines = CORE_SERVICES.map(
    s => `- **${s.en} / ${s.ar}**\n  - Arabic Guide: ${SITE_URL}${s.urlAr}\n  - English Guide: ${SITE_URL}${s.urlEn}`
  ).join("\n");

  const regionalHubLines = [];
  for (const city of PROGRAMMATIC_CITIES) {
    for (const svc of PROGRAMMATIC_SERVICES.slice(0, 3)) {
      regionalHubLines.push(`- ${SITE_URL}/landing/${svc}-in-${city} | ${SITE_URL}/en/landing/${svc}-in-${city}`);
    }
  }

  const dynamicLines = dynamicArticles.length
    ? dynamicArticles
        .map(a => {
          const base = a.type === "landing" ? "/landing" : "/pages/blog";
          const enSuffix = a.title_en ? ` | EN: ${SITE_URL}/en${base}/${a.slug}` : "";
          return `- ${a.title}${a.title_en ? ` (${a.title_en})` : ""}: ${SITE_URL}${base}/${a.slug}${enSuffix}`;
        })
        .join("\n")
    : "- See core service guides above for full curriculum and case specifications.";

  const body = `# ${BRAND_NAME_EN} (${BRAND_NAME_AR}) — Extended AI Context (llms-full.txt)

> Comprehensive bilingual studio directory, production scopes, regional city hubs across Egypt & Saudi Arabia, and published production knowledge base.

## Studio Overview & Creative Leadership
- Brand: ${BRAND_NAME_EN} / ${BRAND_NAME_AR}
- Creative Director & Executive Producer: Fares Raslan (فارس رسلان)
- Primary Language (Arabic RTL): ${SITE_URL}/
- English Edition (LTR): ${SITE_URL}/en/
- Studio Work & 4K Flagship Reels: ${SITE_URL}/work.html | ${SITE_URL}/en/work.html
- About & Founder (Fares Raslan): ${SITE_URL}/about.html#director | ${SITE_URL}/en/about.html#director
- Knowledge Hub & Production Glossary: ${SITE_URL}/glossary.html | ${SITE_URL}/en/glossary.html
- Booking & Brief Builder: ${SITE_URL}/contact.html | ${SITE_URL}/en/contact.html
- Direct WhatsApp Producer Line: ${WHATSAPP_DISPLAY} (https://wa.me/201123300266)
- Email: ${CONTACT_EMAIL}
- Verified Channels: ${SOCIAL_LINKS.join(" | ")}

## Technical & Creative Differentiators
- Cinema Camera Acquisition: 4K RAW full-frame sensors with prime optics, motorized sliders, gimbals, and studio/location sculpted multi-point lighting.
- Color Science & Finishing: DaVinci Resolve HDR color grading, spatial broadcast audio mix, and native multi-aspect delivery (16:9 4K master + 9:16 vertical social cutdowns).
- Typical Turnaround: 3–5 business days for social Reels packages; 7–14 business days for flagship commercial films.
- Benchmark Pricing Ranges:
  - Egypt (EGP): Reels retainers 9,500–28,000 EGP | Product photography 6,000–22,000 EGP | Commercial video 18,000–70,000 EGP | 4K cinema film 28,000–95,000 EGP.
  - Saudi Arabia (SAR): Reels & TikTok/Snap bundles 4,500–14,000 SAR | Commercial photography 3,500–11,000 SAR | Commercial video 8,500–32,000 SAR | 4K cinema film 12,000–45,000 SAR.

## Eight Core Production Pillars (Static Bilingual Guides)
${serviceLines}

## Featured Regional City Production Hubs (Egypt & KSA)
${regionalHubLines.join("\n")}

## Live Knowledge Base & Recent Publications
${dynamicLines}
`;

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=600, s-maxage=1800"
    }
  });
}
