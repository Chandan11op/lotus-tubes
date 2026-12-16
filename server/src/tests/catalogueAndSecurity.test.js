import assert from 'assert';
import http from 'http';
import app from '../app.js';
import { connectDB } from '../config/db.js';
import { resolveProductCataloguePdf } from '../utils/catalogueMap.js';

let passed = 0;
let failed = 0;

function test(name, fn) {
  return fn()
    .then(() => {
      console.log(`  ✅ PASS: ${name}`);
      passed += 1;
    })
    .catch((err) => {
      console.error(`  ❌ FAIL: ${name}\n     ${err.message}`);
      failed += 1;
    });
}

function request(port, path, { method = 'GET', headers = {} } = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: '127.0.0.1', port, path, method, headers }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: Buffer.concat(chunks)
        });
      });
    });
    req.on('error', reject);
    req.end();
  });
}

async function run() {
  console.log('\n================================================================');
  console.log('🧪 LOTUS TUBES - CATALOGUE, DOMAIN & SECURITY VERIFICATION');
  console.log('================================================================\n');

  await connectDB();

  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address();

  try {
    await test('GET /api/health returns 200 without leaking credentials or MongoDB URI', async () => {
      const res = await request(port, '/api/health');
      assert.strictEqual(res.status, 200);
      const text = res.body.toString('utf8');
      const json = JSON.parse(text);
      assert.strictEqual(json.success, true);
      assert.strictEqual(json.database.connected, true);
      assert(!text.includes('mongodb+srv://'), 'Must not expose MongoDB URI');
      assert(!text.includes('JWT_SECRET'), 'Must not expose JWT_SECRET');
    });

    await test('Security headers (X-Content-Type-Options, Referrer-Policy) are present', async () => {
      const res = await request(port, '/api/health');
      assert.strictEqual(res.headers['x-content-type-options'], 'nosniff');
      assert.ok(res.headers['referrer-policy'], 'Referrer-Policy header must be set');
    });

    await test('CORS allows https://lotustubes.com on preflight OPTIONS', async () => {
      const res = await request(port, '/api/health', {
        method: 'OPTIONS',
        headers: {
          Origin: 'https://lotustubes.com',
          'Access-Control-Request-Method': 'GET'
        }
      });
      assert.strictEqual(res.headers['access-control-allow-origin'], 'https://lotustubes.com');
    });

    await test('GET /api/catalogues lists master and 36 individual product PDFs', async () => {
      const res = await request(port, '/api/catalogues');
      assert.strictEqual(res.status, 200);
      const json = JSON.parse(res.body.toString('utf8'));
      assert.strictEqual(json.data.master.available, true);
      assert.strictEqual(json.data.individualCount, 36);
    });

    await test('GET /api/catalogues/individual/01-ss-316l-ep-sanitary-pipe.pdf serves PDF inline and attachment', async () => {
      const viewRes = await request(port, '/api/catalogues/individual/01-ss-316l-ep-sanitary-pipe.pdf');
      assert.strictEqual(viewRes.status, 200);
      assert.strictEqual(viewRes.headers['content-type'], 'application/pdf');
      assert.ok(viewRes.headers['content-disposition'].startsWith('inline;'));

      const dlRes = await request(port, '/api/catalogues/individual/01-ss-316l-ep-sanitary-pipe.pdf?download=1');
      assert.strictEqual(dlRes.status, 200);
      assert.ok(dlRes.headers['content-disposition'].startsWith('attachment;'));
    });

    await test('Directory traversal attempt on /api/catalogues/individual is blocked', async () => {
      const res = await request(port, '/api/catalogues/individual/..%2F..%2Fpackage.json');
      assert.ok(res.status === 400 || res.status === 403 || res.status === 404);
    });

    await test('resolveProductCataloguePdf maps product slugs to verified individual PDFs on disk', async () => {
      const res = resolveProductCataloguePdf('ss-316l-ep-pipe');
      assert.strictEqual(res.isIndividual, true);
      assert.strictEqual(res.filename, '01-ss-316l-ep-sanitary-pipe.pdf');
      assert.ok(res.absPath, 'absPath must exist');
    });
  } finally {
    server.close();
  }

  console.log('\n================================================================');
  console.log(`RESULTS: ${passed} PASSED | ${failed} FAILED`);
  console.log('================================================================\n');

  process.exit(failed > 0 ? 1 : 0);
}

run();
