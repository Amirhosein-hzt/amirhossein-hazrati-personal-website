import { defineConfig } from 'astro/config';

const pages = process.env.PAGES_SITE_URL ? new URL(process.env.PAGES_SITE_URL) : undefined;

export default defineConfig({
  site: pages?.origin ?? 'https://amirhoseinhazrati.ir/',
  base: pages?.pathname ?? '/',
  output: 'static',
  server: { host: '127.0.0.1' },
});
