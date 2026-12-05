import { detectPageLanguage } from './I18nManager';

export const INTRO_STORAGE_KEY = 'raslan_intro_done';
export const INTRO_SESSION_KEY = INTRO_STORAGE_KEY;
export const INTRO_PLAYBACK_RATE = 1.75;
export const INTRO_REVEAL_LEAD_SEC = 0.35;
export const INTRO_SAFETY_TIMEOUT_MS = 6800;
export const INTRO_SHRINK_MS = 340;
export const INTRO_FADE_MS = 500;

export interface IntroGateHandle {
  mounted: boolean;
  destroy: () => void;
}

/**
 * Checks whether the current visitor has already completed the studio entrance intro
 * across tabs, page navigations, or previous visits (with optional `?intro=1` preview override).
 */
export function hasIntroBeenSeen(
  search: string = typeof window !== 'undefined' ? window.location.search : '',
  storages: {
    local?: Pick<Storage, 'getItem'> | null;
    session?: Pick<Storage, 'getItem'> | null;
  } = typeof window !== 'undefined'
    ? { local: safeGetStorage('localStorage'), session: safeGetStorage('sessionStorage') }
    : {}
): boolean {
  if (/[?&]intro=1(?:&|$)/.test(search)) {
    return false;
  }
  try {
    if (storages.local?.getItem(INTRO_STORAGE_KEY) === '1') return true;
  } catch {
    // Ignore storage read failure
  }
  try {
    if (storages.session?.getItem(INTRO_STORAGE_KEY) === '1') return true;
  } catch {
    // Ignore storage read failure
  }
  return false;
}

/**
 * Persists visitor intro completion across both persistent localStorage and current tab sessionStorage.
 */
export function markIntroSeen(
  storages: {
    local?: Pick<Storage, 'setItem'> | null;
    session?: Pick<Storage, 'setItem'> | null;
  } = typeof window !== 'undefined'
    ? { local: safeGetStorage('localStorage'), session: safeGetStorage('sessionStorage') }
    : {}
): void {
  try {
    storages.local?.setItem(INTRO_STORAGE_KEY, '1');
  } catch {
    // Ignore storage write failure
  }
  try {
    storages.session?.setItem(INTRO_STORAGE_KEY, '1');
  } catch {
    // Ignore storage write failure
  }
}

function safeGetStorage(kind: 'localStorage' | 'sessionStorage'): Storage | null {
  try {
    return window[kind];
  } catch {
    return null;
  }
}

/**
 * Displays the visitor-once white studio camera-to-logo-to-lens intro animation
 * on first visit only (skipped seamlessly across all page navigations, tabs, and revisits),
 * silently preloading assets underneath with zero progress bar UI.
 *
 * When finished, reveals an animated twisted calligraphic arrow positioned at the
 * upper-right corner pointing down-left into the lens alongside a crisp handwritten
 * signature prompt ("اضغط هنا" / "Click here").
 * Clicking exits in two sequential stages:
 *   1) Lens cleanly shrinks away (~340ms)
 *   2) White backdrop fades radially from outer edges inward to center (~500ms)
 */
export function mountIntroGate(onEntered?: () => void): IntroGateHandle {
  const alreadySeen = hasIntroBeenSeen();

  if (alreadySeen) {
    document.documentElement.classList.remove('intro-pending', 'intro-revealing');
    return { mounted: false, destroy: () => undefined };
  }

  document.documentElement.classList.add('intro-pending');
  const lang = detectPageLanguage();
  const isAr = lang === 'ar';

  const labelText = isAr ? 'إضغط هنا' : 'Click here';
  const ariaLabel = isAr ? 'اضغط هنا للدخول إلى الموقع' : 'Click here to enter the studio';
  const dialogLabel = isAr ? 'مقدمة استوديو رسلان ميديا' : 'RASLAN MEDIA Studio Entrance';

  const gate = document.createElement('div');
  gate.id = 'intro-gate';
  gate.className = 'intro-gate';
  gate.setAttribute('role', 'dialog');
  gate.setAttribute('aria-modal', 'true');
  gate.setAttribute('aria-label', dialogLabel);

  const backdrop = document.createElement('div');
  backdrop.className = 'intro-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');

  const stage = document.createElement('div');
  stage.className = 'intro-stage';

  const endImg = document.createElement('img');
  endImg.className = 'intro-end-frame';
  endImg.src = '/assets/brand/intro-lens-end.webp';
  endImg.width = 1280;
  endImg.height = 720;
  endImg.alt = '';
  endImg.setAttribute('aria-hidden', 'true');

  const video = document.createElement('video');
  video.className = 'intro-video';
  video.src = '/assets/brand/intro-lens.mp4';
  video.muted = true;
  video.playsInline = true;
  video.autoplay = true;
  video.preload = 'auto';
  video.defaultPlaybackRate = INTRO_PLAYBACK_RATE;
  video.playbackRate = INTRO_PLAYBACK_RATE;
  video.setAttribute('muted', '');
  video.setAttribute('aria-hidden', 'true');

  const lensBtn = document.createElement('button');
  lensBtn.type = 'button';
  lensBtn.className = 'intro-lens-trigger';
  lensBtn.disabled = true;
  lensBtn.setAttribute('aria-label', ariaLabel);
  const ring = document.createElement('span');
  ring.className = 'intro-lens-ring';
  ring.setAttribute('aria-hidden', 'true');
  lensBtn.appendChild(ring);

  // Upper-right calligraphic signature prompt + bold double-looped arrow pointing down-left toward lens
  const calloutBtn = document.createElement('button');
  calloutBtn.type = 'button';
  calloutBtn.className = 'intro-callout';
  calloutBtn.disabled = true;
  calloutBtn.setAttribute('aria-label', ariaLabel);
  calloutBtn.innerHTML = `
    <span class="intro-callout-label">${labelText}</span>
    <svg class="intro-callout-arrow" viewBox="0 0 160 135" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="intro-arrow-ink" x1="88%" y1="8%" x2="12%" y2="88%">
          <stop offset="0%" stop-color="#0b1226" />
          <stop offset="55%" stop-color="#0f2557" />
          <stop offset="100%" stop-color="#0057e7" />
        </linearGradient>
      </defs>
      <path
        class="intro-arrow-stem"
        pathLength="100"
        d="M 138 12 C 132 34, 100 62, 66 56 C 40 51, 36 16, 64 16 C 94 16, 102 46, 84 62 C 66 78, 42 98, 16 116"
        stroke="url(#intro-arrow-ink)"
        stroke-width="3.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        class="intro-arrow-head"
        pathLength="100"
        d="M 25 95 L 16 116 L 38 116"
        stroke="url(#intro-arrow-ink)"
        stroke-width="3.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `;

  stage.append(endImg, video, lensBtn, calloutBtn);
  gate.append(backdrop, stage);
  document.body.appendChild(gate);

  warmupSiteResources();

  let revealed = false;
  let dismissed = false;
  let safetyTimer: number | null = null;
  let shrinkTimer: number | null = null;
  let wipeRafId: number | null = null;

  const applyPlaybackSpeed = () => {
    try {
      video.defaultPlaybackRate = INTRO_PLAYBACK_RATE;
      video.playbackRate = INTRO_PLAYBACK_RATE;
    } catch {
      // Ignore playback rate restriction
    }
  };

  const revealInteractiveLens = () => {
    if (revealed || dismissed) return;
    revealed = true;
    try {
      video.pause();
    } catch {
      // Ignore media pause error
    }
    gate.classList.add('is-ready');
    lensBtn.disabled = false;
    calloutBtn.disabled = false;
    try {
      lensBtn.focus({ preventScroll: true });
    } catch {
      lensBtn.focus();
    }
  };

  const runEdgeToCenterFade = () => {
    // Reveal underlying site DOM safely underneath the still-solid white backdrop before edges clear
    document.documentElement.classList.add('intro-revealing');
    document.documentElement.classList.remove('intro-pending');
    backdrop.style.backgroundColor = 'transparent';

    const start = performance.now();
    const duration = INTRO_FADE_MS;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Cubic ease-in-out
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const edgeR = Math.max(0, 148 * (1 - ease));
      const midR = Math.max(0, 96 * (1 - ease));
      const innerAlpha = ease < 0.52 ? 1 : Math.max(0, 1 - (ease - 0.52) / 0.48);
      const midAlpha = Math.max(0, 1 - ease * 1.18);
      const outerAlpha = Math.max(0, 1 - ease * 1.85);

      backdrop.style.background = `radial-gradient(circle at 50% 50%, rgba(255,255,255,${innerAlpha.toFixed(3)}) 0%, rgba(255,255,255,${midAlpha.toFixed(3)}) ${midR.toFixed(1)}%, rgba(255,255,255,${outerAlpha.toFixed(3)}) ${edgeR.toFixed(1)}%, rgba(255,255,255,0) 100%)`;

      if (t < 1) {
        wipeRafId = window.requestAnimationFrame(step);
      } else {
        document.documentElement.classList.remove('intro-revealing');
        gate.remove();
        onEntered?.();
      }
    };

    wipeRafId = window.requestAnimationFrame(step);
  };

  const enterSite = () => {
    if (dismissed) return;
    dismissed = true;
    if (safetyTimer !== null) {
      window.clearTimeout(safetyTimer);
      safetyTimer = null;
    }
    markIntroSeen();

    // Stage 1: Shrink lens cleanly down to zero until it vanishes (~340ms)
    gate.classList.add('is-shrinking-lens');

    // Stage 2: Once lens disappears, fade white backdrop from outer edges inward to center
    shrinkTimer = window.setTimeout(runEdgeToCenterFade, INTRO_SHRINK_MS);
  };

  const onPageShow = () => {
    if (hasIntroBeenSeen()) {
      dismissed = true;
      if (safetyTimer !== null) window.clearTimeout(safetyTimer);
      if (shrinkTimer !== null) window.clearTimeout(shrinkTimer);
      if (wipeRafId !== null) window.cancelAnimationFrame(wipeRafId);
      gate.remove();
      document.documentElement.classList.remove('intro-pending', 'intro-revealing');
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if ((e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') && revealed && !dismissed) {
      e.preventDefault();
      enterSite();
    }
  };

  lensBtn.addEventListener('click', enterSite);
  calloutBtn.addEventListener('click', enterSite);
  window.addEventListener('pageshow', onPageShow);
  window.addEventListener('keydown', onKeyDown);

  const onTimeUpdate = () => {
    if (video.duration && video.currentTime >= video.duration - INTRO_REVEAL_LEAD_SEC) {
      revealInteractiveLens();
    }
  };
  video.addEventListener('loadedmetadata', applyPlaybackSpeed);
  video.addEventListener('play', applyPlaybackSpeed);
  video.addEventListener('playing', applyPlaybackSpeed);
  video.addEventListener('timeupdate', onTimeUpdate);
  video.addEventListener('ended', revealInteractiveLens, { once: true });
  video.addEventListener('error', revealInteractiveLens, { once: true });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    revealInteractiveLens();
  } else {
    applyPlaybackSpeed();
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        revealInteractiveLens();
      });
    }
    safetyTimer = window.setTimeout(revealInteractiveLens, INTRO_SAFETY_TIMEOUT_MS);
  }

  return {
    mounted: true,
    destroy: () => {
      if (safetyTimer !== null) window.clearTimeout(safetyTimer);
      if (shrinkTimer !== null) window.clearTimeout(shrinkTimer);
      if (wipeRafId !== null) window.cancelAnimationFrame(wipeRafId);
      video.removeEventListener('loadedmetadata', applyPlaybackSpeed);
      video.removeEventListener('play', applyPlaybackSpeed);
      video.removeEventListener('playing', applyPlaybackSpeed);
      video.removeEventListener('timeupdate', onTimeUpdate);
      window.removeEventListener('pageshow', onPageShow);
      window.removeEventListener('keydown', onKeyDown);
      gate.remove();
      document.documentElement.classList.remove('intro-pending', 'intro-revealing');
    }
  };
}

function warmupSiteResources(): void {
  try {
    if (!document.querySelector('link[data-intro-warmup]')) {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = '/assets/cinematic/frame-manifest.json';
      link.setAttribute('data-intro-warmup', '1');
      document.head.appendChild(link);
    }
    void fetch('/assets/cinematic/frame-manifest.json', { credentials: 'same-origin' }).catch(() => undefined);
  } catch {
    // Ignore warmup failures silently
  }
}
