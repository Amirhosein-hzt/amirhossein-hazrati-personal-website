export function siteRoot(site: URL) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return new URL(base, site);
}
