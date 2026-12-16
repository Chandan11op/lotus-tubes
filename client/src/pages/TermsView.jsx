import React from 'react';
import { CONFIG } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

export const TermsView = () => {
  const { currentLang, localizePath } = useLanguage();

  return (
    <div className="legal-page-view bg-slate-50 min-h-[70vh] py-12 sm:py-16">
      <div className="site-container max-w-4xl mx-auto px-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-8">
          <header className="border-b border-slate-200 pb-6">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-700 mb-2">
              Commercial Terms • {CONFIG.companyLegalName} ({CONFIG.brandName})
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Terms and Conditions
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              Effective Date: December 2026 • Governing B2B Website Usage &amp; Quotation Enquiries
            </p>
          </header>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Scope of Website &amp; Product Information</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              This website is operated by <strong>{CONFIG.brandName}</strong> (<strong>{CONFIG.companyLegalName}</strong>,
              GSTIN: {CONFIG.gstin}, IEC: {CONFIG.iec}). Product listings, technical summaries, and downloadable
              catalogues are provided for B2B engineering reference. Final material grades (such as SS 304 and SS 316L),
              dimensional tolerances, surface finishes, applicable standards, pricing, stock availability, and lead times
              are confirmed exclusively in formal written quotations issued by our sales team.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Quotations &amp; Orders</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed">
              <li>
                Submitting an enquiry or Request for Quotation (RFQ) on this website does not constitute a binding
                purchase contract.
              </li>
              <li>
                All formal quotations are subject to stock verification, validity period, payment terms, taxes/duties,
                and Incoterms or domestic freight terms stated on the issued quotation.
              </li>
              <li>
                Material Test Certificates (such as EN 10204 3.1) or third-party inspection documents are supplied only
                where specified and confirmed for the respective supply order.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. Intellectual Property &amp; Permitted Use</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              All brand assets, product photography, technical datasheets, and documentation published on{' '}
              <code>lotustubes.com</code> belong to {CONFIG.companyLegalName} / {CONFIG.brandName} or are used with
              authorization. Automated search indexing and AI agent discovery are permitted in accordance with our{' '}
              <code>robots.txt</code> and <code>llms.txt</code> policies, provided attribution is maintained and no
              unauthorized scraping of private portals or abuse of API rate limits occurs.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. Limitation of Liability &amp; Governing Law</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              While we strive for accuracy across all technical specifications, {CONFIG.brandName} makes no warranty that
              website reference summaries suit every specialized process without engineering verification. All commercial
              disputes are subject to the jurisdiction of courts in Mumbai, Maharashtra, India.
            </p>
          </section>

          <section className="space-y-3 border-t border-slate-200 pt-6">
            <h2 className="text-xl font-bold text-slate-900">5. Registered Office</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {CONFIG.companyLegalName} ({CONFIG.brandName})
              <br />
              {CONFIG.officeAddress}
              <br />
              Email:{' '}
              <a href={`mailto:${CONFIG.primaryEmail}`} className="text-sky-700 underline">
                {CONFIG.primaryEmail}
              </a>{' '}
              • Tel:{' '}
              <a href={`tel:${CONFIG.primaryPhoneRaw}`} className="text-sky-700 underline">
                {CONFIG.primaryPhone}
              </a>
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-sm">
              <a href={localizePath('/privacy-policy', currentLang)} className="text-sky-700 font-semibold hover:underline">
                View Privacy Policy &rarr;
              </a>
              <a href={localizePath('/about', currentLang)} className="text-slate-700 font-semibold hover:underline">
                About Lotus Tubes &rarr;
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsView;
