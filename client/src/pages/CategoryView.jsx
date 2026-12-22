import React, { useMemo } from 'react';
import { CATEGORIES, PRODUCTS } from '../data/siteData';
import { CATEGORIES_MANIFEST } from '../data/categoriesManifest';
import { useLanguage } from '../context/LanguageContext';
import ProductCard from '../components/common/ProductCard';
import PageHero from '../components/common/PageHero';

// Map legacy siteData category slugs to manifest video IDs
const LEGACY_VIDEO_MAP = {
  'manual-valves': 'sanitary-valves',
  'pneumatic-valves': 'sanitary-pumps',
  'sanitary-pipes': 'sanitary-tubes',
  'tri-clamp': 'sanitary-hose-fittings',
  'tank-cleaning': 'sanitary-tank-accessories',
  'gaskets': 'sanitary-gasket',
  'custom-assemblies': 'customized-product'
};

export const CategoryView = ({ slug, onOpenEnquiry }) => {
  const { t, currentLang, localizePath } = useLanguage();

  // 1. Check 11-category manifest first, then fallback to legacy siteData CATEGORIES
  const manifestCat = CATEGORIES_MANIFEST.find((c) => c.id === slug);
  const legacyCat = CATEGORIES.find((c) => c.slug === slug || c.id === slug);

  const activeCategory = manifestCat
    ? {
        id: manifestCat.id,
        slug: manifestCat.id,
        name: manifestCat.title,
        desc: manifestCat.description,
        image: manifestCat.heroImage,
        videoId: manifestCat.id,
        manifestProducts: manifestCat.products || []
      }
    : legacyCat
    ? {
        id: legacyCat.id,
        slug: legacyCat.slug,
        name: legacyCat.name,
        desc: legacyCat.desc,
        image: legacyCat.image,
        videoId: LEGACY_VIDEO_MAP[legacyCat.slug] || legacyCat.slug,
        manifestProducts: []
      }
    : {
        id: CATEGORIES_MANIFEST[0].id,
        slug: CATEGORIES_MANIFEST[0].id,
        name: CATEGORIES_MANIFEST[0].title,
        desc: CATEGORIES_MANIFEST[0].description,
        image: CATEGORIES_MANIFEST[0].heroImage,
        videoId: CATEGORIES_MANIFEST[0].id,
        manifestProducts: CATEGORIES_MANIFEST[0].products || []
      };

  // Combine manifest items with matching PRODUCTS from siteData (deduplicated by slug/link)
  const categoryProducts = useMemo(() => {
    const items = [];
    const seenLinks = new Set();

    // Add all manifest products under this category
    (activeCategory.manifestProducts || []).forEach((mp, idx) => {
      const link = mp.link || '/products';
      const prodSlug = link.replace(/^\/product\//, '');
      const fullProd = PRODUCTS.find((p) => p.slug === prodSlug || p.id === prodSlug);
      items.push({
        id: fullProd?.id || `${activeCategory.id}-${idx}`,
        slug: prodSlug,
        name: mp.name,
        category: activeCategory.name,
        material: fullProd?.material || 'SS 304 / SS 316L',
        standard: fullProd?.standard || '3A / DIN / ASME BPE',
        image: mp.image || fullProd?.image,
        shortDescription: mp.spec || fullProd?.shortDescription,
        link
      });
      seenLinks.add(link);
    });

    // Also include matching PRODUCTS from siteData if not already listed
    PRODUCTS.filter(
      (p) =>
        p.categorySlug === activeCategory.slug ||
        p.categorySlug === activeCategory.id ||
        (p.category || '').toLowerCase() === activeCategory.name.toLowerCase()
    ).forEach((p) => {
      const link = `/product/${p.slug}`;
      if (!seenLinks.has(link)) {
        items.push({ ...p, link });
        seenLinks.add(link);
      }
    });

    return items;
  }, [activeCategory]);

  const heroVideoPath = `/assets/videos/heroes/cat-${activeCategory.videoId}.mp4`;

  return (
    <div className="category-archive-view">
      {/* 1. Cinematic Category Hero with Dedicated Category Background Video */}
      <PageHero
<<<<<<< HEAD
        video={heroVideoPath}
        image={activeCategory.image || categoryProducts[0]?.image || '/assets/images/products images/cover page/TPM-195.jpg'}
=======
        image={allCatProducts[0]?.image || cat.image || '/F.Assets/images/products/SS BALL VALVE 2PCS/TPM-275.jpg'}
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
        badge="Hygienic Process Engineering Category"
        title={activeCategory.name}
        subtitle="ASTM A270 & ASME BPE Certified Sanitary Components"
        description={activeCategory.desc}
        stats={[
          { value: `${categoryProducts.length} Products`, label: 'In This Category' },
          { value: 'SS 304 / 316L', label: 'Material Grades' },
          { value: 'EN 10204 3.1', label: 'MTC Supplied' },
          { value: 'Girgaon Hub', label: 'Mumbai Stocking' }
        ]}
        actions={[
          <a key="cat" href={localizePath('/products', currentLang)} className="btn btn--outline">
            &larr; {t('view_catalogue', 'View Full Catalogue')}
          </a>,
          <button
            key="rfq"
            type="button"
            onClick={() => onOpenEnquiry && onOpenEnquiry(null, `${activeCategory.name} Category Quote`)}
            className="btn btn--primary"
          >
            {t('btn_request_rfq', 'Request Category RFQ')} &rarr;
          </button>
        ]}
      />

      {/* Quick-Switch Bar for All 11 Categories */}
      <section className="bg-white border-b border-slate-200 py-4 px-4 sm:px-6 lg:px-8 sticky top-16 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORIES_MANIFEST.map((c) => {
            const isCurrent = c.id === activeCategory.id;
            return (
              <a
                key={c.id}
                href={localizePath(`/category/${c.id}`, currentLang)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                  isCurrent
                    ? 'bg-[#0C225E] text-white border-[#0C225E] shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#E93984] hover:text-[#E93984]'
                }`}
              >
                {c.title}
              </a>
            );
          })}
        </div>
      </section>

      {/* 2. All Products Under This Category */}
      <section className="site-container py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {activeCategory.name} ({categoryProducts.length} Products)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Precision manufactured to strict hygienic standards. Ready stock in Mumbai with 24-48h dispatch.
            </p>
          </div>
          <a href={localizePath('/products', currentLang)} className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1">
            <span>Explore All 11 Categories</span>
            <span>&rarr;</span>
          </a>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categoryProducts.map((prod, idx) => (
              <div
                key={`${prod.id}-${idx}`}
                className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#E93984]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <a
                  href={localizePath(prod.link || `/product/${prod.slug}`, currentLang)}
                  className="w-full aspect-[4/3] bg-slate-50 p-4 flex items-center justify-center relative overflow-hidden border-b border-slate-100"
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#0C225E] text-white text-[10px] font-bold">
                    {prod.material || 'SS 316L'}
                  </span>
                </a>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold mb-1">
                      {prod.standard || activeCategory.name}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#E93984] transition-colors leading-snug">
                      {prod.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {prod.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <a
                      href={localizePath(prod.link || `/product/${prod.slug}`, currentLang)}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#E93984] to-[#FC63A7] text-white text-[11px] font-bold shadow-sm hover:opacity-95 transition-opacity"
                    >
                      <span>View Specs</span>
                      <span>↗</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry && onOpenEnquiry(prod, prod.name)}
                      className="text-[11px] font-bold text-[#0C225E] hover:text-[#E93984] transition-colors cursor-pointer"
                    >
                      Request Quote
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-sm text-slate-600">
              No products found in this category collection.
            </p>
          </div>
        )}

        {/* 3. Technical Buying Guidance Callout */}
        <div className="mt-14 bg-gradient-to-r from-slate-900 to-slate-950 text-white rounded-2xl p-8 sm:p-10 border border-slate-800 shadow-xl">
          <div className="max-w-3xl">
            <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase">
              Engineering Specification Notes
            </span>
            <h3 className="text-xl sm:text-2xl font-bold mt-1 text-white">
              Sourcing Criteria for {activeCategory.name}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
              When specifying {activeCategory.name} for hygienic process lines, engineers must verify the connection standard (Tri-Clamp, Orbital Butt-Weld, or SMS Union) and confirm that sizing corresponds to <strong>Tube Outside Diameter (OD)</strong> rather than Nominal Bore (NB) pipe schedule dimensions.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <button
                type="button"
                onClick={() => onOpenEnquiry && onOpenEnquiry(null, `${activeCategory.name} Technical RFQ`)}
                className="btn btn--primary"
              >
                Request Quotation for {activeCategory.name} &rarr;
              </button>
              <a href={localizePath('/quote', currentLang)} className="btn btn--outline">
                Submit Detailed Bill of Quantities (BOQ)
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CategoryView;
