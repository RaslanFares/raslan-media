#!/usr/bin/env node
/**
 * Generates all 16 standalone semantic HTML article pages:
 * - 8 Arabic primary guides under pages/blog/<slug>.html
 * - 8 English dedicated LTR guides under en/pages/blog/<slug>.html
 * Also updates public/sitemap.xml with bidirectional hreflang links across all 28 URLs.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const AR_OUT_DIR = path.join(ROOT_DIR, 'pages', 'blog');
const EN_OUT_DIR = path.join(ROOT_DIR, 'en', 'pages', 'blog');
const SITEMAP_PATH = path.join(ROOT_DIR, 'public', 'sitemap.xml');

const CHROME_COPY = {
  en: {
    brandName: 'RASLAN MEDIA',
    brandTagline: 'CINEMA PRODUCTION',
    homeAria: 'RASLAN MEDIA Home',
    emblemAlt: 'RASLAN MEDIA emblem',
    logoAlt: 'RASLAN MEDIA — Cinema Production',
    skipToArticle: 'Skip to Article',
    navHome: 'Home',
    navAbout: 'About',
    navServices: 'Services',
    navWork: 'Our Work',
    navBlog: 'Blog',
    navContact: 'Contact',
    letsTalk: "Let's Talk",
    langToggleLabel: 'عربي',
    langToggleHrefLang: 'ar',
    langToggleAria: 'النسخة العربية',
    menuOpenAria: 'Open navigation menu',
    menuCloseAria: 'Close navigation menu',
    navPrimaryAria: 'Primary Navigation',
    navMobileAria: 'Mobile Navigation',
    breadcrumbAria: 'Breadcrumb',
    waCta: 'Instant WhatsApp Consultation',
    offerCta: 'Request Custom Offer',
    allServices: 'All 8 Services',
    getBrief: 'Get Custom Production Brief',
    watchOurWork: 'Watch Our Work',
    openExample: 'Open Showcase Example',
    planSimilar: 'Plan a Similar Project',
    faqHeading: '6. Frequently Asked Questions',
    finalCtaHeading: 'Ready to Launch Your Production With RASLAN MEDIA?',
    finalCtaSub: 'Speak directly with our production team on WhatsApp or prepare a structured project brief now.',
    tocHeading: 'Quick Table of Contents',
    tocSummary: 'Direct Summary',
    tocFeatures: '1. Service Advantages',
    tocWorkflow: '2. Execution Workflow',
    tocTiers: '3. Scope Comparison',
    tocShowcase: '4. Real Showcase',
    tocStandards: '5. Quality Standards',
    tocFaq: '6. Frequently Asked Questions',
    startService: 'Start This Service',
    watchPortfolio: 'Watch Portfolio',
    relatedHeading: 'RELATED SERVICE GUIDES',
    readGuide: 'Read Full Guide',
    footerAbout:
      'RASLAN MEDIA — Cinema Production studio crafting 4K commercials, cinematic productions, post-production grading, AI video, and integrated brand campaigns.',
    footerColPages: 'Studio Pages',
    footerColServices: 'Services & Guides',
    footerColContact: 'Direct Channels',
    sitemapLabel: 'XML Sitemap',
    waChannel: 'WhatsApp: +20 112 330 0266',
    ytChannel: 'YouTube: @raslans_marketing',
    flagshipChannel: 'Flagship 4K Reel: Capital Link',
    footerRights: '© 2026 RASLAN MEDIA — Cinema Production. All visual productions & studio branding reserved.',
    backToBlog: 'Back to All 8 Guides',
    serviceNames: [
      { slug: 'cinematic-production', label: 'Cinematic Production' },
      { slug: 'commercial-video-production', label: 'Commercial Video Production' },
      { slug: 'professional-video-editing', label: 'Professional Video Editing' },
      { slug: 'ai-video-production', label: 'AI Video Production' },
      { slug: 'commercial-photography', label: 'Commercial Photography' },
      { slug: 'social-media-content-production', label: 'Social Media Content Production' },
      { slug: 'creative-direction', label: 'Creative Direction' },
      { slug: 'brand-campaign-production', label: 'Brand Campaign Production' }
    ]
  },
  ar: {
    brandName: 'رسلان ميديا',
    brandTagline: 'للإنتاج السينمائي',
    homeAria: 'رسلان ميديا الرئيسية',
    emblemAlt: 'شعار رسلان ميديا',
    logoAlt: 'رسلان ميديا — للإنتاج السينمائي',
    skipToArticle: 'الانتقال إلى المقال',
    navHome: 'الرئيسية',
    navAbout: 'من نحن',
    navServices: 'خدماتنا',
    navWork: 'سابقة أعمالنا',
    navBlog: 'المدونة',
    navContact: 'تواصل معنا',
    letsTalk: 'لنتحدث',
    langToggleLabel: 'EN',
    langToggleHrefLang: 'en',
    langToggleAria: 'Switch to English',
    menuOpenAria: 'فتح قائمة التنقل',
    menuCloseAria: 'إغلاق قائمة التنقل',
    navPrimaryAria: 'التنقل الرئيسي',
    navMobileAria: 'قائمة الهاتف',
    breadcrumbAria: 'مسار التنقل',
    waCta: 'استشارة فورية عبر واتساب',
    offerCta: 'اطلب عرض مخصص',
    allServices: 'جميع الخدمات',
    getBrief: 'اطلب عرضاً مخصصاً الآن',
    watchOurWork: 'شاهد سابقة أعمالنا',
    openExample: 'شاهد التطبيق الفعلي',
    planSimilar: 'خطط لمشروع مشابه',
    faqHeading: '٦. الأسئلة الشائعة',
    finalCtaHeading: 'جاهز لبدء إنتاج مشروعك مع رسلان ميديا؟',
    finalCtaSub: 'تحدث مباشرة مع فريق رسلان ميديا عبر واتساب أو أرسل ملخص مشروعك الآن للحصول على خطة تنفيذ مخصصة.',
    tocHeading: 'فهرس المحتوى السريع',
    tocSummary: 'الخلاصة المباشرة',
    tocFeatures: '١. مميزات الخدمة',
    tocWorkflow: '٢. خطوات التنفيذ',
    tocTiers: '٣. مقارنة النطاقات',
    tocShowcase: '٤. التطبيق العملي',
    tocStandards: '٥. ضمانات الجودة',
    tocFaq: '٦. الأسئلة الشائعة',
    startService: 'ابدأ هذه الخدمة الآن',
    watchPortfolio: 'شاهد سابقة الأعمال',
    relatedHeading: 'مقالات خدمات ذات صلة',
    readGuide: 'اقرأ المقال الكامل',
    footerAbout:
      'رسلان ميديا — استوديو إنتاج سينمائي متخصص في الإعلانات التجارية 4K، الإنتاج السينمائي، المونتاج وتصحيح الألوان، الفيديو بالذكاء الاصطناعي، والتصوير التجاري.',
    footerColPages: 'صفحات الموقع',
    footerColServices: 'الخدمات والمقالات',
    footerColContact: 'التواصل والقنوات الرسمية',
    sitemapLabel: 'خريطة الموقع XML',
    waChannel: 'واتساب: +20 112 330 0266',
    ytChannel: 'يوتيوب: @raslans_marketing',
    flagshipChannel: 'العمل الرئيسي 4K: Capital Link',
    footerRights: '© 2026 رسلان ميديا — للإنتاج السينمائي. جميع الحقوق محفوظة.',
    backToBlog: 'العودة إلى المدونة',
    serviceNames: [
      { slug: 'cinematic-production', label: 'الإنتاج السينمائي' },
      { slug: 'commercial-video-production', label: 'إنتاج الفيديو الإعلاني' },
      { slug: 'professional-video-editing', label: 'المونتاج الاحترافي' },
      { slug: 'ai-video-production', label: 'إنتاج الفيديو بالذكاء الاصطناعي' },
      { slug: 'commercial-photography', label: 'التصوير التجاري' },
      { slug: 'social-media-content-production', label: 'محتوى منصات التواصل' },
      { slug: 'creative-direction', label: 'التوجيه الإبداعي' },
      { slug: 'brand-campaign-production', label: 'إنتاج الحملات المتكاملة' }
    ]
  }
};

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildArticleHtml(article, allArticles, lang) {
  const c = CHROME_COPY[lang];
  const isAr = lang === 'ar';
  const dir = isAr ? 'rtl' : 'ltr';
  const prefix = isAr ? '' : '/en';
  const route = (p) => (p === '/' ? (isAr ? '/' : '/en/') : `${prefix}${p}`);

  const arUrl = `https://raslanmedia.raslans.net/pages/blog/${article.slug}.html`;
  const enUrl = `https://raslanmedia.raslans.net/en/pages/blog/${article.slug}.html`;
  const canonicalUrl = isAr ? arUrl : enUrl;
  const altSwitchHref = isAr ? `/en/pages/blog/${article.slug}.html` : `/pages/blog/${article.slug}.html`;

  const waHref = `https://wa.me/201123300266?text=${encodeURIComponent(article.whatsappMessage[lang])}`;
  const showcaseHref = article.showcaseWorkUrl.startsWith('/') ? `${prefix}${article.showcaseWorkUrl}` : article.showcaseWorkUrl;
  const siteTitleSuffix = isAr ? 'رسلان ميديا للإنتاج السينمائي' : 'RASLAN MEDIA';

  const featuresHtml = article.features
    .map(
      (f, idx) => `
                <div class="article-feature-card">
                  <h3 data-feat-title="${idx}">${escapeHtml(f.title[lang])}</h3>
                  <p data-feat-detail="${idx}">${escapeHtml(f.detail[lang])}</p>
                </div>`
    )
    .join('');

  const stepsHtml = article.workflowSteps
    .map(
      (s, idx) => `
                <div class="article-step">
                  <div class="article-step__num">0${idx + 1}</div>
                  <div>
                    <h3 data-step-title="${idx}">${escapeHtml(s.title[lang])}</h3>
                    <p data-step-detail="${idx}">${escapeHtml(s.detail[lang])}</p>
                  </div>
                </div>`
    )
    .join('');

  const headerCells = article.tiersColumns[lang]
    .map((col, idx) => `<th scope="col" data-col="${idx}">${escapeHtml(col)}</th>`)
    .join('');

  const bodyRows = article.tiersRows
    .map(
      (row, rIdx) => `
                    <tr>
                      ${row[lang]
                        .map((cell, cIdx) => `<td data-cell="${rIdx}-${cIdx}">${escapeHtml(cell)}</td>`)
                        .join('')}
                    </tr>`
    )
    .join('');

  const guaranteesHtml = article.guarantees[lang]
    .map((g, idx) => `<li data-guarantee="${idx}">${escapeHtml(g)}</li>`)
    .join('');

  const faqsHtml = article.faqs
    .map(
      (faq, idx) => `
                <details class="faq-item"${idx === 0 ? ' open' : ''}>
                  <summary data-faq-q="${idx}">${escapeHtml(faq.q[lang])}</summary>
                  <p data-faq-a="${idx}">${escapeHtml(faq.a[lang])}</p>
                </details>`
    )
    .join('');

  const relatedHtml = article.relatedSlugs
    .map((slug) => {
      const rel = allArticles.find((a) => a.slug === slug);
      if (!rel) return '';
      return `
              <a href="${route(`/pages/blog/${rel.slug}.html`)}" class="blog-card no-underline">
                <div class="blog-card__thumb">
                  <img src="${rel.heroImage}" alt="${escapeHtml(rel.title[lang])}" loading="lazy" />
                </div>
                <div class="blog-card__body">
                  <div class="blog-card__meta">
                    <span data-rel-badge="${rel.slug}">${escapeHtml(rel.badge[lang])}</span>
                  </div>
                  <h3 class="blog-card__title" data-rel-title="${rel.slug}">${escapeHtml(rel.title[lang])}</h3>
                  <span class="gateway-card__cta" data-i18n="blogSection.readGuide">${escapeHtml(c.readGuide)}</span>
                </div>
              </a>`;
    })
    .join('');

  const serviceFooterLinks = c.serviceNames
    .map((s) => `<li><a href="${route(`/pages/blog/${s.slug}.html`)}">${escapeHtml(s.label)}</a></li>`)
    .join('\n              ');

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: article.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q[lang],
      acceptedAnswer: { '@type': 'Answer', text: f.a[lang] }
    }))
  };

  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script>
      try {
        if (!sessionStorage.getItem('raslan_intro_done')) {
          document.documentElement.classList.add('intro-pending');
        }
      } catch {}
    </script>
    <title>${escapeHtml(article.title[lang])} | ${siteTitleSuffix}</title>
    <meta name="description" content="${escapeHtml(article.lead[lang])}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" hreflang="ar" href="${arUrl}" />
    <link rel="alternate" hreflang="en" href="${enUrl}" />
    <link rel="alternate" hreflang="x-default" href="${arUrl}" />
    <meta property="og:type" content="article" />
    <meta property="og:locale" content="${isAr ? 'ar_EG' : 'en_US'}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${escapeHtml(article.title[lang])}" />
    <meta property="og:description" content="${escapeHtml(article.lead[lang])}" />
    <meta property="og:image" content="https://raslanmedia.raslans.net${article.heroImage}" />
    <link rel="icon" type="image/png" sizes="32x32" href="/assets/brand/favicon-32.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/assets/brand/apple-touch-icon.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Cairo:wght@600;700;800&family=Cormorant+Garamond:ital,wght@1,600;1,700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  </head>
  <body data-page="blog-article" data-article-slug="${article.slug}">
    <a class="skip-link" href="#article-main">${escapeHtml(c.skipToArticle)}</a>

    <header id="site-header" class="site-header is-scrolled">
      <div class="container header-inner">
        <a href="${route('/')}" class="brand-link" aria-label="${escapeHtml(c.homeAria)}">
          <img src="/assets/brand/logo-mark.webp" alt="${escapeHtml(c.emblemAlt)}" class="brand-mark" width="512" height="337" />
          <span class="brand-wordmark">
            <span class="brand-title" data-i18n="brand.name">${escapeHtml(c.brandName)}</span>
            <span class="brand-sub" data-i18n="brand.tagline">${escapeHtml(c.brandTagline)}</span>
          </span>
        </a>
        <nav class="primary-nav" aria-label="${escapeHtml(c.navPrimaryAria)}">
          <a href="${route('/')}" class="nav-link" data-nav="home" data-i18n="nav.home">${escapeHtml(c.navHome)}</a>
          <a href="${route('/about.html')}" class="nav-link" data-nav="about" data-i18n="nav.about">${escapeHtml(c.navAbout)}</a>
          <a href="${route('/services.html')}" class="nav-link" data-nav="services" data-i18n="nav.services">${escapeHtml(c.navServices)}</a>
          <a href="${route('/work.html')}" class="nav-link" data-nav="work" data-i18n="nav.work">${escapeHtml(c.navWork)}</a>
          <a href="${route('/blog.html')}" class="nav-link is-active" data-nav="blog" data-i18n="nav.blog">${escapeHtml(c.navBlog)}</a>
          <a href="${route('/contact.html')}" class="nav-link" data-nav="contact" data-i18n="nav.contact">${escapeHtml(c.navContact)}</a>
        </nav>
        <div class="header-actions">
          <a id="lang-toggle" href="${altSwitchHref}" hreflang="${c.langToggleHrefLang}" lang="${c.langToggleHrefLang}" class="lang-switcher" aria-label="${escapeHtml(c.langToggleAria)}">
            <span>${escapeHtml(c.langToggleLabel)}</span>
          </a>
          <a href="${route('/contact.html')}?service=${encodeURIComponent(article.slug)}" class="btn-prism header-cta">
            <span data-i18n="nav.letsTalk">${escapeHtml(c.letsTalk)}</span>
          </a>
          <button id="menu-toggle" type="button" class="menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="${escapeHtml(c.menuOpenAria)}">
            <span class="menu-bars" aria-hidden="true"><span></span><span></span><span></span></span>
          </button>
        </div>
      </div>
    </header>

    <aside id="mobile-drawer" class="mobile-drawer" aria-hidden="true">
      <button id="menu-close" type="button" class="mobile-drawer-close" aria-label="${escapeHtml(c.menuCloseAria)}">&times;</button>
      <nav class="mobile-nav-list" aria-label="${escapeHtml(c.navMobileAria)}">
        <a href="${route('/')}" class="mobile-nav-link" data-i18n="nav.home">${escapeHtml(c.navHome)}</a>
        <a href="${route('/about.html')}" class="mobile-nav-link" data-i18n="nav.about">${escapeHtml(c.navAbout)}</a>
        <a href="${route('/services.html')}" class="mobile-nav-link" data-i18n="nav.services">${escapeHtml(c.navServices)}</a>
        <a href="${route('/work.html')}" class="mobile-nav-link" data-i18n="nav.work">${escapeHtml(c.navWork)}</a>
        <a href="${route('/blog.html')}" class="mobile-nav-link" data-i18n="nav.blog">${escapeHtml(c.navBlog)}</a>
        <a href="${route('/contact.html')}" class="mobile-nav-link" data-i18n="nav.contact">${escapeHtml(c.navContact)}</a>
      </nav>
      <div class="mobile-drawer-footer">
        <a id="mobile-lang-toggle" href="${altSwitchHref}" hreflang="${c.langToggleHrefLang}" lang="${c.langToggleHrefLang}" class="lang-switcher" aria-label="${escapeHtml(c.langToggleAria)}"><span>${escapeHtml(c.langToggleLabel)}</span></a>
        <a href="${route('/contact.html')}" class="btn-prism mobile-drawer-cta"><span data-i18n="nav.letsTalk">${escapeHtml(c.letsTalk)}</span></a>
      </div>
    </aside>

    <main id="article-main">
      <section class="page-hero">
        <div class="page-hero__bg" aria-hidden="true">
          <img src="${article.heroImage}" alt="" />
        </div>
        <div class="container page-hero__inner">
          <nav class="breadcrumbs" aria-label="${escapeHtml(c.breadcrumbAria)}">
            <a href="${route('/')}" data-i18n="nav.home">${escapeHtml(c.navHome)}</a>
            <span aria-hidden="true">/</span>
            <a href="${route('/blog.html')}" data-i18n="nav.blog">${escapeHtml(c.navBlog)}</a>
            <span aria-hidden="true">/</span>
            <span data-art="badge">${escapeHtml(article.badge[lang])}</span>
          </nav>
          <p class="section-eyebrow">
            <span data-art="badge">${escapeHtml(article.badge[lang])}</span> &middot;
            <span data-art="read-time">${escapeHtml(article.readTime[lang])}</span>
          </p>
          <h1 class="section-title" data-art="title">${escapeHtml(article.title[lang])}</h1>
          <p class="section-lead" data-art="lead">${escapeHtml(article.lead[lang])}</p>
          <div class="page-hero__actions">
            <a
              href="${waHref}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-whatsapp"
              data-art-wa
              data-i18n="servicesSection.whatsappBtn"
            >
              ${escapeHtml(c.waCta)}
            </a>
            <a
              href="${route('/contact.html')}?service=${encodeURIComponent(article.slug)}"
              class="btn-prism"
              data-i18n="servicesSection.exploreAction"
            >
              ${escapeHtml(c.offerCta)}
            </a>
            <a href="${route('/services.html')}" class="btn-ghost">
              ${escapeHtml(c.allServices)}
            </a>
          </div>
        </div>
      </section>

      <section class="studio-section">
        <div class="container article-layout">
          <article class="article-main">
            <section id="direct-answer" class="article-direct-answer">
              <h2 data-art="direct-title">${escapeHtml(article.directAnswerTitle[lang])}</h2>
              <p data-art="direct-body">${escapeHtml(article.directAnswer[lang])}</p>
              <div class="btn-row">
                <a
                  href="${waHref}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-whatsapp"
                  data-art-wa
                  data-i18n="servicesSection.whatsappBtn"
                >
                  ${escapeHtml(c.waCta)}
                </a>
                <a
                  href="${route('/contact.html')}?service=${encodeURIComponent(article.slug)}"
                  class="btn-ghost"
                >
                  ${escapeHtml(c.getBrief)}
                </a>
              </div>
            </section>

            <section id="section-1" class="article-block">
              <h2 data-art="features-title">${escapeHtml(article.featuresTitle[lang])}</h2>
              <div class="article-features-grid">${featuresHtml}
              </div>
            </section>

            <section id="section-2" class="article-block">
              <h2 data-art="workflow-title">${escapeHtml(article.workflowTitle[lang])}</h2>
              <div class="article-steps">${stepsHtml}
              </div>
            </section>

            <aside class="article-cta-banner">
              <div>
                <h3 data-art="mid-title">${escapeHtml(article.midBannerTitle[lang])}</h3>
                <p data-art="mid-sub">${escapeHtml(article.midBannerSub[lang])}</p>
              </div>
              <div class="btn-row">
                <a
                  href="${waHref}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-whatsapp"
                  data-art-wa
                  data-i18n="servicesSection.whatsappBtn"
                >
                  ${escapeHtml(c.waCta)}
                </a>
                <a href="${route('/work.html')}" class="btn-prism">
                  ${escapeHtml(c.watchOurWork)}
                </a>
              </div>
            </aside>

            <section id="section-3" class="article-block">
              <h2 data-art="tiers-title">${escapeHtml(article.tiersTitle[lang])}</h2>
              <div class="table-scroll">
                <table class="scope-table">
                  <thead>
                    <tr>${headerCells}</tr>
                  </thead>
                  <tbody>${bodyRows}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="section-4" class="article-block">
              <h2 data-art="showcase-title">${escapeHtml(article.showcaseTitle[lang])}</h2>
              <p data-art="showcase-body">${escapeHtml(article.showcaseBody[lang])}</p>
              <div class="btn-row btn-row--spaced">
                <a href="${showcaseHref}" class="btn-prism">
                  ${escapeHtml(c.openExample)}
                </a>
                <a
                  href="${route('/contact.html')}?service=${encodeURIComponent(article.slug)}"
                  class="btn-ghost"
                >
                  ${escapeHtml(c.planSimilar)}
                </a>
              </div>
            </section>

            <section id="section-5" class="article-block">
              <h2 data-art="guarantees-title">${escapeHtml(article.guaranteesTitle[lang])}</h2>
              <ul class="guarantees-list">${guaranteesHtml}</ul>
            </section>

            <section id="faq" class="article-block">
              <h2>${escapeHtml(c.faqHeading)}</h2>
              <div class="faq-list">${faqsHtml}
              </div>
            </section>

            <aside class="article-cta-banner">
              <div>
                <h3>${escapeHtml(c.finalCtaHeading)}</h3>
                <p>${escapeHtml(c.finalCtaSub)}</p>
              </div>
              <div class="btn-row">
                <a
                  href="${waHref}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-whatsapp"
                  data-art-wa
                  data-i18n="servicesSection.whatsappBtn"
                >
                  ${escapeHtml(c.waCta)}
                </a>
                <a
                  href="${route('/contact.html')}?service=${encodeURIComponent(article.slug)}"
                  class="btn-prism"
                  data-i18n="servicesSection.exploreAction"
                >
                  ${escapeHtml(c.offerCta)}
                </a>
              </div>
            </aside>
          </article>

          <aside class="article-sidebar">
            <div class="sidebar-card">
              <h3>${escapeHtml(c.tocHeading)}</h3>
              <ul class="toc-list">
                <li><a href="#direct-answer">${escapeHtml(c.tocSummary)}</a></li>
                <li><a href="#section-1">${escapeHtml(c.tocFeatures)}</a></li>
                <li><a href="#section-2">${escapeHtml(c.tocWorkflow)}</a></li>
                <li><a href="#section-3">${escapeHtml(c.tocTiers)}</a></li>
                <li><a href="#section-4">${escapeHtml(c.tocShowcase)}</a></li>
                <li><a href="#section-5">${escapeHtml(c.tocStandards)}</a></li>
                <li><a href="#faq">${escapeHtml(c.tocFaq)}</a></li>
              </ul>
            </div>

            <div class="sidebar-card">
              <h3>${escapeHtml(c.startService)}</h3>
              <div class="sidebar-cta-stack">
                <a
                  href="${waHref}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-whatsapp"
                  data-art-wa
                  data-i18n="servicesSection.whatsappBtn"
                >
                  ${escapeHtml(c.waCta)}
                </a>
                <a
                  href="${route('/contact.html')}?service=${encodeURIComponent(article.slug)}"
                  class="btn-prism"
                  data-i18n="servicesSection.exploreAction"
                >
                  ${escapeHtml(c.offerCta)}
                </a>
                <a href="${route('/work.html')}" class="btn-ghost">
                  ${escapeHtml(c.watchPortfolio)}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div class="cinema-divider" aria-hidden="true"></div>

      <section class="studio-section studio-section--navy">
        <div class="container">
          <p class="section-eyebrow">${escapeHtml(c.relatedHeading)}</p>
          <div class="blog-grid">${relatedHtml}
          </div>
        </div>
      </section>
    </main>

    <!-- COMPREHENSIVE SEO STUDIO FOOTER -->
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <img src="/assets/brand/logo-full-light.webp" alt="${escapeHtml(c.logoAlt)}" class="footer-logo-full" loading="lazy" />
            <p class="footer-about" data-i18n="footer.about">
              ${escapeHtml(c.footerAbout)}
            </p>
          </div>
          <div>
            <h3 class="footer-heading" data-i18n="footer.colPages">${escapeHtml(c.footerColPages)}</h3>
            <ul class="footer-links">
              <li><a href="${route('/')}" data-i18n="nav.home">${escapeHtml(c.navHome)}</a></li>
              <li><a href="${route('/about.html')}" data-i18n="nav.about">${escapeHtml(c.navAbout)}</a></li>
              <li><a href="${route('/services.html')}" data-i18n="nav.services">${escapeHtml(c.navServices)}</a></li>
              <li><a href="${route('/work.html')}" data-i18n="nav.work">${escapeHtml(c.navWork)}</a></li>
              <li><a href="${route('/blog.html')}" data-i18n="nav.blog">${escapeHtml(c.navBlog)}</a></li>
              <li><a href="${route('/contact.html')}" data-i18n="nav.contact">${escapeHtml(c.navContact)}</a></li>
              <li><a href="/sitemap.xml">${escapeHtml(c.sitemapLabel)}</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-heading" data-i18n="footer.colServices">${escapeHtml(c.footerColServices)}</h3>
            <ul class="footer-links">
              ${serviceFooterLinks}
            </ul>
          </div>
          <div>
            <h3 class="footer-heading" data-i18n="footer.colContact">${escapeHtml(c.footerColContact)}</h3>
            <ul class="footer-links">
              <li><a href="https://wa.me/201123300266" target="_blank" rel="noopener noreferrer">${escapeHtml(c.waChannel)}</a></li>
              <li><a href="mailto:raslan_media@raslans.net">raslan_media@raslans.net</a></li>
              <li><a href="https://www.youtube.com/@raslans_marketing" target="_blank" rel="noopener noreferrer">${escapeHtml(c.ytChannel)}</a></li>
              <li><a href="${route('/work.html#flagship')}">${escapeHtml(c.flagshipChannel)}</a></li>
              <li><a href="https://raslanmedia.raslans.net/">raslanmedia.raslans.net</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p class="footer-copy" data-i18n="footer.rights">${escapeHtml(c.footerRights)}</p>
          <a href="${route('/blog.html')}" class="btn-ghost btn-compact">${escapeHtml(c.backToBlog)}</a>
        </div>
      </div>
    </footer>

    <script type="module" src="/src/pages/article.ts"></script>
  </body>
</html>
`;
}

async function main() {
  const articlesModuleUrl = pathToFileURL(path.join(ROOT_DIR, 'src', 'data', 'articles.ts')).href;
  const { SERVICE_ARTICLES } = await import(articlesModuleUrl);

  fs.mkdirSync(EN_OUT_DIR, { recursive: true });
  fs.mkdirSync(AR_OUT_DIR, { recursive: true });

  for (const article of SERVICE_ARTICLES) {
    const enHtml = buildArticleHtml(article, SERVICE_ARTICLES, 'en');
    const enFile = path.join(EN_OUT_DIR, `${article.slug}.html`);
    fs.writeFileSync(enFile, enHtml, 'utf8');
    console.log(`[OK] Generated ${path.relative(ROOT_DIR, enFile)}`);

    const arHtml = buildArticleHtml(article, SERVICE_ARTICLES, 'ar');
    const arFile = path.join(AR_OUT_DIR, `${article.slug}.html`);
    fs.writeFileSync(arFile, arHtml, 'utf8');
    console.log(`[OK] Generated ${path.relative(ROOT_DIR, arFile)}`);
  }

  const pagePairs = [
    { ar: 'https://raslanmedia.raslans.net/', en: 'https://raslanmedia.raslans.net/en/', priority: '1.0' },
    { ar: 'https://raslanmedia.raslans.net/about.html', en: 'https://raslanmedia.raslans.net/en/about.html', priority: '0.8' },
    { ar: 'https://raslanmedia.raslans.net/services.html', en: 'https://raslanmedia.raslans.net/en/services.html', priority: '0.9' },
    { ar: 'https://raslanmedia.raslans.net/work.html', en: 'https://raslanmedia.raslans.net/en/work.html', priority: '0.9' },
    { ar: 'https://raslanmedia.raslans.net/blog.html', en: 'https://raslanmedia.raslans.net/en/blog.html', priority: '0.8' },
    { ar: 'https://raslanmedia.raslans.net/contact.html', en: 'https://raslanmedia.raslans.net/en/contact.html', priority: '0.8' },
    ...SERVICE_ARTICLES.map((a) => ({
      ar: `https://raslanmedia.raslans.net/pages/blog/${a.slug}.html`,
      en: `https://raslanmedia.raslans.net/en/pages/blog/${a.slug}.html`,
      priority: '0.8'
    }))
  ];

  const urlEntries = [];
  for (const pair of pagePairs) {
    for (const loc of [pair.ar, pair.en]) {
      urlEntries.push(`  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="${pair.ar}" />
    <xhtml:link rel="alternate" hreflang="en" href="${pair.en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${pair.ar}" />
    <changefreq>monthly</changefreq>
    <priority>${pair.priority}</priority>
  </url>`);
    }
  }

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries.join('\n')}
</urlset>
`;
  fs.writeFileSync(SITEMAP_PATH, sitemapXml, 'utf8');
  console.log(`[OK] Updated public/sitemap.xml (${urlEntries.length} URLs across EN & AR)`);
}

main();
