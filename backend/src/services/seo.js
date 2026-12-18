import { config } from '../config.js';
import { tools } from '../data/tools.js';

const url = (path = '') => `${config.siteUrl}${path}`;

export function homeSeo() {
  const title = 'Free Mini Tools – Image & PDF Compressor, QR Code, Word Counter & More';
  const description = 'Free online tools with no signup: compress images and PDFs, create QR codes, count words, calculate age and convert currencies.';
  return {
    title, description, canonical: url('/'),
    openGraph: { title, description, url: url('/'), type: 'website' },
    jsonLd: [{
      '@context': 'https://schema.org', '@type': 'WebSite',
      name: 'Free Mini Tools', url: url('/'),
      potentialAction: { '@type': 'SearchAction', target: `${url('/')}?q={search_term_string}`, 'query-input': 'required name=search_term_string' },
    }],
  };
}

export function toolSeo(tool) {
  const canonical = url(`/tools/${tool.slug}`);
  return {
    title: tool.metaTitle, description: tool.metaDescription, canonical,
    openGraph: { title: tool.metaTitle, description: tool.metaDescription, url: canonical, type: 'website' },
    jsonLd: [
      {
        '@context': 'https://schema.org', '@type': 'WebApplication',
        name: tool.title, url: canonical, description: tool.metaDescription,
        applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: tool.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: url('/') },
          { '@type': 'ListItem', position: 2, name: tool.title, item: canonical },
        ],
      },
    ],
  };
}

export function sitemapXml() {
  const today = new Date().toISOString().slice(0, 10);
  const pages = ['/', ...tools.map((t) => `/tools/${t.slug}`), '/about', '/contact', '/privacy-policy', '/terms'];
  const items = pages.map((p) => `  <url><loc>${url(p)}</loc><lastmod>${today}</lastmod></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>`;
}

export const robotsTxt = () => `User-agent: *\nAllow: /\n\nSitemap: ${url('/sitemap.xml')}\n`;
