#!/usr/bin/env node
/**
 * RASLAN MEDIA — Cinematic Asset Validator
 * Verifies manifest integrity, sequential WebP naming, valid RIFF/WEBP headers,
 * non-zero file sizes, fallback video presence, and brand/still assets.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const MANIFEST_PATH = path.join(PUBLIC_DIR, 'assets', 'cinematic', 'frame-manifest.json');

function assertWebpFile(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing file: ${path.relative(ROOT_DIR, filePath)}`);
  }
  const stat = fs.statSync(filePath);
  if (stat.size < 128) {
    throw new Error(`File too small (${stat.size} B): ${path.relative(ROOT_DIR, filePath)}`);
  }
  const fd = fs.openSync(filePath, 'r');
  const header = Buffer.alloc(12);
  fs.readSync(fd, header, 0, 12, 0);
  fs.closeSync(fd);
  if (header.toString('ascii', 0, 4) !== 'RIFF' || header.toString('ascii', 8, 12) !== 'WEBP') {
    throw new Error(`Invalid WebP header in ${path.relative(ROOT_DIR, filePath)}`);
  }
}

function validateVariant(name, variant) {
  if (!variant || !Array.isArray(variant.frames) || variant.frames.length === 0) {
    throw new Error(`Variant "${name}" has no frames in manifest.`);
  }
  if (variant.frameCount !== variant.frames.length) {
    throw new Error(`Variant "${name}" frameCount mismatch (${variant.frameCount} vs ${variant.frames.length}).`);
  }

  const relBase = variant.basePath.replace(/^\//, '');
  const dirPath = path.join(PUBLIC_DIR, relBase);
  const actualFiles = fs
    .readdirSync(dirPath)
    .filter((f) => f.endsWith('.webp'))
    .sort();

  if (actualFiles.length !== variant.frames.length) {
    throw new Error(
      `Variant "${name}" disk file count (${actualFiles.length}) != manifest (${variant.frames.length}).`
    );
  }

  for (let i = 0; i < variant.frames.length; i++) {
    const expected = `frame_${String(i + 1).padStart(4, '0')}.webp`;
    if (variant.frames[i] !== expected) {
      throw new Error(`Variant "${name}" numbering gap at index ${i}: got ${variant.frames[i]}, expected ${expected}`);
    }
    assertWebpFile(path.join(dirPath, expected));
  }

  console.log(
    `[OK] Variant "${name}": ${variant.frames.length} sequential WebP frames (${variant.width}x${variant.height}, ${(
      variant.totalBytes /
      (1024 * 1024)
    ).toFixed(2)} MB)`
  );
}

function main() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    throw new Error(`Missing manifest at ${MANIFEST_PATH}. Run "npm run generate-frames" first.`);
  }
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

  const fallbackPath = path.join(PUBLIC_DIR, manifest.source.fallbackVideo.replace(/^\//, ''));
  if (!fs.existsSync(fallbackPath) || fs.statSync(fallbackPath).size < 100_000) {
    throw new Error(`Fallback MP4 missing or invalid: ${fallbackPath}`);
  }
  console.log(`[OK] Fallback MP4 present (${(fs.statSync(fallbackPath).size / (1024 * 1024)).toFixed(2)} MB)`);

  const posterPath = path.join(PUBLIC_DIR, manifest.source.poster.replace(/^\//, ''));
  assertWebpFile(posterPath);
  console.log('[OK] Poster WebP valid');

  validateVariant('desktop', manifest.variants.desktop);
  validateVariant('mobile', manifest.variants.mobile);

  const requiredBrand = [
    'logo-mark.webp',
    'logo-mark-160.webp',
    'logo-full-dark.webp',
    'logo-full-light.webp',
    'favicon-32.png',
    'favicon-192.png',
    'favicon-512.png',
    'og-cover.webp',
    'intro-lens-anim.webp',
    'intro-lens-anim.mp4',
    'intro-lens-end.webp'
  ];
  for (const file of requiredBrand) {
    const p = path.join(PUBLIC_DIR, 'assets', 'brand', file);
    if (!fs.existsSync(p) || fs.statSync(p).size === 0) {
      throw new Error(`Missing brand asset: ${file}`);
    }
    if (file.endsWith('.webp')) {
      assertWebpFile(p);
    }
  }
  console.log('[OK] All brand assets valid');

  const stillsDir = path.join(PUBLIC_DIR, 'assets', 'stills');
  const stills = fs.readdirSync(stillsDir).filter((f) => f.endsWith('.webp'));
  if (stills.length < 8) {
    throw new Error(`Expected at least 8 curated stills, found ${stills.length}`);
  }
  for (const still of stills) {
    assertWebpFile(path.join(stillsDir, still));
  }
  console.log(`[OK] ${stills.length} curated editorial stills valid`);
  console.log('\n[PASS] All cinematic assets validated successfully.');
}

main();
