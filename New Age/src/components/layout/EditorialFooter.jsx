import React from 'react';

export const EditorialFooter = ({ onNavigate }) => {
  const go = (e, href) => {
    if (href.startsWith('/#')) {
      if (onNavigate) {
        e.preventDefault();
        onNavigate(href);
      }
      return;
    }
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className="le-footer">
      <div className="le-footer-grid">
        <div>
          <a
            href="/"
            onClick={(e) => go(e, '/')}
            className="le-footer-logo-link"
            aria-label="Lotus Tubes — Return to Home"
          >
            <img
              src="/assets/images/brand/final-logo-light.png"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/F.Assets/images/brand/final-logo.png';
              }}
              alt="Lotus Tubes"
              className="le-footer-logo"
            />
          </a>
          <p className="le-footer-desc">
            Lotus Tubes (a division of Lotus Impex) supplies SS 304 and SS 316L sanitary pipes, tubes, fittings, and
            hygienic valves from Mumbai, India.
          </p>
        </div>

        <div className="le-footer-col">
          <h4>Product Lines</h4>
          <ul>
            <li>
              <a href="/category/sanitary-tubes" onClick={(e) => go(e, '/category/sanitary-tubes')}>
                Sanitary Pipes &amp; Tubes
              </a>
            </li>
            <li>
              <a href="/category/sanitary-fittings" onClick={(e) => go(e, '/category/sanitary-fittings')}>
                Sanitary Pipe Fittings
              </a>
            </li>
            <li>
              <a href="/category/sanitary-hose-fittings" onClick={(e) => go(e, '/category/sanitary-hose-fittings')}>
                Tri-Clamp &amp; Hose Fittings
              </a>
            </li>
            <li>
              <a href="/category/sanitary-valves" onClick={(e) => go(e, '/category/sanitary-valves')}>
                Hygienic Process Valves
              </a>
            </li>
            <li>
              <a href="/products" onClick={(e) => go(e, '/products')}>
                Full Catalogue
              </a>
            </li>
          </ul>
        </div>

        <div className="le-footer-col">
          <h4>Company</h4>
          <ul>
            <li>
              <a href="/about" onClick={(e) => go(e, '/about')}>
                About Lotus Tubes
              </a>
            </li>
            <li>
              <a href="/industries" onClick={(e) => go(e, '/industries')}>
                Industries Served
              </a>
            </li>
            <li>
              <a href="/news" onClick={(e) => go(e, '/news')}>
                News &amp; Social Activity
              </a>
            </li>
            <li>
              <a href="/team/chirag-shah" onClick={(e) => go(e, '/team/chirag-shah')}>
                Leadership &amp; Team
              </a>
            </li>
            <li>
              <a href="/quote" onClick={(e) => go(e, '/quote')}>
                Request a Quote
              </a>
            </li>
          </ul>
        </div>

        <div className="le-footer-col">
          <h4>Legal &amp; Portal</h4>
          <ul>
            <li>
              <a href="/quality" onClick={(e) => go(e, '/quality')}>
                Quality &amp; Documentation
              </a>
            </li>
            <li>
              <a href="/privacy-policy" onClick={(e) => go(e, '/privacy-policy')}>
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms-and-conditions" onClick={(e) => go(e, '/terms-and-conditions')}>
                Terms &amp; Conditions
              </a>
            </li>
            <li>
              <a href="/account" onClick={(e) => go(e, '/account')}>
                Customer Portal
              </a>
            </li>
            <li>
              <a href="/#login" onClick={(e) => go(e, '/#login')}>
                Staff Access
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="le-footer-bottom">
        <span>© 2026 Lotus Tubes (Lotus Impex). Mumbai, India.</span>
        <span>SS 304 / SS 316L · ASTM A270 · ASME BPE · EN 10204 3.1</span>
      </div>
    </footer>
  );
};

export default EditorialFooter;
