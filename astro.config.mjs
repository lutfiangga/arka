import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

// Override SITE_URL to point at the real production domain (canonical, sitemap, OG, JSON-LD use it).
const site = process.env.SITE_URL ?? 'https://arka.kuntjonghouse.site';

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { inlineStylesheets: 'always', format: 'file' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Plus Jakarta Sans',
      cssVariable: '--font-jakarta',
      weights: ['400 700'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Barlow Condensed',
      cssVariable: '--font-barlow',
      weights: ['600', '700'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains',
      weights: ['400 500'],
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
  ],
});
