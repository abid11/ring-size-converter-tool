export const SITE_URL = 'https://ring-size-converter-tool.vercel.app';
export const SITE_NAME = 'Ring Size Converter';
export const CONTACT_EMAIL = 'm.huzaifa1abid@gmail.com';
export const DEFAULT_HOME_TITLE = 'Ring Size Converter — Inches to US, UK & EU Ring Size';
export const DEFAULT_HOME_DESCRIPTION =
  'Convert inches or millimeters (circumference or diameter) to US, UK, EU, and JP ring sizes instantly. Includes a true-to-scale printable ring sizer and full US 3–13 chart.';

export interface SeoMeta {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  robots?: string;
  jsonLd?: Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applySeoMeta(meta: SeoMeta): void {
  const canonicalUrl = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
  document.title = meta.title;

  upsertCanonical(canonicalUrl);
  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'robots', meta.robots ?? 'index, follow');

  upsertMeta('property', 'og:type', meta.type ?? 'website');
  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);

  if (meta.publishedTime) {
    upsertMeta('property', 'article:published_time', meta.publishedTime);
  }
  if (meta.modifiedTime) {
    upsertMeta('property', 'article:modified_time', meta.modifiedTime);
  }

  // Replace managed JSON-LD scripts
  document.head.querySelectorAll('script[data-rsc-jsonld="true"]').forEach((node) => node.remove());
  if (meta.jsonLd && meta.jsonLd.length > 0) {
    meta.jsonLd.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.rscJsonld = 'true';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }
}
