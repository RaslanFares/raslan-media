import { SITE_URL, escapeHtml } from "../config.mjs";
import { WATCH_VIDEOS } from "../videos-catalog.mjs";

export default async function seoVideoSitemapHandler() {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
  xml += `        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n`;

  for (const v of WATCH_VIDEOS) {
    for (const lang of ["ar", "en"]) {
      const loc = lang === "ar"
        ? `${SITE_URL}/videos/${v.slug}.html`
        : `${SITE_URL}/en/videos/${v.slug}.html`;
      const title = escapeHtml(v.title[lang]);
      const desc = escapeHtml(v.description[lang]);
      const thumb = escapeHtml(v.thumbnailUrl);

      xml += `  <url>\n`;
      xml += `    <loc>${loc}</loc>\n`;
      xml += `    <video:video>\n`;
      xml += `      <video:thumbnail_loc>${thumb}</video:thumbnail_loc>\n`;
      xml += `      <video:title>${title}</video:title>\n`;
      xml += `      <video:description>${desc}</video:description>\n`;
      if (v.youtubeId) {
        xml += `      <video:player_loc allow_embed="yes">https://www.youtube.com/embed/${escapeHtml(v.youtubeId)}</video:player_loc>\n`;
      } else if (v.contentUrl) {
        xml += `      <video:content_loc>${escapeHtml(v.contentUrl)}</video:content_loc>\n`;
      }
      xml += `      <video:duration>${v.durationSeconds}</video:duration>\n`;
      xml += `      <video:publication_date>${escapeHtml(v.uploadDate)}</video:publication_date>\n`;
      xml += `      <video:family_friendly>yes</video:family_friendly>\n`;
      xml += `      <video:live>no</video:live>\n`;
      xml += `    </video:video>\n`;
      xml += `  </url>\n`;
    }
  }

  xml += `</urlset>\n`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=600"
    }
  });
}
