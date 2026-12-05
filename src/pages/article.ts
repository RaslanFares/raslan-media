import '../styles/tokens.css';
import '../styles/intro.css';
import '../styles/base.css';
import '../styles/header.css';
import '../styles/sections.css';
import '../styles/pages.css';

import Lenis from 'lenis';
import { HeaderController } from '../components/Header';
import { I18nManager } from '../components/I18nManager';
import { mountIntroGate } from '../components/IntroGate';
import { SERVICE_ARTICLES } from '../data/articles';
import { buildWhatsAppUrl } from '../data/content';
import type { Language, ServiceArticleData } from '../types/cinematic';
import { trackAiReferral, trackArticleVisit } from '../utils/aiReferralTracker';

function renderArticleLanguage(article: ServiceArticleData, lang: Language): void {
  const brandSuffix = lang === 'ar' ? 'رسلان ميديا' : 'RASLAN MEDIA';
  document.title = `${article.title[lang]} | ${brandSuffix}`;
  const descMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (descMeta) descMeta.content = article.lead[lang];

  const setText = (selector: string, text: string) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      el.textContent = text;
    });
  };

  setText('[data-art="badge"]', article.badge[lang]);
  setText('[data-art="read-time"]', article.readTime[lang]);
  setText('[data-art="title"]', article.title[lang]);
  setText('[data-art="lead"]', article.lead[lang]);
  setText('[data-art="direct-title"]', article.directAnswerTitle[lang]);
  setText('[data-art="direct-body"]', article.directAnswer[lang]);
  setText('[data-art="features-title"]', article.featuresTitle[lang]);
  setText('[data-art="workflow-title"]', article.workflowTitle[lang]);
  setText('[data-art="mid-title"]', article.midBannerTitle[lang]);
  setText('[data-art="mid-sub"]', article.midBannerSub[lang]);
  setText('[data-art="tiers-title"]', article.tiersTitle[lang]);
  setText('[data-art="showcase-title"]', article.showcaseTitle[lang]);
  setText('[data-art="showcase-body"]', article.showcaseBody[lang]);
  setText('[data-art="guarantees-title"]', article.guaranteesTitle[lang]);

  article.features.forEach((f, idx) => {
    setText(`[data-feat-title="${idx}"]`, f.title[lang]);
    setText(`[data-feat-detail="${idx}"]`, f.detail[lang]);
  });

  article.workflowSteps.forEach((s, idx) => {
    setText(`[data-step-title="${idx}"]`, s.title[lang]);
    setText(`[data-step-detail="${idx}"]`, s.detail[lang]);
  });

  article.tiersColumns[lang].forEach((col, idx) => {
    setText(`[data-col="${idx}"]`, col);
  });

  article.tiersRows.forEach((row, rIdx) => {
    row[lang].forEach((cell, cIdx) => {
      setText(`[data-cell="${rIdx}-${cIdx}"]`, cell);
    });
  });

  article.guarantees[lang].forEach((g, idx) => {
    setText(`[data-guarantee="${idx}"]`, g);
  });

  article.faqs.forEach((faq, idx) => {
    setText(`[data-faq-q="${idx}"]`, faq.q[lang]);
    setText(`[data-faq-a="${idx}"]`, faq.a[lang]);
  });

  const waUrl = buildWhatsAppUrl(article.whatsappMessage[lang]);
  document.querySelectorAll<HTMLAnchorElement>('[data-art-wa]').forEach((a) => {
    a.href = waUrl;
  });

  // Update related article card titles
  article.relatedSlugs.forEach((slug) => {
    const rel = SERVICE_ARTICLES.find((a) => a.slug === slug);
    if (!rel) return;
    setText(`[data-rel-title="${slug}"]`, rel.title[lang]);
    setText(`[data-rel-badge="${slug}"]`, rel.badge[lang]);
  });
}

function initArticlePage(): void {
  trackAiReferral();
  const articleSlug = document.body.dataset.articleSlug || '';
  if (articleSlug) {
    trackArticleVisit({ slug: articleSlug, type: 'article' });
  }
  const intro = mountIntroGate();
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis: Lenis | null = null;
  let rafId: number | null = null;

  if (!prefersReducedMotion) {
    lenis = new Lenis({
      lerp: 0.058,
      smoothWheel: true,
      wheelMultiplier: 0.52,
      touchMultiplier: 0.78
    });
    const raf = (time: number) => {
      lenis?.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);
  }

  const i18n = new I18nManager();
  const header = new HeaderController();
  header.mount();

  const slug = document.body.dataset.articleSlug;
  const article = SERVICE_ARTICLES.find((a) => a.slug === slug);

  if (article) {
    i18n.onChange((lang) => renderArticleLanguage(article, lang));
    i18n.setLanguage(i18n.current);
    renderArticleLanguage(article, i18n.current);
  } else {
    i18n.setLanguage(i18n.current);
  }

  i18n.bindLanguageLinks();

  window.addEventListener('beforeunload', () => {
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    lenis?.destroy();
    intro.destroy();
    header.destroy();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initArticlePage);
} else {
  initArticlePage();
}
