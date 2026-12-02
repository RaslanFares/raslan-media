import {
  BRAND_NAME_AR,
  BRAND_NAME_EN,
  SITE_URL,
  WHATSAPP_DIGITS,
  getBlobsStore
} from "../config.mjs";
import { renderBilingualShell } from "./seo-article.mjs";

const SERVICES = [
  { slug: "cinema-production", ar: "الإنتاج السينمائي والأفلام التعريفية 4K", en: "Cinematic 4K Production", guideAr: "/pages/blog/cinematic-production.html", guideEn: "/en/pages/blog/cinematic-production.html" },
  { slug: "commercial-video", ar: "تصوير وإنتاج الإعلانات التجارية", en: "Commercial Video Production", guideAr: "/pages/blog/commercial-video-production.html", guideEn: "/en/pages/blog/commercial-video-production.html" },
  { slug: "reels-production", ar: "تصوير ريلز ومحتوى السوشيال ميديا", en: "Reels & Social Content Production", guideAr: "/pages/blog/social-media-content-production.html", guideEn: "/en/pages/blog/social-media-content-production.html" },
  { slug: "product-photography", ar: "التصوير التجاري وتصوير المنتجات", en: "Commercial & Product Photography", guideAr: "/pages/blog/commercial-photography.html", guideEn: "/en/pages/blog/commercial-photography.html" },
  { slug: "podcast-studio", ar: "استوديو تصوير البودكاست واللقاءات", en: "Podcast & Studio Video Production", guideAr: "/pages/blog/brand-campaign-production.html", guideEn: "/en/pages/blog/brand-campaign-production.html" },
  { slug: "video-editing", ar: "المونتاج الاحترافي وتصحيح الألوان", en: "Professional Video Editing & Color Grading", guideAr: "/pages/blog/professional-video-editing.html", guideEn: "/en/pages/blog/professional-video-editing.html" },
  { slug: "ai-video-production", ar: "إنتاج الفيديو والإعلانات بالذكاء الاصطناعي", en: "AI Commercial Video Production", guideAr: "/pages/blog/ai-video-production.html", guideEn: "/en/pages/blog/ai-video-production.html" }
];

const CITIES = [
  { slug: "cairo", ar: "القاهرة", en: "Cairo", country: "EG" },
  { slug: "sheikh-zayed", ar: "الشيخ زايد", en: "Sheikh Zayed", country: "EG" },
  { slug: "new-cairo", ar: "القاهرة الجديدة والتجمع", en: "New Cairo", country: "EG" },
  { slug: "6-october", ar: "6 أكتوبر", en: "6th of October", country: "EG" },
  { slug: "alexandria", ar: "الإسكندرية", en: "Alexandria", country: "EG" },
  { slug: "riyadh", ar: "الرياض", en: "Riyadh", country: "SA" },
  { slug: "jeddah", ar: "جدة", en: "Jeddah", country: "SA" },
  { slug: "dammam", ar: "الدمام والخبر", en: "Dammam & Khobar", country: "SA" }
];

export default async function seoLandingHandler(req, context) {
  const url = new URL(req.url, SITE_URL);
  const isEn = url.searchParams.get("lang") === "en" || url.pathname.startsWith("/en/");
  const rawSlug = url.searchParams.get("slug") || url.pathname.replace(/^\/?(?:api\/index|en\/landing|landing)\/?/, "").replace(/\/$/, "");
  let slug = rawSlug;
  try { slug = decodeURIComponent(rawSlug); } catch {}
  if (!slug) return new Response("Not Found", { status: 404 });

  // 1. Check programmatic {service}-in-{city}
  const match = slug.match(/^(.+)-in-(.+)$/);
  const svc = match ? SERVICES.find(s => s.slug === match[1]) : null;
  const city = match ? CITIES.find(c => c.slug === match[2]) : null;

  if (svc && city) {
    const title = isEn ? `${svc.en} in ${city.en}` : `${svc.ar} في ${city.ar}`;
    const metaDesc = isEn
      ? `Leading ${svc.en} studio in ${city.en} by RASLAN MEDIA. 4K cinema cameras, sculpted lighting, and rapid delivery.`
      : `أفضل استوديو ${svc.ar} في ${city.ar} من رسلان ميديا — تصوير 4K، إضاءة سينمائية، ومونتاج مهيأ لتحقيق أعلى مبيعات.`;
    const arUrl = `${SITE_URL}/landing/${slug}`;
    const enUrl = `${SITE_URL}/en/landing/${slug}`;
    const waUrl = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(isEn ? `Hello RASLAN MEDIA, I want a quote for ${svc.en} in ${city.en}` : `مرحباً رسلان ميديا، أرغب في عرض سعر لخدمة ${svc.ar} في ${city.ar}`)}`;

    const faqs = isEn
      ? [
          { q: `Where do you shoot for clients in ${city.en}?`, a: `We shoot both inside our equipped studio and on-location across ${city.en} (offices, factories, restaurants, clinics, and real estate developments).` },
          { q: "How fast is post-production delivery?", a: "Reels and social cutdowns are delivered within 3-5 business days; flagship commercial films take 7-14 days." },
          { q: "Do you handle scriptwriting and creative direction?", a: "Yes, every project begins with conversion hooks, storyboarding, and full creative direction." }
        ]
      : [
          { q: `أين يتم تنفيذ جلسات التصوير لعملاء ${city.ar}؟`, a: `ننفذ التصوير في الاستوديو المجهز بالكامل أو ننتقل بفريقنا ومعداتنا مباشرة إلى مقر شركتك، مطعمك، عيادتك، أو مشروعك في ${city.ar}.` },
          { q: "ما هي مدة تسليم الفيديوهات بعد التصوير؟", a: "نسلم الريلز ومقاطع السوشيال ميديا خلال 3 إلى 5 أيام عمل، والأفلام التجارية السينمائية خلال 7 إلى 14 يوم عمل." },
          { q: "هل تشمل الخدمة كتابة السكربت والأفكار البيعية؟", a: "نعم بالتأكيد، نبدأ بصياغة الهوك البيعي (Hook) والمعالجة الإخراجية وقائمة اللقطات قبل يوم التصوير." }
        ];

    const bodyHtml = isEn
      ? `<div class='card' style='background:rgba(0,102,255,0.05);border-left:4px solid #0066ff;'>
           <h3 style='color:#0057e7;margin-bottom:8px;'><i class='fas fa-bolt'></i> Executive Overview — ${svc.en} in ${city.en}</h3>
           <p style='margin:0;'>Turnaround: <strong>3–5 business days</strong> for Reels &amp; short ads, <strong>7–14 days</strong> for full 4K commercial films.</p>
         </div>
         <h2>1. Specialized ${svc.en} Studio in ${city.en}</h2>
         <p>${BRAND_NAME_EN} delivers cinema-grade ${svc.en} engineered specifically for brands and growth teams in ${city.en}.</p>
         <h2>2. Execution Workflow</h2>
         <ol><li>Creative brief, script hooks & storyboard</li><li>4K cinema camera & multi-point lighting setup</li><li>Editorial assembly, DaVinci color grading & sound design</li><li>Multi-aspect delivery (16:9 & 9:16)</li></ol>
         <div class='card' style='display:flex;gap:12px;flex-wrap:wrap;justify-content:center;background:#f8fafc;'>
           <a href='${svc.guideEn}' style='background:#0066ff;color:#fff;'>Read the full ${svc.en} guide →</a>
           <a href='${waUrl}' target='_blank' rel='noopener noreferrer' style='background:#22c55e;color:#fff;'><i class='fab fa-whatsapp'></i> Book via WhatsApp</a>
         </div>`
      : `<div class='card' style='background:rgba(0,102,255,0.05);border-right:4px solid #0066ff;'>
           <h3 style='color:#0057e7;margin-bottom:8px;'><i class='fas fa-bolt'></i> خلاصة الخدمة في ${city.ar}</h3>
           <p style='margin:0;'>مدة التسليم القياسية: <strong>3 إلى 5 أيام عمل</strong> للريلز، و<strong>7 إلى 14 يوماً</strong> للأفلام والإعلانات السينمائية 4K.</p>
         </div>
         <h2>1. لماذا تختار رسلان ميديا لخدمة ${svc.ar} في ${city.ar}؟</h2>
         <p>يجمع استوديو «${BRAND_NAME_AR}» في ${city.ar} بين التصوير السينمائي 4K وهندسة الإضاءة والمونتاج البيعي الموجه لتحقيق أعلى عائد من حملاتك الإعلانية.</p>
         <h2>2. خطوات تنفيذ المشروع</h2>
         <ol><li>دراسة النشاط وكتابة السكربت والـ Hook البيعي لأول 3 ثوانٍ</li><li>تجهيز كاميرات السينما والإضاءة الموجهة في الاستوديو أو موقعك في ${city.ar}</li><li>المونتاج السريع، تصحيح الألوان DaVinci Resolve، وهندسة الصوت</li><li>تسليم النسخ النهائية جاهزة للنشر والإعلانات الممولة</li></ol>
         <div class='card' style='display:flex;gap:12px;flex-wrap:wrap;justify-content:center;background:#f8fafc;'>
           <a href='${svc.guideAr}' style='background:#0066ff;color:#fff;'>اقرأ الدليل الكامل للخدمة ←</a>
           <a href='${waUrl}' target='_blank' rel='noopener noreferrer' style='background:#22c55e;color:#fff;'><i class='fab fa-whatsapp'></i> احجز موعد التصوير عبر واتساب</a>
         </div>`;

    const schemaGraph = [
      { "@type": "LocalBusiness", name: isEn ? BRAND_NAME_EN : BRAND_NAME_AR, url: SITE_URL, telephone: `+${WHATSAPP_DIGITS}`, areaServed: isEn ? city.en : city.ar },
      { "@type": "Service", name: isEn ? svc.en : svc.ar, provider: { "@id": `${SITE_URL}/#organization` }, areaServed: isEn ? city.en : city.ar },
      { "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }
    ];

    const html = renderBilingualShell({
      isEn,
      title,
      metaDesc,
      keywords: `${svc.ar}, ${svc.en}, ${city.ar}, ${city.en}`,
      canonicalUrl: isEn ? enUrl : arUrl,
      arUrl,
      enUrl,
      switchUrl: isEn ? `/landing/${slug}` : `/en/landing/${slug}`,
      badgeText: isEn ? `${svc.en} · ${city.en}` : `${svc.ar} · ${city.ar}`,
      leadText: metaDesc,
      bodyHtml,
      faqList: faqs,
      schemaGraph,
      breadcrumbSectionLabel: isEn ? "Services" : "الخدمات",
      breadcrumbSectionHref: isEn ? "/en/services.html" : "/services.html",
      isLanding: true
    });

    return new Response(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" }
    });
  }

  // 2. Custom 24h AI-generated landing page from Netlify Blobs
  try {
    const store = getBlobsStore("site-data", context);
    const siteData = (await store.get("content", { type: "json" })) || { blog: [] };
    const landing = (siteData.blog || []).find(a => a?.slug?.toLowerCase() === slug.toLowerCase());
    if (!landing) return new Response("Not Found", { status: 404 });

    const title = isEn ? (landing.title_en || landing.title) : landing.title;
    const metaDesc = isEn ? (landing.metaDesc_en || landing.excerpt_en || landing.metaDesc || "") : (landing.metaDesc || landing.excerpt || "");
    const content = isEn ? (landing.content_en || landing.content || "") : (landing.content || "");
    const faqs = isEn ? (landing.faq_en?.length ? landing.faq_en : landing.faq || []) : (landing.faq || []);
    const arUrl = `${SITE_URL}/landing/${landing.slug}`;
    const enUrl = `${SITE_URL}/en/landing/${landing.slug}`;

    const schemaGraph = [
      { "@type": "WebPage", name: title, url: isEn ? enUrl : arUrl, description: metaDesc },
      { "@type": "Service", name: title, provider: { "@id": `${SITE_URL}/#organization` } }
    ];
    if (faqs.length) {
      schemaGraph.push({
        "@type": "FAQPage",
        mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
      });
    }

    const html = renderBilingualShell({
      isEn,
      title,
      metaDesc,
      keywords: landing.keywords || landing.focusKeyword || "",
      canonicalUrl: isEn ? enUrl : arUrl,
      arUrl,
      enUrl,
      switchUrl: isEn ? `/landing/${landing.slug}` : `/en/landing/${landing.slug}`,
      badgeText: isEn ? "Featured Production Service" : "صفحة خدمة مخصصة · رسلان ميديا",
      leadText: isEn ? (landing.excerpt_en || landing.excerpt || "") : (landing.excerpt || ""),
      heroImage: landing.image || `${SITE_URL}/assets/stills/still-camera.webp`,
      bodyHtml: content,
      faqList: faqs,
      schemaGraph,
      breadcrumbSectionLabel: isEn ? "Services" : "الخدمات",
      breadcrumbSectionHref: isEn ? "/en/services.html" : "/services.html",
      isLanding: true
    });

    return new Response(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300, s-maxage=3600" }
    });
  } catch {
    return new Response("Internal Error", { status: 500 });
  }
}
