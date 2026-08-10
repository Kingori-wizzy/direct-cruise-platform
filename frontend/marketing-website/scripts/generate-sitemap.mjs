/**
 * Generates public/sitemap.xml from published marketing content.
 * Uses text parsing so it works without Vite's extensionless ESM resolution.
 * Run: node scripts/generate-sitemap.mjs
 */
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const base = 'https://neptunequest.com';

function read(rel) {
  return readFileSync(join(root, rel), 'utf8');
}

function collectIds(source, pattern = /id:\s*['"]([^'"]+)['"]/g) {
  const ids = [];
  let match;
  while ((match = pattern.exec(source)) !== null) ids.push(match[1]);
  return [...new Set(ids)];
}

function collectSlugs(source) {
  return collectIds(source, /slug:\s*['"]([^'"]+)['"]/g);
}

const urls = new Set([
  '/',
  '/flights',
  '/cruises',
  '/destinations',
  '/offers',
  '/about',
  '/faq',
  '/blog',
  '/request-quote',
  '/privacy',
  '/terms',
  '/tourism',
  '/tourism/hotels',
  '/tourism/packages',
  '/tourism/kenya',
  '/tourism/kenya/destinations',
  '/tourism/kenya/stays',
  '/tourism/kenya/safaris',
  '/tourism/kenya/guides',
  '/student',
  '/student/flights',
  '/student/insurance',
  '/student/transfers',
  '/arrival',
  '/business',
  '/workforce',
  '/workforce/partnerships',
]);

collectIds(read('src/data/flights.js')).forEach((id) => urls.add(`/flights/${id}`));
collectIds(read('src/data/cruises.js')).forEach((id) => urls.add(`/cruises/${id}`));
collectIds(read('src/data/packages.js')).forEach((id) => urls.add(`/packages/${id}`));
collectIds(read('src/data/destinations.js')).forEach((id) => urls.add(`/destinations/${id}`));
collectIds(read('src/data/content.js')).forEach((id) => {
  if (/^\d+$/.test(id) || id.includes('-')) urls.add(`/blog/${id}`);
});
collectIds(read('src/data/businesses.js')).forEach((id) => urls.add(`/business/${id}`));

const workforceSource = read('src/data/workforce.js');
const industryBlock = workforceSource.match(/export const workforceIndustries = \[([\s\S]*?)\];/);
if (industryBlock) {
  collectSlugs(industryBlock[1]).forEach((slug) => urls.add(`/workforce/industries/${slug}`));
}
const serviceBlock = workforceSource.match(/export const workforceServices = \[([\s\S]*?)\];/);
if (serviceBlock) {
  collectSlugs(serviceBlock[1]).forEach((slug) => urls.add(`/workforce/${slug}`));
}

const categories = collectIds(read('src/data/tourism/categories.js'));
categories.forEach((id) => urls.add(`/tourism/kenya/categories/${id}`));

collectSlugs(read('src/data/tourism/destinations.js')).forEach((slug) =>
  urls.add(`/tourism/kenya/destinations/${slug}`)
);
collectSlugs(read('src/data/tourism/kenyaExtraDestinations.js')).forEach((slug) =>
  urls.add(`/tourism/kenya/destinations/${slug}`)
);
collectSlugs(read('src/data/tourism/accommodations.js')).forEach((slug) =>
  urls.add(`/tourism/kenya/stays/${slug}`)
);
collectSlugs(read('src/data/tourism/kenyaExtraAccommodations.js')).forEach((slug) =>
  urls.add(`/tourism/kenya/stays/${slug}`)
);
collectSlugs(read('src/data/tourism/safaris.js')).forEach((slug) =>
  urls.add(`/tourism/kenya/safaris/${slug}`)
);
collectSlugs(read('src/data/tourism/kenyaExtraSafaris.js')).forEach((slug) =>
  urls.add(`/tourism/kenya/safaris/${slug}`)
);
collectSlugs(read('src/data/tourism/guides.js')).forEach((slug) =>
  urls.add(`/tourism/kenya/guides/${slug}`)
);

const today = new Date().toISOString().slice(0, 10);
const lines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
];

[...urls].sort().forEach((path) => {
  lines.push('  <url>');
  lines.push(`    <loc>${base}${path}</loc>`);
  lines.push(`    <lastmod>${today}</lastmod>`);
  lines.push('  </url>');
});
lines.push('</urlset>');

const out = join(root, 'public/sitemap.xml');
writeFileSync(out, `${lines.join('\n')}\n`);
console.log(`Wrote ${urls.size} URLs to ${out}`);
