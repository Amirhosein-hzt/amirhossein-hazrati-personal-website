import type { APIRoute } from 'astro';
import { siteRoot } from '../data/site-url';

export const GET: APIRoute = ({ site }) => new Response(
  `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', siteRoot(site!))}\n`,
);
