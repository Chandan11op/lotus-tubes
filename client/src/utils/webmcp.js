import { CONFIG, CATEGORIES, PRODUCTS } from '../data/siteData.js';

const CANONICAL_SITE = 'https://lotustubes.com';

const sanitizeText = (value, maxLen = 200) => {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
};

export const WEBMCP_TOOLS = [
  {
    name: 'search_products',
    description:
      'Search the public Lotus Tubes stainless steel sanitary product catalogue by keyword, category slug, or material grade (SS 304, SS 316L).',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search keyword such as pipe, bend, tri-clamp, butterfly valve, or gasket' },
        category: { type: 'string', description: 'Optional category slug such as sanitary-pipes, sanitary-fittings, tri-clamp, manual-valves' },
        material: { type: 'string', description: 'Optional material filter such as SS 316L or SS 304' },
        limit: { type: 'integer', minimum: 1, maximum: 50, description: 'Maximum number of results to return (default 10)' }
      },
      additionalProperties: false
    },
    annotations: { readOnlyHint: true },
    execute: async (input = {}) => {
      const q = sanitizeText(input.query, 100).toLowerCase();
      const cat = sanitizeText(input.category, 60).toLowerCase();
      const mat = sanitizeText(input.material, 40).toLowerCase();
      const limit = Math.min(Math.max(parseInt(input.limit, 10) || 10, 1), 50);

      const matches = PRODUCTS.filter((p) => {
        if (cat && (p.categorySlug || '').toLowerCase() !== cat) return false;
        if (mat && !(p.material || '').toLowerCase().includes(mat)) return false;
        if (!q) return true;
        const haystack = `${p.name || ''} ${p.category || ''} ${p.material || ''} ${p.overview || ''}`.toLowerCase();
        return haystack.includes(q);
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
          url: `${CANONICAL_SITE}/product/${p.slug}`
        }))
      };
    }
  },
  {
    name: 'get_product_details',
    description: 'Get verified public specifications and details for a specific Lotus Tubes sanitary product by slug.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'Product slug, e.g. ss-316l-ep-pipe' }
      },
      required: ['slug'],
      additionalProperties: false
    },
    annotations: { readOnlyHint: true },
    execute: async (input = {}) => {
      const slug = sanitizeText(input.slug, 100).toLowerCase();
      if (!slug) {
        return { found: false, error: 'Product slug is required.' };
      }
      const product = PRODUCTS.find((p) => p.slug === slug || p.id === slug);
      if (!product) {
        return { found: false, error: `No public product found for slug "${slug}".` };
      }
      return {
        found: true,
        product: {
          slug: product.slug,
          name: product.name,
          category: product.category,
          categorySlug: product.categorySlug,
          material: product.material,
          finish: product.finish || null,
          overview: product.overview || null,
          sizes: product.sizes || null,
          applications: product.applications || null,
          url: `${CANONICAL_SITE}/product/${product.slug}`
        }
      };
    }
  },
  {
    name: 'list_product_categories',
    description: 'List all public stainless steel sanitary product categories offered by Lotus Tubes.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false
    },
    annotations: { readOnlyHint: true },
    execute: async () => ({
      count: CATEGORIES.length,
      categories: CATEGORIES.map((c) => ({
        slug: c.slug,
        name: c.name,
        description: c.desc,
        subcategories: c.subcategories || [],
        url: `${CANONICAL_SITE}/category/${c.slug}`
      }))
    })
  },
  {
    name: 'get_company_information',
    description: 'Get verified corporate, legal, and business overview information for Lotus Tubes (Lotus Impex).',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false
    },
    annotations: { readOnlyHint: true },
    execute: async () => ({
      brandName: CONFIG.brandName,
      legalName: CONFIG.companyLegalName,
      gstin: CONFIG.gstin,
      iec: CONFIG.iec,
      address: CONFIG.officeAddress,
      businessHours: 'Monday - Saturday, 09:30 AM - 07:00 PM IST',
      website: `${CANONICAL_SITE}/`,
      aboutUrl: `${CANONICAL_SITE}/about`,
      privacyUrl: `${CANONICAL_SITE}/privacy-policy`,
      termsUrl: `${CANONICAL_SITE}/terms-and-conditions`
    })
  },
  {
    name: 'get_contact_information',
    description: 'Get verified public sales contact details (telephone, WhatsApp, email, and quote URL) for Lotus Tubes.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false
    },
    annotations: { readOnlyHint: true },
    execute: async () => ({
      telephone: CONFIG.primaryPhone,
      salesEmail: CONFIG.primaryEmail,
      infoEmail: CONFIG.secondaryEmail,
      whatsappUrl: `https://wa.me/${CONFIG.whatsappNumber}`,
      contactUrl: `${CANONICAL_SITE}/contact`,
      quoteUrl: `${CANONICAL_SITE}/quote`
    })
  },
  {
    name: 'submit_product_enquiry',
    description:
      'Submit a validated B2B product enquiry to Lotus Tubes sales team. Requires explicit user consent and anti-spam verification.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', minLength: 2, maxLength: 100 },
        email: { type: 'string', format: 'email', maxLength: 150 },
        phone: { type: 'string', minLength: 7, maxLength: 30 },
        company: { type: 'string', maxLength: 150 },
        productName: { type: 'string', minLength: 2, maxLength: 150 },
        quantity: { type: 'string', maxLength: 80 },
        message: { type: 'string', maxLength: 1000 },
        consent: { type: 'boolean', description: 'Must be true to confirm user consent to be contacted regarding this enquiry' },
        turnstileToken: { type: 'string', description: 'Cloudflare Turnstile verification token from the active browser session' }
      },
      required: ['name', 'email', 'phone', 'productName', 'consent'],
      additionalProperties: false
    },
    annotations: { readOnlyHint: false },
    execute: async (input = {}) => {
      const name = sanitizeText(input.name, 100);
      const email = sanitizeText(input.email, 150);
      const phone = sanitizeText(input.phone, 30);
      const company = sanitizeText(input.company, 150);
      const productName = sanitizeText(input.productName, 150);
      const quantity = sanitizeText(input.quantity, 80);
      const message = sanitizeText(input.message, 1000);
      const consent = input.consent === true;
      const turnstileToken = sanitizeText(input.turnstileToken, 2048);

      if (!name || !email || !phone || !productName) {
        return { submitted: false, error: 'Missing required fields: name, email, phone, and productName are required.' };
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { submitted: false, error: 'Invalid email address format.' };
      }
      if (!consent) {
        return { submitted: false, error: 'Explicit user consent (consent: true) is required before submitting an enquiry.' };
      }
      if (!turnstileToken) {
        return {
          submitted: false,
          requiresHumanVerification: true,
          quoteUrl: `${CANONICAL_SITE}/quote`,
          message:
            'Anti-spam verification (Cloudflare Turnstile) is required for anonymous public enquiries. Please complete the enquiry form at https://lotustubes.com/quote.'
        };
      }

      const apiBase =
        (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
        'https://api.lotustubes.com';

      const response = await fetch(`${apiBase.replace(/\/+$/, '')}/api/enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'cf-turnstile-token': turnstileToken
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          productName,
          quantity: quantity || 'To be confirmed',
          message: message || `WebMCP enquiry for ${productName}`,
          source: 'webmcp'
        })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        return { submitted: false, status: response.status, error: data.message || 'Enquiry submission failed.' };
      }

      return {
        submitted: true,
        reference: data?.data?.reference || null,
        message: data.message || 'Enquiry submitted successfully.'
      };
    }
  }
];

export function initWebMCP() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return { supported: false, registered: 0 };
  }

  const mc = navigator.modelContext;
  if (!mc || typeof mc.registerTool !== 'function') {
    return { supported: false, registered: 0 };
  }

  let registered = 0;
  for (const tool of WEBMCP_TOOLS) {
    try {
      mc.registerTool({
        name: tool.name,
        description: tool.description,
        inputSchema: tool.inputSchema,
        annotations: tool.annotations,
        execute: tool.execute
      });
      registered += 1;
    } catch (err) {
      // Ignore duplicate registration in StrictMode / HMR
    }
  }

  return { supported: true, registered };
}
