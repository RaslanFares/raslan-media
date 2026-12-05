import './styles/tokens.css';
import './styles/intro.css';
import './styles/base.css';
import './styles/header.css';
import './styles/cinematic.css';
import './styles/sections.css';
import './styles/pages.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { HeaderController } from './components/Header';
import { I18nManager } from './components/I18nManager';
import { mountIntroGate } from './components/IntroGate';
import { PortfolioSectionController } from './components/PortfolioSection';
import { CinematicController } from './engine/CinematicController';
import { trackAiReferral } from './utils/aiReferralTracker';

gsap.registerPlugin(ScrollTrigger);

function initHome(): void {
  trackAiReferral();
  let cinematic: CinematicController | null = null;
  const intro = mountIntroGate(() => {
    cinematic?.startFullSequence();
    ScrollTrigger.refresh();
  });

  const stageSection = document.getElementById('camera-journey');
  const canvasEl = document.getElementById('cinema-canvas') as HTMLCanvasElement | null;
  const fallbackVideoEl = document.getElementById('cinema-fallback-video') as HTMLVideoElement | null;
  const overlaysEl = document.getElementById('cinema-overlays');

  if (!stageSection || !canvasEl || !overlaysEl) {
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis: Lenis | null = null;
  let lenisTickerFn: ((time: number) => void) | null = null;

  if (!prefersReducedMotion) {
    lenis = new Lenis({
      lerp: 0.044,
      smoothWheel: true,
      wheelMultiplier: 0.34,
      touchMultiplier: 0.65
    });
    lenis.on('scroll', ScrollTrigger.update);
    lenisTickerFn = (time: number) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(lenisTickerFn);
    gsap.ticker.lagSmoothing(0);
  }

  const scrollToTarget = (selector: string) => {
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.65 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const i18n = new I18nManager();
  const header = new HeaderController(scrollToTarget);
  const portfolio = new PortfolioSectionController();
  header.mount();
  portfolio.mount();

  cinematic = new CinematicController({
    sectionEl: stageSection,
    canvasEl,
    fallbackVideoEl,
    overlaysEl,
    deferFullFill: intro.mounted,
    hudRefs: {
      chapterLabelEl: document.getElementById('hud-chapter-label'),
      chapterCodeEl: document.getElementById('hud-chapter-code'),
      timecodeEl: document.getElementById('hud-timecode'),
      progressBarEl: document.getElementById('hud-progress-bar'),
      chapterButtons: Array.from(document.querySelectorAll<HTMLButtonElement>('.chapter-pill[data-scene-index]')),
      reducedMotionNoteEl: document.getElementById('reduced-motion-note'),
      fallbackBadgeEl: document.getElementById('fallback-badge')
    },
    onEngineReady: () => {
      ScrollTrigger.refresh();
    },
    scrollToY: (y) => {
      if (lenis) {
        lenis.scrollTo(y, { duration: 1.85 });
      } else {
        window.scrollTo({ top: y, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    }
  });

  const syncLanguage = (lang: 'en' | 'ar') => {
    cinematic?.overlays.applyLanguage(lang);
    portfolio.setLanguage(lang);
    ScrollTrigger.refresh();
  };

  i18n.onChange(syncLanguage);
  i18n.setLanguage(i18n.current);
  i18n.bindLanguageLinks();

  void cinematic.mount();

  if (!prefersReducedMotion) {
    gsap.utils
      .toArray<HTMLElement>('.service-card, .work-card, .blog-card, .process-stage, .pillar-item')
      .forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true
          }
        });
      });
  }

  window.addEventListener('beforeunload', () => {
    if (lenisTickerFn) gsap.ticker.remove(lenisTickerFn);
    lenis?.destroy();
    intro.destroy();
    cinematic?.destroy();
    header.destroy();
    portfolio.destroy();
    ScrollTrigger.getAll().forEach((st) => st.kill());
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHome);
} else {
  initHome();
}
