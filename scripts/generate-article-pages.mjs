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
import { WATCH_VIDEOS } from '../lib/seo/videos-catalog.mjs';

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
  const siteTitleSuffix = isAr ? 'رسلان ميديا' : 'RASLAN MEDIA';
  const rawTitle = article.title[lang];
  const beforeColon = rawTitle.split(':')[0].trim();
  const conciseCore = beforeColon.length >= 16 && beforeColon.length <= 46 ? beforeColon : rawTitle.slice(0, 44).replace(/\s+\S*$/, '');
  const serpTitle = `${conciseCore} | ${siteTitleSuffix}`;
  const rawDesc = article.lead[lang];
  const conciseDesc = rawDesc.length <= 156 ? rawDesc : `${rawDesc.slice(0, 152).replace(/\s+\S*$/, '')}...`;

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

  const cityHubsBySlug = {
    'cinematic-production': ['cinema-production-in-cairo', 'cinema-production-in-jeddah'],
    'commercial-video-production': ['commercial-video-in-sheikh-zayed', 'commercial-video-in-riyadh'],
    'professional-video-editing': ['video-editing-in-cairo', 'video-editing-in-riyadh'],
    'ai-video-production': ['ai-video-production-in-dammam', 'ai-video-production-in-cairo'],
    'commercial-photography': ['product-photography-in-6-october', 'product-photography-in-riyadh'],
    'social-media-content-production': ['reels-production-in-new-cairo', 'reels-production-in-riyadh'],
    'creative-direction': ['cinema-production-in-cairo', 'commercial-video-in-riyadh'],
    'brand-campaign-production': ['podcast-studio-in-alexandria', 'commercial-video-in-riyadh']
  };
  const cityLabelMap = {
    'cinema-production-in-cairo': { ar: 'الإنتاج السينمائي في القاهرة', en: 'Cinema Production in Cairo' },
    'cinema-production-in-jeddah': { ar: 'الإنتاج السينمائي في جدة', en: 'Cinema Production in Jeddah' },
    'commercial-video-in-sheikh-zayed': { ar: 'تصوير الإعلانات في الشيخ زايد', en: 'Commercial Video in Sheikh Zayed' },
    'commercial-video-in-riyadh': { ar: 'تصوير الإعلانات في الرياض', en: 'Commercial Video in Riyadh' },
    'video-editing-in-cairo': { ar: 'المونتاج الاحترافي في القاهرة', en: 'Video Editing in Cairo' },
    'video-editing-in-riyadh': { ar: 'المونتاج الاحترافي في الرياض', en: 'Video Editing in Riyadh' },
    'ai-video-production-in-dammam': { ar: 'إنتاج الفيديو بالذكاء الاصطناعي في الدمام', en: 'AI Video Production in Dammam' },
    'ai-video-production-in-cairo': { ar: 'إنتاج الفيديو بالذكاء الاصطناعي في القاهرة', en: 'AI Video Production in Cairo' },
    'product-photography-in-6-october': { ar: 'تصوير المنتجات في 6 أكتوبر', en: 'Product Photography in 6th of October' },
    'product-photography-in-riyadh': { ar: 'تصوير المنتجات في الرياض', en: 'Product Photography in Riyadh' },
    'reels-production-in-new-cairo': { ar: 'تصوير الريلز في القاهرة الجديدة', en: 'Reels Production in New Cairo' },
    'reels-production-in-riyadh': { ar: 'تصوير الريلز في الرياض', en: 'Reels Production in Riyadh' },
    'podcast-studio-in-alexandria': { ar: 'استوديو البودكاست في الإسكندرية', en: 'Podcast Studio in Alexandria' }
  };
  const cityHubLinksHtml = (cityHubsBySlug[article.slug] || [])
    .map((hubSlug) => {
      const lbl = cityLabelMap[hubSlug]?.[lang] || hubSlug;
      return `<a href="${route(`/landing/${hubSlug}`)}" class="btn-ghost btn-compact">${escapeHtml(lbl)}</a>`;
    })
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

  // Link each guide to the watch pages of its real productions (gives the watch pages internal links → indexing)
  const watchVideos = WATCH_VIDEOS.filter((v) => v.relatedServiceUrl && v.relatedServiceUrl.ar === `/pages/blog/${article.slug}.html`);
  const watchHtml = watchVideos.length
    ? `
      <section class="studio-section">
        <div class="container">
          <p class="section-eyebrow">${lang === 'ar' ? 'شاهد أعمالاً منفذة من هذه الخدمة' : 'WATCH REAL PRODUCTIONS FROM THIS SERVICE'}</p>
          <div class="blog-grid">${watchVideos
            .map(
              (v) => `
              <a href="${route(`/videos/${v.slug}.html`)}" class="blog-card no-underline">
                <div class="blog-card__thumb">
                  <img src="${v.thumbnailUrl}" alt="${escapeHtml(v.shortTitle[lang])}" width="480" height="360" loading="lazy" decoding="async" />
                </div>
                <div class="blog-card__body">
                  <h3 class="blog-card__title">${escapeHtml(v.shortTitle[lang])}</h3>
                  <p class="blog-card__excerpt">${escapeHtml(v.description[lang])}</p>
                </div>
              </a>`
            )
            .join('')}
          </div>
        </div>
      </section>`
    : '';

  const relatedHtml = article.relatedSlugs
    .map((slug) => {
      const rel = allArticles.find((a) => a.slug === slug);
      if (!rel) return '';
      return `
              <a href="${route(`/pages/blog/${rel.slug}.html`)}" class="blog-card no-underline">
                <div class="blog-card__thumb">
                  <img src="${rel.heroImage}" alt="${escapeHtml(rel.title[lang])}" width="1440" height="810" loading="lazy" decoding="async" />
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

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://raslanmedia.raslans.net/#organization',
        name: isAr ? 'رسلان ميديا' : 'RASLAN MEDIA',
        alternateName: isAr ? ['رسلان ميديا للإنتاج السينمائي', 'RASLAN MEDIA'] : ['Raslan Media', 'رسلان ميديا'],
        url: isAr ? 'https://raslanmedia.raslans.net/' : 'https://raslanmedia.raslans.net/en/',
        logo: 'https://raslanmedia.raslans.net/assets/brand/logo-mark.webp',
        email: 'raslan_media@raslans.net',
        telephone: '+201123300266',
        sameAs: [
          'https://x.com/Raslan_media',
          'https://www.pinterest.com/mediaraslan/',
          'https://www.facebook.com/raslanmedia/',
          'https://www.instagram.com/raslan_media_production'
        ]
      },
      {
        '@type': 'WebSite',
        '@id': 'https://raslanmedia.raslans.net/#website',
        name: isAr ? 'رسلان ميديا' : 'RASLAN MEDIA',
        alternateName: isAr ? ['رسلان ميديا للإنتاج السينمائي', 'RASLAN MEDIA'] : ['Raslan Media', 'رسلان ميديا'],
        url: isAr ? 'https://raslanmedia.raslans.net/' : 'https://raslanmedia.raslans.net/en/',
        inLanguage: lang,
        publisher: { '@id': 'https://raslanmedia.raslans.net/#organization' }
      },
      {
        '@type': 'Article',
        headline: article.title[lang],
        description: conciseDesc,
        image: `https://raslanmedia.raslans.net${article.heroImage}`,
        inLanguage: lang,
        datePublished: '2026-10-01',
        dateModified: '2026-12-02',
        mainEntityOfPage: canonicalUrl,
        author: {
          '@type': 'Person',
          '@id': 'https://raslanmedia.raslans.net/#director',
          name: isAr ? 'فارس رسلان' : 'Fares Raslan',
          jobTitle: isAr ? 'المدير الإبداعي والمنتج التنفيذي' : 'Creative Director & Executive Producer',
          url: `https://raslanmedia.raslans.net${route('/about.html')}`,
          worksFor: { '@id': 'https://raslanmedia.raslans.net/#organization' },
          sameAs: [
            'https://x.com/Raslan_media',
            'https://www.instagram.com/raslan_media_production',
            'https://www.facebook.com/raslanmedia/'
          ]
        },
        publisher: { '@id': 'https://raslanmedia.raslans.net/#organization' }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: c.navHome, item: `https://raslanmedia.raslans.net${route('/')}` },
          { '@type': 'ListItem', position: 2, name: c.navBlog, item: `https://raslanmedia.raslans.net${route('/blog.html')}` },
          { '@type': 'ListItem', position: 3, name: conciseCore }
        ]
      },
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: article.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q[lang],
          acceptedAnswer: { '@type': 'Answer', text: f.a[lang] }
        }))
      }
    ]
  };

  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
  <head>
    <!-- Google Tag Manager & GA4 -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-PRP9WTVN');</script>
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-2QBM58YRV2"></script>
    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-2QBM58YRV2');</script>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script>
      (function () {
        function needsIntro() {
          try {
            if (/[?&]intro=1(?:&|$)/.test(location.search)) return true;
            return (
              localStorage.getItem('raslan_intro_done') !== '1' &&
              sessionStorage.getItem('raslan_intro_done') !== '1'
            );
          } catch {
            return true;
          }
        }
        if (needsIntro()) {
          document.documentElement.classList.add('intro-pending');
        }
        window.addEventListener('pageshow', function () {
          if (!needsIntro()) {
            document.documentElement.classList.remove('intro-pending', 'intro-revealing');
          }
        });
      })();
    </script>
    <title>${escapeHtml(serpTitle)}</title>
    <meta name="description" content="${escapeHtml(conciseDesc)}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" hreflang="ar" href="${arUrl}" />
    <link rel="alternate" hreflang="en" href="${enUrl}" />
    <link rel="alternate" hreflang="x-default" href="${arUrl}" />
    <link rel="alternate" type="application/rss+xml" title="رسلان ميديا للإنتاج السينمائي — المدونة" href="https://raslanmedia.raslans.net/rss.xml" />
    <link rel="alternate" type="application/rss+xml" title="RASLAN MEDIA — Production Journal" href="https://raslanmedia.raslans.net/rss-en.xml" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="${escapeHtml(isAr ? 'رسلان ميديا' : 'RASLAN MEDIA')}" />
    <meta property="og:locale" content="${isAr ? 'ar_EG' : 'en_US'}" />
    <meta property="og:locale:alternate" content="${isAr ? 'en_US' : 'ar_EG'}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${escapeHtml(serpTitle)}" />
    <meta property="og:description" content="${escapeHtml(conciseDesc)}" />
    <meta property="og:image" content="https://raslanmedia.raslans.net${article.heroImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(serpTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(conciseDesc)}" />
    <meta name="twitter:image" content="https://raslanmedia.raslans.net${article.heroImage}" />
    <link rel="icon" type="image/png" sizes="32x32" href="/assets/brand/favicon-32.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/assets/brand/apple-touch-icon.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=Dancing+Script:wght@600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&family=Playpen+Sans+Arabic:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" media="print" onload="this.media=&#39;all&#39;" data-font-async />
    <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=Dancing+Script:wght@600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&family=Playpen+Sans+Arabic:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" /></noscript>
    <script type="application/ld+json">${JSON.stringify(schemaGraph)}</script>
  </head>
  <body data-page="blog-article" data-article-slug="${article.slug}">
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PRP9WTVN" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <a class="skip-link" href="#article-main">${escapeHtml(c.skipToArticle)}</a>

    <header id="site-header" class="site-header is-scrolled">
      <div class="container header-inner">
        <a href="${route('/')}" class="brand-link" aria-label="${escapeHtml(c.homeAria)}">
          <img src="/assets/brand/logo-mark-160.webp" alt="${escapeHtml(c.emblemAlt)}" class="brand-mark" width="160" height="105" />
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
          <img src="${article.heroImage}" alt="" width="1440" height="810" decoding="async" />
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
            <span data-art="read-time">${escapeHtml(article.readTime[lang])}</span> &middot;
            <span><a href="${route('/about.html#director')}" class="no-underline">${isAr ? 'إعداد ومراجعة: فارس رسلان' : 'By Fares Raslan'}</a></span> &middot;
            <time datetime="2026-12-02">${isAr ? 'تحديث: ٢ ديسمبر ٢٠٢٦' : 'Updated: Dec 2, 2026'}</time>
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
              <div class="btn-row btn-row--spaced">${cityHubLinksHtml}</div>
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

      ${watchHtml}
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
            <img src="/assets/brand/logo-full-light.webp" alt="${escapeHtml(c.logoAlt)}" class="footer-logo-full" width="900" height="525" loading="lazy" decoding="async" />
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
              <li><a href="${route('/work.html#flagship')}">${escapeHtml(c.flagshipChannel)}</a></li>
              <li><a href="https://raslanmedia.raslans.net/">raslanmedia.raslans.net</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p class="footer-copy" data-i18n="footer.rights">${escapeHtml(c.footerRights)}</p>
          <ul class="footer-social" aria-label="Social media">
            <li><a href="https://www.instagram.com/raslan_media_production" target="_blank" rel="noopener noreferrer me" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></a></li>
            <li><a href="https://www.facebook.com/raslanmedia/" target="_blank" rel="noopener noreferrer me" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a></li>
            <li><a href="https://x.com/Raslan_media" target="_blank" rel="noopener noreferrer me" aria-label="X" title="X"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 4l11.733 16H20L8.267 4z"/><path d="M4 20l6.768-6.768M13.228 10.772L20 4"/></svg></a></li>
            <li><a href="https://www.pinterest.com/mediaraslan/" target="_blank" rel="noopener noreferrer me" aria-label="Pinterest" title="Pinterest"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M8 20l4-9"/><path d="M10.7 14c.437 1.263 1.43 2 2.55 2 2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7"/></svg></a></li>
          </ul>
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
}

main();
