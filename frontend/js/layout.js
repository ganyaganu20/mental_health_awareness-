/**
 * ELEVATE Shared Navigation, Utility Bar & Footer Renderer
 */
(function initLayout() {
  function isSubPage() {
    return window.location.pathname.includes('/pages/');
  }

  function p(rel) {
    return isSubPage() ? `../${rel}` : rel;
  }

  function currentPageKey() {
    const path = window.location.pathname;
    if (path.endsWith('understand.html')) return 'understand';
    if (path.endsWith('wellness.html')) return 'wellness';
    if (path.endsWith('everyone.html')) return 'everyone';
    if (path.endsWith('find-help.html')) return 'findHelp';
    if (path.endsWith('mindwatch.html')) return 'mindwatch';
    if (path.endsWith('community.html')) return 'community';
    if (path.endsWith('about.html')) return 'about';
    if (path.endsWith('awareness.html')) return 'awareness';
    if (path.endsWith('experts.html')) return 'experts';
    return 'home';
  }

  function renderChrome() {
    const active = currentPageKey();
    const headerSlot = document.getElementById('site-header-slot');
    const footerSlot = document.getElementById('site-footer-slot');

    if (headerSlot) {
      headerSlot.innerHTML = `
        <a class="skip-link" href="#main-content">Skip to main content</a>
        <div class="utility-bar" role="region" aria-label="Quick help and accessibility toolbar">
          <div class="container">
            <div class="utility-helpline">
              <span data-i18n="utility.urgent">24/7 Free Support in India: Tele-MANAS</span>
              <a href="tel:14416" data-i18n="utility.callNow">Call 14416</a>
              <span aria-hidden="true">|</span>
              <a href="tel:112" data-i18n="utility.emergency">Emergency: 112</a>
            </div>
            <div class="utility-controls">
              <label for="elevate-lang-select" class="sr-only">Select Language</label>
              <select id="elevate-lang-select" class="lang-select" aria-label="Select website language">
                <option value="en">English</option>
                <option value="kn">ಕನ್ನಡ (Kannada)</option>
                <option value="hi">हिन्दी (Hindi)</option>
                <option value="te">తెలుగు (Telugu)</option>
                <option value="ta">தமிழ் (Tamil)</option>
                <option value="ml">മലയാളം (Malayalam)</option>
              </select>
              <button type="button" class="utility-btn" id="a11y-font-dec" aria-label="Decrease font size">A-</button>
              <button type="button" class="utility-btn" id="a11y-font-reset" aria-label="Reset font size">A</button>
              <button type="button" class="utility-btn" id="a11y-font-inc" aria-label="Increase font size">A+</button>
              <button type="button" class="utility-btn" id="a11y-contrast-btn" aria-pressed="false">High Contrast</button>
            </div>
          </div>
        </div>
        <header class="site-header">
          <div class="container nav-wrapper">
            <a href="${p('index.html')}" class="brand-logo" aria-label="ELEVATE Home">
              <span class="brand-logo-mark" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 20c4.5-3.2 7-6.6 7-10.4A4.6 4.6 0 0 0 12 6a4.6 4.6 0 0 0-7 3.6C5 13.4 7.5 16.8 12 20z"/>
                  <path d="M12 14V9"/>
                  <path d="M9.5 11.5 12 9l2.5 2.5"/>
                </svg>
              </span>
              <span class="brand-text">
                <strong>ELEVATE</strong>
                <span>CIT Gubbi • Mental Health Awareness</span>
              </span>
            </a>
            <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-expanded="false" aria-controls="primary-nav">
              Menu
            </button>
            <nav aria-label="Primary Navigation">
              <ul class="nav-links" id="primary-nav">
                <li><a href="${p('index.html')}" class="${active === 'home' ? 'active' : ''}" data-i18n="nav.home">Home</a></li>
                <li><a href="${p('pages/understand.html')}" class="${active === 'understand' ? 'active' : ''}" data-i18n="nav.understand">Understand Mental Health</a></li>
                <li><a href="${p('pages/wellness.html')}" class="${active === 'wellness' ? 'active' : ''}" data-i18n="nav.wellness">Wellness Corner</a></li>
                <li><a href="${p('pages/everyone.html')}" class="${active === 'everyone' ? 'active' : ''}" data-i18n="nav.everyone">Mental Health for Everyone</a></li>
                <li><a href="${p('pages/find-help.html')}" class="${active === 'findHelp' ? 'active nav-cta' : 'nav-cta'}" data-i18n="nav.findHelp">Find Help</a></li>
                <li><a href="${p('pages/mindwatch.html')}" class="${active === 'mindwatch' ? 'active' : ''}" data-i18n="nav.mindwatch">MindWatch</a></li>
                <li><a href="${p('pages/community.html')}" class="${active === 'community' ? 'active' : ''}" data-i18n="nav.community">Our Community</a></li>
                <li><a href="${p('pages/about.html')}" class="${active === 'about' ? 'active' : ''}" data-i18n="nav.about">About Us</a></li>
              </ul>
            </nav>
          </div>
        </header>
        <div id="i18n-partial-banner" class="notice-box privacy container" style="margin-top:12px;" hidden role="status"></div>
      `;

      document.getElementById('elevate-lang-select').addEventListener('change', (e) => {
        window.ElevateI18n.setLanguage(e.target.value);
      });
      document.getElementById('a11y-font-dec').addEventListener('click', () => window.ElevateA11y.adjustFont(-10));
      document.getElementById('a11y-font-reset').addEventListener('click', () => window.ElevateA11y.adjustFont(0));
      document.getElementById('a11y-font-inc').addEventListener('click', () => window.ElevateA11y.adjustFont(10));
      document.getElementById('a11y-contrast-btn').addEventListener('click', () => window.ElevateA11y.toggleContrast());

      const menuBtn = document.getElementById('mobile-menu-btn');
      const navList = document.getElementById('primary-nav');
      menuBtn.addEventListener('click', () => {
        const open = navList.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
    }

    if (footerSlot) {
      footerSlot.innerHTML = `
        <footer class="site-footer" role="contentinfo">
          <div class="container">
            <div class="footer-grid">
              <div>
                <h3>ELEVATE</h3>
                <p><strong>Every Person. Every Profession. Every Generation.</strong></p>
                <p style="font-size:0.92rem;color:#cfe0d2;">
                  A Community &amp; Societal Project by CSE Students of Channabasaveshwara Institute of Technology (CIT), Gubbi, Karnataka.
                </p>
                <p style="font-size:0.88rem;color:#cfe0d2;">
                  Contact: elevate-project@citgubbi.edu.in (Student Project Desk) • Gubbi, Tumakuru District, Karnataka
                </p>
              </div>
              <div>
                <h4>Quick Links</h4>
                <ul class="footer-links">
                  <li><a href="${p('pages/understand.html')}">Understand Mental Health</a></li>
                  <li><a href="${p('pages/everyone.html')}">Mental Health for Everyone</a></li>
                  <li><a href="${p('pages/awareness.html')}">Quiz, Myths, Glossary &amp; Posters</a></li>
                  <li><a href="${p('pages/mindwatch.html')}">MindWatch News</a></li>
                  <li><a href="${p('pages/community.html')}">Our Community</a></li>
                  <li><a href="${p('pages/experts.html')}">Talk to an Expert</a></li>
                </ul>
              </div>
              <div>
                <h4>Verified Helplines</h4>
                <ul class="footer-links">
                  <li><a href="tel:14416">Tele-MANAS: 14416 (24/7 Toll-Free)</a></li>
                  <li><a href="tel:18005990019">KIRAN: 1800-599-0019 (24/7)</a></li>
                  <li><a href="tel:1098">Child Helpline: 1098</a></li>
                  <li><a href="tel:112">Emergency ERSS: 112</a></li>
                  <li><a href="${p('pages/find-help.html')}">Full Helpline Directory &amp; Smart Finder</a></li>
                  <li><a href="${p('pages/wellness.html')}">Wellness Corner (22 Tools)</a></li>
                </ul>
              </div>
              <div>
                <h4>Governance &amp; Trust</h4>
                <ul class="footer-links">
                  <li><a href="${p('pages/privacy.html')}">Privacy Policy &amp; Safety</a></li>
                  <li><a href="${p('pages/about.html')}">About CIT Gubbi Team</a></li>
                  <li><a href="https://telemanas.mohfw.gov.in" target="_blank" rel="noopener">MoHFW Tele-MANAS Portal</a></li>
                  <li><a href="https://www.nimhans.ac.in" target="_blank" rel="noopener">NIMHANS Official Website</a></li>
                  <li><a href="https://www.who.int/health-topics/mental-health" target="_blank" rel="noopener">WHO Mental Health Resources</a></li>
                  <li><a href="${p('pages/admin.html')}">Admin &amp; TrustTrack Login</a></li>
                </ul>
              </div>
            </div>
            <div class="footer-disclaimer">
              <strong>Disclaimer:</strong> <span data-i18n="footer.disclaimer">ELEVATE is an educational mental health awareness platform. It does not provide medical diagnosis, counselling or emergency treatment. If you need help, contact a qualified professional or an appropriate verified support service.</span>
            </div>
            <div class="footer-bottom">
              <span>&copy; 2026 ELEVATE – CIT Gubbi CSE Societal Project. Built for public awareness &amp; accessibility.</span>
              <span>Journal entries remain private on your device. No unnecessary tracking.</span>
            </div>
          </div>
        </footer>
      `;
    }

    if (window.ElevateA11y) window.ElevateA11y.applySettings();
    if (window.ElevateI18n) window.ElevateI18n.init();
  }

  document.addEventListener('DOMContentLoaded', renderChrome);
})();
