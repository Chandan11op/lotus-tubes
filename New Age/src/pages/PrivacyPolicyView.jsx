import React from 'react';
import { CONFIG } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

export const PrivacyPolicyView = () => {
  const { currentLang, localizePath } = useLanguage();

  return (
    <div className="legal-page-view bg-slate-50 min-h-[70vh] py-12 sm:py-16">
      <div className="site-container max-w-4xl mx-auto px-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-8">
          <header className="border-b border-slate-200 pb-6">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-700 mb-2">
              Legal &amp; Compliance • {CONFIG.companyLegalName} ({CONFIG.brandName})
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              Effective Date: December 2026 • Applies to https://lotustubes.com/ and B2B Enquiry Services
            </p>
          </header>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Who We Are</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              This Privacy Policy describes how <strong>{CONFIG.brandName}</strong> (operated by{' '}
              <strong>{CONFIG.companyLegalName}</strong>, GSTIN: {CONFIG.gstin}, IEC: {CONFIG.iec}), located at{' '}
              {CONFIG.officeAddress}, collects, uses, and safeguards business contact information submitted through our
              website, quotation forms, WhatsApp Business channel, and customer portal.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Information We Collect</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed">
              <li>
                <strong>Business &amp; Enquiry Details:</strong> Name, company name, business email address, telephone
                or WhatsApp number, delivery location, and Bill of Quantities (BOQ) or product specifications submitted
                via our quotation, contact, or quality-documentation forms.
              </li>
              <li>
                <strong>Customer Account Information:</strong> Account credentials and order/quotation history for
                registered B2B buyers accessing the customer portal.
              </li>
              <li>
                <strong>Technical &amp; Security Metadata:</strong> Standard server logs, IP-based rate-limiting signals,
                and Cloudflare Turnstile anti-spam verification tokens used to protect our forms and APIs from abuse.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. How We Use Information</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              We use submitted business information strictly to prepare requested quotations, verify product availability
              and material test documentation, coordinate dispatches and commercial invoicing, and respond to technical
              or sales enquiries. We do not sell or rent customer contact data to third-party data brokers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. Communications &amp; Opt-Out</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Transactional emails and WhatsApp notifications regarding your enquiries, quotations, or invoices are sent
              only in response to your requests or active business relationship. You may opt out of WhatsApp messages at
              any time by replying <code>STOP</code>, or request updates/deletion of your contact details by writing to{' '}
              <a href={`mailto:${CONFIG.primaryEmail}`} className="text-sky-700 underline">
                {CONFIG.primaryEmail}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">5. Data Security &amp; Retention</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Access to internal CRM records, quotations, and invoices is restricted to authenticated and role-authorized{' '}
              {CONFIG.brandName} personnel. Commercial records are retained as required for tax, GST, export, and
              metallurgical traceability compliance under Indian law.
            </p>
          </section>

          <section className="space-y-3 border-t border-slate-200 pt-6">
            <h2 className="text-xl font-bold text-slate-900">6. Contact for Privacy Enquiries</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              For privacy questions or data requests, contact {CONFIG.brandName} ({CONFIG.companyLegalName}) at{' '}
              <a href={`mailto:${CONFIG.primaryEmail}`} className="text-sky-700 underline">
                {CONFIG.primaryEmail}
              </a>{' '}
              or call{' '}
              <a href={`tel:${CONFIG.primaryPhoneRaw}`} className="text-sky-700 underline">
                {CONFIG.primaryPhone}
              </a>
              .
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-sm">
              <a href={localizePath('/terms-and-conditions', currentLang)} className="text-sky-700 font-semibold hover:underline">
                View Terms &amp; Conditions &rarr;
              </a>
              <a href={localizePath('/contact', currentLang)} className="text-slate-700 font-semibold hover:underline">
                Contact Us &rarr;
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyView;
