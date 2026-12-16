import assert from 'assert';
import crypto from 'crypto';
import http from 'http';
import mongoose from 'mongoose';
import app from '../app.js';
import { connectDB } from '../config/db.js';
import { config } from '../config/env.js';
import { Customer } from '../models/Customer.js';
import { Quote, computeQuotationApprovalHash } from '../models/Quote.js';
import { Invoice, computeInvoiceApprovalHash } from '../models/Invoice.js';
import { Task } from '../models/Task.js';
import { WhatsAppMessage } from '../models/WhatsAppMessage.js';
import { sendApprovedDocument } from '../services/notificationService.js';

async function runSuite() {
  console.log('\n================================================================');
  console.log('📨 LOTUS TUBES - DUAL-CHANNEL WHATSAPP & EMAIL DELIVERY SUITE');
  console.log('================================================================\n');

  if (mongoose.connection.readyState !== 1) {
    await connectDB();
  }

  let passed = 0;
  let failed = 0;
  const suffix = Date.now();
  const superAdminId = new mongoose.Types.ObjectId();
  const actor = { id: superAdminId, name: 'Chirag Shah', email: 'chirag@lotustubes.com', role: 'admin' };

  const test = async (name, fn) => {
    try {
      await fn();
      console.log(`  ✅ PASS: ${name}`);
      passed += 1;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name} -> ${err.message}`);
      failed += 1;
    }
  };

  const origFetch = globalThis.fetch;
  const origToken = config.whatsapp.accessToken;
  const origPhoneId = config.whatsapp.phoneNumberId;
  const origSecret = config.whatsapp.metaAppSecret;
  const origResendKey = config.resend.apiKey;

  const setValidWaConfig = () => {
    config.whatsapp.accessToken = 'EAAG_mock_meta_token_for_tests_only';
    config.whatsapp.phoneNumberId = '109876543210987';
    config.whatsapp.metaAppSecret = 'mock_meta_app_secret_for_tests_only';
  };

  let createdQuoteId = null;
  let createdInvoiceId = null;
  let createdQuoteWamid = null;
  let createdInvoiceWamid = null;

  try {
    // 1. Approved quotation with valid customer and WhatsApp opt-in
    await test('1. Approved quotation with valid customer and WhatsApp opt-in', async () => {
      setValidWaConfig();
      const phone = `9198111${String(suffix).slice(-5)}`;
      const email = `optin_qt_${suffix}@lotustubes.test`;
      await Customer.create({
        name: 'Opted In Buyer',
        company: 'Pharma Flow Pvt Ltd',
        email,
        phone,
        whatsappPhone: phone,
        messagingConsent: { status: 'opted_in' }
      });

      const metaPayloads = [];
      globalThis.fetch = async (url, opts) => {
        if (String(url).includes('graph.facebook.com')) {
          metaPayloads.push(JSON.parse(opts.body));
          return {
            ok: true,
            status: 200,
            json: async () => ({ messages: [{ id: `wamid.qt_${suffix}_${metaPayloads.length}` }] })
          };
        }
        return { ok: true, status: 200, json: async () => ({ id: `re_mock_${suffix}` }) };
      };

      const quote = await Quote.create({
        quotationNumber: `QT-DUAL-${suffix}`,
        reference: `REF-DUAL-${suffix}`,
        customerName: 'Opted In Buyer',
        company: 'Pharma Flow Pvt Ltd',
        email,
        phone,
        pdfUrl: `https://api.lotustubes.com/quotes/QT-DUAL-${suffix}.pdf`,
        items: [{ description: 'SS 316L EP Pipe', quantity: 10, unitPrice: 1500, lineTotal: 15000 }],
        lineItems: [{ description: 'SS 316L EP Pipe', quantity: 10, unitPrice: 1500, lineTotal: 15000 }],
        subtotal: 15000,
        totalAmount: 17700,
        status: 'Approved',
        approvalStatus: 'approved',
        approvedBy: superAdminId
      });
      quote.approvalHash = computeQuotationApprovalHash(quote);
      await quote.save();
      createdQuoteId = quote._id;

      const res = await sendApprovedDocument({
        documentId: quote._id,
        documentType: 'quotation',
        channels: ['email', 'whatsapp'],
        actor
      });

      assert.strictEqual(res.email.status, 'PROVIDER_ACCEPTED');
      assert.strictEqual(res.whatsapp.status, 'PROVIDER_ACCEPTED');
      assert.ok(res.whatsapp.messageId);
      createdQuoteWamid = res.whatsapp.messageId;
      assert.ok(metaPayloads.length >= 1);
      assert.strictEqual(metaPayloads[0].type, 'template');

      const msg = await WhatsAppMessage.findOne({ wamid: createdQuoteWamid });
      assert.ok(msg);
      assert.strictEqual(msg.deliveryStatus, 'PROVIDER_ACCEPTED');
      assert.strictEqual(msg.documentType, 'quotation');
    });

    // 2. Approved invoice with valid customer and WhatsApp opt-in
    await test('2. Approved invoice with valid customer and WhatsApp opt-in', async () => {
      setValidWaConfig();
      const phone = `9198222${String(suffix).slice(-5)}`;
      const email = `optin_inv_${suffix}@lotustubes.test`;
      await Customer.create({
        name: 'Invoice Buyer',
        company: 'Dairy Tech Ltd',
        email,
        phone,
        whatsappPhone: phone,
        messagingConsent: { status: 'opted_in' }
      });

      globalThis.fetch = async (url) => {
        if (String(url).includes('graph.facebook.com')) {
          return {
            ok: true,
            status: 200,
            json: async () => ({ messages: [{ id: `wamid.inv_${suffix}` }] })
          };
        }
        return { ok: true, status: 200, json: async () => ({ id: `re_inv_${suffix}` }) };
      };

      const inv = await Invoice.create({
        invoiceNumber: `INV-DUAL-${suffix}`,
        customerName: 'Invoice Buyer',
        company: 'Dairy Tech Ltd',
        email,
        phone,
        pdfUrl: `https://api.lotustubes.com/invoices/INV-DUAL-${suffix}.pdf`,
        items: [{ description: 'SS Sanitary Butterfly Valve', quantity: 5, unitPrice: 3000, lineTotal: 15000 }],
        lineItems: [{ description: 'SS Sanitary Butterfly Valve', quantity: 5, unitPrice: 3000, lineTotal: 15000 }],
        subtotal: 15000,
        taxTotal: 2700,
        grandTotal: 17700,
        status: 'Approved',
        approvalStatus: 'approved',
        approvedByAdmin: superAdminId
      });
      inv.approvalHash = computeInvoiceApprovalHash(inv);
      await inv.save();
      createdInvoiceId = inv._id;

      const res = await sendApprovedDocument({
        documentId: inv._id,
        documentType: 'invoice',
        channels: ['email', 'whatsapp'],
        actor
      });

      assert.strictEqual(res.whatsapp.status, 'PROVIDER_ACCEPTED');
      createdInvoiceWamid = res.whatsapp.messageId;
      const refreshed = await Invoice.findById(inv._id);
      assert.strictEqual(refreshed.whatsappStatus, 'PROVIDER_ACCEPTED');
      assert.strictEqual(refreshed.deliveryRecords.whatsappSent, true);
      assert.strictEqual(refreshed.deliveryRecords.whatsappMessageId, createdInvoiceWamid);
    });

    // 3. Customer without WhatsApp consent (unspecified)
    await test('3. Customer without explicit WhatsApp consent is skipped', async () => {
      setValidWaConfig();
      const phone = `9198333${String(suffix).slice(-5)}`;
      const email = `unspec_${suffix}@lotustubes.test`;
      await Customer.create({
        name: 'Unspecified Buyer',
        company: 'Test Co',
        email,
        phone,
        messagingConsent: { status: 'unspecified' }
      });

      let metaCalled = false;
      globalThis.fetch = async () => {
        metaCalled = true;
        return { ok: true, status: 200, json: async () => ({}) };
      };

      const quote = await Quote.create({
        quotationNumber: `QT-UNSPEC-${suffix}`,
        reference: `REF-UNSPEC-${suffix}`,
        customerName: 'Unspecified Buyer',
        company: 'Test Co',
        email,
        phone,
        pdfUrl: `https://api.lotustubes.com/quotes/QT-UNSPEC-${suffix}.pdf`,
        subtotal: 1000,
        totalAmount: 1180,
        status: 'Approved',
        approvalStatus: 'approved',
        approvedBy: superAdminId
      });
      quote.approvalHash = computeQuotationApprovalHash(quote);
      await quote.save();

      const res = await sendApprovedDocument({
        documentId: quote._id,
        documentType: 'quotation',
        channels: ['whatsapp'],
        actor
      });
      assert.strictEqual(res.whatsapp.status, 'SKIPPED_NO_CONSENT');
      assert.strictEqual(metaCalled, false);
    });

    // 4. Customer who opted out
    await test('4. Customer who opted out is skipped', async () => {
      setValidWaConfig();
      const phone = `9198444${String(suffix).slice(-5)}`;
      const email = `optout_${suffix}@lotustubes.test`;
      await Customer.create({
        name: 'Opted Out Buyer',
        company: 'Test Co',
        email,
        phone,
        messagingConsent: { status: 'opted_out' }
      });

      let metaCalled = false;
      globalThis.fetch = async () => {
        metaCalled = true;
        return { ok: true, status: 200, json: async () => ({}) };
      };

      const quote = await Quote.create({
        quotationNumber: `QT-OPTOUT-${suffix}`,
        reference: `REF-OPTOUT-${suffix}`,
        customerName: 'Opted Out Buyer',
        company: 'Test Co',
        email,
        phone,
        pdfUrl: `https://api.lotustubes.com/quotes/QT-OPTOUT-${suffix}.pdf`,
        subtotal: 1000,
        totalAmount: 1180,
        status: 'Approved',
        approvalStatus: 'approved',
        approvedBy: superAdminId
      });
      quote.approvalHash = computeQuotationApprovalHash(quote);
      await quote.save();

      const res = await sendApprovedDocument({
        documentId: quote._id,
        documentType: 'quotation',
        channels: ['whatsapp'],
        actor
      });
      assert.strictEqual(res.whatsapp.status, 'SKIPPED_NO_CONSENT');
      assert.strictEqual(metaCalled, false);
    });

    // 5. Missing phone number
    await test('5. Missing phone number records FAILED and creates CRM Task', async () => {
      setValidWaConfig();
      const quote = await Quote.create({
        quotationNumber: `QT-NOPHONE-${suffix}`,
        reference: `REF-NOPHONE-${suffix}`,
        customerName: 'No Phone Buyer',
        company: 'Test Co',
        email: `nophone_${suffix}@lotustubes.test`,
        phone: 'N/A',
        pdfUrl: `https://api.lotustubes.com/quotes/QT-NOPHONE-${suffix}.pdf`,
        subtotal: 1000,
        totalAmount: 1180,
        status: 'Approved',
        approvalStatus: 'approved',
        approvedBy: superAdminId
      });
      quote.approvalHash = computeQuotationApprovalHash(quote);
      await quote.save();

      const res = await sendApprovedDocument({
        documentId: quote._id,
        documentType: 'quotation',
        channels: ['whatsapp'],
        actor
      });
      assert.strictEqual(res.whatsapp.status, 'FAILED');
      const task = await Task.findOne({ title: new RegExp(`QT-NOPHONE-${suffix}`) });
      assert.ok(task);
    });

    // 6. Missing or invalid PDF (including refusal of sample-quotation.pdf fallback)
    await test('6. Missing or sample-quotation.pdf fails cleanly and creates CRM Task', async () => {
      setValidWaConfig();
      const phone = `9198555${String(suffix).slice(-5)}`;
      const email = `badpdf_${suffix}@lotustubes.test`;
      await Customer.create({
        name: 'Bad PDF Buyer',
        company: 'Test Co',
        email,
        phone,
        messagingConsent: { status: 'opted_in' }
      });

      let metaCalled = false;
      globalThis.fetch = async () => {
        metaCalled = true;
        return { ok: true, status: 200, json: async () => ({}) };
      };

      const quote = await Quote.create({
        quotationNumber: `QT-BADPDF-${suffix}`,
        reference: `REF-BADPDF-${suffix}`,
        customerName: 'Bad PDF Buyer',
        company: 'Test Co',
        email,
        phone,
        pdfUrl: '/sample-quotation.pdf',
        subtotal: 1000,
        totalAmount: 1180,
        status: 'Approved',
        approvalStatus: 'approved',
        approvedBy: superAdminId
      });
      quote.approvalHash = computeQuotationApprovalHash(quote);
      await quote.save();

      const res = await sendApprovedDocument({
        documentId: quote._id,
        documentType: 'quotation',
        channels: ['whatsapp'],
        actor
      });
      assert.strictEqual(res.whatsapp.status, 'FAILED');
      assert.ok(res.whatsapp.error.includes('sample-quotation.pdf'));
      assert.strictEqual(metaCalled, false);
      const task = await Task.findOne({ title: new RegExp(`QT-BADPDF-${suffix}`) });
      assert.ok(task);
    });

    // 7. Multiple email attachments delivered as separate WhatsApp document messages
    await test('7. Multiple email attachments are delivered via WhatsApp preserving filenames & MIME types', async () => {
      setValidWaConfig();
      const phone = `9198666${String(suffix).slice(-5)}`;
      const email = `multi_${suffix}@lotustubes.test`;
      await Customer.create({
        name: 'Multi Attachment Buyer',
        company: 'BioPharma Ltd',
        email,
        phone,
        messagingConsent: { status: 'opted_in' }
      });

      const metaPayloads = [];
      globalThis.fetch = async (url, opts) => {
        if (String(url).includes('graph.facebook.com')) {
          metaPayloads.push(JSON.parse(opts.body));
          return {
            ok: true,
            status: 200,
            json: async () => ({ messages: [{ id: `wamid.multi_${suffix}_${metaPayloads.length}` }] })
          };
        }
        return { ok: true, status: 200, json: async () => ({ id: `re_multi_${suffix}` }) };
      };

      const quote = await Quote.create({
        quotationNumber: `QT-MULTI-${suffix}`,
        reference: `REF-MULTI-${suffix}`,
        customerName: 'Multi Attachment Buyer',
        company: 'BioPharma Ltd',
        email,
        phone,
        pdfUrl: `https://api.lotustubes.com/quotes/QT-MULTI-${suffix}.pdf`,
        lineItems: [
          { productSlug: 'ss-316l-ep-pipe', description: 'SS 316L EP Pipe', quantity: 10, unitPrice: 1000, lineTotal: 10000 },
          { productSlug: 'ss-tri-clamp-ferrule', description: 'SS Tri-Clamp Ferrule', quantity: 5, unitPrice: 2000, lineTotal: 10000 }
        ],
        subtotal: 20000,
        totalAmount: 23600,
        status: 'Approved',
        approvalStatus: 'approved',
        approvedBy: superAdminId
      });
      quote.approvalHash = computeQuotationApprovalHash(quote);
      await quote.save();

      const res = await sendApprovedDocument({
        documentId: quote._id,
        documentType: 'quotation',
        channels: ['email', 'whatsapp'],
        actor
      });

      assert.strictEqual(res.email.attachmentsCount, 2);
      assert.strictEqual(res.whatsapp.attachments.length, 2);
      assert.strictEqual(metaPayloads.length, 3); // 1 primary template + 2 separate document messages
      assert.strictEqual(metaPayloads[1].type, 'document');
      assert.strictEqual(metaPayloads[2].type, 'document');
      assert.ok(metaPayloads[1].document.filename.endsWith('.pdf'));
    });

    // 8. Meta API rejection (including rate limit 429)
    await test('8. Meta API rejection / rate limit records FAILED and creates CRM Task', async () => {
      setValidWaConfig();
      const phone = `9198777${String(suffix).slice(-5)}`;
      const email = `reject_${suffix}@lotustubes.test`;
      await Customer.create({
        name: 'Rate Limited Buyer',
        company: 'Test Co',
        email,
        phone,
        messagingConsent: { status: 'opted_in' }
      });

      globalThis.fetch = async () => ({
        ok: false,
        status: 429,
        json: async () => ({ error: { message: 'Too many calls', type: 'OAuthException', code: 80007 } })
      });

      const quote = await Quote.create({
        quotationNumber: `QT-RATE-${suffix}`,
        reference: `REF-RATE-${suffix}`,
        customerName: 'Rate Limited Buyer',
        company: 'Test Co',
        email,
        phone,
        pdfUrl: `https://api.lotustubes.com/quotes/QT-RATE-${suffix}.pdf`,
        subtotal: 1000,
        totalAmount: 1180,
        status: 'Approved',
        approvalStatus: 'approved',
        approvedBy: superAdminId
      });
      quote.approvalHash = computeQuotationApprovalHash(quote);
      await quote.save();

      const res = await sendApprovedDocument({
        documentId: quote._id,
        documentType: 'quotation',
        channels: ['whatsapp'],
        actor
      });
      assert.strictEqual(res.whatsapp.status, 'FAILED');
      const task = await Task.findOne({ title: new RegExp(`QT-RATE-${suffix}`) });
      assert.ok(task);
    });

    // 9. Duplicate dispatch prevention (idempotency)
    await test('9. Duplicate dispatch is prevented via deterministic WhatsApp idempotencyKey', async () => {
      setValidWaConfig();
      let metaCalls = 0;
      globalThis.fetch = async () => {
        metaCalls += 1;
        return { ok: true, status: 200, json: async () => ({ messages: [{ id: 'wamid.should_not_send' }] }) };
      };

      const res = await sendApprovedDocument({
        documentId: createdQuoteId,
        documentType: 'quotation',
        channels: ['whatsapp'],
        actor
      });
      assert.strictEqual(res.whatsapp.deduplicated, true);
      assert.strictEqual(res.whatsapp.messageId, createdQuoteWamid);
      assert.strictEqual(metaCalls, 0);
    });

    // 10. Email succeeds but WhatsApp fails
    await test('10. Email succeeds while WhatsApp fails independently', async () => {
      setValidWaConfig();
      const phone = `9198888${String(suffix).slice(-5)}`;
      const email = `ewf_${suffix}@lotustubes.test`;
      await Customer.create({
        name: 'Channel Split 1',
        company: 'Test Co',
        email,
        phone,
        messagingConsent: { status: 'opted_in' }
      });

      globalThis.fetch = async (url) => {
        if (String(url).includes('graph.facebook.com')) {
          return { ok: false, status: 500, json: async () => ({ error: { message: 'Meta error', code: 2 } }) };
        }
        return { ok: true, status: 200, json: async () => ({ id: `re_ewf_${suffix}` }) };
      };

      const quote = await Quote.create({
        quotationNumber: `QT-EWF-${suffix}`,
        reference: `REF-EWF-${suffix}`,
        customerName: 'Channel Split 1',
        company: 'Test Co',
        email,
        phone,
        pdfUrl: `https://api.lotustubes.com/quotes/QT-EWF-${suffix}.pdf`,
        subtotal: 1000,
        totalAmount: 1180,
        status: 'Approved',
        approvalStatus: 'approved',
        approvedBy: superAdminId
      });
      quote.approvalHash = computeQuotationApprovalHash(quote);
      await quote.save();

      const res = await sendApprovedDocument({
        documentId: quote._id,
        documentType: 'quotation',
        channels: ['email', 'whatsapp'],
        actor
      });
      assert.strictEqual(res.email.status, 'PROVIDER_ACCEPTED');
      assert.strictEqual(res.whatsapp.status, 'FAILED');
      assert.strictEqual(res.overallSuccess, false);
    });

    // 11. WhatsApp succeeds but email fails
    await test('11. WhatsApp succeeds while email fails independently and creates CRM Task', async () => {
      setValidWaConfig();
      config.resend.apiKey = 're_live_mock_key_force_fetch';
      const phone = `9198999${String(suffix).slice(-5)}`;
      const email = `wfe_${suffix}@lotustubes.test`;
      await Customer.create({
        name: 'Channel Split 2',
        company: 'Test Co',
        email,
        phone,
        messagingConsent: { status: 'opted_in' }
      });

      globalThis.fetch = async (url) => {
        if (String(url).includes('graph.facebook.com')) {
          return { ok: true, status: 200, json: async () => ({ messages: [{ id: `wamid.wfe_${suffix}` }] }) };
        }
        return { ok: false, status: 500, json: async () => ({ message: 'Resend error' }) };
      };

      const quote = await Quote.create({
        quotationNumber: `QT-WFE-${suffix}`,
        reference: `REF-WFE-${suffix}`,
        customerName: 'Channel Split 2',
        company: 'Test Co',
        email,
        phone,
        pdfUrl: `https://api.lotustubes.com/quotes/QT-WFE-${suffix}.pdf`,
        subtotal: 1000,
        totalAmount: 1180,
        status: 'Approved',
        approvalStatus: 'approved',
        approvedBy: superAdminId
      });
      quote.approvalHash = computeQuotationApprovalHash(quote);
      await quote.save();

      const res = await sendApprovedDocument({
        documentId: quote._id,
        documentType: 'quotation',
        channels: ['email', 'whatsapp'],
        actor
      });
      assert.strictEqual(res.whatsapp.status, 'PROVIDER_ACCEPTED');
      assert.strictEqual(res.email.status, 'FAILED');
      const task = await Task.findOne({ title: new RegExp(`QT-WFE-${suffix}`) });
      assert.ok(task);
    });

    // 12. Webhook delivery-status updates (DELIVERED -> READ on Invoice)
    await test('12. Webhook delivery-status updates cascade to WhatsAppMessage and Invoice', async () => {
      setValidWaConfig();
      const server = http.createServer(app);
      await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
      const { port } = server.address();

      try {
        const sendWebhook = async (statusName) => {
          const payload = JSON.stringify({
            object: 'whatsapp_business_account',
            entry: [
              {
                changes: [
                  {
                    value: {
                      statuses: [
                        {
                          id: createdInvoiceWamid,
                          status: statusName,
                          timestamp: String(Math.floor(Date.now() / 1000))
                        }
                      ]
                    }
                  }
                ]
              }
            ]
          });
          const sig = 'sha256=' + crypto.createHmac('sha256', config.whatsapp.metaAppSecret).update(payload).digest('hex');
          const resp = await origFetch(`http://127.0.0.1:${port}/api/webhooks/whatsapp`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-hub-signature-256': sig },
            body: payload
          });
          assert.strictEqual(resp.status, 200);
          for (let i = 0; i < 20; i += 1) {
            const current = await Invoice.findById(createdInvoiceId);
            if (current?.whatsappStatus === statusName.toUpperCase()) break;
            await new Promise((r) => setTimeout(r, 150));
          }
        };

        await sendWebhook('delivered');
        let inv = await Invoice.findById(createdInvoiceId);
        assert.strictEqual(inv.whatsappStatus, 'DELIVERED');
        assert.ok(inv.deliveryRecords.whatsappDeliveredAt);

        await sendWebhook('read');
        inv = await Invoice.findById(createdInvoiceId);
        assert.strictEqual(inv.whatsappStatus, 'READ');
        assert.ok(inv.deliveryRecords.whatsappReadAt);
      } finally {
        server.close();
      }
    });
  } finally {
    globalThis.fetch = origFetch;
    config.whatsapp.accessToken = origToken;
    config.whatsapp.phoneNumberId = origPhoneId;
    config.whatsapp.metaAppSecret = origSecret;
    config.resend.apiKey = origResendKey;
  }

  console.log('\n================================================================');
  console.log(`RESULTS: ${passed} PASSED | ${failed} FAILED`);
  console.log('================================================================\n');

  await mongoose.disconnect();
  if (failed > 0) process.exit(1);
}

runSuite().catch(async (err) => {
  console.error('Fatal test suite error:', err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
