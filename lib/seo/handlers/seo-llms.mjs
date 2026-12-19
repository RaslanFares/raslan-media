import {
  BRAND_NAME_AR,
  BRAND_NAME_EN,
  CONTACT_EMAIL,
  CORE_SERVICES,
  SITE_URL,
  WHATSAPP_DIGITS,
  WHATSAPP_DISPLAY,
  getBlobsStore
} from "../config.mjs";

const SOCIAL_PROFILES = [
  ["Instagram", "https://www.instagram.com/raslan_media_production"],
  ["Facebook", "https://www.facebook.com/raslanmedia/"],
  ["X (Twitter)", "https://x.com/Raslan_media"],
  ["Pinterest", "https://www.pinterest.com/mediaraslan/"]
];

// Markdown link text must not contain unescaped brackets.
const linkText = (s) => String(s).replace(/[[\]]/g, "");

export default async function seoLlmsHandler(_req, context) {
  let dynamicArticles = [];
  try {
    const store = getBlobsStore("site-data", context);
    const siteData = (await store.get("content", { type: "json" })) || { blog: [] };
    dynamicArticles = (siteData.blog || [])
      // Landing pages are noindexed doorway pages; keep them out of AI context too.
      .filter(a => a && a.slug && !a.redirect_to && a.status !== "draft" && a.type !== "landing")
      .slice(0, 60);
  } catch {}

  const serviceLines = CORE_SERVICES.map(
    s => `- [${linkText(s.en)}](${SITE_URL}${s.urlEn}): English guide\n- [${linkText(s.ar)}](${SITE_URL}${s.urlAr}): الدليل العربي`
  ).join("\n");

  const dynamicLines = dynamicArticles.length
    ? dynamicArticles
        .map(a => {
          const lines = [`- [${linkText(a.title)}](${SITE_URL}/pages/blog/${a.slug})`];
          if (a.title_en) lines.push(`- [${linkText(a.title_en)}](${SITE_URL}/en/pages/blog/${a.slug})`);
          return lines.join("\n");
        })
        .join("\n")
    : `- [Production Blog](${SITE_URL}/en/blog.html): See the core service guides above for full specifications`;

  const body = `# ${BRAND_NAME_EN} (${BRAND_NAME_AR}) — Extended AI Context (llms-full.txt)

> Comprehensive bilingual studio directory, production scopes, pricing ranges, and published production knowledge base for ${BRAND_NAME_EN}, a cinema & commercial media production studio serving Egypt and Saudi Arabia.

## Studio Overview & Creative Leadership

- Brand: ${BRAND_NAME_EN} / ${BRAND_NAME_AR}
- Creative Director & Executive Producer: Fares Raslan (فارس رسلان)
- [Website (Arabic, primary)](${SITE_URL}/): Arabic RTL edition
- [Website (English)](${SITE_URL}/en/): English LTR edition
- [Studio Work & 4K Flagship Reels](${SITE_URL}/en/work.html): Portfolio ([Arabic](${SITE_URL}/work.html))
- [About & Founder](${SITE_URL}/en/about.html#director): Fares Raslan ([Arabic](${SITE_URL}/about.html#director))
- [Knowledge Hub & Production Glossary](${SITE_URL}/en/glossary.html): Term definitions ([Arabic](${SITE_URL}/glossary.html))
- [Booking & Brief Builder](${SITE_URL}/en/contact.html): Start a project ([Arabic](${SITE_URL}/contact.html))
- [WhatsApp ${WHATSAPP_DISPLAY}](https://wa.me/${WHATSAPP_DIGITS}): Direct producer line
- [Email ${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}): Official studio email

## Technical & Creative Differentiators

- Cinema Camera Acquisition: 4K RAW full-frame sensors with prime optics, motorized sliders, gimbals, and studio/location sculpted multi-point lighting.
- Color Science & Finishing: DaVinci Resolve HDR color grading, spatial broadcast audio mix, and native multi-aspect delivery (16:9 4K master + 9:16 vertical social cutdowns).
- Typical Turnaround: 3–5 business days for social Reels packages; 7–14 business days for flagship commercial films.
- Benchmark Pricing Ranges:
  - Egypt (EGP): Reels retainers 9,500–28,000 EGP | Product photography 6,000–22,000 EGP | Commercial video 18,000–70,000 EGP | 4K cinema film 28,000–95,000 EGP.
  - Saudi Arabia (SAR): Reels & TikTok/Snap bundles 4,500–14,000 SAR | Commercial photography 3,500–11,000 SAR | Commercial video 8,500–32,000 SAR | 4K cinema film 12,000–45,000 SAR.

## Eight Core Production Pillars (Bilingual Guides)

${serviceLines}

## Live Knowledge Base & Recent Publications

${dynamicLines}

## Social Profiles

${SOCIAL_PROFILES.map(([name, url]) => `- [${name}](${url})`).join("\n")}
`;

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=600, s-maxage=1800"
    }
  });
}
