import { MASTER_PRODUCTS } from '../data/catalogData.js';

const API_BASE = 'https://api.lotustubes.com';
const SITE_BASE = 'https://lotustubes.com';

const PUBLIC_COMPANY_INFO = {
  brandName: 'Lotus Tubes',
  legalName: 'Lotus Impex',
  gstin: '27AAFHC5384L1ZX',
  iec: '0316902471',
  address:
    'Shop No. 9, Jain Bhavan CHSL, Dr Bhajekar Lane, opp. to 11th Lane, Charni Road East, Khetwadi, Girgaon, Mumbai, Maharashtra 400004, India',
  businessHours: 'Monday - Saturday, 09:30 AM - 07:00 PM IST',
  website: `${SITE_BASE}/`,
  aboutUrl: `${SITE_BASE}/about`,
  privacyUrl: `${SITE_BASE}/privacy-policy`,
  termsUrl: `${SITE_BASE}/terms-and-conditions`
};

const PUBLIC_CONTACT_INFO = {
  telephone: '+91 9867304316',
  salesEmail: 'sales@lotustubes.com',
  infoEmail: 'info@lotustubes.com',
  whatsappUrl: 'https://wa.me/919867304316',
  contactUrl: `${SITE_BASE}/contact`,
  quoteUrl: `${SITE_BASE}/quote`
};

const API_LLMS_TXT = `# Lotus Tubes B2B API

> Operational REST API and public Model Context Protocol (MCP) service for Lotus Tubes (Lotus Impex), powering the public product catalogue, quotation intake, customer portal, and authenticated internal CRM.

## API Overview

- **Base URL:** ${API_BASE}/
- **API Version:** 2.0.0
- **Main Corporate Website:** ${SITE_BASE}/
- **Technical Support:** sales@lotustubes.com | +91 9867304316

## Public Read-Only Endpoints

- \`GET /api/health\`: Service health and database connectivity status
- \`GET /api/products\`: Public stainless steel sanitary product catalogue
- \`GET /api/products/:slug\`: Individual product details by slug
- \`GET /api/catalogues\`: List of downloadable master and individual product PDF catalogues
- \`GET /.well-known/mcp/server-card.json\`: MCP Server Card discovery document
- \`POST /mcp\`: Public read-only MCP JSON-RPC 2.0 endpoint

## Public Form Submission Endpoints (Rate-Limited & Anti-Spam Protected)

- \`POST /api/enquiries\`: Submit a product enquiry (requires Cloudflare Turnstile verification for anonymous callers)
- \`POST /api/quotes\`: Submit a detailed quotation / BOQ request
- \`POST /api/contact\`: Submit a general contact message

## Authentication & Private CRM Endpoints

Private CRM, customer, quotation, invoice, email, WhatsApp, and staff management endpoints under \`/api/*\` require a valid JWT Bearer token (\`Authorization: Bearer <token>\`) and role-based authorization (\`staff\` or \`admin\`). Private endpoints are not publicly indexable.

## Rate Limits

- **General API:** 120 requests per minute per IP
- **Public Forms:** 15 requests per 15 minutes per IP
- **Authentication:** 10 requests per 15 minutes per IP
`;

export const getApiRobotsTxt = (req, res) => {
  const robots = [
    '# Lotus Tubes B2B API - Robots & AI Crawler Policy',
    `# Operational API Domain: ${API_BASE}/`,
    '',
    'User-agent: *',
    'Allow: /',
    'Allow: /llms.txt',
    'Allow: /.well-known/mcp/server-card.json',
    'Allow: /api/health',
    'Allow: /api/products',
    'Allow: /api/catalogues',
    'Disallow: /api/auth',
    'Disallow: /api/enquiries',
    'Disallow: /api/quotes',
    'Disallow: /api/invoices',
    'Disallow: /api/customers',
    'Disallow: /api/users',
    'Disallow: /api/audit-logs',
    'Disallow: /api/emails',
    'Disallow: /api/whatsapp',
    'Disallow: /api/agents',
    'Disallow: /api/tasks',
    'Disallow: /api/reports',
    'Disallow: /api/webhooks',
    '',
    '# Content Signals',
    'Content-Signal: search=yes, ai-input=yes, ai-train=no',
    '',
    `Sitemap: ${API_BASE}/sitemap.xml`
  ].join('\n');

  res.setHeader('Content-Type', 'text/plain; charset=UTF-8');
  return res.status(200).send(robots + '\n');
};

export const getApiLlmsTxt = (req, res) => {
  res.setHeader('Content-Type', 'text/markdown; charset=UTF-8');
  return res.status(200).send(API_LLMS_TXT);
};

export const getApiSitemapXml = (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${API_BASE}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
  res.setHeader('Content-Type', 'application/xml; charset=UTF-8');
  return res.status(200).send(xml);
};

export const getApiRoot = (req, res) => {
  res.setHeader('Vary', 'Accept');
  res.setHeader(
    'Link',
    [
      `<${API_BASE}/llms.txt>; rel="alternate"; type="text/markdown"`,
      `<${API_BASE}/.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"`,
      `<${SITE_BASE}/>; rel="related"; type="text/html"`
    ].join(', ')
  );

  const accept = (req.headers.accept || '').toLowerCase();

  if (accept.includes('text/markdown')) {
    res.setHeader('Content-Type', 'text/markdown; charset=UTF-8');
    return res.status(200).send(API_LLMS_TXT);
  }

  // Serve lightweight HTML documentation page for browsers/crawlers when HTML is preferred over JSON
  if (accept.includes('text/html') && !accept.startsWith('application/json')) {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'WebAPI',
      name: 'Lotus Tubes B2B API',
      description:
        'Operational REST API and public MCP service for Lotus Tubes stainless steel sanitary product catalogue, enquiry intake, and authenticated CRM operations.',
      documentation: `${API_BASE}/llms.txt`,
      url: `${API_BASE}/`,
      provider: {
        '@type': 'Organization',
        name: 'Lotus Tubes',
        url: `${SITE_BASE}/`
      }
    };

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lotus Tubes B2B API | Operational API &amp; Public Documentation</title>
  <meta name="description" content="Operational B2B REST API and public MCP service for Lotus Tubes (lotustubes.com). View public endpoints, authentication rules, rate limits, and health status.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${API_BASE}/">
  <link rel="alternate" type="text/markdown" href="${API_BASE}/llms.txt">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <style>
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #0b1120; color: #e2e8f0; line-height: 1.6; }
    main { max-width: 880px; margin: 0 auto; padding: 48px 24px; }
    h1 { color: #ffffff; font-size: 2rem; margin-bottom: 8px; }
    h2 { color: #38bdf8; font-size: 1.25rem; margin-top: 32px; border-bottom: 1px solid #1e293b; padding-bottom: 6px; }
    h3 { color: #f8fafc; font-size: 1rem; margin-top: 18px; }
    .badge { display: inline-block; background: #0284c7; color: #ffffff; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 999px; }
    .card { background: #111827; border: 1px solid #1f2937; border-radius: 12px; padding: 20px; margin-top: 16px; }
    code { background: #1e293b; padding: 2px 6px; border-radius: 4px; color: #7dd3fc; font-size: 0.9em; }
    a { color: #38bdf8; }
    ul { padding-left: 20px; }
    li { margin-bottom: 8px; }
  </style>
</head>
<body>
  <main>
    <span class="badge">API v2.0.0 • Operational</span>
    <h1>Lotus Tubes B2B API</h1>
    <p>This is the operational backend API for <a href="${SITE_BASE}/">Lotus Tubes (lotustubes.com)</a>. It serves the public product catalogue, enquiry and quotation intake, customer portal, and authenticated internal CRM workflows.</p>

    <section class="card">
      <h2>Public Endpoints</h2>
      <ul>
        <li><code>GET <a href="/api/health">/api/health</a></code> — Service health and MongoDB connectivity check</li>
        <li><code>GET <a href="/api/products">/api/products</a></code> — Public stainless steel sanitary product catalogue</li>
        <li><code>GET /api/products/:slug</code> — Individual public product details</li>
        <li><code>GET <a href="/api/catalogues">/api/catalogues</a></code> — Downloadable product PDF catalogues</li>
        <li><code>GET <a href="/llms.txt">/llms.txt</a></code> — Machine-readable API documentation in Markdown</li>
        <li><code>GET <a href="/.well-known/mcp/server-card.json">/.well-known/mcp/server-card.json</a></code> — Public MCP Server Card</li>
        <li><code>POST /mcp</code> — Public read-only Model Context Protocol (MCP) JSON-RPC endpoint</li>
      </ul>
    </section>

    <section class="card">
      <h2>Authentication &amp; Rate Limits</h2>
      <h3>Authentication</h3>
      <p>Private CRM, customer account, quotation, invoice, and staff routes require a valid JWT Bearer token (<code>Authorization: Bearer &lt;token&gt;</code>) and role-based access control. Private business records are never exposed publicly.</p>
      <h3>Rate Limiting</h3>
      <ul>
        <li>General API: 120 requests / minute per IP</li>
        <li>Public Enquiry &amp; Quote Forms: 15 requests / 15 minutes per IP (with Cloudflare Turnstile anti-spam verification)</li>
        <li>Authentication Endpoints: 10 requests / 15 minutes per IP</li>
      </ul>
    </section>

    <section class="card">
      <h2>Technical Support</h2>
      <p>For integration or technical support, contact <a href="mailto:sales@lotustubes.com">sales@lotustubes.com</a> or visit <a href="${SITE_BASE}/contact">lotustubes.com/contact</a>.</p>
    </section>
  </main>
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html; charset=UTF-8');
    return res.status(200).send(html);
  }

  return res.json({
    name: 'Lotus Tubes B2B API',
    version: '2.0.0',
    status: 'online',
    documentation: '/api/health',
    llmsTxt: '/llms.txt',
    mcpServerCard: '/.well-known/mcp/server-card.json',
    website: `${SITE_BASE}/`
  });
};

const MCP_TOOLS = [
  {
    name: 'search_products',
    description:
      'Search Lotus Tubes public stainless steel sanitary products by keyword, category slug, or material grade (SS 304 / SS 316L).',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Keyword to search' },
        category: { type: 'string', description: 'Optional category slug' },
        material: { type: 'string', description: 'Optional material filter (SS 304 or SS 316L)' },
        limit: { type: 'integer', minimum: 1, maximum: 50 }
      },
      additionalProperties: false
    }
  },
  {
    name: 'get_product_details',
    description: 'Get verified public product details by product slug.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'Product slug, e.g. ss-316l-ep-pipe' }
      },
      required: ['slug'],
      additionalProperties: false
    }
  },
  {
    name: 'list_product_categories',
    description: 'List all public stainless steel sanitary product categories.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false }
  },
  {
    name: 'get_company_information',
    description: 'Get verified corporate and legal information for Lotus Tubes (Lotus Impex).',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false }
  },
  {
    name: 'get_contact_information',
    description: 'Get verified public sales contact details for Lotus Tubes.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false }
  }
];

export const getMcpServerCard = (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=UTF-8');
  return res.status(200).json({
    $schema: 'https://static.modelcontextprotocol.io/schemas/server-card/v1.json',
    serverInfo: {
      name: 'lotus-tubes-public-mcp',
      title: 'Lotus Tubes Public Product & Company MCP',
      version: '1.0.0'
    },
    description:
      'Public read-only Model Context Protocol (MCP) service for Lotus Tubes stainless steel sanitary pipes, fittings, Tri-Clamp components, hygienic valves, and verified contact information.',
    documentationUrl: `${API_BASE}/llms.txt`,
    transport: {
      type: 'streamable-http',
      endpoint: `${API_BASE}/mcp`
    },
    authentication: {
      type: 'none',
      note: 'Public read-only catalogue and company information only. Internal CRM, customer records, quotations, and invoices are never exposed.'
    },
    capabilities: {
      tools: {
        listChanged: false
      }
    },
    tools: MCP_TOOLS
  });
};

const executePublicMcpTool = (name, args = {}) => {
  if (name === 'search_products') {
    const q = typeof args.query === 'string' ? args.query.trim().toLowerCase() : '';
    const cat = typeof args.category === 'string' ? args.category.trim().toLowerCase() : '';
    const mat = typeof args.material === 'string' ? args.material.trim().toLowerCase() : '';
    const limit = Math.min(Math.max(parseInt(args.limit, 10) || 10, 1), 50);

    const matches = MASTER_PRODUCTS.filter((p) => {
      if (cat && (p.categorySlug || '').toLowerCase() !== cat) return false;
      if (mat && !(p.material || '').toLowerCase().includes(mat)) return false;
      if (!q) return true;
      const hay = `${p.name || ''} ${p.category || ''} ${p.material || ''} ${p.overview || ''}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, limit);

    return {
      count: matches.length,
      products: matches.map((p) => ({
        slug: p.slug,
        name: p.name,
        category: p.category,
        categorySlug: p.categorySlug,
        material: p.material,
        finish: p.finish || null,
        url: `${SITE_BASE}/product/${p.slug}`
      }))
    };
  }

  if (name === 'get_product_details') {
    const slug = typeof args.slug === 'string' ? args.slug.trim().toLowerCase() : '';
    const found = MASTER_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
    if (!found) {
      return { found: false, error: `Product not found for slug "${slug}"` };
    }
    return {
      found: true,
      product: {
        slug: found.slug,
        name: found.name,
        category: found.category,
        categorySlug: found.categorySlug,
        material: found.material,
        finish: found.finish || null,
        overview: found.overview || null,
        sizes: found.sizes || null,
        applications: found.applications || null,
        url: `${SITE_BASE}/product/${found.slug}`
      }
    };
  }

  if (name === 'list_product_categories') {
    const map = new Map();
    for (const p of MASTER_PRODUCTS) {
      if (p.categorySlug && !map.has(p.categorySlug)) {
        map.set(p.categorySlug, {
          slug: p.categorySlug,
          name: p.category || p.categorySlug,
          url: `${SITE_BASE}/category/${p.categorySlug}`
        });
      }
    }
    const categories = Array.from(map.values());
    return { count: categories.length, categories };
  }

  if (name === 'get_company_information') {
    return PUBLIC_COMPANY_INFO;
  }

  if (name === 'get_contact_information') {
    return PUBLIC_CONTACT_INFO;
  }

  return null;
};

export const handleMcpJsonRpc = (req, res) => {
  const body = req.body || {};
  const { jsonrpc, id = null, method, params = {} } = body;

  if (jsonrpc !== '2.0' || !method) {
    return res.status(400).json({
      jsonrpc: '2.0',
      id,
      error: { code: -32600, message: 'Invalid JSON-RPC 2.0 request' }
    });
  }

  if (method === 'initialize') {
    return res.status(200).json({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2025-03-26',
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'lotus-tubes-public-mcp', version: '1.0.0' }
      }
    });
  }

  if (method === 'notifications/initialized') {
    return res.status(204).send();
  }

  if (method === 'tools/list') {
    return res.status(200).json({
      jsonrpc: '2.0',
      id,
      result: { tools: MCP_TOOLS }
    });
  }

  if (method === 'tools/call') {
    const toolName = params?.name;
    const toolArgs = params?.arguments || {};
    const result = executePublicMcpTool(toolName, toolArgs);
    if (!result) {
      return res.status(404).json({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Unknown public tool: ${toolName}` }
      });
    }
    return res.status(200).json({
      jsonrpc: '2.0',
      id,
      result: {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }]
      }
    });
  }

  return res.status(404).json({
    jsonrpc: '2.0',
    id,
    error: { code: -32601, message: `Method not found: ${method}` }
  });
};
