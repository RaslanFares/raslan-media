import type { FrameManifest, FrameSequenceVariant } from '../types/cinematic';

export interface EngineCallbacks {
  onProgress?: (ratio: number, loadedCount: number, essentialCount: number) => void;
  onReady?: () => void;
  onFallbackActivated?: (reason: string) => void;
}

interface FrameRequest {
  index: number;
  priority: number; // Lower number = higher priority
  seq: number;
}

export class FrameSequenceEngine {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private fallbackVideo: HTMLVideoElement | null;
  private readonly callbacks: EngineCallbacks;

  private manifest: FrameManifest | null = null;
  private variant: FrameSequenceVariant | null = null;
  private isMobile = false;

  // Two-tier cache:
  // L1: decoded GPU-ready bitmaps (bounded window around scroll head + anchors)
  // L2: compressed WebP blobs (prevents re-fetching over network when reversing)
  private readonly bitmapCache = new Map<number, ImageBitmap | HTMLImageElement>();
  private readonly blobCache = new Map<number, Blob>();
  private readonly inFlight = new Set<number>();
  private readonly failedFrames = new Set<number>();
  private readonly anchorIndices = new Set<number>();
  private readonly decodeInFlight = new Set<number>();

  private queue: FrameRequest[] = [];
  private activeRequests = 0;
  private requestSeq = 0;
  private maxConcurrent = 4;
  private maxDecodedCache = 92;

  private currentTargetIndex = 0;
  private exactFrameFloat = 0;
  private lastRenderedFloat = -1;
  private currentDirection: 1 | -1 = 1;
  private needsRedraw = true;
  private posterImage: HTMLImageElement | null = null;

  private usingVideoFallback = false;
  private videoReady = false;
  private currentProgress = 0;
  private readySignaled = false;
  private destroyed = false;
  private readonly deferFullFill: boolean;
  private deferredEssentialsStarted = false;
  private deferredFillStarted = false;
  private deferTimerId: number | null = null;

  private cssWidth = 0;
  private dpr = 1;
  private resizeObserver: ResizeObserver | null = null;

  constructor(
    canvas: HTMLCanvasElement,
    fallbackVideo: HTMLVideoElement | null,
    callbacks: EngineCallbacks = {},
    deferFullFill = false
  ) {
    this.deferFullFill = deferFullFill;
    this.canvas = canvas;
    const context = canvas.getContext('2d', {
      alpha: false,
      desynchronized: true
    });
    if (!context) {
      throw new Error('2D canvas context unavailable');
    }
    this.ctx = context;
    this.fallbackVideo = fallbackVideo;
    if (this.fallbackVideo) {
      this.fallbackVideo.playsInline = true;
    }
    this.callbacks = callbacks;
  }

  public get frameCount(): number {
    return this.variant ? this.variant.frameCount : 0;
  }

  public get isUsingFallback(): boolean {
    return this.usingVideoFallback;
  }

  public get durationSeconds(): number {
    return this.manifest?.source.duration ?? 14.9167;
  }

  public get fps(): number {
    return this.variant?.fps ?? this.manifest?.source.fps ?? 24;
  }

  public async init(): Promise<void> {
    this.setupCanvasSizing();

    // Load poster immediately so canvas is never empty even during manifest fetch
    this.loadPoster('/assets/cinematic/poster.webp');

    try {
      const response = await fetch('/assets/cinematic/frame-manifest.json', {
        cache: 'default'
      });
      if (!response.ok) {
        throw new Error(`Manifest HTTP ${response.status}`);
      }
      this.manifest = (await response.json()) as FrameManifest;
      this.selectVariant();
      if (this.deferFullFill) {
        // Load only opening frame 0 right away so LCP/hero paints cleanly without starving intro-lens.mp4 or mobile TBT
        await this.fetchAndDecodeFrame(0).catch(() => undefined);
        if (!this.destroyed && !this.readySignaled) {
          this.readySignaled = true;
          this.needsRedraw = true;
          this.render();
          this.callbacks.onReady?.();
        }
        this.deferTimerId = window.setTimeout(() => {
          void this.warmEssentialKeyframes();
        }, 1800);
      } else {
        await this.preloadEssentialFrames();
        this.scheduleBackgroundFill();
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Manifest load failed';
      this.activateVideoFallback(msg);
    }
  }

  private setupCanvasSizing(): void {
    const resize = () => {
      if (this.destroyed) return;
      const rect = this.canvas.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width || window.innerWidth));
      const height = Math.max(1, Math.round(rect.height || window.innerHeight));
      const mobileCheck = this.detectMobileProfile(width);

      this.dpr = Math.min(window.devicePixelRatio || 1, mobileCheck ? 1.65 : 2);
      this.cssWidth = width;

      const pixelW = Math.round(width * this.dpr);
      const pixelH = Math.round(height * this.dpr);

      if (this.canvas.width !== pixelW || this.canvas.height !== pixelH) {
        this.canvas.width = pixelW;
        this.canvas.height = pixelH;
        this.needsRedraw = true;
      }

      if (this.manifest && mobileCheck !== this.isMobile) {
        this.handleVariantSwitch(mobileCheck);
      }
    };

    resize();
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(resize);
      this.resizeObserver.observe(this.canvas);
    } else {
      window.addEventListener('resize', resize, { passive: true });
    }
  }

  private detectMobileProfile(viewportWidth: number): boolean {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return true;
    const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
    return viewportWidth <= 820 || (lowCores && viewportWidth <= 1024);
  }

  private selectVariant(): void {
    if (!this.manifest) return;
    const vw = this.cssWidth || window.innerWidth;
    this.isMobile = this.detectMobileProfile(vw);
    this.variant = this.isMobile ? this.manifest.variants.mobile : this.manifest.variants.desktop;
    this.maxConcurrent = this.isMobile ? 3 : 5;
    this.maxDecodedCache = this.isMobile ? 64 : 120;
    this.buildAnchorSet();
  }

  private handleVariantSwitch(newIsMobile: boolean): void {
    if (!this.manifest) return;
    this.isMobile = newIsMobile;
    this.variant = newIsMobile ? this.manifest.variants.mobile : this.manifest.variants.desktop;
    this.maxConcurrent = newIsMobile ? 3 : 5;
    this.maxDecodedCache = newIsMobile ? 64 : 120;

    // Clear caches cleanly when switching between mobile/desktop resolution sequences
    for (const bmp of this.bitmapCache.values()) {
      if ('close' in bmp && typeof bmp.close === 'function') bmp.close();
    }
    this.bitmapCache.clear();
    this.blobCache.clear();
    this.inFlight.clear();
    this.failedFrames.clear();
    this.queue = [];
    this.lastRenderedFloat = -1;
    this.needsRedraw = true;

    this.buildAnchorSet();
    this.setProgress(this.currentProgress);
    this.scheduleBackgroundFill();
  }

  private buildAnchorSet(): void {
    this.anchorIndices.clear();
    const total = this.frameCount;
    if (total <= 0) return;
    const anchorStep = Math.max(1, Math.floor(total / 16));
    for (let i = 0; i < total; i += anchorStep) {
      this.anchorIndices.add(i);
    }
    this.anchorIndices.add(total - 1);
  }

  private loadPoster(src: string): void {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (this.destroyed) return;
      this.posterImage = img;
      this.needsRedraw = true;
      this.render();
    };
    img.src = src;
  }

  private async preloadEssentialFrames(): Promise<void> {
    const total = this.frameCount;
    if (total === 0) {
      this.activateVideoFallback('Empty frame sequence');
      return;
    }

    // Priority 1: Opening frames (first ~0.9s) + distributed anchor keyframes
    const openingCount = Math.min(total, this.isMobile ? 14 : 22);
    const essentialIndices: number[] = [];
    for (let i = 0; i < openingCount; i++) {
      essentialIndices.push(i);
    }
    for (const anchor of this.anchorIndices) {
      if (!essentialIndices.includes(anchor)) {
        essentialIndices.push(anchor);
      }
    }

    let completed = 0;
    const essentialTotal = essentialIndices.length;

    const notifyProgress = () => {
      completed++;
      this.callbacks.onProgress?.(Math.min(1, completed / essentialTotal), completed, essentialTotal);
    };

    // Race essential preload against a generous safety timeout so slow networks still enter smoothly
    const loadPromise = new Promise<void>((resolve) => {
      let pending = essentialIndices.length;
      const batchConcurrency = this.isMobile ? 4 : 6;
      let cursor = 0;

      const runNext = () => {
        if (this.destroyed) {
          resolve();
          return;
        }
        while (cursor < essentialIndices.length) {
          const idx = essentialIndices[cursor++];
          this.fetchAndDecodeFrame(idx)
            .catch(() => undefined)
            .finally(() => {
              notifyProgress();
              if (idx === 0) {
                this.needsRedraw = true;
                this.render();
              }
              pending--;
              if (pending <= 0) {
                resolve();
              } else {
                runNext();
              }
            });
          if (cursor >= batchConcurrency && pending > essentialIndices.length - batchConcurrency) {
            break;
          }
        }
      };

      const starters = Math.min(batchConcurrency, essentialIndices.length);
      for (let k = 0; k < starters; k++) runNext();
    });

    const safetyTimeout = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 4500);
    });

    await Promise.race([loadPromise, safetyTimeout]);

    if (!this.destroyed && !this.readySignaled) {
      this.readySignaled = true;
      this.needsRedraw = true;
      this.render();
      this.callbacks.onReady?.();
    }
  }

  public async warmEssentialKeyframes(): Promise<void> {
    if (this.destroyed || this.deferredEssentialsStarted || !this.manifest) return;
    this.deferredEssentialsStarted = true;
    if (this.deferTimerId !== null) {
      window.clearTimeout(this.deferTimerId);
      this.deferTimerId = null;
    }
    await this.preloadEssentialFrames();
  }

  public startFullBackgroundFill(): void {
    if (this.destroyed || this.deferredFillStarted || !this.manifest) return;
    this.deferredFillStarted = true;
    void this.warmEssentialKeyframes().then(() => {
      if (!this.destroyed) {
        this.scheduleBackgroundFill();
      }
    });
  }

  private scheduleBackgroundFill(): void {
    const total = this.frameCount;
    if (total === 0 || this.usingVideoFallback) return;

    // Enqueue remaining frames at low priority (Priority 3)
    for (let i = 0; i < total; i++) {
      if (!this.bitmapCache.has(i) && !this.blobCache.has(i)) {
        this.enqueue(i, 300 + i);
      }
    }
    this.pumpQueue();
  }

  public setProgress(progress: number): void {
    const clamped = Math.max(0, Math.min(1, progress));
    this.currentProgress = clamped;

    if (this.usingVideoFallback) {
      this.syncFallbackVideo(clamped);
      return;
    }

    const total = this.frameCount;
    if (total <= 0) return;

    const exact = clamped * (total - 1);
    this.exactFrameFloat = exact;
    const nextIndex = Math.min(total - 1, Math.max(0, Math.round(exact)));
    if (nextIndex !== this.currentTargetIndex) {
      this.currentDirection = nextIndex >= this.currentTargetIndex ? 1 : -1;
      this.currentTargetIndex = nextIndex;
      this.prioritizeWindow(nextIndex, this.currentDirection);
    }

    // If floor/ceil frame exists only in L2 Blob cache, trigger rapid off-thread decode immediately
    const floorIdx = Math.floor(exact);
    const ceilIdx = Math.min(total - 1, floorIdx + 1);
    if (!this.bitmapCache.has(floorIdx) && this.blobCache.has(floorIdx)) {
      void this.decodeFromBlobCache(floorIdx);
    }
    if (ceilIdx !== floorIdx && !this.bitmapCache.has(ceilIdx) && this.blobCache.has(ceilIdx)) {
      void this.decodeFromBlobCache(ceilIdx);
    }
  }

  private prioritizeWindow(center: number, direction: 1 | -1): void {
    const total = this.frameCount;
    const aheadCount = this.isMobile ? 18 : 28;
    const behindCount = this.isMobile ? 8 : 14;

    // Immediate current frame highest priority (0)
    this.enqueue(center, 0);

    // Priority 2A: Upcoming frames in current scroll direction
    for (let step = 1; step <= aheadCount; step++) {
      const idx = center + direction * step;
      if (idx >= 0 && idx < total) {
        this.enqueue(idx, step);
      }
    }

    // Priority 2B: Reverse buffer frames for seamless upward scrubbing
    for (let step = 1; step <= behindCount; step++) {
      const idx = center - direction * step;
      if (idx >= 0 && idx < total) {
        this.enqueue(idx, 40 + step);
      }
    }

    this.pumpQueue();
  }

  private enqueue(index: number, priority: number): void {
    if (
      index < 0 ||
      index >= this.frameCount ||
      this.bitmapCache.has(index) ||
      this.failedFrames.has(index)
    ) {
      return;
    }

    // If already in blob cache, decode without network
    if (this.blobCache.has(index)) {
      if (priority <= 45) {
        void this.decodeFromBlobCache(index);
      }
      return;
    }

    const existing = this.queue.find((item) => item.index === index);
    if (existing) {
      if (priority < existing.priority) {
        existing.priority = priority;
      }
      return;
    }

    if (!this.inFlight.has(index)) {
      this.queue.push({ index, priority, seq: ++this.requestSeq });
    }
  }

  private pumpQueue(): void {
    if (this.destroyed || this.usingVideoFallback) return;

    while (this.activeRequests < this.maxConcurrent && this.queue.length > 0) {
      // Pick highest priority (smallest priority number)
      let bestPos = 0;
      for (let i = 1; i < this.queue.length; i++) {
        if (this.queue[i].priority < this.queue[bestPos].priority) {
          bestPos = i;
        }
      }
      const [task] = this.queue.splice(bestPos, 1);
      if (!task || this.bitmapCache.has(task.index) || this.inFlight.has(task.index)) {
        continue;
      }

      this.activeRequests++;
      this.fetchAndDecodeFrame(task.index)
        .catch(() => undefined)
        .finally(() => {
          this.activeRequests--;
          if (Math.abs(task.index - this.currentTargetIndex) <= 2) {
            this.needsRedraw = true;
          }
          this.pumpQueue();
        });
    }
  }

  private async fetchAndDecodeFrame(index: number): Promise<void> {
    if (!this.variant || this.destroyed) return;
    if (this.bitmapCache.has(index)) return;
    if (this.blobCache.has(index)) {
      await this.decodeFromBlobCache(index);
      return;
    }
    if (this.inFlight.has(index)) return;

    const frameFile = this.variant.frames[index];
    if (!frameFile) return;

    const url = `${this.variant.basePath}${frameFile}`;
    this.inFlight.add(index);

    try {
      const resp = await fetch(url, { cache: 'force-cache' });
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const blob = await resp.blob();
      if (this.destroyed) return;

      this.blobCache.set(index, blob);

      // Decode immediately if near playback head or anchor; background frames stay in blobCache until near
      const distance = Math.abs(index - this.currentTargetIndex);
      const decodeRadius = this.isMobile ? 22 : 38;
      if (distance <= decodeRadius || this.anchorIndices.has(index)) {
        await this.decodeBlob(index, blob);
      }
    } catch {
      this.failedFrames.add(index);
      if (this.failedFrames.size >= 12 && this.bitmapCache.size === 0) {
        this.activateVideoFallback('Multiple frame fetch failures');
      }
    } finally {
      this.inFlight.delete(index);
    }
  }

  private async decodeFromBlobCache(index: number): Promise<void> {
    if (this.bitmapCache.has(index) || this.decodeInFlight.has(index)) return;
    const blob = this.blobCache.get(index);
    if (!blob) return;
    await this.decodeBlob(index, blob);
  }

  private async decodeBlob(index: number, blob: Blob): Promise<void> {
    if (this.destroyed || this.bitmapCache.has(index) || this.decodeInFlight.has(index)) return;
    this.decodeInFlight.add(index);
    try {
      let decoded: ImageBitmap | HTMLImageElement;
      if (typeof createImageBitmap === 'function') {
        decoded = await createImageBitmap(blob);
      } else {
        decoded = await this.decodeViaImageElement(blob);
      }
      if (this.destroyed) {
        if ('close' in decoded && typeof decoded.close === 'function') decoded.close();
        return;
      }
      this.bitmapCache.set(index, decoded);
      this.evictDistantBitmaps();

      if (index === this.currentTargetIndex) {
        this.needsRedraw = true;
      }
    } catch {
      this.failedFrames.add(index);
    } finally {
      this.decodeInFlight.delete(index);
    }
  }

  private decodeViaImageElement(blob: Blob): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const objUrl = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(objUrl);
        resolve(img);
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(objUrl);
        reject(err);
      };
      img.src = objUrl;
    });
  }

  private evictDistantBitmaps(): void {
    if (this.bitmapCache.size <= this.maxDecodedCache) return;

    // Sort candidates by distance from current target, preserving pinned anchor keyframes
    const entries: { index: number; distance: number }[] = [];
    for (const key of this.bitmapCache.keys()) {
      if (!this.anchorIndices.has(key)) {
        entries.push({ index: key, distance: Math.abs(key - this.currentTargetIndex) });
      }
    }
    entries.sort((a, b) => b.distance - a.distance);

    const excess = this.bitmapCache.size - this.maxDecodedCache;
    for (let i = 0; i < excess && i < entries.length; i++) {
      const victim = entries[i].index;
      const bmp = this.bitmapCache.get(victim);
      if (bmp && 'close' in bmp && typeof bmp.close === 'function') {
        bmp.close();
      }
      this.bitmapCache.delete(victim);
    }
  }

  private findBestAvailableFrame(target: number): { index: number; source: ImageBitmap | HTMLImageElement } | null {
    const exact = this.bitmapCache.get(target);
    if (exact) return { index: target, source: exact };

    const total = this.frameCount;
    for (let offset = 1; offset < total; offset++) {
      const prev = target - offset;
      if (prev >= 0) {
        const bmpPrev = this.bitmapCache.get(prev);
        if (bmpPrev) return { index: prev, source: bmpPrev };
      }
      const next = target + offset;
      if (next < total) {
        const bmpNext = this.bitmapCache.get(next);
        if (bmpNext) return { index: next, source: bmpNext };
      }
    }

    return null;
  }

  public render(force = false): void {
    if (this.destroyed) return;

    if (this.usingVideoFallback) {
      this.renderVideoFallbackFrame();
      return;
    }

    if (!force && !this.needsRedraw && Math.abs(this.lastRenderedFloat - this.exactFrameFloat) < 0.015) {
      return;
    }

    const total = this.frameCount;
    const floorIdx = Math.min(total - 1, Math.max(0, Math.floor(this.exactFrameFloat)));
    const ceilIdx = Math.min(total - 1, floorIdx + 1);
    const frac = this.exactFrameFloat - floorIdx;

    const floorBmp = this.bitmapCache.get(floorIdx);
    const ceilBmp = ceilIdx !== floorIdx ? this.bitmapCache.get(ceilIdx) : undefined;

    if (floorBmp && ceilBmp && frac > 0.05 && frac < 0.95) {
      this.drawBlendedFrames(floorBmp, ceilBmp, frac);
      this.lastRenderedFloat = this.exactFrameFloat;
      this.needsRedraw = false;
      return;
    }

    const best = this.findBestAvailableFrame(this.currentTargetIndex);
    if (best) {
      this.drawFrameSource(best.source);
      this.lastRenderedFloat = this.exactFrameFloat;
      this.needsRedraw = best.index !== this.currentTargetIndex;
      return;
    }

    // Poster fallback while very first frame decodes
    if (this.posterImage && this.posterImage.complete) {
      this.drawFrameSource(this.posterImage);
      this.needsRedraw = true;
    }
  }

  private drawBlendedFrames(
    baseSource: CanvasImageSource & { width: number; height: number },
    nextSource: CanvasImageSource & { width: number; height: number },
    alpha: number
  ): void {
    this.ctx.save();
    this.ctx.globalAlpha = 1;
    this.drawFrameSource(baseSource, true, false);
    this.ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    this.drawFrameSource(nextSource, false, true);
    this.ctx.restore();
  }

  private drawFrameSource(
    source: CanvasImageSource & { width: number; height: number },
    clearBackdrop = true,
    drawVignette = true
  ): void {
    const cw = this.canvas.width;
    const ch = this.canvas.height;
    if (cw === 0 || ch === 0) return;

    const iw = 'naturalWidth' in source && typeof (source as HTMLImageElement).naturalWidth === 'number'
      ? (source as HTMLImageElement).naturalWidth
      : source.width;
    const ih = 'naturalHeight' in source && typeof (source as HTMLImageElement).naturalHeight === 'number'
      ? (source as HTMLImageElement).naturalHeight
      : source.height;
    if (!iw || !ih) return;

    const ctx = this.ctx;
    if (clearBackdrop) {
      ctx.fillStyle = '#05060a';
      ctx.fillRect(0, 0, cw, ch);
    }

    // Full-screen bleed cover on both desktop and mobile (centered on hero subject)
    // so the video occupies 100% of the screen without white bars or boxed frames.
    const scale = Math.max(cw / iw, ch / ih);

    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.5;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(source, dx, dy, dw, dh);

    if (drawVignette) {
      // Very subtle edge gradient along top/bottom only to keep floating typography crisp
      const fadeH = Math.min(80 * this.dpr, ch * 0.16);
      const botGrad = ctx.createLinearGradient(0, ch - fadeH, 0, ch);
      botGrad.addColorStop(0, 'rgba(5, 6, 10, 0)');
      botGrad.addColorStop(1, 'rgba(5, 6, 10, 0.42)');
      ctx.fillStyle = botGrad;
      ctx.fillRect(0, ch - fadeH, cw, fadeH);
    }
  }

  private activateVideoFallback(reason: string): void {
    if (this.usingVideoFallback || this.destroyed) return;
    this.usingVideoFallback = true;
    this.callbacks.onFallbackActivated?.(reason);

    // Crawlers: never inject the decorative <video> (Google would report "video isn't on a watch page").
    // Keep the poster frame and signal ready; real watch pages live under /videos/.
    if (typeof navigator !== 'undefined' && /bot|crawl|spider|slurp|google-inspectiontool|lighthouse|headless/i.test(navigator.userAgent || '')) {
      if (!this.readySignaled) {
        this.readySignaled = true;
        this.callbacks.onProgress?.(1, 1, 1);
        this.callbacks.onReady?.();
      }
      return;
    }

    if (!this.fallbackVideo) {
      const vid = document.createElement('video');
      vid.id = 'cinema-fallback-video';
      vid.className = 'cinema-fallback-video';
      vid.muted = true;
      vid.playsInline = true;
      vid.preload = 'auto';
      vid.poster = '/assets/cinematic/poster.webp';
      vid.setAttribute('aria-hidden', 'true');
      this.canvas.parentElement?.appendChild(vid);
      this.fallbackVideo = vid;
    }

    if (this.fallbackVideo) {
      this.fallbackVideo.src = '/assets/cinematic/original.mp4';
      this.fallbackVideo.muted = true;
      this.fallbackVideo.playsInline = true;
      this.fallbackVideo.preload = 'auto';

      const finishReady = () => {
        this.videoReady = true;
        this.renderVideoFallbackFrame();
        if (!this.readySignaled) {
          this.readySignaled = true;
          this.callbacks.onProgress?.(1, 1, 1);
          this.callbacks.onReady?.();
        }
      };

      this.fallbackVideo.addEventListener('loadeddata', finishReady, { once: true });
      this.fallbackVideo.addEventListener('seeked', () => this.renderVideoFallbackFrame());
      this.fallbackVideo.load();
    }

    window.setTimeout(() => {
      if (!this.readySignaled && !this.destroyed) {
        this.readySignaled = true;
        this.callbacks.onProgress?.(1, 1, 1);
        this.callbacks.onReady?.();
      }
    }, 1800);
  }

  private syncFallbackVideo(progress: number): void {
    if (!this.fallbackVideo || !this.videoReady) return;
    const duration = this.fallbackVideo.duration || 14.9;
    const targetTime = Math.max(0, Math.min(duration - 0.04, progress * duration));
    if (Math.abs(this.fallbackVideo.currentTime - targetTime) > 0.03) {
      try {
        this.fallbackVideo.currentTime = targetTime;
      } catch {
        // Ignore seek errors while metadata settles
      }
    }
  }

  private renderVideoFallbackFrame(): void {
    if (!this.fallbackVideo || !this.videoReady || this.fallbackVideo.videoWidth === 0) {
      if (this.posterImage && this.posterImage.complete) {
        this.drawFrameSource(this.posterImage);
      }
      return;
    }

    const cw = this.canvas.width;
    const ch = this.canvas.height;
    const iw = this.fallbackVideo.videoWidth;
    const ih = this.fallbackVideo.videoHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.5;

    this.ctx.fillStyle = '#05060a';
    this.ctx.fillRect(0, 0, cw, ch);
    this.ctx.drawImage(this.fallbackVideo, dx, dy, dw, dh);
  }

  public destroy(): void {
    this.destroyed = true;
    if (this.deferTimerId !== null) {
      window.clearTimeout(this.deferTimerId);
      this.deferTimerId = null;
    }
    this.queue = [];
    this.resizeObserver?.disconnect();

    for (const bmp of this.bitmapCache.values()) {
      if ('close' in bmp && typeof bmp.close === 'function') bmp.close();
    }
    this.bitmapCache.clear();
    this.blobCache.clear();
    this.inFlight.clear();
  }
}
