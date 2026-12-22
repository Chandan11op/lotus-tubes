import React, { useState } from 'react';
import { FAQS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/common/PageHero';
import { API_BASE_URL } from '../services/api';

export const ResourcesView = ({ onNotify }) => {
  const { t, currentLang, localizePath } = useLanguage();
  const [openFaq, setOpenFaq] = useState(null);

  const masterCatalogueViewUrl = `${API_BASE_URL}/catalogues/master`;
  const masterCatalogueDownloadUrl = `${API_BASE_URL}/catalogues/master?download=1`;

  const handleDownload = (docName, customUrl = null) => {
    try {
      const link = document.createElement('a');
      link.href = customUrl || masterCatalogueDownloadUrl;
      link.download = docName;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      // Fallback
    }
    if (onNotify) {
      onNotify(`Initiating download for ${docName}...`, 'success');
    }
  };

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <>
      <PageHero
<<<<<<< HEAD
        video="/assets/videos/heroes/page-resources.mp4"
        image="/assets/images/hero/hero-resources-factory-raw-materials.jpg"
=======
        image="/F.Assets/images/structure/hero-resources-factory-raw-materials.jpg"
>>>>>>> 353510a61348fdc066c5419ea065bd639aa87f07
        badge="Engineering Datasheets & Technical Library"
        title="Engineering Resources & Downloads"
        subtitle="Hygienic Process Specifications, Dimensional Charts & FAQs"
        description="Access downloadable technical catalogues, ASTM/ASME dimensional correlation charts, surface finish roughness guides, and engineering documentation."
        stats={[
          { value: 'PDF Catalogues', label: 'Ready to Download' },
          { value: 'ASTM / ASME', label: 'Dimensional Charts' },
          { value: 'Ra Roughness', label: 'Finishing Standards' },
          { value: '24h Response', label: 'Technical Sourcing' }
        ]}
        actions={[
          <a key="cat" href={localizePath('/products', currentLang)} className="btn btn--primary">
            {t('nav_products', 'Explore Product Range')} &rarr;
          </a>
        ]}
      />

      <div className="site-container section">
        <div className="resource-grid mb-3">
          <div className="resource-card">
            <div className="resource-card__icon">📘</div>
            <h3 className="resource-card__title">Complete Product Catalogue</h3>
            <p className="resource-card__desc">
              Complete specification guide covering SS 304/316L tubes, bends, tees, clamps, ferrules, and valves.
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <a
                href={masterCatalogueViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark btn--sm"
              >
                👁 View Online
              </a>
              <button
                type="button"
                className="btn btn--outline-dark btn--sm download-mock-btn"
                onClick={() => handleDownload('Lotus-Tubes-Master-Catalogue.pdf', masterCatalogueDownloadUrl)}
              >
                📥 Download PDF
              </button>
            </div>
          </div>

          <div className="resource-card">
            <div className="resource-card__icon">📐</div>
            <h3 className="resource-card__title">Sanitary Tube Dimensions Chart</h3>
            <p className="resource-card__desc">
              Outside diameter (OD), wall thickness gauge comparison, and internal cross-sectional area reference table.
            </p>
            <button
              type="button"
              className="btn btn--outline-dark btn--sm download-mock-btn"
              onClick={() => handleDownload('Sanitary-Tube-OD-Wall-Chart.pdf')}
            >
              📥 Download Chart
            </button>
          </div>

          <div className="resource-card">
            <div className="resource-card__icon">🔬</div>
            <h3 className="resource-card__title">Surface Roughness (Ra) Guide</h3>
            <p className="resource-card__desc">
              Microscopic roughness conversion chart comparing Grit numbers, Ra microns, and micro-inches (µin).
            </p>
            <button
              type="button"
              className="btn btn--outline-dark btn--sm download-mock-btn"
              onClick={() => handleDownload('Surface-Roughness-Conversion-Guide.pdf')}
            >
              📥 Download Guide
            </button>
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="mt-3">
          <div className="section-header section-header--center">
            <span className="section-eyebrow">Frequently Asked Questions</span>
            <h2 className="section-title">Technical & Commercial FAQs</h2>
          </div>

          <div className="faq-accordion">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className={`faq-item ${isOpen ? 'active' : ''}`} key={idx}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-toggle-icon">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="faq-answer" style={{ display: 'block' }}>
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default ResourcesView;
