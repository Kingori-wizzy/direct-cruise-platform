import { useEffect } from 'react';
import { brand } from '../../brand/brand';

/**
 * Client-side SEO head manager for the SPA.
 * Supports canonical URLs, Open Graph, Twitter cards, and robots directives.
 */
export default function SEO({
  title,
  description = 'Neptune Quest — Luxury Mediterranean cruises from Africa to Europe. Sail Beyond Horizons.',
  path = '',
  image = brand.assets.logoMark,
  type = 'website',
  noindex = false,
}) {
  const fullTitle = title ? `${title} | ${brand.name}` : `${brand.name} | ${brand.tagline}`;
  const url = `${brand.website}${path.startsWith('/') || path === '' ? path : `/${path}`}`;
  const absoluteImage = image.startsWith('http') ? image : `${brand.website}${image}`;
  const robots = noindex ? 'noindex, nofollow' : 'index, follow';

  useEffect(() => {
    document.title = fullTitle;

    const setMeta = (selector, attr, value) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          el.setAttribute('property', selector.match(/property="([^"]+)"/)[1]);
        } else {
          el.setAttribute('name', selector.match(/name="([^"]+)"/)[1]);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[name="robots"]', 'content', robots);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:type"]', 'content', type);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[property="og:image"]', 'content', absoluteImage);
    setMeta('meta[property="og:site_name"]', 'content', brand.name);
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', absoluteImage);
  }, [fullTitle, description, url, absoluteImage, type, robots]);

  return null;
}
