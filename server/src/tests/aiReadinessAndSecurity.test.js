import assert from 'assert';
import fs from 'fs';
import path from 'path';
import http from 'http';
import { fileURLToPath } from 'url';
import app from '../app.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CLIENT_DIST = path.resolve(__dirname, '../../../client/dist');

const startServer = () =>
  new Promise((resolve) => {
    const server = http.createServer(app);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });

async function runTests() {
  console.log('\n================================================================');
  console.log('🤖 LOTUS TUBES - AI READINESS, WEBMCP, MCP & SEO TEST SUITE');
  console.log('================================================================\n');

  let passed = 0;
  let failed = 0;
  const check = (name, fn) => {
    try {
      fn();
      console.log(`  ✅ PASS: ${name}`);
      passed += 1;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name} -> ${err.message}`);
      failed += 1;
    }
  };
  const checkAsync = async (name, fn) => {
    try {
      await fn();
      console.log(`  ✅ PASS: ${name}`);
      passed += 1;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name} -> ${err.message}`);
      failed += 1;
    }
  };

  const { server, baseUrl } = await startServer();

  try {
    // 1. Backend Root Content Negotiation (JSON, HTML, Markdown, Link Headers)
    await checkAsync('API GET / returns JSON by default with Link headers', async () => {
      const res = await fetch(`${baseUrl}/`, { headers: { Accept: 'application/json' } });
      assert.strictEqual(res.status, 200);
      assert.ok(res.headers.get('link')?.includes('rel="alternate"'));
      const data = await res.json();
      assert.strictEqual(data.name, 'Lotus Tubes B2B API');
      assert.strictEqual(data.mcpServerCard, '/.well-known/mcp/server-card.json');
    });

    await checkAsync('API GET / returns lightweight HTML docs for Accept: text/html', async () => {
      const res = await fetch(`${baseUrl}/`, { headers: { Accept: 'text/html' } });
      assert.strictEqual(res.status, 200);
      assert.ok(res.headers.get('content-type')?.includes('text/html'));
      const html = await res.text();
      assert.ok(html.includes('<h1>Lotus Tubes B2B API</h1>'));
      assert.ok(html.includes('<link rel="canonical" href="https://api.lotustubes.com/">'));
      assert.ok(html.includes('"@type":"WebAPI"'));
    });

    await checkAsync('API GET / returns Markdown for Accept: text/markdown', async () => {
      const res = await fetch(`${baseUrl}/`, { headers: { Accept: 'text/markdown' } });
      assert.strictEqual(res.status, 200);
      assert.ok(res.headers.get('content-type')?.includes('text/markdown'));
      const md = await res.text();
      assert.ok(md.startsWith('# Lotus Tubes B2B API'));
    });

    // 2. API robots.txt, llms.txt, sitemap.xml
    await checkAsync('API GET /robots.txt serves API-specific robots with Content-Signal', async () => {
      const res = await fetch(`${baseUrl}/robots.txt`);
      assert.strictEqual(res.status, 200);
      const txt = await res.text();
      assert.ok(txt.includes('Content-Signal: search=yes, ai-input=yes, ai-train=no'));
      assert.ok(txt.includes('Disallow: /api/customers'));
      assert.ok(txt.includes('Sitemap: https://api.lotustubes.com/sitemap.xml'));
    });

    await checkAsync('API GET /llms.txt serves Markdown API documentation', async () => {
      const res = await fetch(`${baseUrl}/llms.txt`);
      assert.strictEqual(res.status, 200);
      assert.ok(res.headers.get('content-type')?.includes('text/markdown'));
      const txt = await res.text();
      assert.ok(txt.includes('# Lotus Tubes B2B API'));
    });

    await checkAsync('API GET /sitemap.xml serves valid minimal API sitemap', async () => {
      const res = await fetch(`${baseUrl}/sitemap.xml`);
      assert.strictEqual(res.status, 200);
      const xml = await res.text();
      assert.ok(xml.includes('<loc>https://api.lotustubes.com/</loc>'));
      assert.ok(!xml.includes('/api/customers'));
    });

    // 3. MCP Server Card & JSON-RPC /mcp
    await checkAsync('API GET /.well-known/mcp/server-card.json is valid and public-only', async () => {
      const res = await fetch(`${baseUrl}/.well-known/mcp/server-card.json`);
      assert.strictEqual(res.status, 200);
      const card = await res.json();
      assert.strictEqual(card.serverInfo.name, 'lotus-tubes-public-mcp');
      assert.strictEqual(card.transport.endpoint, 'https://api.lotustubes.com/mcp');
      assert.ok(Array.isArray(card.tools) && card.tools.length >= 5);
    });

    await checkAsync('API POST /mcp handles initialize, tools/list, and tools/call', async () => {
      const initRes = await fetch(`${baseUrl}/mcp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize' })
      });
      assert.strictEqual(initRes.status, 200);
      const initJson = await initRes.json();
      assert.strictEqual(initJson.result.serverInfo.name, 'lotus-tubes-public-mcp');

      const callRes = await fetch(`${baseUrl}/mcp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: 2,
          method: 'tools/call',
          params: { name: 'get_product_details', arguments: { slug: 'ss-316l-ep-pipe' } }
        })
      });
      assert.strictEqual(callRes.status, 200);
      const callJson = await callRes.json();
      const parsed = JSON.parse(callJson.result.content[0].text);
      assert.strictEqual(parsed.found, true);
      assert.strictEqual(parsed.product.slug, 'ss-316l-ep-pipe');
    });

    // 4. Private API Security & 404
    await checkAsync('Private API routes enforce 401 & X-Robots-Tag: noindex, nofollow', async () => {
      const res = await fetch(`${baseUrl}/api/customers`);
      assert.strictEqual(res.status, 401);
      assert.strictEqual(res.headers.get('x-robots-tag'), 'noindex, nofollow');
    });

    await checkAsync('Missing API route returns JSON 404', async () => {
      const res = await fetch(`${baseUrl}/api/non-existent-endpoint`);
      assert.strictEqual(res.status, 404);
      const data = await res.json();
      assert.strictEqual(data.success, false);
    });
  } finally {
    server.close();
  }

  // 5. Frontend Build Artifacts Verification
  if (fs.existsSync(CLIENT_DIST)) {
    check('Frontend dist/robots.txt includes Content-Signal & AI crawlers', () => {
      const txt = fs.readFileSync(path.join(CLIENT_DIST, 'robots.txt'), 'utf8');
      assert.ok(txt.includes('Content-Signal: search=yes, ai-input=yes, ai-train=yes'));
      assert.ok(txt.includes('GPTBot'));
      assert.ok(txt.includes('OAI-SearchBot'));
      assert.ok(txt.includes('ClaudeBot'));
      assert.ok(txt.includes('PerplexityBot'));
      assert.ok(txt.includes('Disallow: /crm/'));
      assert.ok(txt.includes('Sitemap: https://lotustubes.com/sitemap.xml'));
    });

    check('Frontend dist/llms.txt exists with verified Lotus Tubes content', () => {
      const txt = fs.readFileSync(path.join(CLIENT_DIST, 'llms.txt'), 'utf8');
      assert.ok(txt.startsWith('# Lotus Tubes'));
      assert.ok(txt.includes('https://lotustubes.com/product/ss-316l-ep-pipe'));
      assert.ok(txt.includes('sales@lotustubes.com'));
    });

    check('Frontend dist/404.html exists with noindex', () => {
      const html = fs.readFileSync(path.join(CLIENT_DIST, '404.html'), 'utf8');
      assert.ok(html.includes('<meta name="robots" content="noindex, nofollow">'));
      assert.ok(html.includes('404'));
    });

    check('Frontend dist/.htaccess configures real 404, Markdown negotiation & Link headers', () => {
      const ht = fs.readFileSync(path.join(CLIENT_DIST, '.htaccess'), 'utf8');
      assert.ok(ht.includes('ErrorDocument 404 /404.html'));
      assert.ok(ht.includes('RewriteRule ^ - [R=404,L]'));
      assert.ok(ht.includes('text/markdown'));
      assert.ok(ht.includes('rel=\\"mcp-server-card\\"'));
    });

    check('Frontend dist/ includes legal pages and Markdown representations', () => {
      assert.ok(fs.existsSync(path.join(CLIENT_DIST, 'privacy-policy', 'index.html')));
      assert.ok(fs.existsSync(path.join(CLIENT_DIST, 'terms-and-conditions', 'index.html')));
      assert.ok(fs.existsSync(path.join(CLIENT_DIST, 'index.md')));
      assert.ok(fs.existsSync(path.join(CLIENT_DIST, 'products', 'index.md')));
      assert.ok(fs.existsSync(path.join(CLIENT_DIST, '.well-known', 'mcp', 'server-card.json')));
    });

    check('Frontend dist/sitemap.xml includes legal pages and excludes /crm', () => {
      const xml = fs.readFileSync(path.join(CLIENT_DIST, 'sitemap.xml'), 'utf8');
      assert.ok(xml.includes('https://lotustubes.com/privacy-policy'));
      assert.ok(xml.includes('https://lotustubes.com/terms-and-conditions'));
      assert.ok(!xml.includes('/crm'));
      assert.ok(!xml.includes('/login'));
    });
  } else {
    console.warn('  ⚠️ SKIP: client/dist not found; run client build first.');
  }

  console.log('\n================================================================');
  console.log(`RESULTS: ${passed} PASSED | ${failed} FAILED`);
  console.log('================================================================\n');

  if (failed > 0) process.exit(1);
}

runTests().catch((err) => {
  console.error('Test runner fatal error:', err);
  process.exit(1);
});
