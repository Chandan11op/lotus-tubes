/**
 * Lotus Tubes — Central Product-Image Manifest (Single Source of Truth)
 * Automatically derived from MASTER_PRODUCTS with explicit alt text & integrity metadata.
 */
import { MASTER_PRODUCTS } from './productsData.js';

export const PRODUCT_IMAGE_MANIFEST = MASTER_PRODUCTS.reduce((acc, prod) => {
  const gallery = Array.isArray(prod.images) && prod.images.length > 0 ? prod.images : [prod.image];
  acc[prod.id] = {
    id: prod.id,
    sku: prod.sku || prod.id.toUpperCase(),
    slug: prod.slug,
    name: prod.name,
    category: prod.category,
    categorySlug: prod.categorySlug,
    material: prod.material,
    finish: prod.finish || prod.roughness || '',
    primaryImage: prod.image,
    galleryImages: gallery,
    altText: `${prod.name} — ${prod.material || 'SS 304 / SS 316L'} | Lotus Tubes`,
    seoTitle: prod.seo?.title || `${prod.name} | Lotus Tubes`,
    seoDescription: prod.seo?.metaDescription || prod.overview || ''
  };
  return acc;
}, {});

export function getProductImageEntry(idOrSlug) {
  if (!idOrSlug) return null;
  if (PRODUCT_IMAGE_MANIFEST[idOrSlug]) return PRODUCT_IMAGE_MANIFEST[idOrSlug];
  return Object.values(PRODUCT_IMAGE_MANIFEST).find((item) => item.slug === idOrSlug) || null;
}

export default PRODUCT_IMAGE_MANIFEST;
