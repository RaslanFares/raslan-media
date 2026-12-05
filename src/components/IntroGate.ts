import { detectPageLanguage } from './I18nManager';

export const INTRO_SESSION_KEY = 'raslan_intro_done';

export interface IntroGateHandle {
  mounted: boolean;
  destroy: () => void;
}

/**
 * Displays the session-once white studio camera-to-logo-to-lens intro animation
 * on any initial entry URL (homepage, subpages, blog articles in AR or EN),
 * silently preloading assets underneath with zero progress bar UI.
 *
 * When finished, reveals an animated curved/twisted SVG arrow pointing toward
 * the lens alongside an elegant calligraphic click prompt ("اضغط هنا" / "Click here").
 * Clicking exits in two sequential stages:
 *   1) Lens smoothly shrinks to zero until it disappears (~460ms)
 *   2) White backdrop fades radially from outer edges inward to center (~700ms)
 */
export function mountIntroGate(onEntered?: () => void): IntroGateHandle {
  let alreadySeen = false;
  try {
    alreadySeen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    alreadySeen = false;
  }

  if (alreadySeen) {
    document.documentElement.classList.remove('intro-pending');
    return { mounted: false, destroy: () => undefined };
  }

  document.documentElement.classList.add('intro-pending');
  const lang = detectPageLanguage();
  const isAr = lang === 'ar';

  const labelText = isAr ? 'اضغط هنا' : 'Click here';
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

  // Curved twisted hand-drawn SVG arrow sweeping up in a loop toward the lens + elegant label
  const calloutBtn = document.createElement('button');
  calloutBtn.type = 'button';
  calloutBtn.className = 'intro-callout';
  calloutBtn.disabled = true;
  calloutBtn.setAttribute('aria-label', ariaLabel);
  calloutBtn.innerHTML = `
    <svg class="intro-callout-arrow" viewBox="0 0 110 100" fill="none" aria-hidden="true">
      <path
        class="intro-arrow-stem"
        d="M 76 92 C 98 78, 96 46, 68 48 C 44 50, 44 74, 64 70 C 86 65, 82 28, 52 10"
        stroke="currentColor"
        stroke-width="2.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        class="intro-arrow-head"
        d="M 41 21 L 51 8 L 65 18"
        stroke="currentColor"
        stroke-width="2.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <span class="intro-callout-label">${labelText}</span>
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
    lensBtn.focus();
  };

  const runEdgeToCenterFade = () => {
    // Reveal underlying site DOM safely underneath the still-solid white backdrop before edges clear
    document.documentElement.classList.add('intro-revealing');
    document.documentElement.classList.remove('intro-pending');
    backdrop.style.backgroundColor = 'transparent';

    const start = performance.now();
    const duration = 740;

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
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage error
    }

    // Stage 1: Shrink lens cleanly down to zero until it vanishes (~460ms)
    gate.classList.add('is-shrinking-lens');

    // Stage 2: Once lens disappears, fade white backdrop from outer edges inward to center
    shrinkTimer = window.setTimeout(runEdgeToCenterFade, 460);
  };

  lensBtn.addEventListener('click', enterSite);
  calloutBtn.addEventListener('click', enterSite);

  const onTimeUpdate = () => {
    if (video.duration && video.currentTime >= video.duration - 0.14) {
      revealInteractiveLens();
    }
  };
  video.addEventListener('timeupdate', onTimeUpdate);
  video.addEventListener('ended', revealInteractiveLens, { once: true });
  video.addEventListener('error', revealInteractiveLens, { once: true });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    revealInteractiveLens();
  } else {
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        revealInteractiveLens();
      });
    }
    safetyTimer = window.setTimeout(revealInteractiveLens, 11500);
  }

  return {
    mounted: true,
    destroy: () => {
      if (safetyTimer !== null) window.clearTimeout(safetyTimer);
      if (shrinkTimer !== null) window.clearTimeout(shrinkTimer);
      if (wipeRafId !== null) window.cancelAnimationFrame(wipeRafId);
      video.removeEventListener('timeupdate', onTimeUpdate);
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
