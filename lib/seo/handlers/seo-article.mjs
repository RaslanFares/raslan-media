import {
  BRAND_NAME_AR,
  BRAND_NAME_EN,
  CONTACT_EMAIL,
  GA4_ID,
  GTM_ID,
  SITE_URL,
  SOCIAL_LINKS,
  WHATSAPP_DIGITS,
  WHATSAPP_DISPLAY,
  escapeHtml,
  escapeJson,
  getBlobsStore
} from "../config.mjs";

function renderSharedCss() {
  return `
    :root { --bg:#f8fafc; --surface:#ffffff; --navy:#0b1226; --text:#0b1226; --muted:#475569; --blue:#0066ff; --blue-dark:#0057e7; --cyan:#00d4ff; --border:rgba(11,18,38,0.1); }
    * { box-sizing:border-box; margin:0; padding:0; }
    body { font-family:'IBM Plex Sans Arabic','Cairo','Plus Jakarta Sans',system-ui,sans-serif; background:var(--bg); color:var(--text); line-height:1.85; }
    html[lang='en'] body { font-family:'Plus Jakarta Sans','Outfit',system-ui,sans-serif; }
    .container { max-width:1180px; margin:0 auto; padding:0 clamp(18px,4vw,40px); }
    .site-header { position:sticky; top:0; z-index:50; background:rgba(248,250,252,0.92); backdrop-filter:blur(14px); border-bottom:1px solid var(--border); }
    .header-inner { display:flex; align-items:center; justify-content:space-between; height:74px; gap:16px; }
    .brand-link { display:flex; align-items:center; gap:12px; text-decoration:none; color:var(--navy); }
    .brand-mark { width:44px; height:auto; }
    .brand-title { display:block; font-weight:800; font-size:1.05rem; letter-spacing:0.01em; }
    .brand-sub { display:block; font-size:0.72rem; color:var(--muted); font-weight:600; }
    .primary-nav { display:flex; gap:20px; align-items:center; }
    .nav-link { text-decoration:none; color:var(--muted); font-weight:600; font-size:0.95rem; transition:color .2s; }
    .nav-link:hover, .nav-link.is-active { color:var(--blue); }
    .header-actions { display:flex; align-items:center; gap:10px; }
    .lang-switcher { padding:7px 13px; border-radius:999px; border:1px solid var(--border); text-decoration:none; color:var(--navy); font-weight:700; font-size:0.85rem; background:#fff; }
    .btn-prism { display:inline-flex; align-items:center; gap:8px; padding:10px 18px; border-radius:999px; background:linear-gradient(120deg,#0066ff,#0057e7); color:#fff; text-decoration:none; font-weight:700; font-size:0.9rem; box-shadow:0 6px 20px rgba(0,102,255,0.22); }
    .btn-whatsapp { display:inline-flex; align-items:center; gap:8px; padding:11px 22px; border-radius:999px; background:#25D366; color:#fff; text-decoration:none; font-weight:700; font-size:0.95rem; box-shadow:0 6px 18px rgba(37,211,102,0.24); }
    .hero { background:radial-gradient(circle at 20% 20%,rgba(0,212,255,0.1),transparent 50%),radial-gradient(circle at 80% 30%,rgba(0,102,255,0.1),transparent 55%),#ffffff; padding:56px 0 44px; border-bottom:1px solid var(--border); }
    .breadcrumbs { display:flex; gap:8px; flex-wrap:wrap; font-size:0.85rem; color:var(--muted); margin-bottom:16px; }
    .breadcrumbs a { color:var(--blue-dark); text-decoration:none; font-weight:600; }
    .badge { display:inline-block; padding:6px 14px; border-radius:999px; background:rgba(0,102,255,0.08); color:var(--blue-dark); font-weight:700; font-size:0.82rem; margin-bottom:14px; }
    h1.hero-title { font-family:'Cairo','Outfit',sans-serif; font-size:clamp(1.75rem,3.6vw,2.75rem); line-height:1.25; color:var(--navy); margin-bottom:14px; font-weight:800; }
    .hero-lead { font-size:1.08rem; color:var(--muted); max-width:780px; margin-bottom:24px; }
    .hero-actions { display:flex; gap:12px; flex-wrap:wrap; }
    .article-shell { padding:46px 0 68px; }
    .article-card { background:#fff; border:1px solid var(--border); border-radius:20px; padding:clamp(22px,4vw,44px); box-shadow:0 10px 35px rgba(11,18,38,0.05); }
    .article-content h1, .article-content h2 { font-family:'Cairo','Outfit',sans-serif; color:var(--navy); margin:28px 0 12px; font-weight:800; }
    .article-content h2 { font-size:1.45rem; border-bottom:2px solid rgba(0,102,255,0.12); padding-bottom:8px; }
    .article-content h3 { font-size:1.15rem; color:var(--blue-dark); margin:20px 0 8px; }
    .article-content p { margin-bottom:16px; color:#1e293b; font-size:1.04rem; }
    .article-content ul, .article-content ol { margin:14px 0 18px; padding-inline-start:24px; }
    .article-content li { margin-bottom:8px; color:#1e293b; }
    .article-content table { width:100%; border-collapse:collapse; margin:20px 0; border-radius:12px; overflow:hidden; }
    .article-content th { background:#0b1226; color:#fff; padding:12px 14px; text-align:start; }
    .article-content td { padding:12px 14px; border-bottom:1px solid #e2e8f0; }
    .faq-box { margin-top:34px; }
    .faq-item { border:1px solid var(--border); border-radius:14px; padding:16px 20px; margin-bottom:12px; background:#f8fafc; }
    .faq-item summary { cursor:pointer; font-weight:700; color:var(--navy); }
    .faq-item p { margin-top:10px; color:var(--muted); }
    .site-footer { background:var(--navy); color:#e2e8f0; padding:56px 0 28px; }
    .footer-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr)); gap:30px; margin-bottom:32px; }
    .footer-heading { color:#fff; font-size:1rem; margin-bottom:12px; font-weight:700; }
    .footer-links { list-style:none; }
    .footer-links li { margin-bottom:8px; font-size:0.9rem; }
    .footer-links a { color:#cbd5e1; text-decoration:none; }
    .footer-links a:hover { color:#00d4ff; }
    .footer-bottom { border-top:1px solid rgba(255,255,255,0.12); padding-top:20px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; font-size:0.86rem; color:#94a3b8; }
    @media (max-width:860px) { .primary-nav { display:none; } }
  `;
}

export function renderBilingualShell({
  isEn = false,
  title,
  metaDesc,
  keywords = "",
  canonicalUrl,
  arUrl,
  enUrl,
  switchUrl,
  badgeText,
  leadText,
  heroImage = `${SITE_URL}/assets/stills/still-camera.webp`,
  bodyHtml = "",
  faqList = [],
  schemaGraph = [],
  breadcrumbSectionLabel,
  breadcrumbSectionHref
}) {
  const langAttr = isEn ? "en" : "ar";
  const dirAttr = isEn ? "ltr" : "rtl";
  const brandTitle = isEn ? BRAND_NAME_EN : "رسلان ميديا";
  const brandSub = isEn ? "CINEMA PRODUCTION" : "للإنتاج السينمائي";
  const waUrl = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(
    isEn ? `Hello RASLAN MEDIA, I read "${title}" and want a custom quote.` : `مرحباً رسلان ميديا، اطلعت على "${title}" وأرغب في استشارة إنتاج.`
  )}`;

  const faqHtml = faqList.length
    ? `<section class="faq-box">
        <h2 style="font-family:'Cairo','Outfit',sans-serif;margin-bottom:16px;color:#0b1226;">${isEn ? "Frequently Asked Questions" : "الأسئلة الشائعة"}</h2>
        ${faqList.map(f => `<details class="faq-item"><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`).join("")}
      </section>`
    : "";

  const orgSchema = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BRAND_NAME_EN,
    alternateName: BRAND_NAME_AR,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/brand/logo-mark.png`,
    email: CONTACT_EMAIL,
    telephone: `+${WHATSAPP_DIGITS}`,
    sameAs: SOCIAL_LINKS
  };

  return `<!doctype html>
<html lang="${langAttr}" dir="${dirAttr}">
  <head>
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');</script>
    <script async src="https://www.googletagmanager.com/gtag/js?id=${GA4_ID}"></script>
    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_ID}');</script>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)} | ${isEn ? BRAND_NAME_EN : BRAND_NAME_AR}</title>
    <meta name="description" content="${escapeHtml(metaDesc)}" />
    ${keywords ? `<meta name="keywords" content="${escapeHtml(keywords)}" />` : ""}
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" hreflang="ar" href="${arUrl}" />
    <link rel="alternate" hreflang="en" href="${enUrl}" />
    <link rel="alternate" hreflang="x-default" href="${arUrl}" />
    <link rel="alternate" type="application/rss+xml" title="${BRAND_NAME_AR} — المدونة" href="${SITE_URL}/rss.xml" />
    <link rel="alternate" type="application/rss+xml" title="${BRAND_NAME_EN} — Production Journal" href="${SITE_URL}/rss-en.xml" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="${BRAND_NAME_EN}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(metaDesc)}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:image" content="${heroImage}" />
    <link rel="icon" type="image/png" sizes="32x32" href="/assets/brand/favicon-32.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
    <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [orgSchema, ...schemaGraph] })}</script>
    <style>${renderSharedCss()}</style>
  </head>
  <body>
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <header class="site-header">
      <div class="container header-inner">
        <a href="${isEn ? "/en/" : "/"}" class="brand-link">
          <img src="/assets/brand/logo-mark.webp" alt="${brandTitle}" class="brand-mark" />
          <span><span class="brand-title">${brandTitle}</span><span class="brand-sub">${brandSub}</span></span>
        </a>
        <nav class="primary-nav">
          <a href="${isEn ? "/en/" : "/"}" class="nav-link">${isEn ? "Home" : "الرئيسية"}</a>
          <a href="${isEn ? "/en/about.html" : "/about.html"}" class="nav-link">${isEn ? "About" : "من نحن"}</a>
          <a href="${isEn ? "/en/services.html" : "/services.html"}" class="nav-link">${isEn ? "Services" : "خدماتنا"}</a>
          <a href="${isEn ? "/en/work.html" : "/work.html"}" class="nav-link">${isEn ? "Our Work" : "سابقة أعمالنا"}</a>
          <a href="${isEn ? "/en/blog.html" : "/blog.html"}" class="nav-link is-active">${isEn ? "Blog" : "المدونة"}</a>
          <a href="${isEn ? "/en/contact.html" : "/contact.html"}" class="nav-link">${isEn ? "Contact" : "تواصل معنا"}</a>
        </nav>
        <div class="header-actions">
          <a href="${switchUrl}" class="lang-switcher">${isEn ? "عربي" : "EN"}</a>
          <a href="${isEn ? "/en/contact.html" : "/contact.html"}" class="btn-prism">${isEn ? "Let's Talk" : "لنتحدث"}</a>
        </div>
      </div>
    </header>

    <section class="hero">
      <div class="container">
        <nav class="breadcrumbs">
          <a href="${isEn ? "/en/" : "/"}">${isEn ? "Home" : "الرئيسية"}</a>
          <span>/</span>
          <a href="${breadcrumbSectionHref}">${breadcrumbSectionLabel}</a>
          <span>/</span>
          <span>${escapeHtml(title)}</span>
        </nav>
        <span class="badge">${escapeHtml(badgeText)}</span>
        <h1 class="hero-title">${escapeHtml(title)}</h1>
        ${leadText ? `<p class="hero-lead">${escapeHtml(leadText)}</p>` : ""}
        <div class="hero-actions">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp"><i class="fab fa-whatsapp"></i> ${isEn ? "Instant WhatsApp Consultation" : "استشارة فورية عبر واتساب"}</a>
          <a href="${isEn ? "/en/contact.html" : "/contact.html"}" class="btn-prism">${isEn ? "Request Custom Offer" : "اطلب عرض إنتاج مخصص"}</a>
        </div>
      </div>
    </section>

    <main class="article-shell">
      <div class="container">
        <article class="article-card">
          <div class="article-content">
            ${bodyHtml}
          </div>
          ${faqHtml}
        </article>
      </div>
    </main>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <img src="/assets/brand/logo-full-light.webp" alt="${brandTitle}" style="max-width:190px;margin-bottom:14px;" />
            <p style="font-size:0.9rem;color:#cbd5e1;">${isEn ? "RASLAN MEDIA — Cinema & commercial media production studio in Egypt & GCC." : "رسلان ميديا — استوديو إنتاج سينمائي متخصص في الإعلانات التجارية 4K، المونتاج، التصوير التجاري، وإنتاج الفيديو بالذكاء الاصطناعي."}</p>
          </div>
          <div>
            <h3 class="footer-heading">${isEn ? "Pages" : "صفحات الموقع"}</h3>
            <ul class="footer-links">
              <li><a href="${isEn ? "/en/" : "/"}">${isEn ? "Home" : "الرئيسية"}</a></li>
              <li><a href="${isEn ? "/en/services.html" : "/services.html"}">${isEn ? "Services" : "خدماتنا"}</a></li>
              <li><a href="${isEn ? "/en/work.html" : "/work.html"}">${isEn ? "Our Work" : "سابقة أعمالنا"}</a></li>
              <li><a href="${isEn ? "/en/blog.html" : "/blog.html"}">${isEn ? "Blog" : "المدونة"}</a></li>
              <li><a href="/sitemap.xml">XML Sitemap</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-heading">${isEn ? "Official Channels" : "القنوات الرسمية"}</h3>
            <ul class="footer-links">
              <li><a href="https://wa.me/${WHATSAPP_DIGITS}" target="_blank" rel="noopener noreferrer">${isEn ? "WhatsApp" : "واتساب"}: ${WHATSAPP_DISPLAY}</a></li>
              <li><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></li>
              <li><a href="https://www.instagram.com/raslan_media_production" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://www.facebook.com/raslanmedia/" target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a href="https://x.com/Raslan_media" target="_blank" rel="noopener noreferrer">X (Twitter)</a></li>
              <li><a href="https://www.pinterest.com/mediaraslan/" target="_blank" rel="noopener noreferrer">Pinterest</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2026 ${isEn ? "RASLAN MEDIA — Cinema Production" : "رسلان ميديا — للإنتاج السينمائي"}. ${isEn ? "All rights reserved." : "جميع الحقوق محفوظة."}</p>
          <a href="${isEn ? "/en/blog.html" : "/blog.html"}" style="color:#00d4ff;text-decoration:none;font-weight:700;">${isEn ? "Back to Blog" : "العودة إلى المدونة"}</a>
        </div>
      </div>
    </footer>
  </body>
</html>`;
}

export default async function seoArticleHandler(req, context) {
  const url = new URL(req.url, SITE_URL);
  const paramSlug = url.searchParams.get("slug") || "";
  const isEn = url.searchParams.get("lang") === "en" || url.pathname.startsWith("/en/");

  if (url.pathname.endsWith(".html") || paramSlug.endsWith(".html")) {
    const clean = (paramSlug || url.pathname)
      .replace(/^\/?(?:en\/pages\/blog|pages\/blog|en\/blog|blog)\/?/, "")
      .replace(/\.html$/, "");
    return new Response(null, {
      status: 301,
      headers: { Location: `${SITE_URL}${isEn ? "/en" : ""}/pages/blog/${clean}`, "Cache-Control": "public, max-age=31536000" }
    });
  }

  let slug = paramSlug || url.pathname.replace(/^\/?(?:api\/index|en\/pages\/blog|pages\/blog)\/?/, "").replace(/\/$/, "");
  try { slug = decodeURIComponent(slug); } catch {}
  if (!slug) return new Response("Not Found", { status: 404 });

  try {
    const store = getBlobsStore("site-data", context);
    const siteData = (await store.get("content", { type: "json" })) || { blog: [] };
    const article = (siteData.blog || []).find(
      a => a.slug === slug || (Array.isArray(a.old_slugs) && a.old_slugs.includes(slug))
    );
    if (!article) return new Response("Not Found", { status: 404 });

    if (article.slug !== slug || (article.redirect_to && article.redirect_to !== article.slug)) {
      const destSlug = article.redirect_to || article.slug;
      return new Response(null, {
        status: 301,
        headers: { Location: `${SITE_URL}${isEn ? "/en" : ""}/pages/blog/${destSlug}`, "Cache-Control": "public, max-age=31536000" }
      });
    }

    const title = isEn ? (article.title_en || article.title) : article.title;
    const metaDesc = isEn ? (article.metaDesc_en || article.excerpt_en || article.metaDesc || "") : (article.metaDesc || article.excerpt || "");
    const content = isEn ? (article.content_en || article.content || "") : (article.content || "");
    const faqs = isEn ? (article.faq_en?.length ? article.faq_en : article.faq || []) : (article.faq || []);
    const arUrl = `${SITE_URL}/pages/blog/${article.slug}`;
    const enUrl = `${SITE_URL}/en/pages/blog/${article.slug}`;
    const canonicalUrl = isEn ? enUrl : arUrl;

    const schemaGraph = [
      {
        "@type": "Article",
        headline: title,
        description: metaDesc,
        datePublished: article.published_at || article.date,
        dateModified: article.updated_at || article.published_at || article.date,
        inLanguage: isEn ? "en" : "ar",
        mainEntityOfPage: canonicalUrl,
        publisher: { "@id": `${SITE_URL}/#organization` }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isEn ? "Home" : "الرئيسية", item: `${SITE_URL}${isEn ? "/en/" : "/"}` },
          { "@type": "ListItem", position: 2, name: isEn ? "Blog" : "المدونة", item: `${SITE_URL}${isEn ? "/en/blog.html" : "/blog.html"}` },
          { "@type": "ListItem", position: 3, name: title }
        ]
      }
    ];
    if (faqs.length) {
      schemaGraph.push({
        "@type": "FAQPage",
        mainEntity: faqs.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
      });
    }

    const html = renderBilingualShell({
      isEn,
      title,
      metaDesc,
      keywords: article.keywords || article.focusKeyword || "",
      canonicalUrl,
      arUrl,
      enUrl,
      switchUrl: isEn ? `/pages/blog/${article.slug}` : `/en/pages/blog/${article.slug}`,
      badgeText: article.category || (isEn ? "Production Guide" : "دليل الإنتاج"),
      leadText: isEn ? (article.excerpt_en || article.excerpt || "") : (article.excerpt || ""),
      heroImage: article.image || `${SITE_URL}/assets/stills/still-camera.webp`,
      bodyHtml: content,
      faqList: faqs,
      schemaGraph,
      breadcrumbSectionLabel: isEn ? "Blog" : "المدونة",
      breadcrumbSectionHref: isEn ? "/en/blog.html" : "/blog.html"
    });

    return new Response(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300, s-maxage=3600" }
    });
  } catch (err) {
    return new Response("Internal Error", { status: 500 });
  }
}
