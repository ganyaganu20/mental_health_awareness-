/**
 * ELEVATE Six-Language Internationalization (en, kn, hi, te, ta, ml)
 */
const ElevateI18n = (() => {
  const LANG_KEY = 'elevate_lang';
  const SUPPORTED = {
    en: 'English',
    kn: 'ಕನ್ನಡ (Kannada)',
    hi: 'हिन्दी (Hindi)',
    te: 'తెలుగు (Telugu)',
    ta: 'தமிழ் (Tamil)',
    ml: 'മലയാളം (Malayalam)'
  };

  let currentLang = localStorage.getItem(LANG_KEY) || 'en';
  if (!SUPPORTED[currentLang]) currentLang = 'en';

  let activeMap = { ...(window.ELEVATE_I18N_BASE[currentLang] || window.ELEVATE_I18N_BASE.en) };

  function t(key, fallback = '') {
    return activeMap[key] || (window.ELEVATE_I18N_BASE.en && window.ELEVATE_I18N_BASE.en[key]) || fallback || key;
  }

  function applyDomTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const translated = t(key, el.textContent);
      if (translated) el.textContent = translated;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const translated = t(key, el.getAttribute('placeholder') || '');
      if (translated) el.setAttribute('placeholder', translated);
    });

    const partialBanner = document.getElementById('i18n-partial-banner');
    if (partialBanner) {
      if (currentLang === 'en') {
        partialBanner.hidden = true;
      } else {
        partialBanner.hidden = false;
        partialBanner.textContent = t('i18n.partialNotice');
      }
    }

    const selector = document.getElementById('elevate-lang-select');
    if (selector) selector.value = currentLang;
  }

  async function setLanguage(lang) {
    if (!SUPPORTED[lang]) return;
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);

    activeMap = { ...(window.ELEVATE_I18N_BASE[lang] || window.ELEVATE_I18N_BASE.en) };
    applyDomTranslations();

    try {
      const res = await window.ElevateAPI.get(`/api/translations?lang=${encodeURIComponent(lang)}`);
      if (res && res.translations) {
        activeMap = { ...activeMap, ...res.translations };
        applyDomTranslations();
      }
    } catch {
      // Base client translations remain active if backend is offline
    }

    window.dispatchEvent(new CustomEvent('elevate:langchange', { detail: { lang } }));
    if (window.ElevateA11y) {
      window.ElevateA11y.announce(`Language changed to ${SUPPORTED[lang]}`);
    }
  }

  function getLanguage() {
    return currentLang;
  }

  async function init() {
    await setLanguage(currentLang);
  }

  return { init, setLanguage, getLanguage, t, SUPPORTED, applyDomTranslations };
})();

window.ElevateI18n = ElevateI18n;
