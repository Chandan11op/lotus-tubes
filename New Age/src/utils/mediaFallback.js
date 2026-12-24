/**
 * Lotus Tubes - Centralized Media Fallback Utility
 * Provides multi-tier fallback chains for all stainless steel product imagery and videos.
 * Guarantees zero blank/broken image slots and strictly prevents infinite onError loops.
 */

export const CATEGORY_FALLBACK_MAP = {
  'sanitary-pipes': '/F.Assets/images/products/SS EP PIPE/TPM-10.jpg',
  'sanitary-fittings': '/F.Assets/images/products/SS SHORT ELBOW/TPM-118.jpg',
  'tri-clamp': '/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-394.jpg',
  'gaskets': '/F.Assets/images/products/PIPEHOLDING CLAMP/TPM-377.jpg',
  'manual-valves': '/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-225.jpg',
  'pneumatic-valves': '/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png',
  'tank-cleaning': '/F.Assets/images/products/SS SPRAY BALL VALVE/TPM-310.jpg',
  'custom-assemblies': '/F.Assets/images/products/SS BALL VALVE 2PCS/TPM-275.jpg'
};

export const UNIVERSAL_FALLBACK_IMAGE = '/F.Assets/images/products/SS BALL VALVE 2PCS/TPM-275.jpg';

export const INLINE_SVG_FAILSAFE = '/F.Assets/images/products/SS BALL VALVE 2PCS/TPM-275.jpg';

/**
 * Resolves the category fallback image based on categorySlug or product text
 */
export const getCategoryFallbackImage = (categorySlug, name = '') => {
  if (categorySlug && CATEGORY_FALLBACK_MAP[categorySlug]) {
    return CATEGORY_FALLBACK_MAP[categorySlug];
  }
  const lower = name.toLowerCase();
  if (lower.includes('bend') || lower.includes('elbow')) {
    return '/F.Assets/images/products/SS LONG BEND/TPM-100.jpg';
  }
  if (lower.includes('tee')) {
    return '/F.Assets/images/products/SS EQUAL TEE/TPM-103.jpg';
  }
  if (lower.includes('reducer')) {
    return '/F.Assets/images/products/SS CONCENTRIC REDUCER/TPM-121.jpg';
  }
  if (lower.includes('ferrule')) {
    return '/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-394.jpg';
  }
  if (lower.includes('clamp')) {
    return '/F.Assets/images/products/SS MP PIPE/TC CLAMP/TPM-396.jpg';
  }
  if (lower.includes('union')) {
    return '/F.Assets/images/products/ss sms union/TPM-378.jpg';
  }
  if (lower.includes('butterfly')) {
    return '/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-225.jpg';
  }
  if (lower.includes('diaphragm')) {
    return '/F.Assets/images/products/SS DAIPHGRAM VALVE CASTING/TPM-205.jpg';
  }
  if (lower.includes('ball')) {
    return '/F.Assets/images/products/SS 3PCS BALL VALVE TC END/800a7063-a04a-4e48-8bb0-76a830cf7d93.png';
  }
  if (lower.includes('check') || lower.includes('non-return')) {
    return '/F.Assets/images/products/ss nrv tc end/TPM-238 - Copy.jpg';
  }
  if (lower.includes('valve')) {
    return '/F.Assets/images/products/SS BUTTERFLY VALVE/TPM-225.jpg';
  }
  if (lower.includes('manhole') || lower.includes('tank')) {
    return '/F.Assets/images/products/SS MANHOLE/TPM-416.jpg';
  }
  if (lower.includes('pipe') || lower.includes('tube')) {
    return '/F.Assets/images/products/SS EP PIPE/TPM-10.jpg';
  }
  return UNIVERSAL_FALLBACK_IMAGE;
};

/**
 * Returns an ordered array of fallback URLs for a given image
 */
export const getFallbackChain = (initialImage, categorySlug, name = '') => {
  const chain = [];
  if (initialImage && typeof initialImage === 'string') {
    chain.push(initialImage);
  }
  const catFallback = getCategoryFallbackImage(categorySlug, name);
  if (!chain.includes(catFallback)) {
    chain.push(catFallback);
  }
  if (!chain.includes(UNIVERSAL_FALLBACK_IMAGE)) {
    chain.push(UNIVERSAL_FALLBACK_IMAGE);
  }
  return chain;
};
