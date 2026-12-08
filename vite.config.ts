import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: '/',
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: false
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: false
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets/app',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        about: path.resolve(__dirname, 'about.html'),
        services: path.resolve(__dirname, 'services.html'),
        work: path.resolve(__dirname, 'work.html'),
        blog: path.resolve(__dirname, 'blog.html'),
        glossary: path.resolve(__dirname, 'glossary.html'),
        contact: path.resolve(__dirname, 'contact.html'),
        admin: path.resolve(__dirname, 'admin.html'),
        login: path.resolve(__dirname, 'login.html'),
        'blog-cinematic-production': path.resolve(__dirname, 'pages/blog/cinematic-production.html'),
        'blog-commercial-video-production': path.resolve(__dirname, 'pages/blog/commercial-video-production.html'),
        'blog-professional-video-editing': path.resolve(__dirname, 'pages/blog/professional-video-editing.html'),
        'blog-ai-video-production': path.resolve(__dirname, 'pages/blog/ai-video-production.html'),
        'blog-commercial-photography': path.resolve(__dirname, 'pages/blog/commercial-photography.html'),
        'blog-social-media-content-production': path.resolve(__dirname, 'pages/blog/social-media-content-production.html'),
        'blog-creative-direction': path.resolve(__dirname, 'pages/blog/creative-direction.html'),
        'blog-brand-campaign-production': path.resolve(__dirname, 'pages/blog/brand-campaign-production.html'),
        'video-capital-link-4k': path.resolve(__dirname, 'videos/capital-link-4k.html'),
        'video-koshary-hend-commercial': path.resolve(__dirname, 'videos/koshary-hend-commercial.html'),
        'video-commercial-bts-short': path.resolve(__dirname, 'videos/commercial-bts-short.html'),
        'video-studio-showreel-4k': path.resolve(__dirname, 'videos/studio-showreel-4k.html'),
        'en-main': path.resolve(__dirname, 'en/index.html'),
        'en-about': path.resolve(__dirname, 'en/about.html'),
        'en-services': path.resolve(__dirname, 'en/services.html'),
        'en-work': path.resolve(__dirname, 'en/work.html'),
        'en-blog': path.resolve(__dirname, 'en/blog.html'),
        'en-glossary': path.resolve(__dirname, 'en/glossary.html'),
        'en-contact': path.resolve(__dirname, 'en/contact.html'),
        'en-blog-cinematic-production': path.resolve(__dirname, 'en/pages/blog/cinematic-production.html'),
        'en-blog-commercial-video-production': path.resolve(__dirname, 'en/pages/blog/commercial-video-production.html'),
        'en-blog-professional-video-editing': path.resolve(__dirname, 'en/pages/blog/professional-video-editing.html'),
        'en-blog-ai-video-production': path.resolve(__dirname, 'en/pages/blog/ai-video-production.html'),
        'en-blog-commercial-photography': path.resolve(__dirname, 'en/pages/blog/commercial-photography.html'),
        'en-blog-social-media-content-production': path.resolve(__dirname, 'en/pages/blog/social-media-content-production.html'),
        'en-blog-creative-direction': path.resolve(__dirname, 'en/pages/blog/creative-direction.html'),
        'en-blog-brand-campaign-production': path.resolve(__dirname, 'en/pages/blog/brand-campaign-production.html'),
        'en-video-capital-link-4k': path.resolve(__dirname, 'en/videos/capital-link-4k.html'),
        'en-video-koshary-hend-commercial': path.resolve(__dirname, 'en/videos/koshary-hend-commercial.html'),
        'en-video-commercial-bts-short': path.resolve(__dirname, 'en/videos/commercial-bts-short.html'),
        'en-video-studio-showreel-4k': path.resolve(__dirname, 'en/videos/studio-showreel-4k.html')
      },
      output: {
        manualChunks: {
          motion: ['gsap', 'lenis']
        }
      }
    }
  }
});
