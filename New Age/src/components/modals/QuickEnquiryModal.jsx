import React, { useState, useEffect, useRef, useMemo } from 'react';
import { apiService } from '../../services/api';
import { Loader } from '../common/Loader';
import { CONFIG, PRODUCTS, CATEGORIES } from '../../data/siteData';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import TurnstileWidget from '../common/TurnstileWidget';
import {
  MATERIAL_GRADES,
  NOMINAL_SIZES,
  WALL_THICKNESSES,
  UNITS_OF_MEASUREMENT,
  getSpecsForCategory
} from '../../data/productSpecsConfig';

/**
 * Helper to create an isolated configurable quotation line item from a catalog product
 */
const buildConfiguredItem = (prod) => {
  const specs = getSpecsForCategory(prod?.category || prod?.name || 'Sanitary Pipes');
  return {
    uid: `${prod?.id || 'custom'}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    productId: prod?.id || 'custom-sanitary-item',
    productName: prod?.name || 'Sanitary Stainless Steel Component',
    category: prod?.category || 'Sanitary Process Components',
    image: prod?.image || '',
    sku: prod?.sku || '',
    grade: prod?.material?.includes('304') ? 'SS 304L' : 'SS 316L',
    productType: specs.itemTypes[0]?.value || prod?.name || '',
    nominalSize: '1" (25.4mm OD)',
    customSize: '',
    wallThickness: specs.hasThickness ? '1.65 mm' : (prod?.connection || 'Tri-Clamp (TC)'),
    customThickness: '',
    standard: specs.standards[0]?.value || 'ASME BPE',
    customStandard: '',
    finish: prod?.finish || 'Electro-Polished (EP Ra ≤ 0.38µm)',
    quantity: '50',
    unit: specs.defaultUnit || 'Meter'
  };
};

/**
 * Lotus Tubes - Multi-Product Searchable Official Quotation Form (Light Theme)
 * Features:
 * - Searchable product catalog list allowing simultaneous multi-product selection
 * - Independent per-product technical specifications (Grade, Type, Size, Thickness, Standard, Qty, Unit)
 * - Shared Delivery Destination & Customer Information sections
 * - Authentic Turnstile protection & 24-hour commercial turnaround confirmation
 */
export const QuickEnquiryModal = ({ isOpen, onClose, product, onSuccess }) => {
  const { user, isAuthenticated } = useAuth();
  const { currentLang } = useLanguage();

  // Search & Filter states for multi-product picker
  const [productSearch, setProductSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isPickerExpanded, setIsPickerExpanded] = useState(true);

  // Selected multi-product array (each entry holds its own independent specifications)
  const [selectedItems, setSelectedItems] = useState([]);
  const [expandedItemUids, setExpandedItemUids] = useState({});

  // Shared Delivery & Customer fields
  const [sharedData, setSharedData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: 'India',
    location: '',
    notes: ''
  });

  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [turnstileError, setTurnstileError] = useState(null);

  const [errors, setErrors] = useState({});
  const [itemErrors, setItemErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [successRef, setSuccessRef] = useState(null);
  const [submittedPayload, setSubmittedPayload] = useState(null);

  const searchInputRef = useRef(null);

  // Lock background scroll & Escape handler
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    const timer = setTimeout(() => {
      if (searchInputRef.current) searchInputRef.current.focus();
    }, 120);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  // Initialize modal state whenever opened
  useEffect(() => {
    if (!isOpen) return;

    setErrors({});
    setItemErrors({});
    setSubmitError(null);
    setSuccessRef(null);
    setSubmittedPayload(null);
    setTurnstileToken('');
    setTurnstileError(null);
    setProductSearch('');
    setCategoryFilter('All');

    // Resolve initial product if a specific product was passed
    let initialItems = [];
    if (product && !product.isGeneralRfq && product.id) {
      const catalogMatch = PRODUCTS.find((p) => p.id === product.id || p.slug === product.slug) || product;
      const item = buildConfiguredItem(catalogMatch);
      initialItems = [item];
      setExpandedItemUids({ [item.uid]: true });
      setIsPickerExpanded(false);
    } else {
      // Opened via generic "Request RFQ" button — show searchable multi-product list right away
      if (product?.name) {
        const matchedCat = CATEGORIES.find((c) => product.name.toLowerCase().includes(c.name.toLowerCase()));
        if (matchedCat) setCategoryFilter(matchedCat.name);
      }
      setExpandedItemUids({});
      setIsPickerExpanded(true);
    }

    setSelectedItems(initialItems);

    setSharedData((prev) => ({
      ...prev,
      name: isAuthenticated && user?.name ? user.name : prev.name || '',
      company: isAuthenticated && user?.company ? user.company : prev.company || '',
      email: isAuthenticated && user?.email ? user.email : prev.email || '',
      phone: isAuthenticated && user?.phone ? user.phone : prev.phone || '',
      country: isAuthenticated && user?.country ? user.country : prev.country || 'India'
    }));
  }, [isOpen, product, user, isAuthenticated]);

  // Filter catalog products based on search and category
  const filteredCatalog = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        p.name?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.material?.toLowerCase().includes(q) ||
        p.standard?.toLowerCase().includes(q) ||
        p.sku?.toLowerCase().includes(q) ||
        p.sizes?.toLowerCase().includes(q)
      );
    });
  }, [productSearch, categoryFilter]);

  if (!isOpen) return null;

  const uniqueCategories = ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.category).filter(Boolean)))];

  // Add a product (can be called multiple times for different sizes/grades)
  const handleAddProduct = (prod) => {
    const newItem = buildConfiguredItem(prod);
    setSelectedItems((prev) => [...prev, newItem]);
    setExpandedItemUids((prev) => ({ ...prev, [newItem.uid]: true }));
    if (errors.items) setErrors((prev) => ({ ...prev, items: null }));
  };

  // Toggle selection if clicking checkbox in searchable list
  const handleToggleProduct = (prod) => {
    const existing = selectedItems.filter((it) => it.productId === prod.id);
    if (existing.length > 0) {
      setSelectedItems((prev) => prev.filter((it) => it.productId !== prod.id));
    } else {
      handleAddProduct(prod);
    }
  };

  const handleRemoveItem = (uid) => {
    setSelectedItems((prev) => prev.filter((it) => it.uid !== uid));
    setItemErrors((prev) => {
      const next = { ...prev };
      delete next[uid];
      return next;
    });
  };

  const handleDuplicateItem = (item) => {
    const copy = {
      ...item,
      uid: `${item.productId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    };
    setSelectedItems((prev) => [...prev, copy]);
    setExpandedItemUids((prev) => ({ ...prev, [copy.uid]: true }));
  };

  const updateItemField = (uid, field, value) => {
    setSelectedItems((prev) =>
      prev.map((it) => (it.uid === uid ? { ...it, [field]: value } : it))
    );
    if (itemErrors[uid]?.[field]) {
      setItemErrors((prev) => ({
        ...prev,
        [uid]: { ...prev[uid], [field]: null }
      }));
    }
  };

  const handleSharedChange = (e) => {
    const { name, value } = e.target;
    setSharedData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const errs = {};
    const perItemErrs = {};

    if (selectedItems.length === 0) {
      errs.items = 'Please search and select at least one product for your quotation request.';
    }

    selectedItems.forEach((it) => {
      const specs = getSpecsForCategory(it.category || it.productName);
      const itErr = {};
      if (!it.quantity || String(it.quantity).trim() === '' || Number(it.quantity) <= 0) {
        itErr.quantity = 'Enter valid positive quantity';
      }
      if (it.nominalSize === 'Custom Size' && !it.customSize.trim()) {
        itErr.customSize = 'Specify custom dimensions';
      }
      if (it.wallThickness === 'Custom' && specs.hasThickness && !it.customThickness.trim()) {
        itErr.customThickness = 'Specify custom wall thickness';
      }
      if (it.standard === 'Custom' && !it.customStandard.trim()) {
        itErr.customStandard = 'Specify custom standard';
      }
      if (Object.keys(itErr).length > 0) {
        perItemErrs[it.uid] = itErr;
        // Auto-expand card with validation errors
        setExpandedItemUids((prev) => ({ ...prev, [it.uid]: true }));
      }
    });

    if (!sharedData.location.trim()) {
      errs.location = 'Please specify delivery destination city, state or port';
    }

    if (!isAuthenticated) {
      if (!sharedData.name.trim()) errs.name = 'Please enter your full name';
      if (!sharedData.company.trim()) errs.company = 'Please enter your company name';
      if (!sharedData.email.trim() || !/^\S+@\S+\.\S+$/.test(sharedData.email)) {
        errs.email = 'Please provide a valid business email address';
      }
      if (!sharedData.phone.trim() || sharedData.phone.length < 7) {
        errs.phone = 'Please enter a valid phone or WhatsApp number';
      }
      if (!sharedData.country.trim()) errs.country = 'Please enter country';
      if (!turnstileToken) {
        errs.turnstile = 'Please complete the Cloudflare security check.';
        setTurnstileError('Please complete the Cloudflare security verification check before submitting.');
      }
    } else {
      if (!user?.phone && (!sharedData.phone || sharedData.phone.trim().length < 7)) {
        errs.phone = 'Please provide a contact phone/WhatsApp number';
      }
      if (!user?.company && (!sharedData.company || !sharedData.company.trim())) {
        errs.company = 'Please specify your company name';
      }
    }

    setErrors(errs);
    setItemErrors(perItemErrs);
    return Object.keys(errs).length === 0 && Object.keys(perItemErrs).length === 0;
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (isLoading) return;

    setSubmitError(null);
    setTurnstileError(null);

    if (!validate()) {
      setSubmitError('Please select at least one product and complete all required fields marked with (*).');
      return;
    }

    setIsLoading(true);

    try {
      const formattedItems = selectedItems.map((it) => {
        const selectedSize = it.nominalSize === 'Custom Size' ? it.customSize : it.nominalSize;
        const selectedThickness = it.wallThickness === 'Custom' ? it.customThickness : it.wallThickness;
        const selectedStandard = it.standard === 'Custom' ? it.customStandard : it.standard;
        const matchedSizeObj = NOMINAL_SIZES.find((s) => s.value === it.nominalSize);
        const outsideDiameter = matchedSizeObj && matchedSizeObj.odMm !== 'Custom' ? matchedSizeObj.odMm : it.customSize;

        return {
          productId: it.productId,
          productName: it.productName,
          category: it.category,
          grade: it.grade,
          productType: it.productType,
          nominalSize: selectedSize,
          outsideDiameter: outsideDiameter || '',
          wallThickness: selectedThickness || '',
          standard: selectedStandard || '',
          finish: it.finish,
          quantity: it.quantity,
          unit: it.unit
        };
      });

      const primary = formattedItems[0];
      const payload = {
        productId: primary.productId,
        productName:
          formattedItems.length > 1
            ? `${primary.productName} + ${formattedItems.length - 1} more items`
            : primary.productName,
        grade: primary.grade,
        materialGrade: primary.grade,
        productType: primary.productType || primary.category,
        nominalSize: primary.nominalSize,
        outsideDiameter: primary.outsideDiameter,
        wallThickness: primary.wallThickness,
        standard: primary.standard,
        quantity:
          formattedItems.length > 1
            ? `${formattedItems.length} Products (${formattedItems.map((i) => `${i.quantity} ${i.unit}`).join(', ')})`
            : primary.quantity,
        unit: primary.unit,
        finish: primary.finish,
        sizes:
          formattedItems.length > 1
            ? formattedItems.map((i) => `${i.productName}: ${i.nominalSize}`).join(' | ')
            : `${primary.nominalSize} (${primary.outsideDiameter || ''}) x ${primary.wallThickness}`,
        items: formattedItems,
        location: sharedData.location,
        country: sharedData.country,
        notes: sharedData.notes,
        language: currentLang,
        ...(!isAuthenticated
          ? {
              name: sharedData.name,
              company: sharedData.company,
              email: sharedData.email,
              phone: sharedData.phone,
              country: sharedData.country,
              turnstileToken
            }
          : {
              ...(sharedData.phone ? { phone: sharedData.phone } : {}),
              ...(sharedData.company ? { company: sharedData.company } : {}),
              ...(sharedData.country ? { country: sharedData.country } : {})
            })
      };

      const res = await apiService.submitEnquiry(payload);

      if (res?.success) {
        const reference = res.data?.reference || `LT-RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        setSuccessRef(reference);
        setSubmittedPayload({
          ...payload,
          items: formattedItems,
          name: payload.name || user?.name,
          email: payload.email || user?.email,
          phone: payload.phone || user?.phone,
          company: payload.company || user?.company,
          reference
        });
        if (onSuccess) onSuccess(reference, payload);
      } else {
        throw new Error(res?.message || 'Quotation submission failed. Please try again.');
      }
    } catch (err) {
      console.error('Error submitting quotation request:', err);
      setSubmitError(err.message || 'Server error occurred while submitting quotation. Please try again.');
      setTurnstileToken('');
      setTurnstileResetKey((k) => k + 1);
    } finally {
      setIsLoading(false);
    }
  };

  // Shared light-theme inline styles matching our crisp enterprise aesthetic
  const inputStyle = {
    width: '100%',
    padding: '9px 12px',
    fontSize: '13.5px',
    color: '#111827',
    backgroundColor: '#FFFFFF',
    border: '1px solid #D1D5DB',
    borderRadius: '8px',
    outline: 'none',
    boxSizing: 'border-box'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '12px',
    fontWeight: 600,
    color: '#1F2937',
    marginBottom: '5px'
  };

  const sectionBoxStyle = {
    background: '#F8FAFC',
    border: '1px solid #E2E8F0',
    borderRadius: '12px',
    padding: '18px',
    marginBottom: '18px'
  };

  const sectionHeaderStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '14px',
    paddingBottom: '10px',
    borderBottom: '1px solid #E2E8F0',
    flexWrap: 'wrap'
  };

  const pillNumberStyle = {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    background: '#0284C7',
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  };

  return (
    <div
      className="modal-overlay active"
      id="quick-enquiry-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-enquiry-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(15, 23, 42, 0.78)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '14px',
        overflowY: 'auto'
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-box modal-box--enquiry"
        style={{
          position: 'relative',
          maxWidth: '940px',
          width: '100%',
          maxHeight: '94vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.3)',
          border: '1px solid #E2E8F0',
          color: '#111827',
          overflow: 'hidden'
        }}
      >
        {/* Sticky Modal Header */}
        <div
          style={{
            padding: '18px 24px',
            backgroundColor: '#FFFFFF',
            borderBottom: '1px solid #E5E7EB',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 10
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: '#0284C7',
                  backgroundColor: '#E0F2FE',
                  padding: '3px 10px',
                  borderRadius: '9999px'
                }}
              >
                Official Multi-Product Quotation Form
              </span>
              <span style={{ fontSize: '12px', color: '#16A34A', fontWeight: 600 }}>
                ⏱️ 24h Commercial Quotation Turnaround
              </span>
            </div>
            <h3 id="quick-enquiry-title" style={{ margin: '6px 0 0 0', fontSize: '1.3rem', fontWeight: 800, color: '#0F172A' }}>
              Request Official Quotation (Multi-Product RFQ)
            </h3>
            <p style={{ margin: '2px 0 0 0', fontSize: '12.5px', color: '#64748B' }}>
              Search &amp; select multiple sanitary products and configure individual technical specifications for each item.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: '1px solid #E2E8F0',
              background: '#F8FAFC',
              color: '#64748B',
              fontSize: '22px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 1,
              flexShrink: 0
            }}
          >
            &times;
          </button>
        </div>

        {/* Success Screen OR Active Multi-Product Form */}
        {successRef ? (
          <div style={{ padding: '24px 28px', overflowY: 'auto', flex: 1, backgroundColor: '#FFFFFF' }}>
            <div style={{ padding: '12px 4px', textAlign: 'center' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: '#DCFCE7',
                  color: '#15803D',
                  fontSize: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 14px auto'
                }}
              >
                ✓
              </div>

              <h4 style={{ color: '#0F172A', fontSize: '1.4rem', fontWeight: 800, margin: '0 0 8px 0' }}>
                Multi-Product Quotation Request Confirmed
              </h4>

              <div
                style={{
                  display: 'inline-block',
                  background: '#EFF6FF',
                  border: '1px solid #BFDBFE',
                  borderRadius: '9999px',
                  padding: '6px 16px',
                  marginBottom: '18px'
                }}
              >
                <span style={{ fontSize: '12px', color: '#1E40AF', fontWeight: 600 }}>Quotation Reference: </span>
                <strong style={{ fontSize: '15px', color: '#0284C7', fontFamily: 'monospace' }}>{successRef}</strong>
              </div>

              <div
                style={{
                  background: '#F0FDF4',
                  border: '1.5px solid #86EFAC',
                  borderRadius: '10px',
                  padding: '14px 18px',
                  maxWidth: '720px',
                  margin: '0 auto 20px auto',
                  textAlign: 'left'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span>⏱️</span>
                  <strong style={{ color: '#166534', fontSize: '13.5px' }}>
                    Commercial Review in Progress (24-Hour Turnaround)
                  </strong>
                </div>
                <p style={{ margin: 0, fontSize: '13px', color: '#15803D', lineHeight: 1.55 }}>
                  Your quotation request for <strong>{submittedPayload?.items?.length || 1} product(s)</strong> has been logged. Automated confirmation has been dispatched via Email (<strong>{submittedPayload?.email}</strong>) &amp; WhatsApp (<strong>{submittedPayload?.phone}</strong>).
                </p>
              </div>

              {/* Submitted Line Items Summary */}
              <div
                style={{
                  background: '#F8FAFC',
                  padding: '16px 20px',
                  borderRadius: '10px',
                  border: '1px solid #E2E8F0',
                  textAlign: 'left',
                  fontSize: '12.5px',
                  maxWidth: '720px',
                  margin: '0 auto 20px auto'
                }}
              >
                <div style={{ fontWeight: 700, color: '#0F172A', marginBottom: '10px', fontSize: '13.5px', borderBottom: '1px solid #E2E8F0', paddingBottom: '6px' }}>
                  Requested Items Summary ({submittedPayload?.items?.length || 0})
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {(submittedPayload?.items || []).map((it, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '10px 12px',
                        background: '#FFFFFF',
                        borderRadius: '8px',
                        border: '1px solid #E2E8F0',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        gap: '8px'
                      }}
                    >
                      <div>
                        <strong style={{ color: '#0F172A' }}>{idx + 1}. {it.productName}</strong>
                        <div style={{ color: '#475569', fontSize: '12px', marginTop: '2px' }}>
                          Grade: <strong>{it.grade}</strong> &bull; Size: <strong>{it.nominalSize}</strong> {it.wallThickness ? `(${it.wallThickness})` : ''} &bull; Std: <strong>{it.standard}</strong>
                        </div>
                      </div>
                      <div style={{ fontWeight: 700, color: '#0284C7', fontFamily: 'monospace' }}>
                        {it.quantity} {it.unit}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '18px' }}>
                <a
                  href="/sample-quotation.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--sm"
                  download={`LotusTubes-Quotation-${successRef}.pdf`}
                  style={{ padding: '10px 18px', fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  📥 Download Sample Quotation PDF
                </a>
                <a
                  href={`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Lotus Tubes, I submitted Multi-Product RFQ ${successRef} for ${submittedPayload?.items?.map((i) => `${i.productName} (${i.quantity} ${i.unit})`).join(', ')}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp btn--sm"
                  style={{ padding: '10px 18px', fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  💬 WhatsApp Sales Desk
                </a>
                {isAuthenticated && (
                  <a
                    href="#account"
                    onClick={onClose}
                    className="btn btn--outline-dark btn--sm"
                    style={{ padding: '10px 18px', fontSize: '13px' }}
                  >
                    View in Customer Account &rarr;
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                style={{
                  background: '#F1F5F9',
                  border: '1px solid #CBD5E1',
                  borderRadius: '8px',
                  color: '#475569',
                  padding: '8px 24px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Done &bull; Close Window
              </button>
            </div>
          </div>
        ) : (
          <form
            id="quick-enquiry-form"
            onSubmit={handleSubmit}
            noValidate
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              minHeight: 0,
              overflow: 'hidden'
            }}
          >
            {/* Scrollable Body */}
            <div style={{ padding: '20px 24px', overflowY: 'auto', flex: 1, backgroundColor: '#FFFFFF' }}>
              {submitError && (
                <div
                  style={{
                    marginBottom: '16px',
                    padding: '12px 16px',
                    background: '#FEF2F2',
                    border: '1px solid #FECACA',
                    borderRadius: '8px',
                    fontSize: '13px',
                    color: '#B91C1C',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <span>⚠️</span>
                  <span>{submitError}</span>
                </div>
              )}

              {/* ============================================================ */}
              {/* SECTION A: SEARCHABLE MULTI-PRODUCT PICKER                   */}
              {/* ============================================================ */}
              <div style={sectionBoxStyle}>
                <div style={sectionHeaderStyle}>
                  <div style={pillNumberStyle}>1</div>
                  <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Search &amp; Select Multiple Products
                  </h4>
                  <span
                    style={{
                      marginLeft: 'auto',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: selectedItems.length > 0 ? '#0369A1' : '#DC2626',
                      backgroundColor: selectedItems.length > 0 ? '#E0F2FE' : '#FEE2E2',
                      padding: '3px 10px',
                      borderRadius: '9999px'
                    }}
                  >
                    {selectedItems.length} Selected
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPickerExpanded((p) => !p)}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #CBD5E1',
                      borderRadius: '6px',
                      padding: '4px 10px',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      color: '#0F172A',
                      cursor: 'pointer'
                    }}
                  >
                    {isPickerExpanded ? '▲ Hide Product Search' : '＋ Add / Search More Products'}
                  </button>
                </div>

                {errors.items && (
                  <div style={{ color: '#DC2626', fontSize: '12.5px', fontWeight: 600, marginBottom: '10px' }}>
                    ⚠️ {errors.items}
                  </div>
                )}

                {isPickerExpanded && (
                  <div style={{ background: '#FFFFFF', border: '1px solid #CBD5E1', borderRadius: '10px', padding: '12px', marginBottom: '14px' }}>
                    {/* Search Input */}
                    <div style={{ position: 'relative', marginBottom: '10px' }}>
                      <input
                        ref={searchInputRef}
                        type="text"
                        value={productSearch}
                        onChange={(e) => setProductSearch(e.target.value)}
                        placeholder="🔍 Search products by name, category, material (SS 316L), standard (ASTM A270 / DIN)..."
                        style={{
                          ...inputStyle,
                          paddingLeft: '14px',
                          paddingRight: '32px',
                          borderColor: '#0284C7',
                          backgroundColor: '#F8FAFC'
                        }}
                      />
                      {productSearch && (
                        <button
                          type="button"
                          onClick={() => setProductSearch('')}
                          style={{
                            position: 'absolute',
                            right: '10px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            color: '#64748B',
                            cursor: 'pointer',
                            fontSize: '14px'
                          }}
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    {/* Category Quick Pills */}
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
                      {uniqueCategories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategoryFilter(cat)}
                          style={{
                            padding: '4px 10px',
                            borderRadius: '9999px',
                            fontSize: '11px',
                            fontWeight: 600,
                            border: categoryFilter === cat ? '1px solid #0284C7' : '1px solid #E2E8F0',
                            background: categoryFilter === cat ? '#0284C7' : '#F8FAFC',
                            color: categoryFilter === cat ? '#FFFFFF' : '#475569',
                            cursor: 'pointer'
                          }}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {/* Scrollable Search Results */}
                    <div style={{ maxHeight: '220px', overflowY: 'auto', border: '1px solid #E2E8F0', borderRadius: '8px' }}>
                      {filteredCatalog.length === 0 ? (
                        <div style={{ padding: '20px', textAlign: 'center', fontSize: '12.5px', color: '#64748B' }}>
                          No products match "{productSearch}". Try another term or reset category filter.
                        </div>
                      ) : (
                        filteredCatalog.map((prod) => {
                          const countInSelection = selectedItems.filter((i) => i.productId === prod.id).length;
                          const isSelected = countInSelection > 0;
                          return (
                            <div
                              key={prod.id}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '10px',
                                padding: '8px 12px',
                                borderBottom: '1px solid #F1F5F9',
                                backgroundColor: isSelected ? '#F0F9FF' : '#FFFFFF'
                              }}
                            >
                              <div
                                onClick={() => handleToggleProduct(prod)}
                                style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: 0, cursor: 'pointer' }}
                              >
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={() => {}}
                                  style={{ width: '16px', height: '16px', accentColor: '#0284C7', cursor: 'pointer', flexShrink: 0 }}
                                />
                                {prod.image && (
                                  <img
                                    src={prod.image}
                                    alt={prod.name}
                                    style={{ width: '36px', height: '36px', objectFit: 'contain', borderRadius: '6px', border: '1px solid #E2E8F0', background: '#FFF', flexShrink: 0 }}
                                  />
                                )}
                                <div style={{ minWidth: 0 }}>
                                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {prod.name}
                                  </div>
                                  <div style={{ fontSize: '11px', color: '#64748B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {prod.category} &bull; {prod.material} &bull; {prod.standard}
                                  </div>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleAddProduct(prod)}
                                style={{
                                  padding: '5px 10px',
                                  borderRadius: '6px',
                                  border: '1px solid #0284C7',
                                  background: isSelected ? '#0284C7' : '#FFFFFF',
                                  color: isSelected ? '#FFFFFF' : '#0284C7',
                                  fontSize: '11px',
                                  fontWeight: 700,
                                  cursor: 'pointer',
                                  flexShrink: 0
                                }}
                              >
                                {isSelected ? `+ Add Another (${countInSelection})` : '+ Select'}
                              </button>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}

                {/* ============================================================ */}
                {/* PER-PRODUCT INDEPENDENT SPECIFICATIONS CARDS                 */}
                {/* ============================================================ */}
                {selectedItems.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {selectedItems.map((item, idx) => {
                      const specs = getSpecsForCategory(item.category || item.productName);
                      const isExpanded = expandedItemUids[item.uid] !== false;
                      const itErr = itemErrors[item.uid] || {};

                      return (
                        <div
                          key={item.uid}
                          style={{
                            background: '#FFFFFF',
                            border: Object.keys(itErr).length > 0 ? '1.5px solid #EF4444' : '1px solid #CBD5E1',
                            borderRadius: '10px',
                            overflow: 'hidden',
                            boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)'
                          }}
                        >
                          {/* Product Card Header */}
                          <div
                            style={{
                              padding: '10px 14px',
                              background: '#F1F5F9',
                              borderBottom: isExpanded ? '1px solid #E2E8F0' : 'none',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '10px',
                              flexWrap: 'wrap'
                            }}
                          >
                            <div
                              onClick={() => setExpandedItemUids((prev) => ({ ...prev, [item.uid]: !isExpanded }))}
                              style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: 0, cursor: 'pointer' }}
                            >
                              <span
                                style={{
                                  width: '22px',
                                  height: '22px',
                                  borderRadius: '6px',
                                  background: '#0F172A',
                                  color: '#FFFFFF',
                                  fontSize: '11px',
                                  fontWeight: 700,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  flexShrink: 0
                                }}
                              >
                                {idx + 1}
                              </span>
                              {item.image && (
                                <img
                                  src={item.image}
                                  alt={item.productName}
                                  style={{ width: '32px', height: '32px', objectFit: 'contain', borderRadius: '4px', background: '#FFF', border: '1px solid #E2E8F0', flexShrink: 0 }}
                                />
                              )}
                              <div style={{ minWidth: 0 }}>
                                <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#0F172A' }}>
                                  {item.productName}
                                </div>
                                <div style={{ fontSize: '11px', color: '#475569' }}>
                                  {item.grade} &bull; {item.nominalSize} &bull; Qty: <strong>{item.quantity} {item.unit}</strong>
                                </div>
                              </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <button
                                type="button"
                                onClick={() => handleDuplicateItem(item)}
                                title="Duplicate this product to specify another size or grade"
                                style={{
                                  padding: '4px 8px',
                                  fontSize: '11px',
                                  fontWeight: 600,
                                  borderRadius: '6px',
                                  border: '1px solid #CBD5E1',
                                  background: '#FFFFFF',
                                  color: '#0284C7',
                                  cursor: 'pointer'
                                }}
                              >
                                + Another Size
                              </button>
                              <button
                                type="button"
                                onClick={() => setExpandedItemUids((prev) => ({ ...prev, [item.uid]: !isExpanded }))}
                                style={{
                                  padding: '4px 8px',
                                  fontSize: '11px',
                                  fontWeight: 600,
                                  borderRadius: '6px',
                                  border: '1px solid #CBD5E1',
                                  background: '#FFFFFF',
                                  color: '#334155',
                                  cursor: 'pointer'
                                }}
                              >
                                {isExpanded ? 'Hide Specs ▲' : 'Edit Specs ▼'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveItem(item.uid)}
                                title="Remove product from RFQ"
                                style={{
                                  padding: '4px 8px',
                                  fontSize: '11px',
                                  fontWeight: 700,
                                  borderRadius: '6px',
                                  border: '1px solid #FCA5A5',
                                  background: '#FEF2F2',
                                  color: '#DC2626',
                                  cursor: 'pointer'
                                }}
                              >
                                Remove
                              </button>
                            </div>
                          </div>

                          {/* Product Independent Specification Controls */}
                          {isExpanded && (
                            <div style={{ padding: '14px' }}>
                              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '12px' }}>
                                {/* Material Grade */}
                                <div>
                                  <label style={labelStyle}>
                                    Material Grade <span style={{ color: '#DC2626' }}>*</span>
                                  </label>
                                  <select
                                    value={item.grade}
                                    onChange={(e) => updateItemField(item.uid, 'grade', e.target.value)}
                                    style={inputStyle}
                                  >
                                    {MATERIAL_GRADES.map((m) => (
                                      <option key={m.value} value={m.value}>{m.label}</option>
                                    ))}
                                  </select>
                                </div>

                                {/* Nominal Size & OD */}
                                <div>
                                  <label style={labelStyle}>
                                    Nominal Size &amp; OD <span style={{ color: '#DC2626' }}>*</span>
                                  </label>
                                  <select
                                    value={item.nominalSize}
                                    onChange={(e) => updateItemField(item.uid, 'nominalSize', e.target.value)}
                                    style={inputStyle}
                                  >
                                    {NOMINAL_SIZES.map((s) => (
                                      <option key={s.value} value={s.value}>
                                        {s.nominal} {s.odMm !== 'Custom' ? `(OD: ${s.odMm})` : '(Custom Dimension)'}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                {/* Wall Thickness or End Connection */}
                                <div>
                                  <label style={labelStyle}>
                                    {specs.hasThickness ? 'Wall Thickness' : 'End Connection Type'}
                                  </label>
                                  {specs.hasThickness ? (
                                    <select
                                      value={item.wallThickness}
                                      onChange={(e) => updateItemField(item.uid, 'wallThickness', e.target.value)}
                                      style={inputStyle}
                                    >
                                      {WALL_THICKNESSES.map((w) => (
                                        <option key={w.value} value={w.value}>{w.label}</option>
                                      ))}
                                    </select>
                                  ) : (
                                    <input
                                      type="text"
                                      value={item.wallThickness}
                                      onChange={(e) => updateItemField(item.uid, 'wallThickness', e.target.value)}
                                      placeholder="e.g. Tri-Clamp, SMS, DIN, Welded"
                                      style={inputStyle}
                                    />
                                  )}
                                </div>

                                {/* Applicable Standard */}
                                <div>
                                  <label style={labelStyle}>Applicable Standard</label>
                                  <select
                                    value={item.standard}
                                    onChange={(e) => updateItemField(item.uid, 'standard', e.target.value)}
                                    style={inputStyle}
                                  >
                                    {specs.standards.map((st) => (
                                      <option key={st.value} value={st.value}>{st.label}</option>
                                    ))}
                                  </select>
                                </div>

                                {/* Product Sub-Type / Finish */}
                                <div>
                                  <label style={labelStyle}>Variant / Configuration</label>
                                  <select
                                    value={item.productType}
                                    onChange={(e) => updateItemField(item.uid, 'productType', e.target.value)}
                                    style={inputStyle}
                                  >
                                    <option value={item.productName}>{item.productName}</option>
                                    {specs.itemTypes.map((t) => (
                                      <option key={t.value} value={t.value}>{t.label}</option>
                                    ))}
                                  </select>
                                </div>

                                {/* Quantity & Unit */}
                                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '8px' }}>
                                  <div>
                                    <label style={labelStyle}>
                                      Quantity <span style={{ color: '#DC2626' }}>*</span>
                                    </label>
                                    <input
                                      type="number"
                                      min="0.1"
                                      step="any"
                                      value={item.quantity}
                                      onChange={(e) => updateItemField(item.uid, 'quantity', e.target.value)}
                                      placeholder="e.g. 50"
                                      style={inputStyle}
                                    />
                                    {itErr.quantity && <span style={{ color: '#DC2626', fontSize: '11px' }}>{itErr.quantity}</span>}
                                  </div>
                                  <div>
                                    <label style={labelStyle}>Unit *</label>
                                    <select
                                      value={item.unit}
                                      onChange={(e) => updateItemField(item.uid, 'unit', e.target.value)}
                                      style={inputStyle}
                                    >
                                      {UNITS_OF_MEASUREMENT.map((u) => (
                                        <option key={u.value} value={u.value}>{u.label}</option>
                                      ))}
                                    </select>
                                  </div>
                                </div>
                              </div>

                              {/* Conditional Custom Fields for This Item */}
                              {(item.nominalSize === 'Custom Size' || (item.wallThickness === 'Custom' && specs.hasThickness) || item.standard === 'Custom') && (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', paddingTop: '8px', borderTop: '1px dashed #E2E8F0' }}>
                                  {item.nominalSize === 'Custom Size' && (
                                    <div>
                                      <label style={labelStyle}>Custom Size / OD <span style={{ color: '#DC2626' }}>*</span></label>
                                      <input
                                        type="text"
                                        value={item.customSize}
                                        onChange={(e) => updateItemField(item.uid, 'customSize', e.target.value)}
                                        placeholder="e.g. 5 inch OD (127mm)"
                                        style={inputStyle}
                                      />
                                      {itErr.customSize && <span style={{ color: '#DC2626', fontSize: '11px' }}>{itErr.customSize}</span>}
                                    </div>
                                  )}
                                  {item.wallThickness === 'Custom' && specs.hasThickness && (
                                    <div>
                                      <label style={labelStyle}>Custom Wall Thickness <span style={{ color: '#DC2626' }}>*</span></label>
                                      <input
                                        type="text"
                                        value={item.customThickness}
                                        onChange={(e) => updateItemField(item.uid, 'customThickness', e.target.value)}
                                        placeholder="e.g. 1.25 mm"
                                        style={inputStyle}
                                      />
                                      {itErr.customThickness && <span style={{ color: '#DC2626', fontSize: '11px' }}>{itErr.customThickness}</span>}
                                    </div>
                                  )}
                                  {item.standard === 'Custom' && (
                                    <div>
                                      <label style={labelStyle}>Custom Standard <span style={{ color: '#DC2626' }}>*</span></label>
                                      <input
                                        type="text"
                                        value={item.customStandard}
                                        onChange={(e) => updateItemField(item.uid, 'customStandard', e.target.value)}
                                        placeholder="e.g. ISO 1127 / Drawing DWG"
                                        style={inputStyle}
                                      />
                                      {itErr.customStandard && <span style={{ color: '#DC2626', fontSize: '11px' }}>{itErr.customStandard}</span>}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* ============================================================ */}
              {/* SECTION 2: DELIVERY INFORMATION                              */}
              {/* ============================================================ */}
              <div style={sectionBoxStyle}>
                <div style={sectionHeaderStyle}>
                  <div style={pillNumberStyle}>2</div>
                  <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Delivery Information
                  </h4>
                  <span style={{ fontSize: '12px', color: '#64748B', marginLeft: 'auto' }}>
                    Destination &amp; additional technical notes
                  </span>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label htmlFor="eq-location" style={labelStyle}>
                    Delivery Destination (City, State / Port) <span style={{ color: '#DC2626' }}>*</span>
                  </label>
                  <input
                    type="text"
                    id="eq-location"
                    name="location"
                    value={sharedData.location}
                    onChange={handleSharedChange}
                    required
                    placeholder="e.g. Mumbai, India or Dubai, UAE"
                    style={inputStyle}
                  />
                  {errors.location && <span style={{ color: '#DC2626', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.location}</span>}
                </div>

                <div>
                  <label htmlFor="eq-notes" style={labelStyle}>
                    Additional Dimensions or Technical Requirements <span style={{ color: '#64748B', fontWeight: 400 }}>(Optional)</span>
                  </label>
                  <textarea
                    id="eq-notes"
                    name="notes"
                    value={sharedData.notes}
                    onChange={handleSharedChange}
                    rows={2}
                    placeholder="e.g. Surface finish Ra ≤ 0.38µm, EN 10204 3.1 MTC inspection certification, cleanroom packaging..."
                    style={{ ...inputStyle, minHeight: '60px', resize: 'vertical' }}
                  />
                </div>
              </div>

              {/* ============================================================ */}
              {/* SECTION 3: CUSTOMER INFORMATION                              */}
              {/* ============================================================ */}
              <div style={sectionBoxStyle}>
                <div style={sectionHeaderStyle}>
                  <div style={pillNumberStyle}>3</div>
                  <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Customer Information
                  </h4>
                  <span style={{ fontSize: '12px', color: '#64748B', marginLeft: 'auto' }}>
                    Commercial contact &amp; proposal delivery
                  </span>
                </div>

                {isAuthenticated && (
                  <div
                    style={{
                      padding: '12px 16px',
                      background: '#F0FDF4',
                      border: '1px solid #BBF7D0',
                      borderRadius: '8px',
                      marginBottom: '12px',
                      fontSize: '13px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#166534', fontWeight: 700, marginBottom: '4px' }}>
                      <span>✓</span>
                      <span>Verified Authenticated Customer Session</span>
                    </div>
                    <div style={{ color: '#374151', lineHeight: 1.5 }}>
                      <strong>{user?.name}</strong> &bull; {user?.email}
                      {user?.company ? ` • ${user.company}` : ''}
                      {user?.phone ? ` • ${user.phone}` : ''}
                    </div>
                  </div>
                )}

                {(!isAuthenticated || !user?.phone || !user?.company) && (
                  <>
                    {!isAuthenticated && (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '12px' }}>
                        <div>
                          <label htmlFor="eq-name" style={labelStyle}>
                            Customer Full Name <span style={{ color: '#DC2626' }}>*</span>
                          </label>
                          <input
                            type="text"
                            id="eq-name"
                            name="name"
                            value={sharedData.name}
                            onChange={handleSharedChange}
                            required
                            placeholder="e.g. Ramesh Patel"
                            style={inputStyle}
                          />
                          {errors.name && <span style={{ color: '#DC2626', fontSize: '11.5px', marginTop: '3px', display: 'block' }}>{errors.name}</span>}
                        </div>
                        <div>
                          <label htmlFor="eq-company" style={labelStyle}>
                            Company / Organization Name <span style={{ color: '#DC2626' }}>*</span>
                          </label>
                          <input
                            type="text"
                            id="eq-company"
                            name="company"
                            value={sharedData.company}
                            onChange={handleSharedChange}
                            required
                            placeholder="e.g. BioPharma Process Ltd"
                            style={inputStyle}
                          />
                          {errors.company && <span style={{ color: '#DC2626', fontSize: '11.5px', marginTop: '3px', display: 'block' }}>{errors.company}</span>}
                        </div>
                      </div>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '12px' }}>
                      {!isAuthenticated && (
                        <div>
                          <label htmlFor="eq-email" style={labelStyle}>
                            Business Email <span style={{ color: '#DC2626' }}>*</span>
                          </label>
                          <input
                            type="email"
                            id="eq-email"
                            name="email"
                            value={sharedData.email}
                            onChange={handleSharedChange}
                            required
                            placeholder="procurement@company.com"
                            style={inputStyle}
                          />
                          {errors.email && <span style={{ color: '#DC2626', fontSize: '11.5px', marginTop: '3px', display: 'block' }}>{errors.email}</span>}
                        </div>
                      )}

                      {(!isAuthenticated || !user?.phone) && (
                        <div>
                          <label htmlFor="eq-phone" style={labelStyle}>
                            Phone / WhatsApp Number <span style={{ color: '#DC2626' }}>*</span>
                          </label>
                          <input
                            type="tel"
                            id="eq-phone"
                            name="phone"
                            value={sharedData.phone}
                            onChange={handleSharedChange}
                            required
                            placeholder="+91 98765 43210"
                            style={inputStyle}
                          />
                          {errors.phone && <span style={{ color: '#DC2626', fontSize: '11.5px', marginTop: '3px', display: 'block' }}>{errors.phone}</span>}
                        </div>
                      )}

                      <div>
                        <label htmlFor="eq-country" style={labelStyle}>
                          Country <span style={{ color: '#DC2626' }}>*</span>
                        </label>
                        <input
                          type="text"
                          id="eq-country"
                          name="country"
                          value={sharedData.country}
                          onChange={handleSharedChange}
                          required
                          placeholder="India / UAE / Singapore"
                          style={inputStyle}
                        />
                        {errors.country && <span style={{ color: '#DC2626', fontSize: '11.5px', marginTop: '3px', display: 'block' }}>{errors.country}</span>}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Bot Security: Cloudflare Turnstile */}
              {!isAuthenticated && (
                <div style={{ marginBottom: '12px', padding: '12px 14px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                    Security verification (Anti-Bot Protection):
                  </div>
                  <TurnstileWidget
                    onVerify={(token) => {
                      setTurnstileToken(token);
                      setTurnstileError(null);
                      if (errors.turnstile) setErrors((prev) => ({ ...prev, turnstile: null }));
                    }}
                    onExpire={() => {
                      setTurnstileToken('');
                      setTurnstileError('Verification expired. Please verify again.');
                    }}
                    onError={() => {
                      setTurnstileToken('');
                      setTurnstileError('Verification failed to load. Please retry.');
                    }}
                    resetKey={turnstileResetKey}
                  />
                  {turnstileError && (
                    <span style={{ color: '#DC2626', fontSize: '12px', marginTop: '4px', display: 'block' }}>
                      {turnstileError}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Sticky Footer */}
            <div
              className="quick-enquiry-footer"
              style={{
                padding: '14px 24px',
                backgroundColor: '#F8FAFC',
                borderTop: '1px solid #E5E7EB',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                position: 'sticky',
                bottom: 0,
                zIndex: 10
              }}
            >
              <div style={{ fontSize: '12px', color: '#64748B', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>🛡️</span>
                <span>
                  {selectedItems.length > 0
                    ? `${selectedItems.length} product(s) configured • 24h quotation guarantee`
                    : 'Select products above to generate an official RFQ'}
                </span>
              </div>

              <div className="quick-enquiry-footer-actions" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    padding: '9px 16px',
                    borderRadius: '8px',
                    border: '1px solid #D1D5DB',
                    background: '#FFFFFF',
                    color: '#475569',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="quick-enquiry-submit-btn"
                  style={{
                    padding: '9px 22px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#0284C7',
                    color: '#FFFFFF',
                    fontSize: '13.5px',
                    fontWeight: 700,
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    opacity: isLoading ? 0.75 : 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 2px 4px rgba(2, 132, 199, 0.25)'
                  }}
                >
                  {isLoading ? (
                    <Loader variant="button" size="sm" color="#FFFFFF" label="Submitting Multi-Product RFQ..." />
                  ) : (
                    <span>Request Official Quotation ({selectedItems.length}) &rarr;</span>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default QuickEnquiryModal;
