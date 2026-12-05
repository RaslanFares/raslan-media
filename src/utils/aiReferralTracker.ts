declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

const AI_ENGINES: Array<{ pattern: RegExp; engine: string }> = [
  { pattern: /chatgpt\.com|chat\.openai\.com/i, engine: 'chatgpt' },
  { pattern: /perplexity\.ai/i, engine: 'perplexity' },
  { pattern: /gemini\.google\.com|bard\.google\.com/i, engine: 'gemini' },
  { pattern: /claude\.ai/i, engine: 'claude' },
  { pattern: /copilot\.microsoft\.com/i, engine: 'copilot' }
];

export function detectAiEngine(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source') || '';
    const ref = document.referrer || '';
    const combined = `${utmSource} ${ref}`;
    const matched = AI_ENGINES.find((item) => item.pattern.test(combined));
    return matched ? matched.engine : '';
  } catch {
    return '';
  }
}

export function trackAiReferral(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source') || '';
    const engine = detectAiEngine();
    if (!engine) return '';

    const sessionFlag = `raslan_ai_ref_${engine}`;
    if (!window.sessionStorage.getItem(sessionFlag)) {
      window.sessionStorage.setItem(sessionFlag, '1');

      const payload = {
        ai_engine: engine,
        landing_page: window.location.pathname,
        utm_source: utmSource || 'referrer',
        page_lang: document.documentElement.lang || 'ar'
      };

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'ai_search_referral', ...payload });

      if (typeof window.gtag === 'function') {
        window.gtag('event', 'ai_search_referral', payload);
      }
    }
    return engine;
  } catch {
    return '';
  }
}

export function trackArticleVisit(opts: { slug?: string; type?: string } = {}): void {
  try {
    const pathname = window.location.pathname || '/';
    const slug = (opts.slug || '').trim();
    const dedupeKey = `rm_visit_${slug || pathname}`;
    if (window.sessionStorage.getItem(dedupeKey)) return;
    window.sessionStorage.setItem(dedupeKey, '1');

    const isEn = document.documentElement.lang === 'en' || pathname.startsWith('/en/');
    const aiEngine = detectAiEngine();

    fetch('/api/track', {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        slug,
        path: pathname,
        type: opts.type || 'article',
        isEn,
        aiEngine
      })
    }).catch(() => {});
  } catch {
    // Ignore tracking network/storage errors
  }
}
