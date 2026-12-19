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
import { findClusterContext } from "../internal-links.mjs";
import { detectMediaServiceInfo } from "../prompts.mjs";

function renderSharedCss() {
  return `
    :root { --bg:#f8fafc; --surface:#ffffff; --navy:#0b1226; --text:#0b1226; --muted:#475569; --blue:#0066ff; --blue-dark:#0057e7; --cyan:#00d4ff; --border:rgba(11,18,38,0.1); }
    * { box-sizing:border-box; margin:0; padding:0; }
    html { scroll-behavior:smooth; }
    body { font-family:'IBM Plex Sans Arabic','Cairo','Plus Jakarta Sans',system-ui,sans-serif; background:var(--bg); color:var(--text); line-height:1.85; }
    html[lang='en'] body { font-family:'Plus Jakarta Sans','Outfit',system-ui,sans-serif; }
    .container { max-width:1180px; margin:0 auto; padding:0 clamp(18px,4vw,40px); }
    .site-header { position:sticky; top:0; z-index:50; background:rgba(248,250,252,0.94); backdrop-filter:blur(14px); border-bottom:1px solid var(--border); }
    .header-inner { display:flex; align-items:center; justify-content:space-between; height:74px; gap:16px; }
    .brand-link { display:flex; align-items:center; gap:12px; text-decoration:none; color:var(--navy); }
    .brand-mark { width:44px; height:auto; }
    .brand-title { display:block; font-weight:800; font-size:1.05rem; letter-spacing:0.01em; }
    .brand-sub { display:block; font-size:0.72rem; color:var(--muted); font-weight:600; }
    .primary-nav { display:flex; gap:20px; align-items:center; }
    .nav-link { text-decoration:none; color:var(--muted); font-weight:600; font-size:0.95rem; transition:color .2s; }
    .nav-link:hover, .nav-link.is-active { color:var(--blue); }
    .header-actions { display:flex; align-items:center; gap:10px; }
    .lang-switcher { padding:7px 14px; border-radius:999px; border:1px solid var(--border); text-decoration:none; color:var(--navy); font-weight:700; font-size:0.85rem; background:#fff; transition:all .2s; }
    .lang-switcher:hover { border-color:var(--blue); color:var(--blue); }
    .btn-prism { display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:11px 22px; border-radius:999px; background:linear-gradient(120deg,#0066ff,#0057e7); color:#fff !important; text-decoration:none !important; font-weight:700; font-size:0.92rem; box-shadow:0 6px 20px rgba(0,102,255,0.24); transition:transform .2s, box-shadow .2s; border:none; }
    .btn-prism:hover { transform:translateY(-2px); box-shadow:0 10px 26px rgba(0,102,255,0.34); }
    .btn-whatsapp { display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:11px 22px; border-radius:999px; background:linear-gradient(120deg,#22c55e,#16a34a); color:#fff !important; text-decoration:none !important; font-weight:700; font-size:0.94rem; box-shadow:0 6px 18px rgba(37,211,102,0.26); transition:transform .2s, box-shadow .2s; border:none; }
    .btn-whatsapp:hover { transform:translateY(-2px); box-shadow:0 10px 24px rgba(37,211,102,0.36); }

    /* Hero + Pro Branded Card Layout */
    .hero { background:radial-gradient(circle at 18% 18%,rgba(0,212,255,0.12),transparent 48%),radial-gradient(circle at 82% 28%,rgba(0,102,255,0.11),transparent 54%),#ffffff; padding:52px 0 46px; border-bottom:1px solid var(--border); }
    .hero-grid { display:grid; grid-template-columns:1.25fr 0.9fr; gap:36px; align-items:center; }
    .breadcrumbs { display:flex; gap:8px; flex-wrap:wrap; font-size:0.85rem; color:var(--muted); margin-bottom:16px; }
    .breadcrumbs a { color:var(--blue-dark); text-decoration:none; font-weight:600; }
    .badge { display:inline-flex; align-items:center; gap:6px; padding:6px 14px; border-radius:999px; background:rgba(0,102,255,0.09); color:var(--blue-dark); font-weight:700; font-size:0.82rem; margin-bottom:14px; border:1px solid rgba(0,102,255,0.16); }
    h1.hero-title { font-family:'Cairo','Outfit',sans-serif; font-size:clamp(1.75rem,3.4vw,2.65rem); line-height:1.25; color:var(--navy); margin-bottom:14px; font-weight:800; }
    .hero-lead { font-size:1.06rem; color:var(--muted); max-width:720px; margin-bottom:16px; }
    .hero-meta { display:flex; flex-wrap:wrap; gap:10px 16px; font-size:0.84rem; color:#64748b; margin-bottom:22px; }
    .hero-meta span { display:inline-flex; align-items:center; gap:6px; }
    .hero-meta i { color:var(--blue); }
    .hero-actions { display:flex; gap:12px; flex-wrap:wrap; }

    /* ═══ Pro Floating Branded Visual Card (Matching Raslans Showcase) ═══ */
    .pro-svg-hero {
      position:relative; width:100%; max-width:440px; min-height:270px; height:290px; margin:0 auto;
      display:flex; align-items:center; justify-content:center;
      background:radial-gradient(circle at 50% 50%, #eff6ff 0%, #e0f2fe 100%);
      border-radius:28px; border:1.5px solid #bfdbfe;
      box-shadow:0 14px 36px rgba(0,102,255,0.1); overflow:hidden;
      animation:proCardFloat 5s ease-in-out infinite; will-change:transform,box-shadow;
    }
    .pro-svg-hero::before {
      content:''; position:absolute; top:-50%; left:-160%; width:200%; height:200%;
      background:linear-gradient(115deg,transparent 0%,transparent 42%,rgba(255,255,255,0.58) 50%,transparent 58%,transparent 100%);
      transform:rotate(25deg); animation:proShimmerSweep 5.5s ease-in-out infinite; pointer-events:none; z-index:1;
    }
    .pro-svg-hero::after {
      content:''; position:absolute; width:210px; height:210px;
      background:radial-gradient(circle, rgba(0,102,255,0.22) 0%, rgba(0,212,255,0.08) 55%, transparent 72%);
      border-radius:50%; top:50%; left:50%; transform:translate(-50%,-50%);
      animation:proGlowPulse 4s ease-in-out infinite; pointer-events:none; z-index:0;
    }
    .pro-svg-icon-huge {
      position:relative; z-index:2; font-size:5.2rem; color:#0066ff;
      filter:drop-shadow(0 12px 24px rgba(0,102,255,0.25));
      animation:proIconLevitate 3.6s ease-in-out infinite;
    }
    .pro-svg-badge {
      position:absolute; z-index:3; bottom:18px;
      background:#ffffff; padding:9px 18px; border-radius:999px;
      box-shadow:0 6px 20px rgba(0,102,255,0.12);
      font-weight:800; color:#0066ff; font-size:0.88rem;
      display:inline-flex; align-items:center; gap:8px; border:1px solid #dbeafe;
      animation:proBadgeFloat 4.2s ease-in-out infinite;
    }
    .pro-svg-badge i { color:#0066ff; animation:proCheckPulse 2.8s ease-in-out infinite; }
    @keyframes proCardFloat { 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-8px); } }
    @keyframes proIconLevitate { 0%,100%{ transform:translateY(0) scale(1); } 50%{ transform:translateY(-9px) scale(1.07); } }
    @keyframes proBadgeFloat { 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-5px); } }
    @keyframes proCheckPulse { 0%,100%{ transform:scale(1); color:#0066ff; } 50%{ transform:scale(1.2); color:#00d4ff; } }
    @keyframes proGlowPulse { 0%,100%{ opacity:.75; transform:translate(-50%,-50%) scale(1); } 50%{ opacity:1; transform:translate(-50%,-50%) scale(1.1); } }
    @keyframes proShimmerSweep { 0%{ transform:translateX(0) rotate(25deg); opacity:0; } 20%{ opacity:1; } 55%,100%{ transform:translateX(200%) rotate(25deg); opacity:0; } }

    .article-shell { padding:42px 0 68px; }
    .article-card { background:#fff; border:1px solid var(--border); border-radius:22px; padding:clamp(22px,4vw,44px); box-shadow:0 10px 35px rgba(11,18,38,0.05); max-width:960px; margin:0 auto; }

    /* Silo Pillar, TOC & Top Value Strip */
    .silo-box { margin:0 0 22px; padding:14px 18px; background:linear-gradient(135deg,#f8fafc,#eff6ff); border:1px solid rgba(0,102,255,0.18); border-radius:16px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; }
    .silo-box__info { display:flex; align-items:center; gap:12px; }
    .silo-box__icon { width:40px; height:40px; border-radius:12px; background:rgba(0,102,255,0.12); color:var(--blue); display:inline-flex; align-items:center; justify-content:center; font-size:17px; flex-shrink:0; }
    .silo-box__btn { padding:8px 16px; border-radius:999px; background:#fff; border:1px solid rgba(0,102,255,0.28); color:var(--blue-dark); font-weight:700; font-size:0.84rem; text-decoration:none; transition:all .2s; }
    .silo-box__btn:hover { background:var(--blue); color:#fff; }

    .top-value-cta { padding:15px 20px; background:linear-gradient(135deg,rgba(0,102,255,0.06),rgba(37,211,102,0.07)); border:1px solid rgba(0,102,255,0.18); border-radius:16px; margin:0 0 24px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; }
    .top-value-cta__left { display:flex; align-items:center; gap:12px; flex:1; min-width:240px; }
    .top-value-cta__icon { width:40px; height:40px; border-radius:50%; background:#22c55e; color:#fff; display:inline-flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0; box-shadow:0 4px 12px rgba(37,211,102,0.3); }

    .article-toc { background:#fff; border:1px solid rgba(0,102,255,0.16); border-radius:16px; box-shadow:0 4px 20px rgba(0,102,255,0.04); margin:0 0 28px; overflow:hidden; }
    .article-toc__header { display:flex; align-items:center; justify-content:space-between; padding:14px 20px; background:linear-gradient(135deg,rgba(0,102,255,0.05),rgba(0,212,255,0.05)); border-bottom:1px solid rgba(0,102,255,0.1); cursor:pointer; user-select:none; }
    .article-toc__title-group { display:flex; align-items:center; gap:10px; color:var(--navy); }
    .article-toc__icon { width:32px; height:32px; border-radius:9px; background:rgba(0,102,255,0.12); color:var(--blue); display:inline-flex; align-items:center; justify-content:center; font-size:14px; }
    .article-toc__badge { font-size:12px; font-weight:700; background:rgba(0,102,255,0.1); color:var(--blue); padding:3px 11px; border-radius:999px; }
    .article-toc.is-collapsed .article-toc__body { display:none; }
    .article-toc.is-collapsed .article-toc__chevron { transform:rotate(-90deg); }
    .article-toc__chevron { color:#64748b; transition:transform .25s; }
    .article-toc__body { padding:16px 20px; }
    .article-toc__list { list-style:none; display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:8px 16px; }
    .article-toc__link { display:flex; align-items:center; gap:10px; color:#334155; text-decoration:none; font-size:0.92rem; padding:6px 10px; border-radius:10px; transition:background .18s, color .18s; }
    .article-toc__link:hover { background:#eff6ff; color:var(--blue); }
    .article-toc__bullet { width:22px; height:22px; border-radius:50%; background:rgba(0,102,255,0.12); color:var(--blue); font-size:11px; font-weight:800; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; }

    /* Article Content, Fixed Tables & Polished Buttons */
    .article-content h1, .article-content h2 { font-family:'Cairo','Outfit',sans-serif; color:var(--navy); margin:30px 0 12px; font-weight:800; scroll-margin-top:96px; }
    .article-content h2 { font-size:1.45rem; border-bottom:2px solid rgba(0,102,255,0.14); padding-bottom:8px; }
    .article-content h3 { font-size:1.15rem; color:var(--blue-dark); margin:20px 0 8px; }
    .article-content p { margin-bottom:16px; color:#1e293b; font-size:1.04rem; }
    .article-content ul, .article-content ol { margin:14px 0 18px; padding-inline-start:24px; }
    .article-content li { margin-bottom:8px; color:#1e293b; }
    .article-content figure { margin:26px 0; text-align:center; }
    .article-content figure img { width:100%; max-height:440px; object-fit:cover; border-radius:16px; box-shadow:0 12px 30px rgba(11,18,38,0.12); }
    .article-content figcaption { margin-top:10px; font-size:0.88rem; color:#64748b; font-weight:600; }

    /* Force dark legible table headers overriding inline light backgrounds */
    .table-scroll { overflow-x:auto; margin:22px 0; border-radius:14px; border:1px solid #dbeafe; box-shadow:0 6px 22px rgba(11,18,38,0.06); }
    .article-content table { width:100%; border-collapse:collapse; margin:0; background:#fff; }
    .article-content thead tr, .article-content table th {
      background:linear-gradient(135deg,#0b1226,#0057e7) !important;
      color:#ffffff !important; padding:14px 16px !important; text-align:start !important;
      font-weight:700 !important; border:1px solid rgba(255,255,255,0.12) !important; font-size:0.95rem !important;
    }
    .article-content table td { padding:13px 16px !important; border-bottom:1px solid #e2e8f0 !important; color:#1e293b !important; font-size:0.95rem !important; }
    .article-content table tr:nth-child(even) td { background:#f8fafc; }

    /* Unified Cards & Buttons Inside Body */
    .article-content .card, .article-content .direct-answer, .article-content .ai-overview-card {
      border-radius:16px !important; padding:20px 22px !important; margin:22px 0 !important;
      border:1px solid rgba(0,102,255,0.16) !important; box-shadow:0 6px 22px rgba(11,18,38,0.04) !important;
    }
    .article-content a[style*="background"] {
      display:inline-flex !important; align-items:center !important; justify-content:center !important; gap:8px !important;
      padding:11px 22px !important; border-radius:999px !important; font-weight:700 !important; font-size:0.92rem !important;
      text-decoration:none !important; transition:transform .2s, box-shadow .2s !important; margin:6px !important;
      box-shadow:0 6px 16px rgba(11,18,38,0.14) !important;
    }
    .article-content a[style*="background"]:hover {
      transform:translateY(-2px) !important; box-shadow:0 10px 22px rgba(0,102,255,0.24) !important;
    }
    .article-content .auto-related-links a {
      display:inline !important; padding:0 !important; background:none !important; box-shadow:none !important; border-radius:0 !important; margin:0 !important;
    }
    .wa-inline-pill {
      display:inline-flex !important; align-items:center !important; gap:6px !important;
      padding:4px 12px !important; border-radius:999px !important; background:rgba(37,211,102,0.12) !important;
      color:#15803d !important; font-weight:700 !important; text-decoration:none !important;
      border:1px solid rgba(34,197,94,0.35) !important; font-size:0.9rem !important; margin:0 3px !important;
      box-shadow:none !important;
    }
    .wa-inline-pill:hover { background:#22c55e !important; color:#fff !important; }

    /* Author E-E-A-T Card */
    .author-eeat-card {
      margin:34px 0; padding:24px; background:linear-gradient(135deg,#ffffff 0%,#f8fafc 100%);
      border:1px solid rgba(0,102,255,0.18); border-radius:20px; box-shadow:0 10px 28px rgba(0,0,0,0.04); position:relative; overflow:hidden;
    }
    .author-eeat-card::before { content:''; position:absolute; top:0; left:0; right:0; height:4px; background:linear-gradient(90deg,var(--blue),var(--cyan)); }
    .author-eeat-row { display:flex; align-items:flex-start; gap:18px; flex-wrap:wrap; }
    .author-avatar { width:64px; height:64px; border-radius:50%; background:linear-gradient(135deg,#0066ff,#0b1226); color:#fff; display:flex; align-items:center; justify-content:center; font-size:24px; flex-shrink:0; }

    .faq-box { margin-top:34px; scroll-margin-top:96px; }
    .faq-item { border:1px solid var(--border); border-radius:14px; padding:16px 20px; margin-bottom:12px; background:#f8fafc; }
    .faq-item summary { cursor:pointer; font-weight:700; color:var(--navy); }
    .faq-item p { margin-top:10px; color:var(--muted); }

    /* Pre-Footer Banner */
    .cta-banner { background:linear-gradient(135deg,#0b1226 0%,#0044bb 100%); color:#fff; padding:52px 0; text-align:center; }
    .cta-banner h2 { font-family:'Cairo','Outfit',sans-serif; font-size:clamp(1.5rem,3vw,2.15rem); margin-bottom:10px; font-weight:800; }
    .cta-banner p { color:#cbd5e1; max-width:650px; margin:0 auto 24px; font-size:1.02rem; }
    .cta-banner .hero-actions { justify-content:center; }

    /* Footer */
    .site-footer { background:var(--navy); color:#e2e8f0; padding:54px 0 28px; }
    .footer-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr)); gap:30px; margin-bottom:32px; }
    .footer-heading { color:#fff; font-size:1rem; margin-bottom:12px; font-weight:700; }
    .footer-links { list-style:none; }
    .footer-links li { margin-bottom:8px; font-size:0.9rem; }
    .footer-links a { color:#cbd5e1; text-decoration:none; }
    .footer-links a:hover { color:#00d4ff; }
    .footer__social { display:flex; gap:10px; margin-top:14px; flex-wrap:wrap; }
    .footer__social-link { width:36px; height:36px; border-radius:50%; background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.14); color:#e2e8f0; display:inline-flex; align-items:center; justify-content:center; text-decoration:none; transition:all .2s; }
    .footer__social-link:hover { background:var(--blue); color:#fff; border-color:var(--blue); }
    .footer-bottom { border-top:1px solid rgba(255,255,255,0.12); padding-top:20px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; font-size:0.86rem; color:#94a3b8; }

    .whatsapp-float { position:fixed; bottom:22px; inset-inline-end:22px; z-index:90; }
    .whatsapp-float a { width:54px; height:54px; border-radius:50%; background:#22c55e; color:#fff; display:flex; align-items:center; justify-content:center; font-size:26px; text-decoration:none; box-shadow:0 8px 24px rgba(34,197,94,0.38); transition:transform .2s; }
    .whatsapp-float a:hover { transform:scale(1.08); }

    @media (max-width:920px) { .hero-grid { grid-template-columns:1fr; } .pro-svg-hero { height:240px; min-height:220px; } }
    @media (max-width:860px) { .primary-nav { display:none; } }
  `;
}

function getHeroVisualMeta({ isEn, title, category = "", keywords = "", isLanding = false }) {
  const txt = `${category} ${title} ${keywords}`.toLowerCase();
  if (/ريلز|تيك توك|سوشيال|reels|tiktok|social/.test(txt)) {
    return { icon: "fas fa-mobile-screen-button", badge: isEn ? "Viral Reels & Social Content ✔" : "ريلز ومحتوى فيروسي سريع الانتشار ✔" };
  }
  if (/ذكاء اصطناعي|\bai\b|robot/.test(txt)) {
    return { icon: "fas fa-wand-magic-sparkles", badge: isEn ? "AI Commercial Video Production ✔" : "إنتاج إعلانات بالذكاء الاصطناعي 2026 ✔" };
  }
  if (/منتجات|عقار|مطاعم|تصوير|photography|product|real estate/.test(txt)) {
    return { icon: "fas fa-camera-retro", badge: isEn ? "Cinema-Grade Commercial Photography ✔" : "تصوير تجاري احترافي بأعلى جودة ✔" };
  }
  if (/مونتاج|ألوان|الوان|editing|color|davinci/.test(txt)) {
    return { icon: "fas fa-sliders-h", badge: isEn ? "Pro Editing & Color Grading ✔" : "مونتاج وتدريج لوني سينمائي 4K ✔" };
  }
  if (/بودكاست|حملة|حملات|podcast|campaign|brand/.test(txt)) {
    return { icon: "fas fa-microphone-lines", badge: isEn ? "Studio Podcast & Brand Campaigns ✔" : "استوديو بودكاست وحملات متكاملة ✔" };
  }
  if (/إعلان|تجاري|commercial|ad|roas/.test(txt)) {
    return { icon: "fas fa-bullhorn", badge: isEn ? "High-ROI Commercial Video Ads ✔" : "إعلانات تجارية بأعلى عائد استثماري ✔" };
  }
  return {
    icon: isLanding ? "fas fa-clapperboard" : "fas fa-film",
    badge: isEn ? "Cinema-Grade 4K Production ✔" : "إنتاج سينمائي 4K باحترافية كاملة ✔"
  };
}

function formatBodyPresentation(rawHtml = "", isEn = false, pillarUrl = "/pages/blog/cinematic-production.html") {
  let html = String(rawHtml || "")
    .replace(/<h1(\b[^>]*)>/gi, "<h2$1>")
    .replace(/<\/h1>/gi, "</h2>");

  // 1. Wrap raw phone anchors (>201123300266<) in a crisp pill badge with LTR phone display
  html = html.replace(
    /<a([^>]*href=['"]https:\/\/wa\.me\/201123300266[^'"]*['"][^>]*)>\s*(?:(?:\+?20\s*)?0?112\s*330\s*0266|201123300266)\s*<\/a>/gi,
    (full, attrs) => {
      if (attrs.includes("background:") || attrs.includes("btn-whatsapp")) return full;
      return `<a${attrs} class='wa-inline-pill'><i class='fab fa-whatsapp'></i> <bdi dir='ltr'>${WHATSAPP_DISPLAY}</bdi></a>`;
    }
  );

  // 2. Clean raw plain-text 201123300266 or email spans outside HTML tags/attributes
  const parts = html.split(/(<[^>]+>)/g);
  html = parts
    .map(seg => {
      if (seg.startsWith("<")) return seg;
      return seg
        .replace(
          /\b(?:201123300266|01123300266)\b/g,
          `<a href='https://wa.me/${WHATSAPP_DIGITS}' target='_blank' rel='noopener noreferrer' class='wa-inline-pill'><i class='fab fa-whatsapp'></i> <bdi dir='ltr'>${WHATSAPP_DISPLAY}</bdi></a>`
        )
        .replace(/raslan_media@raslans\.net/g, "<bdi dir='ltr'>raslan_media@raslans.net</bdi>");
    })
    .join("");

  // 3. Wrap tables cleanly so horizontal scroll + rounded dark header work reliably
  html = html.replace(/<table([\s\S]*?)<\/table>/gi, "<div class='table-scroll'><table$1</table></div>");

  // 4. Add anchor IDs to <h2> elements & collect TOC entries
  const tocItems = [];
  let secCount = 0;
  html = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (m, attrs, inner) => {
    secCount++;
    const label = inner.replace(/<[^>]*>/g, "").trim();
    const idMatch = attrs.match(/\bid=['"]([^'"]+)['"]/i);
    const id = idMatch ? idMatch[1] : `section-${secCount}`;
    tocItems.push({ id, title: label });
    return idMatch ? m : `<h2 id='${id}'${attrs}>${inner}</h2>`;
  });

  // 5. Render interactive TOC HTML
  const tocHtml = tocItems.length
    ? `<nav class="article-toc" aria-label="${isEn ? "Table of Contents" : "فهرس المحتويات"}">
        <div class="article-toc__header" onclick="this.parentElement.classList.toggle('is-collapsed')">
          <div class="article-toc__title-group">
            <span class="article-toc__icon"><i class="fas fa-list-ul"></i></span>
            <strong>${isEn ? "Table of Contents (Quick Jump)" : "فهرس المحتويات (انتقال سريع للأقسام)"}</strong>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="article-toc__badge">${tocItems.length + 2} ${isEn ? "sections" : "أقسام"}</span>
            <i class="fas fa-chevron-down article-toc__chevron"></i>
          </div>
        </div>
        <div class="article-toc__body">
          <ol class="article-toc__list">
            ${tocItems.map((it, idx) => `<li><a href="#${it.id}" class="article-toc__link"><span class="article-toc__bullet">${idx + 1}</span><span>${escapeHtml(it.title)}</span></a></li>`).join("")}
            <li><a href="#faq" class="article-toc__link"><span class="article-toc__bullet" style="background:#06b6d4;color:#fff;"><i class="fas fa-question" style="font-size:10px;"></i></span><span>${isEn ? "Frequently Asked Questions" : "الأسئلة الشائعة والأجوبة"}</span></a></li>
            <li><a href="#author-box" class="article-toc__link"><span class="article-toc__bullet" style="background:#10b981;color:#fff;"><i class="fas fa-user-check" style="font-size:10px;"></i></span><span>${isEn ? "Studio & Director Authority" : "اعتماد الاستوديو والمخرج"}</span></a></li>
          </ol>
        </div>
      </nav>`
    : "";

  return { bodyHtml: html, tocHtml };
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
  breadcrumbSectionHref,
  isLanding = false,
  robotsDirective = "index, follow, max-image-preview:large, max-snippet:-1",
  clusterBoxHtml = "",
  updatedAt = ""
}) {
  const langAttr = isEn ? "en" : "ar";
  const dirAttr = isEn ? "ltr" : "rtl";
  const brandTitle = isEn ? BRAND_NAME_EN : "رسلان ميديا";
  const brandSub = isEn ? "CINEMA PRODUCTION" : "للإنتاج السينمائي";
  const waUrl = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(
    isEn ? `Hello RASLAN MEDIA, I read "${title}" and want a custom quote.` : `مرحباً رسلان ميديا، اطلعت على "${title}" وأرغب في استشارة إنتاج.`
  )}`;
  const svcInfo = detectMediaServiceInfo(`${title} ${keywords} ${badgeText}`);
  const pillarUrl = isEn ? svcInfo.urlEn : svcInfo.urlAr;
  const heroVisual = getHeroVisualMeta({ isEn, title, category: badgeText, keywords, isLanding });
  const { bodyHtml: polishedBody, tocHtml } = formatBodyPresentation(bodyHtml, isEn, pillarUrl);

  const faqHtml = faqList.length
    ? `<section class="faq-box" id="faq">
        <h2 style="font-family:'Cairo','Outfit',sans-serif;margin-bottom:16px;color:#0b1226;">${isEn ? "Frequently Asked Questions" : "الأسئلة الشائعة"}</h2>
        ${faqList.map(f => `<details class="faq-item"><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`).join("")}
      </section>`
    : "";

  const siloBoxHtml = `
    <div class="silo-box">
      <div class="silo-box__info">
        <div class="silo-box__icon"><i class="${heroVisual.icon}"></i></div>
        <div>
          <span style="font-size:12px;color:#64748b;display:block;">${isEn ? "Core Studio Pillar & Production Service:" : "الركيزة الأساسية وخدمة الاستوديو:"}</span>
          <strong style="color:#0b1226;font-size:0.95rem;">${escapeHtml(isEn ? svcInfo.btnTextEn : svcInfo.btnTextAr)}</strong>
        </div>
      </div>
      <a href="${pillarUrl}" class="silo-box__btn">${isEn ? "Explore Full Guide & Packages →" : "استكشف الدليل والباقات ←"}</a>
    </div>`;

  const topValueBarHtml = `
    <div class="top-value-cta">
      <div class="top-value-cta__left">
        <span class="top-value-cta__icon"><i class="fab fa-whatsapp"></i></span>
        <div>
          <strong style="color:#0b1226;font-size:0.94rem;display:block;">${isEn ? "Need a custom shoot quote or timeline?" : "هل تريد عرض سعر مخصص أو جدولاً زمنياً للتصوير؟"}</strong>
          <span style="color:#475569;font-size:0.84rem;">${isEn ? "Consult directly with RASLAN MEDIA producers in Egypt & Saudi Arabia." : "تواصل مباشرة مع منتجي رسلان ميديا في مصر والسعودية."}</span>
        </div>
      </div>
      <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp"><i class="fab fa-whatsapp"></i> ${isEn ? "Instant WhatsApp Quote" : "استشارة فورية واتساب"}</a>
    </div>`;

  const authorBoxHtml = `
    <div class="author-eeat-card" id="author-box">
      <div class="author-eeat-row">
        <div class="author-avatar"><i class="fas fa-film"></i></div>
        <div style="flex:1;min-width:240px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong style="font-size:1.08rem;color:#0b1226;">${isEn ? "Fares Raslan — RASLAN MEDIA" : "فارس رسلان — رسلان ميديا"}</strong>
            <span style="background:rgba(0,102,255,0.09);color:#0057e7;font-size:11px;font-weight:700;padding:3px 10px;border-radius:999px;">${isEn ? "Creative Director & Executive Producer" : "المدير الإبداعي والمنتج التنفيذي"}</span>
            <span style="background:rgba(16,185,129,0.12);color:#059669;font-size:11px;font-weight:700;padding:3px 10px;border-radius:999px;"><i class="fas fa-shield-alt"></i> ${isEn ? "Verified Production Studio" : "محتوى إنتاجي مراجع هندسياً"}</span>
          </div>
          <p style="font-size:0.9rem;color:#475569;margin-bottom:10px;">
            ${isEn
              ? "Serving brands across Egypt, Riyadh, Jeddah, and the GCC with 4K cinema commercials, high-retention Reels, DaVinci color grading, and AI hybrid campaigns."
              : "نخدم العلامات التجارية والشركات في مصر والرياض وجدة والخليج بأفلام سينمائية 4K، وإعلانات ريلز، ومونتاج وتدريج لوني متكامل بأعلى عائد استثماري."}
          </p>
          <div style="display:flex;gap:16px;flex-wrap:wrap;font-size:0.82rem;color:#64748b;">
            <span><i class="fas fa-video" style="color:#0066ff;"></i> ${isEn ? "4K Cinema Workflows" : "معايير تصوير 4K سينمائية"}</span>
            <span><i class="fas fa-clock" style="color:#0066ff;"></i> ${isEn ? "3–5 Days Reels Delivery" : "تسليم الريلز خلال 3-5 أيام"}</span>
            <span><i class="fas fa-check-double" style="color:#10b981;"></i> ${isEn ? "Egypt & GCC On-Location" : "تنفيذ ميداني في مصر والخليج"}</span>
          </div>
        </div>
      </div>
    </div>`;

  const orgSchema = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: isEn ? BRAND_NAME_EN : BRAND_NAME_AR,
    alternateName: isEn ? [BRAND_NAME_AR, "Raslan Media"] : [BRAND_NAME_EN, "رسلان ميديا للإنتاج السينمائي"],
    url: isEn ? `${SITE_URL}/en/` : `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/brand/logo-mark.webp`,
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
    <meta name="robots" content="${robotsDirective}" />
    <meta name="description" content="${escapeHtml(metaDesc)}" />
    ${keywords ? `<meta name="keywords" content="${escapeHtml(keywords)}" />` : ""}
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" hreflang="ar" href="${arUrl}" />
    <link rel="alternate" hreflang="en" href="${enUrl}" />
    <link rel="alternate" hreflang="x-default" href="${arUrl}" />
    <link rel="alternate" type="application/rss+xml" title="${BRAND_NAME_AR} — المدونة" href="${SITE_URL}/rss.xml" />
    <link rel="alternate" type="application/rss+xml" title="${BRAND_NAME_EN} — Production Journal" href="${SITE_URL}/rss-en.xml" />
    <meta property="og:type" content="${isLanding ? "website" : "article"}" />
    <meta property="og:site_name" content="${escapeHtml(isEn ? BRAND_NAME_EN : BRAND_NAME_AR)}" />
    <meta property="og:locale" content="${isEn ? "en_US" : "ar_EG"}" />
    <meta property="og:locale:alternate" content="${isEn ? "ar_EG" : "en_US"}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(metaDesc)}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:image" content="${heroImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(metaDesc)}" />
    <meta name="twitter:image" content="${heroImage}" />
    <link rel="icon" type="image/png" sizes="32x32" href="/assets/brand/favicon-32.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" media="print" onload="this.media=&#39;all&#39;" data-font-async />
    <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" /></noscript>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
    <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [orgSchema, ...schemaGraph] })}</script>
    <style>${renderSharedCss()}</style>
  </head>
  <body>
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <header class="site-header">
      <div class="container header-inner">
        <a href="${isEn ? "/en/" : "/"}" class="brand-link">
          <img src="/assets/brand/logo-mark-160.webp" alt="${brandTitle}" class="brand-mark" width="160" height="105" />
          <span><span class="brand-title">${brandTitle}</span><span class="brand-sub">${brandSub}</span></span>
        </a>
        <nav class="primary-nav">
          <a href="${isEn ? "/en/" : "/"}" class="nav-link">${isEn ? "Home" : "الرئيسية"}</a>
          <a href="${isEn ? "/en/about.html" : "/about.html"}" class="nav-link">${isEn ? "About" : "من نحن"}</a>
          <a href="${isEn ? "/en/services.html" : "/services.html"}" class="nav-link">${isEn ? "Services" : "خدماتنا"}</a>
          <a href="${isEn ? "/en/work.html" : "/work.html"}" class="nav-link">${isEn ? "Our Work" : "سابقة أعمالنا"}</a>
          <a href="${isEn ? "/en/blog.html" : "/blog.html"}" class="nav-link${isLanding ? "" : " is-active"}">${isEn ? "Blog" : "المدونة"}</a>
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
        <div class="hero-grid">
          <div>
            <nav class="breadcrumbs">
              <a href="${isEn ? "/en/" : "/"}">${isEn ? "Home" : "الرئيسية"}</a>
              <span>/</span>
              <a href="${breadcrumbSectionHref}">${breadcrumbSectionLabel}</a>
              <span>/</span>
              <span>${escapeHtml(title)}</span>
            </nav>
            <span class="badge"><i class="fas fa-film"></i> ${escapeHtml(badgeText)}</span>
            <h1 class="hero-title">${escapeHtml(title)}</h1>
            ${leadText ? `<p class="hero-lead">${escapeHtml(leadText)}</p>` : ""}
            <div class="hero-meta">
              <span><i class="fas fa-user-tie"></i> <a href="${isEn ? "/en/about.html#director" : "/about.html#director"}" style="color:inherit;text-decoration:none;">${isEn ? "By Fares Raslan · Creative Director" : "إعداد ومراجعة: فارس رسلان"}</a></span>
              ${updatedAt ? `<span><i class="fas fa-calendar-check"></i> ${isEn ? `Updated ${escapeHtml(updatedAt)}` : `تحديث ${escapeHtml(updatedAt)}`}</span>` : ""}
              <span><i class="fas fa-shield-alt"></i> ${isEn ? "4K Cinema Standards" : "معايير إنتاج 4K"}</span>
              <span><i class="fas fa-bolt"></i> ${isEn ? "Fast Turnaround" : "تنفيذ سريع ومضمون"}</span>
            </div>
            <div class="hero-actions">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp"><i class="fab fa-whatsapp"></i> ${isEn ? "Instant WhatsApp Consultation" : "استشارة فورية عبر واتساب"}</a>
              <a href="${isEn ? `/en/contact.html?service=${svcInfo.contactService}` : `/contact.html?service=${svcInfo.contactService}`}" class="btn-prism"><i class="fas fa-calendar-check"></i> ${isEn ? "Request Custom Offer" : "اطلب عرض إنتاج مخصص"}</a>
            </div>
          </div>
          <div>
            <div class="pro-svg-hero">
              <i class="${heroVisual.icon} pro-svg-icon-huge"></i>
              <div class="pro-svg-badge" style="${isEn ? "left:18px;right:auto;" : "right:18px;left:auto;"}">
                <i class="fas fa-check-circle"></i> <span>${heroVisual.badge}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <main class="article-shell">
      <div class="container">
        <article class="article-card">
          ${siloBoxHtml}
          ${topValueBarHtml}
          ${tocHtml}
          <div class="article-content">
            ${polishedBody}
          </div>
          ${clusterBoxHtml}
          ${authorBoxHtml}
          ${faqHtml}
        </article>
      </div>
    </main>

    <section class="cta-banner">
      <div class="container">
        <h2>${isEn ? "Ready to Produce Your Next Commercial Hit?" : "جاهز لإنتاج إعلان سينمائي أو حملة ريلز تحقق أعلى عائد؟"}</h2>
        <p>${isEn ? "Talk directly with RASLAN MEDIA's production team for custom packages, studio dates, and script direction." : "تواصل الآن مع فريق رسلان ميديا للحصول على خطة تصوير وميزانية واضحة وتنفيذ سينمائي متكامل."}</p>
        <div class="hero-actions">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp"><i class="fab fa-whatsapp"></i> ${isEn ? "Start WhatsApp Chat" : "تحدث معنا عبر واتساب"}</a>
          <a href="${isEn ? "/en/contact.html" : "/contact.html"}" class="btn-prism"><i class="fas fa-film"></i> ${isEn ? "Book Production Call" : "احجز جلسة التخطيط الإبداعي"}</a>
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <img src="/assets/brand/logo-full-light.webp" alt="${brandTitle}" width="900" height="525" loading="lazy" decoding="async" style="max-width:190px;height:auto;margin-bottom:14px;" />
            <p style="font-size:0.9rem;color:#cbd5e1;">${isEn ? "RASLAN MEDIA — Cinema & commercial media production studio in Egypt & GCC." : "رسلان ميديا — استوديو إنتاج سينمائي متخصص في الإعلانات التجارية 4K، المونتاج، التصوير التجاري، وإنتاج الفيديو بالذكاء الاصطناعي."}</p>
            <div class="footer__social">
              <a href="https://www.instagram.com/raslan_media_production" target="_blank" rel="noopener noreferrer" class="footer__social-link" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
              <a href="https://www.facebook.com/raslanmedia/" target="_blank" rel="noopener noreferrer" class="footer__social-link" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
              <a href="https://x.com/Raslan_media" target="_blank" rel="noopener noreferrer" class="footer__social-link" aria-label="X"><i class="fab fa-x-twitter"></i></a>
              <a href="https://www.pinterest.com/mediaraslan/" target="_blank" rel="noopener noreferrer" class="footer__social-link" aria-label="Pinterest"><i class="fab fa-pinterest-p"></i></a>
            </div>
          </div>
          <div>
            <h3 class="footer-heading">${isEn ? "Pages" : "صفحات الموقع"}</h3>
            <ul class="footer-links">
              <li><a href="${isEn ? "/en/" : "/"}">${isEn ? "Home" : "الرئيسية"}</a></li>
              <li><a href="${isEn ? "/en/about.html" : "/about.html"}">${isEn ? "About Us" : "من نحن"}</a></li>
              <li><a href="${isEn ? "/en/services.html" : "/services.html"}">${isEn ? "Services" : "خدماتنا"}</a></li>
              <li><a href="${isEn ? "/en/work.html" : "/work.html"}">${isEn ? "Our Work" : "سابقة أعمالنا"}</a></li>
              <li><a href="${isEn ? "/en/blog.html" : "/blog.html"}">${isEn ? "Blog" : "المدونة"}</a></li>
              <li><a href="${isEn ? "/en/contact.html" : "/contact.html"}">${isEn ? "Contact Us" : "تواصل معنا"}</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-heading">${isEn ? "Official Channels" : "القنوات الرسمية"}</h3>
            <ul class="footer-links">
              <li><a href="https://wa.me/${WHATSAPP_DIGITS}" target="_blank" rel="noopener noreferrer">${isEn ? "WhatsApp" : "واتساب"}: <bdi dir="ltr" style="direction:ltr;unicode-bidi:embed;">${WHATSAPP_DISPLAY}</bdi></a></li>
              <li><a href="mailto:${CONTACT_EMAIL}"><bdi dir="ltr">${CONTACT_EMAIL}</bdi></a></li>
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
    <div class="whatsapp-float">
      <a href="${waUrl}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
    </div>
    <script>
      (function(){
        try{
          var p=window.location.pathname;
          var key="rm_t_"+p;
          if(sessionStorage.getItem(key))return;
          sessionStorage.setItem(key,"1");
          var s=new URLSearchParams(window.location.search).get("utm_source")||"";
          var c=s+" "+(document.referrer||"");
          var ai=/chatgpt|openai/i.test(c)?"chatgpt":/perplexity/i.test(c)?"perplexity":/gemini|bard/i.test(c)?"gemini":/claude/i.test(c)?"claude":/copilot/i.test(c)?"copilot":"";
          fetch("/api/track",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json"},body:JSON.stringify({path:p,type:${JSON.stringify(isLanding ? "landing" : "article")},isEn:${isEn ? "true" : "false"},aiEngine:ai})}).catch(function(){});
        }catch(e){}
      })();
    </script>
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
        image: article.image || `${SITE_URL}/assets/stills/still-camera.webp`,
        datePublished: article.published_at || article.date,
        dateModified: article.updated_at || article.published_at || article.date,
        inLanguage: isEn ? "en" : "ar",
        mainEntityOfPage: canonicalUrl,
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#director`,
          name: isEn ? "Fares Raslan" : "فارس رسلان",
          jobTitle: isEn ? "Creative Director & Executive Producer" : "المدير الإبداعي والمنتج التنفيذي",
          url: `${SITE_URL}${isEn ? "/en/about.html" : "/about.html"}`,
          worksFor: { "@id": `${SITE_URL}/#organization` },
          sameAs: SOCIAL_LINKS
        },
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

    let clusterBoxHtml = "";
    if (!content.includes("auto-related-links")) {
      const { pillars, cityHubs, siblings } = findClusterContext(article, siteData.blog || [], isEn);
      const linksList = [
        ...pillars.map(p => `<li><a href='${isEn ? p.enUrl : p.arUrl}' style='color:#0057e7;font-weight:700;text-decoration:none;'>🎬 ${escapeHtml(isEn ? p.enTitle : p.arTitle)}</a></li>`),
        ...siblings.slice(0, 2).map(s => `<li><a href='${isEn ? `/en/pages/blog/${s.slug}` : `/pages/blog/${s.slug}`}' style='color:#0057e7;font-weight:600;text-decoration:none;'>📄 ${escapeHtml(isEn ? s.title_en : s.title)}</a></li>`),
        ...cityHubs.slice(0, 2).map(c => `<li><a href='${isEn ? c.enUrl : c.arUrl}' style='color:#059669;font-weight:700;text-decoration:none;'>📍 ${escapeHtml(isEn ? c.enTitle : c.arTitle)}</a></li>`)
      ].slice(0, 5);
      if (linksList.length) {
        clusterBoxHtml = `<div class="auto-related-links card" style="padding:22px;background:#f8fafc;border-${isEn ? "left" : "right"}:4px solid #0066ff;border-radius:14px;margin:28px 0;">
          <h3 style="color:#0b1226;font-size:1.1rem;margin-bottom:12px;"><i class="fas fa-film" style="color:#0066ff;margin-${isEn ? "right" : "left"}:8px;"></i> ${isEn ? "Related Production Guides &amp; City Hubs" : "أدلة وتغطية مدن مرتبطة في رسلان ميديا"}</h3>
          <ul style="margin:0;padding-${isEn ? "left" : "right"}:20px;line-height:2.1;">${linksList.join("")}</ul>
        </div>`;
      }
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
      breadcrumbSectionHref: isEn ? "/en/blog.html" : "/blog.html",
      clusterBoxHtml,
      updatedAt: (article.updated_at || article.published_at || article.date || "").split("T")[0]
    });

    return new Response(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300, s-maxage=3600" }
    });
  } catch (err) {
    return new Response("Internal Error", { status: 500 });
  }
}
