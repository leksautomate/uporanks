// Generate only the public website, with search and social links on the stable production domain.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
if (!domain || !/^[a-z0-9.-]+$/i.test(domain)) {
  throw new Error('Set VERCEL_PROJECT_PRODUCTION_URL to the production hostname.');
}
const source = new URL('./', import.meta.url);
const output = new URL('public/', source);
const production = new URL(`https://${domain}/`).href;
const previous = 'https://leksautomate.github.io/uporanks/';
for (const path of ['index.html', 'privacy/index.html', 'terms/index.html', 'billing/index.html', 'robots.txt', 'sitemap.xml']) {
  const target = new URL(path, output);
  mkdirSync(new URL('.', target), { recursive: true });
  const text = readFileSync(new URL(path, source), 'utf8');
  writeFileSync(target, text.replaceAll(previous, production));
}
for (const path of ['assets', 'site.css', 'billing/billing.js']) {
  cpSync(new URL(path, source), new URL(path, output), { recursive: true });
}
