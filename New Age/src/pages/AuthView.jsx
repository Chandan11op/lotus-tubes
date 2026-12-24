import React, { useEffect, useId, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  AlertCircle,
  Info,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PasswordResetModal } from '../components/modals/PasswordResetModal';
import '../styles/lotusEditorial.css';

const GoogleMark = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.3 0 6.08-1.09 8.11-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.23 1.16-3.25 0-6.01-2.19-6.99-5.14H1.01v3.14C3.03 21.16 7.19 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.01 14.01A7.2 7.2 0 0 1 4.63 12c0-.7.12-1.37.38-2.01V6.85H1.01A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.01 5.15l4-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.79 0 3.4.62 4.67 1.83l3.5-3.5C18.07 1.12 15.29 0 12 0 7.19 0 3.03 2.84 1.01 6.85l4 3.14c.98-2.95 3.74-5.24 6.99-5.24Z"
    />
  </svg>
);

const PORTAL_TABS = [
  { id: 'customer', label: 'Customer Portal' },
  { id: 'staff', label: 'Staff Workspace' },
];

export const AuthView = ({
  initialMode = 'customer',
  initialRegister = false,
  onNotify,
  onNavigate,
}) => {
  const { user, loginCustomer, registerCustomer, loginWithGoogle, loginStaff } = useAuth();
  const reducedMotion = useReducedMotion();
  const tabPillId = useId();

  const [portalMode, setPortalMode] = useState(initialMode); // 'customer' | 'staff'
  const [isRegistering, setIsRegistering] = useState(initialRegister);

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [showResetModal, setShowResetModal] = useState(false);

  // Sync props when route changes between #login and #register
  useEffect(() => {
    setPortalMode(initialMode);
    setIsRegistering(initialRegister);
    setErrorMsg('');
    setInfoMsg('');
  }, [initialMode, initialRegister]);

  // Redirect already authenticated users to their portal
  useEffect(() => {
    if (!user) return;
    if (user.role === 'staff' || user.role === 'admin') {
      window.location.hash = '#crm/dashboard';
    } else {
      window.location.hash = '#account';
    }
  }, [user]);

  // Update page title
  useEffect(() => {
    if (portalMode === 'staff') {
      document.title = 'Staff Workspace Sign In | Lotus Tubes';
    } else if (isRegistering) {
      document.title = 'Create Customer Account | Lotus Tubes';
    } else {
      document.title = 'Sign In | Lotus Tubes Customer Portal';
    }
  }, [portalMode, isRegistering]);

  const handleBackToSite = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('/');
    } else {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');
    setSubmitting(true);

    try {
      if (portalMode === 'staff') {
        const res = await loginStaff({ email, password });
        if (res?.success) {
          const staffName = res?.user?.name || 'Staff';
          onNotify?.(`Welcome back, ${staffName}!`, 'success');
          window.location.hash = '#crm/dashboard';
        } else {
          setErrorMsg(res?.error || 'Invalid staff credentials.');
        }
      } else if (isRegistering) {
        if (password.length < 8) {
          setErrorMsg('Password must be at least 8 characters long.');
          setSubmitting(false);
          return;
        }
        const res = await registerCustomer({
          name,
          email,
          password,
          company,
          phone,
        });
        if (res?.success) {
          const custName = res?.user?.name || name || 'Customer';
          onNotify?.(`Welcome to Lotus Tubes, ${custName}!`, 'success');
          window.location.hash = '#account';
        } else {
          setErrorMsg(res?.error || 'Unable to create customer account.');
        }
      } else {
        const res = await loginCustomer({ email, password });
        if (res?.success) {
          const custName = res?.user?.name || 'Customer';
          onNotify?.(`Welcome back, ${custName}!`, 'success');
          window.location.hash = '#account';
        } else {
          setErrorMsg(res?.error || 'Invalid email or password.');
        }
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Authentication failed. Please check your credentials and connection.');
    } finally {
      setSubmitting(false);
    }
  };

  const loadGoogleScript = () =>
    new Promise((resolve, reject) => {
      if (window.google?.accounts?.oauth2) {
        resolve(window.google);
        return;
      }
      const existing = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
      if (existing) {
        existing.addEventListener('load', () => resolve(window.google));
        existing.addEventListener('error', () => reject(new Error('Failed to load Google Sign-In SDK.')));
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = () => resolve(window.google);
      script.onerror = () => reject(new Error('Failed to load Google Sign-In SDK.'));
      document.head.appendChild(script);
    });

  const handleGoogleAuth = async () => {
    setErrorMsg('');
    setInfoMsg('');
    const clientId = import.meta.env?.VITE_GOOGLE_CLIENT_ID;

    if (!clientId) {
      setInfoMsg(
        'Google OAuth client ID (VITE_GOOGLE_CLIENT_ID) and backend /api/auth/google handler are required to complete live Google authentication. You can sign in or register with email below.'
      );
      onNotify?.('Google Sign-In requires VITE_GOOGLE_CLIENT_ID & server OAuth configuration.', 'info');
      return;
    }

    setGoogleBusy(true);
    try {
      const google = await loadGoogleScript();
      if (!google?.accounts?.oauth2) {
        throw new Error('Google OAuth SDK unavailable in this browser.');
      }

      const tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: 'openid email profile',
        callback: async (tokenResponse) => {
          if (tokenResponse?.error || !tokenResponse?.access_token) {
            setErrorMsg(tokenResponse?.error_description || 'Google authentication was cancelled.');
            setGoogleBusy(false);
            return;
          }
          try {
            const res = await loginWithGoogle({
              accessToken: tokenResponse.access_token,
              mode: isRegistering ? 'register' : 'login',
            });
            if (res?.success) {
              const uName = res?.user?.name || 'Customer';
              onNotify?.(`Signed in with Google as ${uName}`, 'success');
              window.location.hash = '#account';
            } else {
              setErrorMsg(res?.error || 'Google authentication could not be verified by server.');
            }
          } catch (apiErr) {
            setErrorMsg(apiErr?.message || 'Backend Google Sign-In endpoint is not enabled yet.');
          } finally {
            setGoogleBusy(false);
          }
        },
      });

      tokenClient.requestAccessToken({ prompt: 'select_account' });
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to launch Google Sign-In.');
      setGoogleBusy(false);
    }
  };

  const stepTag =
    portalMode === 'staff'
      ? '01 · STAFF OPERATIONS ACCESS'
      : isRegistering
      ? '02 · NEW CLIENT REGISTRATION'
      : '01 · CLIENT PORTAL SIGN IN';

  const headlineLines =
    portalMode === 'staff'
      ? ['Staff', 'Workspace']
      : isRegistering
      ? ['Create', 'Account']
      : ['Customer', 'Sign In'];

  return (
    <div className="le-root le-auth-page">
      {/* Minimal Top Bar matching EditorialNav */}
      <header className="le-auth-topbar" role="banner">
        <div className="le-topbar-inner">
          <a
            href="/"
            className="le-topbar-brand"
            onClick={handleBackToSite}
            aria-label="Lotus Tubes — Return to Home"
          >
            <img src="/F.Assets/images/brand/final-logo.png" alt="Lotus Tubes" />
          </a>

          <div className="le-topbar-actions">
            <a
              href="/"
              className="le-menu-pill"
              onClick={handleBackToSite}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to Website</span>
            </a>
          </div>
        </div>
      </header>

      {/* Split Editorial Auth Canvas */}
      <main className="le-auth-main" id="main-content">
        <div className="le-auth-grid">
          {/* Left Architectural Visual Panel */}
          <motion.section
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            className="le-auth-visual"
            aria-label="Lotus Tubes Portal Overview"
          >
            <div className="le-auth-visual-top">
              <span className="le-kicker">LOTUS TUBES · DIVISION OF LOTUS IMPEX</span>
              <h2 className="le-auth-hero-title">
                <span>One Hygienic</span>
                <span>Standard.</span>
                <span className="is-cobalt">Traceable Access.</span>
              </h2>
              <p className="le-auth-hero-desc">
                Access verified SS 304 &amp; SS 316L quotations, formal BOQs, EN 10204 3.1 mill test
                traceability records, and direct Mumbai engineering desk coordination.
              </p>
            </div>

            <div className="le-auth-visual-media">
              <div className="le-auth-visual-glow" aria-hidden="true" />
              <img
                src="/assets/images/hero/ezgif-frame-001.jpg"
                alt="Exploded 3-piece sanitary stainless steel ball valve assembly"
                onError={(e) => {
                  e.currentTarget.src = '/F.Assets/images/base/pharma-cleanroom-skid.jpg';
                }}
              />
            </div>

            <div className="le-auth-spec-strip">
              <div className="le-auth-spec-chip">
                <span className="le-auth-spec-val">1989</span>
                <span className="le-auth-spec-lbl">Mumbai Heritage</span>
              </div>
              <div className="le-auth-spec-chip">
                <span className="le-auth-spec-val">3.1 MTR</span>
                <span className="le-auth-spec-lbl">EN 10204 Traceable</span>
              </div>
              <div className="le-auth-spec-chip">
                <span className="le-auth-spec-val">Ra ≤ 0.38 µm</span>
                <span className="le-auth-spec-lbl">EP Sanitary Finish</span>
              </div>
            </div>
          </motion.section>

          {/* Right Form Surface */}
          <motion.section
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.2, 0.7, 0.2, 1] }}
            className="le-auth-panel"
            aria-label="Authentication Form"
          >
            <div className="le-auth-card">
              {/* Segmented Role Switcher with shared spring pill */}
              <div className="le-auth-mode-switch" role="tablist" aria-label="Select portal type">
                {PORTAL_TABS.map((tab) => {
                  const active = portalMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`le-auth-mode-btn ${active ? 'is-active' : ''}`}
                      onClick={() => {
                        setPortalMode(tab.id);
                        setErrorMsg('');
                        setInfoMsg('');
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId={`le-auth-tab-pill-${tabPillId}`}
                          className="le-auth-mode-pill"
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 420, damping: 34, mass: 0.7 }
                          }
                          aria-hidden="true"
                        />
                      )}
                      <span className="le-auth-mode-label">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="le-auth-card-head">
                <div className="le-mono le-auth-step-tag">{stepTag}</div>
                <h1 className="le-auth-title">
                  {headlineLines.map((line, i) => (
                    <span key={i}>{line} </span>
                  ))}
                </h1>
                <p className="le-auth-subtitle">
                  {portalMode === 'staff'
                    ? 'Sign in with your authorized Lotus Tubes staff email to open CRM & quotation operations.'
                    : isRegistering
                    ? 'Create a verified client account to track RFQs, BOQs, and EN 10204 3.1 documents.'
                    : 'Sign in to manage active RFQs, quotations, proforma invoices, and support.'}
                </p>
              </div>

              {/* Google Sign In / Sign Up Option (Customer Portal) */}
              {portalMode === 'customer' && (
                <>
                  <button
                    type="button"
                    className="le-auth-google-btn"
                    onClick={handleGoogleAuth}
                    disabled={googleBusy || submitting}
                  >
                    <GoogleMark />
                    <span>
                      {googleBusy
                        ? 'Connecting to Google...'
                        : isRegistering
                        ? 'Sign up with Google'
                        : 'Sign in with Google'}
                    </span>
                  </button>

                  <div className="le-auth-divider le-mono" role="separator">
                    <span>OR CONTINUE WITH EMAIL</span>
                  </div>
                </>
              )}

              {/* Inline Error / Info Alerts */}
              <AnimatePresence mode="wait">
                {errorMsg && (
                  <motion.div
                    key="auth-err"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="le-auth-alert is-error"
                    role="alert"
                  >
                    <AlertCircle size={16} aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </motion.div>
                )}
                {!errorMsg && infoMsg && (
                  <motion.div
                    key="auth-info"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="le-auth-alert is-info"
                    role="status"
                  >
                    <Info size={16} aria-hidden="true" />
                    <span>{infoMsg}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email / Password Form */}
              <form className="le-auth-form" onSubmit={handleSubmit}>
                {portalMode === 'customer' && isRegistering && (
                  <>
                    <div className="le-auth-field">
                      <label htmlFor="auth-full-name" className="le-auth-label le-mono">
                        Full Name *
                      </label>
                      <div className="le-auth-input-wrap">
                        <User size={15} className="le-auth-input-icon" aria-hidden="true" />
                        <input
                          id="auth-full-name"
                          type="text"
                          required
                          className="le-auth-input"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Ramesh Patel"
                          autoComplete="name"
                        />
                      </div>
                    </div>

                    <div className="le-auth-field-row">
                      <div className="le-auth-field">
                        <label htmlFor="auth-company" className="le-auth-label le-mono">
                          Company Name *
                        </label>
                        <div className="le-auth-input-wrap">
                          <Building2 size={15} className="le-auth-input-icon" aria-hidden="true" />
                          <input
                            id="auth-company"
                            type="text"
                            required
                            className="le-auth-input"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="BioPharma Ltd"
                            autoComplete="organization"
                          />
                        </div>
                      </div>

                      <div className="le-auth-field">
                        <label htmlFor="auth-phone" className="le-auth-label le-mono">
                          Phone / WhatsApp *
                        </label>
                        <div className="le-auth-input-wrap">
                          <Phone size={15} className="le-auth-input-icon" aria-hidden="true" />
                          <input
                            id="auth-phone"
                            type="tel"
                            required
                            className="le-auth-input"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98765 43210"
                            autoComplete="tel"
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div className="le-auth-field">
                  <label htmlFor="auth-email" className="le-auth-label le-mono">
                    {portalMode === 'staff' ? 'Staff Work Email *' : 'Business Email *'}
                  </label>
                  <div className="le-auth-input-wrap">
                    <Mail size={15} className="le-auth-input-icon" aria-hidden="true" />
                    <input
                      id="auth-email"
                      type="email"
                      required
                      className="le-auth-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={
                        portalMode === 'staff' ? 'staff@lotustubes.com' : 'purchasing@company.com'
                      }
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="le-auth-field">
                  <div className="le-auth-label-row">
                    <label htmlFor="auth-password" className="le-auth-label le-mono">
                      Password *
                    </label>
                    <button
                      type="button"
                      className="le-auth-text-btn"
                      onClick={() => {
                        setErrorMsg('');
                        setShowResetModal(true);
                      }}
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="le-auth-input-wrap">
                    <Lock size={15} className="le-auth-input-icon" aria-hidden="true" />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      className="le-auth-input is-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={isRegistering ? 'Minimum 8 characters' : '••••••••••••'}
                      autoComplete={isRegistering ? 'new-password' : 'current-password'}
                    />
                    <button
                      type="button"
                      className="le-auth-eye-btn"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="le-btn fill le-auth-submit"
                  disabled={submitting || googleBusy}
                >
                  <span>
                    {submitting
                      ? 'Authenticating...'
                      : portalMode === 'staff'
                      ? 'Sign In to Staff Workspace'
                      : isRegistering
                      ? 'Create Customer Account'
                      : 'Sign In to Account'}
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </form>

              {/* Toggle Sign In <-> Register for Customer Portal */}
              {portalMode === 'customer' && (
                <div className="le-auth-switch">
                  {isRegistering ? (
                    <>
                      <span>Already have an account?</span>
                      <button
                        type="button"
                        className="le-auth-text-btn is-strong"
                        onClick={() => {
                          setIsRegistering(false);
                          setErrorMsg('');
                          setInfoMsg('');
                        }}
                      >
                        Sign In
                      </button>
                    </>
                  ) : (
                    <>
                      <span>New to Lotus Tubes?</span>
                      <button
                        type="button"
                        className="le-auth-text-btn is-strong"
                        onClick={() => {
                          setIsRegistering(true);
                          setErrorMsg('');
                          setInfoMsg('');
                        }}
                      >
                        Create Customer Account
                      </button>
                    </>
                  )}
                </div>
              )}

              <div className="le-auth-trust le-mono">
                <ShieldCheck size={13} aria-hidden="true" />
                <span>SSL ENCRYPTED · ROLE-BASED PORTAL ACCESS</span>
              </div>
            </div>
          </motion.section>
        </div>
      </main>

      <PasswordResetModal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        portalMode={portalMode}
        initialEmail={email}
        onNotify={onNotify}
        onSuccess={(resetEmail) => {
          setEmail(resetEmail);
          setShowResetModal(false);
        }}
      />
    </div>
  );
};

export default AuthView;
