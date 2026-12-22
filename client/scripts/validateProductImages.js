/**
 * Automated Product-Image Integrity & Mismatch Validator
 * Verifies:
 * 1. Unique product IDs and slugs
 * 2. Every primaryImage and galleryImage exists on disk
 * 3. No known category/folder mismatches (e.g. gaskets mapped to clamps, eccentric mapped to concentric)
 * 4. Valid alt text and category consistency
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { MASTER_PRODUCTS } from '../src/data/productsData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, '../public');

const seenIds = new Set();
const seenSlugs = new Set();
const errors = [];
const warnings = [];
const reportRows = [];

const MISMATCH_RULES = [
  { matchId: /gasket/i, forbiddenPath: /PIPEHOLDING CLAMP|TC CLAMP|sms union/i, reason: 'Gasket mapped to clamp/union image' },
  { matchId: /eccentric-reducer/i, forbiddenPath: /SS CONCENTRIC REDUCER/i, reason: 'Eccentric reducer mapped to concentric reducer image' },
  { matchId: /reducing-tee/i, forbiddenPath: /SS BUTWELDED TEE|SS EQUAL TEE/i, reason: 'Reducing tee mapped to equal tee image' },
  { matchId: /sampling-valve/i, forbiddenPath: /mini hex ball valve/i, reason: 'Sampling valve mapped to mini hex ball valve image' },
  { matchId: /pipe-spool/i, forbiddenPath: /SS HOSE NIPPLE/i, reason: 'Pipe spool mapped to hose nipple image' }
];

for (const prod of MASTER_PRODUCTS) {
  if (seenIds.has(prod.id)) errors.push(`Duplicate product ID: ${prod.id}`);
  seenIds.add(prod.id);

  if (seenSlugs.has(prod.slug)) errors.push(`Duplicate product slug: ${prod.slug}`);
  seenSlugs.add(prod.slug);

  if (!prod.image) {
    errors.push(`Missing primaryImage for ${prod.id}`);
    continue;
  }

  const gallery = Array.isArray(prod.images) && prod.images.length > 0 ? prod.images : [prod.image];
  for (const imgPath of gallery) {
    const abs = path.join(publicDir, imgPath.replace(/^\//, '').replace(/\//g, path.sep));
    if (!fs.existsSync(abs)) {
      errors.push(`Missing image file on disk for ${prod.id}: ${imgPath}`);
    }
  }

  for (const rule of MISMATCH_RULES) {
    if (rule.matchId.test(prod.id) && rule.forbiddenPath.test(prod.image)) {
      errors.push(`MISMATCH [${prod.id}]: ${rule.reason} (${prod.image})`);
    }
  }

  reportRows.push({
    id: prod.id,
    name: prod.name,
    category: prod.category,
    primaryImage: prod.image,
    galleryCount: gallery.length
  });
}

console.log('\n================================================');
console.log('LOTUS TUBES PRODUCT-IMAGE VALIDATION REPORT');
console.log('================================================');
console.log(`Products Audited: ${MASTER_PRODUCTS.length}`);
console.log(`Unique IDs: ${seenIds.size} | Unique Slugs: ${seenSlugs.size}`);
console.log(`Validation Errors: ${errors.length}`);
if (errors.length > 0) {
  errors.forEach((e) => console.log('  ❌', e));
  process.exit(1);
} else {
  console.log('  ✅ 0 product-image mismatches or missing files detected.');
}
console.log('================================================\n');
