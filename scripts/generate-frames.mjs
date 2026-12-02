#!/usr/bin/env node
/**
 * RASLAN MEDIA — Automated Cinematic Asset Pipeline
 *
 * Converts the source MP4 into:
 *   - public/assets/cinematic/original.mp4      (unmodified backup + video fallback)
 *   - public/assets/cinematic/frames/           (1920x1080 WebP sequence for desktop)
 *   - public/assets/cinematic/frames-mobile/    (960x540 WebP sequence for mobile)
 *   - public/assets/cinematic/poster.webp       (high-res initial frame poster)
 *   - public/assets/cinematic/frame-manifest.json
 *   - public/assets/stills/                     (curated high-res stills from source video)
 *   - public/assets/brand/                      (logo mark, dark-theme logo, favicons, OG cover)
 *
 * Usage:
 *   npm run generate-frames
 *   node scripts/generate-frames.mjs --source ./path/to/new-video.mp4
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const CINEMATIC_DIR = path.join(PUBLIC_DIR, 'assets', 'cinematic');
const DESKTOP_FRAMES_DIR = path.join(CINEMATIC_DIR, 'frames');
const MOBILE_FRAMES_DIR = path.join(CINEMATIC_DIR, 'frames-mobile');
const STILLS_DIR = path.join(PUBLIC_DIR, 'assets', 'stills');
const BRAND_DIR = path.join(PUBLIC_DIR, 'assets', 'brand');

const CANONICAL_MP4 = path.join(CINEMATIC_DIR, 'original.mp4');
const MANIFEST_PATH = path.join(CINEMATIC_DIR, 'frame-manifest.json');
const POSTER_PATH = path.join(CINEMATIC_DIR, 'poster.webp');

const DEFAULT_ROOT_LOGO = path.join(ROOT_DIR, 'شعار راسلان ميديا ثلاثي الأبعاد.png');

function parseArgs(argv) {
  const opts = { source: null, forceCopy: false, skipBrand: false, desktopFps: 48 };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--source' && argv[i + 1]) {
      opts.source = path.resolve(ROOT_DIR, argv[++i]);
    } else if (arg === '--fps' && argv[i + 1]) {
      opts.desktopFps = Math.max(24, Math.min(60, Number(argv[++i]) || 48));
    } else if (arg === '--from-root') {
      opts.forceCopy = true;
    } else if (arg === '--skip-brand') {
      opts.skipBrand = true;
    }
  }
  return opts;
}

function assertToolAvailable(toolName) {
  const res = spawnSync(toolName, ['-version'], { stdio: 'pipe', encoding: 'utf8' });
  if (res.error || res.status !== 0) {
    console.error(`\n[ERROR] Required tool "${toolName}" was not found or failed to execute.`);
    console.error('Please install FFmpeg (which includes ffmpeg and ffprobe) and ensure it is on your PATH:');
    console.error('  - Windows (winget): winget install Gyan.FFmpeg');
    console.error('  - Windows (choco):  choco install ffmpeg');
    console.error('  - macOS (brew):     brew install ffmpeg');
    console.error('  - Linux (apt):      sudo apt update && sudo apt install -y ffmpeg\n');
    process.exit(1);
  }
}

function findRootSourceMp4() {
  const preferred = path.join(ROOT_DIR, 'Cinematic_film_production_journey_df2c2cda__1080p.mp4');
  if (fs.existsSync(preferred)) return preferred;

  const entries = fs.readdirSync(ROOT_DIR, { withFileTypes: true });
  const mp4s = entries
    .filter((e) => e.isFile() && e.name.toLowerCase().endsWith('.mp4'))
    .map((e) => path.join(ROOT_DIR, e.name));

  if (mp4s.length === 0) return null;
  mp4s.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  return mp4s[0];
}

function ensureSourceMp4(opts) {
  fs.mkdirSync(CINEMATIC_DIR, { recursive: true });

  if (opts.source) {
    if (!fs.existsSync(opts.source)) {
      console.error(`[ERROR] Specified source MP4 not found: ${opts.source}`);
      process.exit(1);
    }
    console.log(`[1/6] Copying source video -> ${path.relative(ROOT_DIR, CANONICAL_MP4)}`);
    fs.copyFileSync(opts.source, CANONICAL_MP4);
    return CANONICAL_MP4;
  }

  const rootMp4 = findRootSourceMp4();
  if (!fs.existsSync(CANONICAL_MP4) || opts.forceCopy) {
    if (!rootMp4) {
      console.error('[ERROR] No source MP4 found in root or public/assets/cinematic/original.mp4');
      process.exit(1);
    }
    console.log(`[1/6] Preserving untouched original & copying to ${path.relative(ROOT_DIR, CANONICAL_MP4)}`);
    fs.copyFileSync(rootMp4, CANONICAL_MP4);
  } else {
    console.log(`[1/6] Using existing ${path.relative(ROOT_DIR, CANONICAL_MP4)}`);
  }

  return CANONICAL_MP4;
}

function probeVideo(videoPath) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'quiet', '-print_format', 'json', '-show_format', '-show_streams', videoPath],
    { encoding: 'utf8' }
  );
  const parsed = JSON.parse(out);
  const videoStream = parsed.streams.find((s) => s.codec_type === 'video');
  if (!videoStream) {
    throw new Error('No video stream found in source MP4');
  }
  const [num, den] = (videoStream.r_frame_rate || '24/1').split('/').map(Number);
  const fps = den ? num / den : 24;
  const duration = Number(videoStream.duration || parsed.format.duration || 0);
  const nbFrames = Number(videoStream.nb_frames || Math.round(duration * fps));
  return {
    width: Number(videoStream.width),
    height: Number(videoStream.height),
    fps: Number(fps.toFixed(3)),
    duration: Number(duration.toFixed(4)),
    nbFrames,
    codec: videoStream.codec_name
  };
}

function cleanFrameDirectory(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
  for (const file of fs.readdirSync(dirPath)) {
    if (file.endsWith('.webp') || file.endsWith('.png') || file.endsWith('.jpg')) {
      fs.unlinkSync(path.join(dirPath, file));
    }
  }
}

function extractSequence({ inputPath, outputDir, vfFilter, quality, fpsMode }) {
  cleanFrameDirectory(outputDir);
  const pattern = path.join(outputDir, 'frame_%04d.webp');
  const args = ['-y', '-v', 'error', '-i', inputPath];
  if (vfFilter) {
    args.push('-vf', vfFilter);
  }
  if (fpsMode) {
    args.push('-fps_mode', fpsMode);
  }
  args.push(
    '-c:v',
    'libwebp',
    '-lossless',
    '0',
    '-q:v',
    String(quality),
    '-compression_level',
    '4',
    '-preset',
    'picture',
    pattern
  );
  execFileSync('ffmpeg', args, { stdio: 'inherit' });

  const files = fs
    .readdirSync(outputDir)
    .filter((name) => /^frame_\d{4}\.webp$/.test(name))
    .sort();

  let totalBytes = 0;
  for (const name of files) {
    totalBytes += fs.statSync(path.join(outputDir, name)).size;
  }

  return { files, totalBytes };
}

function generateCuratedStills(videoPath, meta) {
  fs.mkdirSync(STILLS_DIR, { recursive: true });
  const total = Math.max(1, meta.nbFrames);
  // Relative points aligned to the 5-scene camera journey so custom replacements work cleanly too
  const stillSpecs = [
    { name: 'still-camera.webp', ratio: 0.045, width: 1440 },
    { name: 'still-lens-iris.webp', ratio: 0.155, width: 1440 },
    { name: 'still-soundstage.webp', ratio: 0.27, width: 1440 },
    { name: 'still-director-monitor.webp', ratio: 0.39, width: 1440 },
    { name: 'still-color-suite.webp', ratio: 0.545, width: 1440 },
    { name: 'still-node-graph.webp', ratio: 0.59, width: 1440 },
    { name: 'still-commercial-bottle.webp', ratio: 0.725, width: 1440 },
    { name: 'still-splash-finale.webp', ratio: 0.992, width: 1440 }
  ];

  for (const spec of stillSpecs) {
    const frameIndex = Math.min(total - 1, Math.max(0, Math.round(spec.ratio * (total - 1))));
    const outPath = path.join(STILLS_DIR, spec.name);
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-v',
        'error',
        '-i',
        videoPath,
        '-vf',
        `select='eq(n,${frameIndex})',scale=${spec.width}:-2`,
        '-frames:v',
        '1',
        '-c:v',
        'libwebp',
        '-q:v',
        '86',
        outPath
      ],
      { stdio: 'inherit' }
    );
  }

  // Generate crisp opening poster from early well-lit camera frame (~frame 14 on 358-frame film)
  const posterIndex = Math.min(total - 1, Math.round(total * 0.04));
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-v',
      'error',
      '-i',
      videoPath,
      '-vf',
      `select='eq(n,${posterIndex})'`,
      '-frames:v',
      '1',
      '-c:v',
      'libwebp',
      '-q:v',
      '84',
      POSTER_PATH
    ],
    { stdio: 'inherit' }
  );
}

function generateBrandAssets() {
  fs.mkdirSync(BRAND_DIR, { recursive: true });
  if (!fs.existsSync(DEFAULT_ROOT_LOGO)) {
    console.warn(`[WARN] Logo PNG not found at ${DEFAULT_ROOT_LOGO}; skipping brand derivation.`);
    return;
  }

  // 1. Tight-cropped 3D R filmstrip emblem (Y:90..692, X:348..1262 -> 914x602)
  const markPng = path.join(BRAND_DIR, 'logo-mark.png');
  const markWebp = path.join(BRAND_DIR, 'logo-mark.webp');
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-v',
      'error',
      '-i',
      DEFAULT_ROOT_LOGO,
      '-vf',
      'crop=914:602:348:90,scale=512:-1:flags=lanczos',
      '-frames:v',
      '1',
      markPng
    ],
    { stdio: 'inherit' }
  );
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-v',
      'error',
      '-i',
      markPng,
      '-c:v',
      'libwebp',
      '-lossless',
      '0',
      '-q:v',
      '92',
      '-frames:v',
      '1',
      markWebp
    ],
    { stdio: 'inherit' }
  );

  // 1b. Full original light-theme logo (preserves dark-navy "MEDIA PRODUCTION" text crisply for light pages)
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-v',
      'error',
      '-i',
      DEFAULT_ROOT_LOGO,
      '-vf',
      'crop=1400:816:80:88,scale=900:-1:flags=lanczos',
      '-c:v',
      'libwebp',
      '-q:v',
      '92',
      '-frames:v',
      '1',
      path.join(BRAND_DIR, 'logo-full-light.webp')
    ],
    { stdio: 'inherit' }
  );

  // 2. Dark-theme full logo: preserves vibrant 3D R + RASLAN MEDIA + gradient bars,
  //    while lifting the dark-navy "MEDIA PRODUCTION" text (X:270..1280, Y:845..902) to crisp metallic silver.
  const rawBuffer = execFileSync(
    'ffmpeg',
    ['-v', 'quiet', '-i', DEFAULT_ROOT_LOGO, '-vf', 'format=rgba', '-f', 'rawvideo', '-'],
    { maxBuffer: 16 * 1024 * 1024 }
  );
  const W = 1536;
  const H = 1024;
  if (rawBuffer.length === W * H * 4) {
    const out = Buffer.from(rawBuffer);
    for (let y = 845; y <= 902; y++) {
      for (let x = 270; x <= 1280; x++) {
        const idx = (y * W + x) * 4;
        const a = out[idx + 3];
        if (a > 12) {
          const r = out[idx];
          const g = out[idx + 1];
          const b = out[idx + 2];
          // Recolor dark-navy glyph pixels to cool silver-white (#dce4f2)
          if (r + g + b < 240) {
            out[idx] = 220;
            out[idx + 1] = 228;
            out[idx + 2] = 242;
          }
        }
      }
    }
    const tmpFullRaw = path.join(BRAND_DIR, '.tmp-full-dark.rgba');
    fs.writeFileSync(tmpFullRaw, out);
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-v',
        'error',
        '-f',
        'rawvideo',
        '-pixel_format',
        'rgba',
        '-video_size',
        `${W}x${H}`,
        '-i',
        tmpFullRaw,
        '-vf',
        'crop=1400:816:80:88,scale=900:-1:flags=lanczos',
        '-c:v',
        'libwebp',
        '-q:v',
        '92',
        '-frames:v',
        '1',
        path.join(BRAND_DIR, 'logo-full-dark.webp')
      ],
      { stdio: 'inherit' }
    );
    fs.unlinkSync(tmpFullRaw);
  }

  // 3. Favicons & Apple Touch Icon (dark obsidian backdrop with centered 3D R emblem)
  const faviconTargets = [
    { file: 'favicon-32.png', size: 32, pad: 24 },
    { file: 'favicon-192.png', size: 192, pad: 152 },
    { file: 'favicon-512.png', size: 512, pad: 400 },
    { file: 'apple-touch-icon.png', size: 180, pad: 142 }
  ];
  for (const target of faviconTargets) {
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-v',
        'error',
        '-f',
        'lavfi',
        '-i',
        `color=c=#06070b:s=${target.size}x${target.size}`,
        '-i',
        markPng,
        '-filter_complex',
        `[1:v]scale=${target.pad}:-1:flags=lanczos[fg];[0:v][fg]overlay=(W-w)/2:(H-h)/2`,
        '-frames:v',
        '1',
        path.join(BRAND_DIR, target.file)
      ],
      { stdio: 'inherit' }
    );
  }

  // 4. Open Graph social preview cover (1200x630)
  const cameraStill = path.join(STILLS_DIR, 'still-camera.webp');
  if (fs.existsSync(cameraStill)) {
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-v',
        'error',
        '-i',
        cameraStill,
        '-i',
        path.join(BRAND_DIR, 'logo-full-dark.webp'),
        '-filter_complex',
        '[0:v]scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630,eq=brightness=-0.12:contrast=1.08[bg];[1:v]scale=520:-1[logo];[bg][logo]overlay=(W-w)/2:(H-h)/2',
        '-c:v',
        'libwebp',
        '-q:v',
        '86',
        '-frames:v',
        '1',
        path.join(BRAND_DIR, 'og-cover.webp')
      ],
      { stdio: 'inherit' }
    );
  }
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  assertToolAvailable('ffmpeg');
  assertToolAvailable('ffprobe');

  const sourceMp4 = ensureSourceMp4(opts);
  const meta = probeVideo(sourceMp4);
  console.log(
    `[2/6] Probed video: ${meta.width}x${meta.height} @ ${meta.fps}fps, ${meta.duration}s (~${meta.nbFrames} frames)`
  );

  const targetDesktopFps = Math.max(meta.fps, opts.desktopFps);
  const needsInterp = targetDesktopFps > meta.fps + 0.5;
  console.log(
    `[3/6] Generating desktop ${meta.width}x${meta.height} WebP sequence (${targetDesktopFps}fps${
      needsInterp ? ' optical-flow interpolated' : ''
    })...`
  );
  const desktop = extractSequence({
    inputPath: sourceMp4,
    outputDir: DESKTOP_FRAMES_DIR,
    vfFilter: needsInterp
      ? `minterpolate=fps=${targetDesktopFps}:mi_mode=mci:mc_mode=obmc:me_mode=bilat`
      : null,
    quality: 78,
    fpsMode: needsInterp ? 'vfr' : 'passthrough'
  });
  console.log(
    `      -> ${desktop.files.length} desktop frames (${(desktop.totalBytes / (1024 * 1024)).toFixed(2)} MB)`
  );

  const mobileFps = Math.round(meta.fps);
  console.log(`[4/6] Generating mobile 540p WebP sequence (${mobileFps}fps full native frames)...`);
  const mobile = extractSequence({
    inputPath: sourceMp4,
    outputDir: MOBILE_FRAMES_DIR,
    vfFilter: `scale=960:-2:flags=lanczos`,
    quality: 74,
    fpsMode: 'passthrough'
  });
  console.log(
    `      -> ${mobile.files.length} mobile frames (${(mobile.totalBytes / (1024 * 1024)).toFixed(2)} MB)`
  );

  console.log('[5/6] Generating poster & curated editorial stills...');
  generateCuratedStills(sourceMp4, meta);

  if (!opts.skipBrand) {
    console.log('[6/6] Processing brand logo & favicons...');
    generateBrandAssets();
  }

  const aspect = Number((meta.width / meta.height).toFixed(6));
  const manifest = {
    version: 1,
    generatedAt: new Date().toISOString(),
    source: {
      fallbackVideo: '/assets/cinematic/original.mp4',
      poster: '/assets/cinematic/poster.webp',
      width: meta.width,
      height: meta.height,
      aspectRatio: aspect,
      fps: meta.fps,
      duration: meta.duration
    },
    variants: {
      desktop: {
        basePath: '/assets/cinematic/frames/',
        width: meta.width,
        height: meta.height,
        fps: targetDesktopFps,
        frameCount: desktop.files.length,
        totalBytes: desktop.totalBytes,
        frames: desktop.files
      },
      mobile: {
        basePath: '/assets/cinematic/frames-mobile/',
        width: 960,
        height: Math.round(960 / aspect / 2) * 2,
        fps: mobileFps,
        frameCount: mobile.files.length,
        totalBytes: mobile.totalBytes,
        frames: mobile.files
      }
    },
    scenes: [
      { id: 'awakening', index: 1, start: 0.0, end: 0.17 },
      { id: 'production', index: 2, start: 0.17, end: 0.45 },
      { id: 'post-production', index: 3, start: 0.45, end: 0.64 },
      { id: 'masterpiece', index: 4, start: 0.64, end: 0.91 },
      { id: 'endless-creativity', index: 5, start: 0.91, end: 1.0 }
    ]
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`\n[DONE] Manifest written to ${path.relative(ROOT_DIR, MANIFEST_PATH)}`);
}

main();
