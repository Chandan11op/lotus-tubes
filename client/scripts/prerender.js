/**
 * Lotus Tubes - Static Multilingual Pre-renderer & International SEO Engine
 * 
 * Generates SEO-optimized, crawlable static HTML files for all 46 core routes across all 7 supported
 * languages (English, German, Arabic, French, Vietnamese, Bengali, Malay) in client/dist/.
 * 
 * Total Pre-rendered Static Pages: 46 routes × 7 languages = 322 index.html files.
 * 
 * Each static HTML page receives:
 * - Proper <html lang="..." dir="..."> (RTL for Arabic, LTR for others)
 * - Self-referencing canonical URL
 * - Reciprocal hreflang link tags for all 7 languages + x-default
 * - Localized meta title, meta description, and OpenGraph/Twitter tags
 * - Localized semantic HTML content and headings
 * - Valid Schema.org JSON-LD (BreadcrumbList, ItemList, ItemPage, Organization, WebSite)
 *   strictly omitting invalid B2B quotation Product rich-result schema without offers/reviews.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { CATEGORIES, PRODUCTS } from '../src/data/siteData.js';
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from '../src/i18n/languages.js';
import { TRANSLATIONS, t, getHreflangLinks, localizePath } from '../src/i18n/index.js';
import { generateSitemap } from './generateSitemap.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DIST_DIR = path.resolve(__dirname, '../dist');
const BASE_HTML_FILE = path.join(DIST_DIR, 'index.html');
const CANONICAL_BASE = 'https://lotustubes.com';

if (!fs.existsSync(BASE_HTML_FILE)) {
  console.error('Error: dist/index.html does not exist. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(BASE_HTML_FILE, 'utf8');

const LOCALE_OG_MAP = {
  en: 'en_US',
  'en-in': 'en_IN',
  'ar-ae': 'ar_AE',
  'ar-sa': 'ar_SA',
  de: 'de_DE',
  'en-sg': 'en_SG',
  'en-gb': 'en_GB',
  'en-au': 'en_AU',
  'en-ca': 'en_CA',
  bn: 'bn_BD',
  vi: 'vi_VN',
  ms: 'ms_MY',
  ar: 'ar_AE',
  fr: 'fr_FR'
};

// 1. Core Public Routes
const coreRoutes = [
  {
    path: '',
    seoKey: 'home',
    h1Key: 'hero_title_1',
    descKey: 'hero_desc_lead'
  },
  {
    path: 'products',
    seoKey: 'products',
    h1Key: 'cat_pipes_title',
    descKey: 'cat_pipes_desc',
    itemList: PRODUCTS.map((p) => ({ name: p.name, slug: p.slug }))
  },
  {
    path: 'about',
    seoKey: 'about',
    h1Key: 'nav_about',
    descKey: 'footer_desc'
  },
  {
    path: 'quality',
    seoKey: 'quality',
    h1Key: 'quality_hero_title',
    descKey: 'quality_hero_sub'
  },
  {
    path: 'resources',
    seoKey: 'resources',
    h1Key: 'nav_resources',
    descKey: 'seo_resources_desc'
  },
  {
    path: 'contact',
    seoKey: 'contact',
    h1Key: 'nav_contact',
    descKey: 'footer_address'
  },
  {
    path: 'quote',
    seoKey: 'quote',
    h1Key: 'quote_title',
    descKey: 'quote_subtitle'
  },
  {
    path: 'industries',
    seoKey: 'industries',
    h1Key: 'sec_ind_title',
    descKey: 'seo_industries_desc'
  },
  {
    path: 'news',
    seoKey: 'news',
    h1Key: 'nav_news_social',
    descKey: 'seo_news_desc'
  },
  {
    path: 'privacy-policy',
    seoKey: 'privacy',
    customTitle: 'Privacy Policy | Lotus Tubes (Lotus Impex)',
    customDesc: 'Privacy Policy for Lotus Tubes (Lotus Impex) B2B stainless steel sanitary pipes, fittings, and valves enquiries and customer accounts.',
    customH1: 'Privacy Policy'
  },
  {
    path: 'terms-and-conditions',
    seoKey: 'terms',
    customTitle: 'Terms and Conditions | Lotus Tubes (Lotus Impex)',
    customDesc: 'Commercial terms and conditions governing lotustubes.com, technical specifications, and B2B quotation enquiries.',
    customH1: 'Terms and Conditions'
  }
];

// 2. Category Archive Routes (8 Categories)
const categoryRoutes = CATEGORIES.map((cat) => ({
  path: `category/${cat.slug}`,
  isCategory: true,
  category: cat,
  itemList: PRODUCTS.filter((p) => p.categorySlug === cat.slug || p.category === cat.name).map((p) => ({
    name: p.name,
    slug: p.slug
  }))
}));

// 3. Product Detail Routes (30 Products)
const productRoutes = PRODUCTS.map((prod) => ({
  path: `product/${prod.slug}`,
  isProduct: true,
  product: prod
}));

const ALL_BASE_ROUTES = [...coreRoutes, ...categoryRoutes, ...productRoutes];

console.log(`Starting Multilingual Static Pre-rendering for ${SUPPORTED_LANGUAGES.length} languages across ${ALL_BASE_ROUTES.length} routes...`);

let totalGeneratedCount = 0;

for (const langConfig of SUPPORTED_LANGUAGES) {
  const lang = langConfig.code;
  const isDefaultLang = lang === DEFAULT_LANGUAGE;
  const isRtl = langConfig.dir === 'rtl';

  for (const r of ALL_BASE_ROUTES) {
    const cleanPath = r.path ? `/${r.path}` : '/';
    const localizedRelPath = localizePath(cleanPath, lang);
    const canonicalUrl = `${CANONICAL_BASE}${localizedRelPath === '/' ? '' : localizedRelPath}`;

    // Target directory resolution:
    // English root: dist/
    // English subroutes: dist/products/
    // Other languages: dist/de/, dist/de/products/
    let targetDir = DIST_DIR;
    if (isDefaultLang) {
      if (r.path) {
        targetDir = path.join(DIST_DIR, r.path);
      }
    } else {
      targetDir = r.path ? path.join(DIST_DIR, lang, r.path) : path.join(DIST_DIR, lang);
    }

    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    // Determine localized metadata
    let pageTitle = '';
    let pageDesc = '';
    let pageH1 = '';
    let pageBreadcrumbs = [
      { name: t('nav_home', lang, 'Home'), path: '/' }
    ];
    let pageItemList = null;

    if (r.isProduct) {
      const prod = r.product;
      pageTitle = `${prod.name} (${prod.material}) - ${t('nav_products', lang, 'Sanitary Specifications')} | Lotus Tubes`;
      pageDesc = prod.overview || `${prod.name} in ${prod.material} with hygienic finish for pharmaceutical and food process applications.`;
      if (pageDesc.length > 160) pageDesc = pageDesc.substring(0, 157) + '...';
      pageH1 = `${prod.name} (${prod.material})`;
      pageBreadcrumbs.push({ name: t('nav_products', lang, 'Products'), path: '/products' });
      if (prod.categorySlug && prod.category) {
        pageBreadcrumbs.push({ name: prod.category, path: `/category/${prod.categorySlug}` });
      }
      pageBreadcrumbs.push({ name: prod.name, path: `/product/${prod.slug}` });
    } else if (r.isCategory) {
      const cat = r.category;
      pageTitle = `${cat.name} | ${t('nav_products', lang, 'Sanitary Stainless Steel Components')} | Lotus Tubes`;
      pageDesc = cat.description || `Certified sanitary ${cat.name} in high purity SS 304 and SS 316L grades with Ra < 0.4µm surface finish.`;
      pageH1 = cat.name;
      pageBreadcrumbs.push({ name: t('nav_products', lang, 'Products'), path: '/products' });
      pageBreadcrumbs.push({ name: cat.name, path: `/category/${cat.slug}` });
      if (Array.isArray(r.itemList) && r.itemList.length > 0) {
        pageItemList = r.itemList.map((item) => ({
          name: item.name,
          url: `/product/${item.slug}`
        }));
      }
    } else {
      pageTitle = r.customTitle || t(`seo_${r.seoKey}_title`, lang, 'Lotus Tubes | SS Sanitary Pipes, Fittings & Valves');
      pageDesc = r.customDesc || t(`seo_${r.seoKey}_desc`, lang, 'Lotus Tubes supplies SS 316L and SS 304 sanitary pipe, ASTM A270 fittings, tri-clamp components, and valves.');
      pageH1 = r.customH1 || t(r.h1Key, lang, r.seoKey);
      if (r.path) {
        pageBreadcrumbs.push({ name: r.customH1 || t(`nav_${r.seoKey}`, lang, r.path), path: `/${r.path}` });
      }
      if (r.itemList) {
        pageItemList = r.itemList.map((item) => ({
          name: item.name,
          url: `/product/${item.slug}`
        }));
      }
    }

    // Assemble Pre-rendered HTML
    let html = baseHtml;

    // 1. HTML attributes: lang and dir
    html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${lang}" ${isRtl ? 'dir="rtl"' : 'dir="ltr"'}`);

    // 2. Title & Meta Description
    html = html.replace(/<title>.*?<\/title>/i, `<title>${pageTitle}</title>`);
    html = html.replace(/<meta\s+name="description"\s+content=".*?"\s*\/?>/i, `<meta name="description" content="${pageDesc}">`);

    // 3. Self-referencing Canonical URL
    html = html.replace(/<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i, `<link rel="canonical" href="${canonicalUrl}">`);

    // 4. Reciprocal Hreflang annotations
    const hreflangDefs = getHreflangLinks(cleanPath, CANONICAL_BASE);
    const hreflangTags = hreflangDefs
      .map((h) => `  <link rel="alternate" hreflang="${h.hreflang}" href="${h.href}">`)
      .join('\n');

    // Replace or inject hreflangs right after canonical tag
    html = html.replace(/(<link\s+rel="canonical"\s+href=".*?"\s*\/?>)/i, `$1\n${hreflangTags}`);

    // 5. OpenGraph & Twitter Tags
    html = html.replace(/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i, `<meta property="og:title" content="${pageTitle}">`);
    html = html.replace(/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i, `<meta property="og:description" content="${pageDesc}">`);
    html = html.replace(/<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i, `<meta property="og:url" content="${canonicalUrl}">`);
    html = html.replace(/<meta\s+property="og:locale"\s+content=".*?"\s*\/?>/i, `<meta property="og:locale" content="${LOCALE_OG_MAP[lang] || 'en_US'}">`);
    html = html.replace(/<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:title" content="${pageTitle}">`);
    html = html.replace(/<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:description" content="${pageDesc}">`);

    // 6. Build route-specific JSON-LD graph (B2B compliant: no invalid Product rich-result schema without offers)
    const routeLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Lotus Tubes',
        alternateName: 'Lotus Impex',
        url: isDefaultLang ? CANONICAL_BASE : `${CANONICAL_BASE}/${lang}`
      },
      {
        '@context': 'https://schema.org',
        '@type': ['LocalBusiness', 'IndustrialBusiness', 'Organization'],
        name: 'Lotus Tubes',
        legalName: 'Lotus Impex',
        url: CANONICAL_BASE,
        logo: `${CANONICAL_BASE}/banner-image-opt.png`,
        image: `${CANONICAL_BASE}/banner-image-opt.png`,
        description: 'Supplier and stockist of stainless steel sanitary pipes, pipe fittings, tri-clamp components, and hygienic valves in SS 304 and SS 316L.',
        telephone: '+91-9867304316',
        email: 'sales@lotustubes.com',
        taxID: '27AAFHC5384L1ZX',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Shop no 9, Jain bhavan chsl, Dr Bhajekar Ln, opp. to 11th Lane, Charni Road East, Khetwadi, Girgaon',
          addressLocality: 'Mumbai',
          addressRegion: 'Maharashtra',
          postalCode: '400004',
          addressCountry: 'IN'
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 18.9567,
          longitude: 72.8219
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:30',
            closes: '19:00'
          }
        ],
        sameAs: [
          'https://www.linkedin.com/company/lotus-tubes',
          'https://wa.me/919867304316'
        ]
      }
    ];

    if (r.isProduct) {
      routeLd.push({
        '@context': 'https://schema.org',
        '@type': 'ItemPage',
        name: pageTitle,
        description: pageDesc,
        url: canonicalUrl,
        inLanguage: lang
      });
    }

    if (Array.isArray(pageBreadcrumbs) && pageBreadcrumbs.length > 0) {
      routeLd.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: pageBreadcrumbs.map((b, idx) => {
          const itemRel = localizePath(b.path, lang);
          return {
            '@type': 'ListItem',
            position: idx + 1,
            name: b.name,
            item: b.path.startsWith('http') ? b.path : `${CANONICAL_BASE}${itemRel === '/' ? '' : itemRel}`
          };
        })
      });
    }

    if (Array.isArray(pageItemList) && pageItemList.length > 0) {
      routeLd.push({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: pageH1 || pageTitle,
        description: pageDesc,
        numberOfItems: pageItemList.length,
        itemListElement: pageItemList.map((item, idx) => {
          const itemRel = localizePath(item.url, lang);
          return {
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            url: item.url.startsWith('http') ? item.url : `${CANONICAL_BASE}${itemRel === '/' ? '' : itemRel}`
          };
        })
      });
    }

    // Replace base JSON-LD in HTML with route-specific structured data
    const jsonLdString = JSON.stringify(routeLd, null, 2);
    html = html.replace(
      /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json">\n${jsonLdString}\n  </script>`
    );

    // 7. Inject localized semantic fallback in <main> (preserving rich homepage semantic body for root English)
    if (r.path !== '' || lang !== DEFAULT_LANGUAGE) {
      const mainContent = `
        <section style="padding: 32px 0;">
          <h1 style="font-size: 2.2rem; font-weight: 800; color: #10263D; margin-bottom: 16px;">${pageH1}</h1>
          <p style="font-size: 1.1rem; color: #475569; max-width: 900px; margin-bottom: 24px;">
            ${pageDesc}
          </p>
          <div style="margin-top: 20px;">
            <a href="${localizePath('/quote', lang)}" style="display: inline-block; background: #0284C7; color: #ffffff; padding: 12px 24px; border-radius: 6px; font-weight: 600; text-decoration: none;">
              ${t('btn_request_quote', lang, 'Request Quotation')} &rarr;
            </a>
          </div>
        </section>
      `;

      const mainRegex = /<main[\s\S]*?<\/main>/i;
      if (mainRegex.test(html)) {
        html = html.replace(mainRegex, `<main class="ssr-main">${mainContent}</main>`);
      }
    }

    // 8. For non-default languages, localize SSR header & footer internal links
    if (lang !== DEFAULT_LANGUAGE) {
      html = html.replace(/href="(\/(?:products|category\/[a-z0-9-]+|about|contact|quality|resources|quote|industries)?)"/g, (match, p1) => {
        return `href="${localizePath(p1, lang)}"`;
      });
    }

    const outFilePath = path.join(targetDir, 'index.html');
    fs.writeFileSync(outFilePath, html, 'utf8');

    // Write Markdown representation for HTTP Accept: text/markdown content negotiation
    const mdLines = [
      `# ${pageH1}`,
      '',
      `> ${pageDesc}`,
      '',
      `- **Canonical URL:** ${canonicalUrl}`,
      `- **Language:** ${lang}`,
      `- **Supplier:** Lotus Tubes (Lotus Impex), Mumbai, India`,
      `- **Contact:** sales@lotustubes.com | +91 9867304316`,
      ''
    ];
    if (r.isProduct && r.product) {
      const p = r.product;
      mdLines.push('## Specifications Summary', '');
      if (p.material) mdLines.push(`- **Material:** ${p.material}`);
      if (p.finish) mdLines.push(`- **Finish:** ${p.finish}`);
      if (p.category) mdLines.push(`- **Category:** ${p.category}`);
      if (p.standard) mdLines.push(`- **Standard:** ${p.standard}`);
      if (p.sizes) mdLines.push(`- **Sizes:** ${Array.isArray(p.sizes) ? p.sizes.join(', ') : p.sizes}`);
      mdLines.push('');
    }
    if (Array.isArray(pageItemList) && pageItemList.length > 0) {
      mdLines.push('## Items', '');
      pageItemList.forEach((item) => {
        const itemRel = localizePath(item.url, lang);
        mdLines.push(`- [${item.name}](${CANONICAL_BASE}${itemRel === '/' ? '' : itemRel})`);
      });
      mdLines.push('');
    }
    mdLines.push(
      '## Next Steps',
      '',
      `- [Request a Quote](${CANONICAL_BASE}${localizePath('/quote', lang)})`,
      `- [Browse Full Catalogue](${CANONICAL_BASE}${localizePath('/products', lang)})`,
      `- [LLMs Overview](${CANONICAL_BASE}/llms.txt)`
    );
    fs.writeFileSync(path.join(targetDir, 'index.md'), mdLines.join('\n') + '\n', 'utf8');

    totalGeneratedCount++;
  }
}

console.log(`✅ Multilingual static pre-rendering complete. ${totalGeneratedCount} static HTML files generated across all languages.`);

// Generate branded 404.html for genuine HTTP 404 responses on Hostinger / Apache / Vercel
const notFoundHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>404 - Page Not Found | Lotus Tubes</title>
  <meta name="robots" content="noindex, nofollow">
  <style>
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #030810; color: #f8fafc; display: flex; min-height: 100vh; align-items: center; justify-content: center; padding: 24px; }
    .card { max-width: 620px; text-align: center; background: #0b1628; border: 1px solid #1e293b; border-radius: 16px; padding: 40px 28px; }
    h1 { font-size: 3.5rem; margin: 0 0 8px; color: #38bdf8; }
    h2 { font-size: 1.35rem; margin: 0 0 12px; color: #ffffff; }
    p { color: #cbd5e1; line-height: 1.6; margin: 0 0 24px; }
    .actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    a { text-decoration: none; padding: 10px 20px; border-radius: 8px; font-weight: 600; font-size: 14px; }
    .primary { background: #0284c7; color: #ffffff; }
    .secondary { background: #1e293b; color: #e2e8f0; border: 1px solid #334155; }
  </style>
</head>
<body>
  <main class="card">
    <h1>404</h1>
    <h2>Page or Product Not Found</h2>
    <p>The requested page or sanitary component specification could not be found on Lotus Tubes. Return to the homepage or browse our full product catalogue.</p>
    <div class="actions">
      <a class="primary" href="/">Return to Homepage</a>
      <a class="secondary" href="/products">Browse Product Catalogue</a>
      <a class="secondary" href="/contact">Contact Sales</a>
    </div>
  </main>
</body>
</html>
`;
fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');
console.log('✅ Generated dist/404.html for genuine HTTP 404 responses.');

// Ensure backward compatibility alias /assets/index.css and legacy hashes exist
const assetsDir = path.join(DIST_DIR, 'assets');
if (fs.existsSync(assetsDir)) {
  const cssFiles = fs.readdirSync(assetsDir).filter((f) => f.startsWith('index-') && f.endsWith('.css'));
  if (cssFiles.length > 0) {
    const currentCss = path.join(assetsDir, cssFiles[0]);
    const legacyAliases = ['index.css', 'index-DLVWeXHg.css', 'index-DLVWeXHq.css', 'index-B9RX-gnX.css'];
    for (const alias of legacyAliases) {
      fs.copyFileSync(currentCss, path.join(assetsDir, alias));
      console.log(`Copied current CSS ${cssFiles[0]} -> dist/assets/${alias} for backward compatibility.`);
    }
  }
}

// Generate and sync updated multilingual sitemap
generateSitemap();
