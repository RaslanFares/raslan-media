# RASLAN MEDIA — Media Production (`raslanmedia.raslans.net`)

Interactive cinematic website built around **The Camera Journey** — a scroll-controlled WebP frame sequence with choreographed HTML overlays, bilingual English/Arabic support (`LTR` / `RTL`), editorial service cards, filterable portfolio showcase with cinema video modal, 4-stage production timeline, and a production brief builder.

---

## Quick Start

```bash
npm install
npm run dev
```

Build production static output into `dist/`:

```bash
npm run build
npm run preview
```

---

## Automated Video-to-WebP Frame Pipeline

The original MP4 (`Cinematic_film_production_journey_df2c2cda__1080p.mp4`) and original 3D logo PNG (`شعار راسلان ميديا ثلاثي الأبعاد.png`) are preserved untouched in the project root.

To regenerate all cinematic frames, manifest, curated editorial stills, and brand assets from the canonical MP4 (or a replacement MP4):

```bash
# Regenerate from public/assets/cinematic/original.mp4
npm run generate-frames

# Or supply a new replacement MP4 file
node scripts/generate-frames.mjs --source ./path/to/new-video.mp4

# Validate all generated WebP headers, sequential numbering, and manifest counts
npm run validate-assets
```

### Generated Asset Structure

```
public/assets/
├── brand/
│   ├── logo-mark.webp / .png
│   ├── logo-full-dark.webp
│   ├── favicon-32.png / favicon-192.png / apple-touch-icon.png
│   └── og-cover.webp
├── stills/
│   └── still-*.webp            # Extracted directly from authentic video scenes
└── cinematic/
    ├── original.mp4            # Unmodified video backup & automatic browser fallback
    ├── poster.webp             # Instant opening canvas poster
    ├── frame-manifest.json     # Auto-generated frame counts, dimensions, fps & scene ranges
    ├── frames/                 # Desktop 1920x1080 48fps WebP sequence
    └── frames-mobile/          # Mobile 960x540 24fps WebP sequence
```

**Requirements:** FFmpeg & FFprobe on `PATH`.

---

## Editing Website Content & Contact Channels

- **Copy, Services, Portfolio, Process & Verified Contact Channels:** edit `src/data/content.ts` (`STUDIO_CONFIG`, `UI_COPY`, `SERVICES_LIST`, `PORTFOLIO_ITEMS`, `PROCESS_STAGES`) and keep matching initial markup in `index.html`.
- **Scene Overlay Timing & Scroll Beats:** edit `src/data/scenes.ts` (`CINEMATIC_OVERLAY_BEATS`, `SCENE_CHAPTERS`).
- **Adding Real Email / WhatsApp:** set `contactEmail` and `whatsappNumber` in `STUDIO_CONFIG` inside `src/data/content.ts`. Until real details are configured, the form validates inquiries and provides copy-to-clipboard and `.txt` download actions without faking server submission.

---

## Deploying to Netlify or Vercel

Both `netlify.toml` and `vercel.json` are pre-configured (`buildCommand`: `npm run build`, publish/output directory: `dist`) with immutable long-term caching headers for `/assets/cinematic/frames/*`, `/assets/cinematic/frames-mobile/*`, `/assets/stills/*`, and `/assets/brand/*`.

- **Netlify:** Connect repository or upload the generated `dist/` folder directly via Netlify Drop.
- **Vercel:** Connect repository or run `vercel --prod`.
