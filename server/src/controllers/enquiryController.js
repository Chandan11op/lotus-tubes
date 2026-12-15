import { Enquiry } from '../models/Enquiry.js';
import { Customer } from '../models/Customer.js';
import { sendEmail } from '../services/emailService.js';
import { sendWhatsAppQuotation } from '../services/whatsappService.js';
import { successResponse, errorResponse } from '../utils/responseHandler.js';
import { assertDatabaseConnected } from '../config/db.js';
import { escapeHtml, generateReference, sanitizeText } from '../utils/security.js';
import { recordAuditEvent } from '../utils/auditLogger.js';
import {
  buildQuotationAcknowledgementEmail,
  buildQuotationAcknowledgementText
} from '../utils/emailTemplates.js';

export const createEnquiry = async (req, res, next) => {
  try {
    assertDatabaseConnected();

    const {
      productId,
      productName,
      grade,
      materialGrade,
      productType,
      nominalSize,
      outsideDiameter,
      wallThickness,
      standard,
      unit,
      quantity,
      location,
      notes,
      finish,
      sizes,
      country,
      sourceChannel,
      items
    } = req.body;

    // Normalize multi-product line items if supplied
    const normalizedItems = Array.isArray(items) && items.length > 0
      ? items.map((it) => ({
          productId: sanitizeText(it.productId || '', 80),
          productName: sanitizeText(it.productName || 'Sanitary Component', 120),
          category: sanitizeText(it.category || '', 80),
          grade: sanitizeText(it.grade || 'SS 316L', 50),
          productType: sanitizeText(it.productType || '', 80),
          nominalSize: sanitizeText(it.nominalSize || '', 50),
          outsideDiameter: sanitizeText(it.outsideDiameter || '', 50),
          wallThickness: sanitizeText(it.wallThickness || '', 50),
          standard: sanitizeText(it.standard || '', 80),
          finish: sanitizeText(it.finish || 'Electro Polished (EP)', 50),
          quantity: sanitizeText(String(it.quantity || '1'), 50),
          unit: sanitizeText(it.unit || 'Pcs', 20)
        }))
      : [];

    const firstItem = normalizedItems[0] || null;
    const reference = generateReference('LT-RFQ');
    const samplePdfUrl = '/sample-quotation.pdf';
    const userId = req.user ? (req.user.id || req.user._id) : null;

    // Anti-spoofing: if customer is authenticated, use trusted session details
    const name = sanitizeText(req.user?.name || req.body.name || '', 100);
    const company = sanitizeText(req.user?.company || req.body.company || '', 120);
    const email = (req.user?.email || req.body.email || '').toLowerCase().trim();
    const phone = sanitizeText(req.user?.phone || req.body.phone || '', 30);
    const safeCountry = sanitizeText(country || 'India', 50);
    const safeLocation = sanitizeText(location || 'Mumbai, Maharashtra', 120);
    const safeNotes = sanitizeText(notes || '', 1000);
    const safeGrade = sanitizeText(materialGrade || grade || firstItem?.grade || 'SS 316L', 50);
    const safeFinish = sanitizeText(finish || firstItem?.finish || 'Electro Polished (EP)', 50);
    const safeNominalSize = sanitizeText(nominalSize || firstItem?.nominalSize || '', 50);
    const safeOD = sanitizeText(outsideDiameter || firstItem?.outsideDiameter || '', 50);
    const safeThickness = sanitizeText(wallThickness || firstItem?.wallThickness || '', 50);
    const safeStandard = sanitizeText(standard || firstItem?.standard || '', 80);
    const safeProductType = sanitizeText(productType || firstItem?.productType || '', 80);
    const safeUnit = sanitizeText(unit || firstItem?.unit || 'Meter', 20);
    const safeSizes = sanitizeText(
      sizes ||
        (normalizedItems.length > 1
          ? normalizedItems.map((i) => `${i.productName}: ${i.nominalSize}`).join(' | ')
          : safeNominalSize
          ? `${safeNominalSize} (${safeOD}) x ${safeThickness}`
          : ''),
      300
    );
    const safeQuantity = normalizedItems.length > 1
      ? `${normalizedItems.length} Products (${normalizedItems.map((i) => `${i.quantity} ${i.unit}`).join(', ')})`
      : sanitizeText(String(quantity || firstItem?.quantity || '1'), 50);
    const safeProductName = normalizedItems.length > 1
      ? sanitizeText(`${normalizedItems[0].productName} + ${normalizedItems.length - 1} more products`, 180)
      : sanitizeText(productName || firstItem?.productName || 'Sanitary Component', 120);

    if (!name || !company || !email) {
      return errorResponse(res, 'Customer name, company, and valid email are required', 400);
    }

    // Link or create Customer record to prevent duplicate contacts
    let customer = await Customer.findOne({ email });
    if (!customer) {
      customer = await Customer.create({
        name,
        company,
        email,
        phone,
        country: safeCountry,
        city: safeLocation,
        status: 'Lead',
        notes: [{ content: `Enquiry submitted for ${safeProductName} (${reference})`, author: 'Website System' }]
      });
    } else {
      customer.notes.push({
        content: `New enquiry logged for ${safeProductName} (${reference})`,
        author: 'Website System'
      });
      await customer.save();
    }

    // 1. Persist immediately to MongoDB Atlas to ensure zero data loss & instant response
    const savedEnquiry = await Enquiry.create({
      reference,
      productId: productId || firstItem?.productId || '',
      productName: safeProductName,
      name,
      company,
      email,
      phone,
      country: safeCountry,
      location: safeLocation,
      grade: safeGrade,
      materialGrade: safeGrade,
      productType: safeProductType,
      nominalSize: safeNominalSize,
      outsideDiameter: safeOD,
      wallThickness: safeThickness,
      standard: safeStandard,
      unit: safeUnit,
      quantity: safeQuantity,
      sizes: safeSizes,
      finish: safeFinish,
      customSpecifications: normalizedItems.length > 0 ? { isMultiProduct: normalizedItems.length > 1, items: normalizedItems } : null,
      lineItems: normalizedItems,
      notes: safeNotes,
      sourceChannel: sourceChannel || 'Website RFQ',
      priority: 'Medium',
      status: 'New',
      userId,
      customerId: customer._id,
      samplePdfUrl,
      emailStatus: 'pending',
      whatsappStatus: 'pending',
      activityHistory: [
        {
          action: 'Created',
          note: `Quotation request logged from ${sourceChannel || 'Website'}`,
          performedBy: 'System'
        }
      ]
    });

    await recordAuditEvent({
      actor: req.user || { name, email, role: 'customer' },
      action: 'RFQ_CREATED',
      targetType: 'Enquiry',
      targetId: savedEnquiry._id,
      targetRef: reference,
      metadata: {
        productName: safeProductName,
        materialGrade: safeGrade,
        nominalSize: safeNominalSize,
        quantity: safeQuantity,
        customerCompany: company
      },
      ip: req.ip
    });

    // 2. Prepare HTML Templates
    const customerEmailHtml = buildQuotationAcknowledgementEmail({
      customerName: name,
      referenceNumber: reference,
      productName: safeProductName,
      materialGrade: safeGrade,
      nominalSize: safeNominalSize,
      outsideDiameter: safeOD,
      wallThickness: safeThickness,
      standard: safeStandard,
      quantity: safeQuantity,
      unit: safeUnit,
      destination: safeLocation,
      notes: safeNotes,
      items: normalizedItems
    });

    const customerEmailText = buildQuotationAcknowledgementText({
      customerName: name,
      referenceNumber: reference,
      productName: safeProductName,
      materialGrade: safeGrade,
      nominalSize: safeNominalSize,
      outsideDiameter: safeOD,
      wallThickness: safeThickness,
      standard: safeStandard,
      quantity: safeQuantity,
      unit: safeUnit,
      destination: safeLocation,
      notes: safeNotes,
      items: normalizedItems
    });

    const internalEmailHtml = `
      <h2>New Website Quotation Request (${escapeHtml(reference)})</h2>
      <p><strong>Customer Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Company:</strong> ${escapeHtml(company)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>Product Summary:</strong> ${escapeHtml(safeProductName)}</p>
      ${normalizedItems.length > 0 ? `
        <h3>Requested Products (${normalizedItems.length})</h3>
        <table border="1" cellpadding="6" cellspacing="0" style="border-collapse: collapse; font-size: 13px;">
          <tr><th>Product</th><th>Grade</th><th>Size</th><th>Wall / End</th><th>Standard</th><th>Qty</th></tr>
          ${normalizedItems.map((it) => `<tr><td>${escapeHtml(it.productName)}</td><td>${escapeHtml(it.grade)}</td><td>${escapeHtml(it.nominalSize)}</td><td>${escapeHtml(it.wallThickness)}</td><td>${escapeHtml(it.standard)}</td><td>${escapeHtml(it.quantity)} ${escapeHtml(it.unit)}</td></tr>`).join('')}
        </table>
      ` : `
        <p><strong>Grade:</strong> ${escapeHtml(safeGrade)}</p>
        <p><strong>Nominal Size:</strong> ${escapeHtml(safeNominalSize)} ${safeOD ? `(OD: ${escapeHtml(safeOD)})` : ''}</p>
        <p><strong>Wall Thickness:</strong> ${escapeHtml(safeThickness)}</p>
        <p><strong>Standard:</strong> ${escapeHtml(safeStandard)}</p>
        <p><strong>Quantity:</strong> ${escapeHtml(safeQuantity)} ${escapeHtml(safeUnit)}</p>
      `}
      <p><strong>Delivery Location:</strong> ${escapeHtml(safeLocation)}</p>
      <p><strong>Notes:</strong> ${escapeHtml(safeNotes || 'None')}</p>
    `;

    // 3. Asynchronously decouple external notifications to eliminate timeouts
    setImmediate(async () => {
      try {
        const customerEmailResult = await sendEmail({
          agentId: 'sales',
          to: email,
          subject: 'Your Quotation Request Has Been Received — Lotus Tubes',
          html: customerEmailHtml,
          text: customerEmailText,
          replyTo: 'sales@lotustubes.com',
          idempotencyKey: `ack_${reference}`,
          reference,
          enquiryId: savedEnquiry._id,
          customerId: customer._id,
          metadata: {
            category: 'quotation_acknowledgement',
            reference,
            productName: safeProductName
          }
        });

        const emailStatus = customerEmailResult.delivered
          ? 'sent'
          : customerEmailResult.demoMode
          ? 'pending'
          : 'failed';

        await sendEmail({
          subject: `[New Lead ${reference}] ${company} - ${safeProductName}`,
          html: internalEmailHtml,
          replyTo: email
        });

        const whatsappResult = await sendWhatsAppQuotation({
          phone,
          customerName: name,
          reference,
          productName: safeProductName,
          quantity: safeQuantity,
          items: normalizedItems,
          samplePdfUrl: 'https://lotustubes.com/sample-quotation.pdf'
        });

        const whatsappStatus = whatsappResult.status || 'not_configured';

        await Enquiry.findByIdAndUpdate(savedEnquiry._id, {
          emailStatus,
          whatsappStatus
        });
      } catch (bgError) {
        console.error('Async notification dispatch error for RFQ', reference, bgError.message);
      }
    });

    return successResponse(
      res,
      {
        id: savedEnquiry._id,
        reference,
        status: savedEnquiry.status,
        persisted: true,
        samplePdfUrl
      },
      'Quotation request submitted and saved successfully',
      201
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Get enquiries for staff CRM with search, filtering, status, and pagination
 */
export const getEnquiries = async (req, res, next) => {
  try {
    assertDatabaseConnected();
    const { status, priority, search, page = 1, limit = 50 } = req.query;

    const query = {};
    if (status && status !== 'All') {
      query.status = status;
    }
    if (priority && priority !== 'All') {
      query.priority = priority;
    }
    if (search) {
      const q = search.trim();
      query.$or = [
        { reference: { $regex: q, $options: 'i' } },
        { name: { $regex: q, $options: 'i' } },
        { company: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } },
        { phone: { $regex: q, $options: 'i' } },
        { productName: { $regex: q, $options: 'i' } }
      ];
    }

    const skip = (parseInt(page, 10) - 1) * parseInt(limit, 10);
    const [enquiries, total] = await Promise.all([
      Enquiry.find(query)
        .populate('assignedTo', 'name email department')
        .populate('customerId', 'name company customerTier')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit, 10)),
      Enquiry.countDocuments(query)
    ]);

    return successResponse(res, {
      enquiries,
      pagination: {
        total,
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        totalPages: Math.ceil(total / parseInt(limit, 10))
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single enquiry detail
 */
export const getEnquiryById = async (req, res, next) => {
  try {
    assertDatabaseConnected();
    const { id } = req.params;
    const enquiry = await Enquiry.findById(id)
      .populate('assignedTo', 'name email department')
      .populate('customerId');

    if (!enquiry) {
      return errorResponse(res, 'Enquiry not found', 404);
    }

    return successResponse(res, enquiry);
  } catch (error) {
    next(error);
  }
};

/**
 * Update enquiry status, priority, assigned staff, or internal notes
 */
export const updateEnquiry = async (req, res, next) => {
  try {
    assertDatabaseConnected();
    const { id } = req.params;
    const { status, priority, assignedTo, note } = req.body;

    const enquiry = await Enquiry.findById(id);
    if (!enquiry) {
      return errorResponse(res, 'Enquiry not found', 404);
    }

    const changes = [];
    if (status && status !== enquiry.status) {
      changes.push(`Status changed from ${enquiry.status} to ${status}`);
      enquiry.status = status;
    }
    if (priority && priority !== enquiry.priority) {
      changes.push(`Priority changed to ${priority}`);
      enquiry.priority = priority;
    }
    if (assignedTo !== undefined) {
      enquiry.assignedTo = assignedTo || null;
      changes.push(`Lead reassigned`);
    }

    if (note || changes.length > 0) {
      enquiry.activityHistory.push({
        action: 'Updated',
        note: note ? `${note} (${changes.join(', ')})` : changes.join(', '),
        performedBy: req.user?.name || 'Staff'
      });
    }

    await enquiry.save();
    return successResponse(res, enquiry, 'Enquiry updated successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Delete enquiry (Admin restricted)
 */
export const deleteEnquiry = async (req, res, next) => {
  try {
    assertDatabaseConnected();
    const { id } = req.params;
    const deleted = await Enquiry.findByIdAndDelete(id);
    if (!deleted) {
      return errorResponse(res, 'Enquiry not found', 404);
    }
    return successResponse(res, null, 'Enquiry removed successfully');
  } catch (error) {
    next(error);
  }
};
