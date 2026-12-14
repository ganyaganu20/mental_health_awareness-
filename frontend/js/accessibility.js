/**
 * ELEVATE Accessibility Manager
 * Font-size scaling, High-contrast mode, Live-region announcements
 */
const ElevateA11y = (() => {
  const FONT_KEY = 'elevate_font_scale';
  const CONTRAST_KEY = 'elevate_high_contrast';
  const VOICE_KEY = 'elevate_voice_guidance';

  let fontScale = Number(localStorage.getItem(FONT_KEY) || 100);
  let highContrast = localStorage.getItem(CONTRAST_KEY) === 'true';
  let voiceEnabled = localStorage.getItem(VOICE_KEY) !== 'false';

  function applySettings() {
    fontScale = Math.min(135, Math.max(85, fontScale));
    document.documentElement.style.fontSize = `${(16 * fontScale) / 100}px`;
    document.body.classList.toggle('high-contrast', highContrast);
    localStorage.setItem(FONT_KEY, String(fontScale));
    localStorage.setItem(CONTRAST_KEY, String(highContrast));
    localStorage.setItem(VOICE_KEY, String(voiceEnabled));

    const contrastBtn = document.getElementById('a11y-contrast-btn');
    if (contrastBtn) {
      contrastBtn.setAttribute('aria-pressed', String(highContrast));
      contrastBtn.textContent = highContrast ? 'Standard Contrast' : 'High Contrast';
    }
  }

  function announce(message) {
    let region = document.getElementById('elevate-live-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'elevate-live-region';
      region.className = 'sr-only';
      region.setAttribute('aria-live', 'polite');
      region.setAttribute('aria-atomic', 'true');
      document.body.appendChild(region);
    }
    region.textContent = '';
    setTimeout(() => {
      region.textContent = message;
    }, 40);
  }

  function adjustFont(delta) {
    fontScale = delta === 0 ? 100 : fontScale + delta;
    applySettings();
    announce(`Text size set to ${fontScale} percent`);
  }

  function toggleContrast() {
    highContrast = !highContrast;
    applySettings();
    announce(highContrast ? 'High contrast mode enabled' : 'Standard contrast mode enabled');
  }

  function isVoiceEnabled() {
    return voiceEnabled;
  }

  function setVoiceEnabled(enabled) {
    voiceEnabled = Boolean(enabled);
    localStorage.setItem(VOICE_KEY, String(voiceEnabled));
  }

  document.addEventListener('DOMContentLoaded', applySettings);

  return {
    applySettings,
    adjustFont,
    toggleContrast,
    announce,
    isVoiceEnabled,
    setVoiceEnabled
  };
})();

window.ElevateA11y = ElevateA11y;
