/**
 * ELEVATE Homepage Interactive Controller
 */
(function initHomepage() {
  const storyboardSlides = [
    {
      title: '1. What Is Mental Health?',
      body: 'Mental health is how we think, feel, handle stress, connect with family and colleagues, and make daily choices. Every person has mental health—just like physical health.'
    },
    {
      title: '2. Why It Matters Across Every Generation',
      body: 'From students facing exams, to drivers, farmers, factory workers, homemakers, and senior citizens—stress affects every profession differently, and everyone deserves respectful care.'
    },
    {
      title: '3. How ELEVATE Helps',
      body: 'ELEVATE brings clear non-diagnostic education, 22 private self-care tools in our Wellness Corner, six-language support, and TrustTrack-verified Indian helplines.'
    },
    {
      title: '4. It Is Okay to Ask for Help',
      body: 'You never have to carry heavy feelings alone. Free, confidential support is available 24/7 via Tele-MANAS at 14416 or 1800-891-4416.'
    }
  ];

  let storyInterval = null;
  let storySeconds = 60;
  let tips = [];
  let tipIndex = 0;
  let myths = [];
  let mythIndex = 0;

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function setupIntroVideo() {
    const playBtn = document.getElementById('play-intro-storyboard');
    const stopBtn = document.getElementById('stop-intro-storyboard');
    const titleEl = document.getElementById('storyboard-title');
    const bodyEl = document.getElementById('storyboard-body');
    const badgeEl = document.getElementById('storyboard-badge');
    const timerEl = document.getElementById('storyboard-timer');
    const fileInput = document.getElementById('local-intro-video-input');
    const resetBtn = document.getElementById('reset-storyboard-btn');
    const customContainer = document.getElementById('custom-video-container');
    const customVideo = document.getElementById('custom-intro-video');
    const storyboardPlayer = document.getElementById('storyboard-player');

    function updateSlide(secElapsed) {
      const idx = Math.min(3, Math.floor(secElapsed / 15));
      const slide = storyboardSlides[idx];
      titleEl.textContent = slide.title;
      bodyEl.textContent = slide.body;
      badgeEl.textContent = `Slide ${idx + 1} of 4 • 0:${String(secElapsed).padStart(2, '0')} / 1:00`;
      timerEl.textContent = `${60 - secElapsed}s`;
    }

    function stopStoryboard() {
      if (storyInterval) {
        clearInterval(storyInterval);
        storyInterval = null;
      }
      window.ElevateAudio.stopSpeech();
      storySeconds = 60;
      updateSlide(0);
    }

    playBtn.addEventListener('click', () => {
      stopStoryboard();
      let elapsed = 0;
      let lastSlide = -1;
      updateSlide(0);
      window.ElevateAudio.speak(`${storyboardSlides[0].title}. ${storyboardSlides[0].body}`);
      lastSlide = 0;

      storyInterval = setInterval(() => {
        elapsed += 1;
        if (elapsed >= 60) {
          stopStoryboard();
          window.ElevateAudio.playCompletionBell();
          badgeEl.textContent = '1-Minute Intro Complete';
          timerEl.textContent = '0s';
          return;
        }
        const slideIdx = Math.min(3, Math.floor(elapsed / 15));
        updateSlide(elapsed);
        if (slideIdx !== lastSlide) {
          lastSlide = slideIdx;
          window.ElevateAudio.speak(`${storyboardSlides[slideIdx].title}. ${storyboardSlides[slideIdx].body}`);
        }
      }, 1000);
    });

    stopBtn.addEventListener('click', stopStoryboard);

    function activateCustomVideo(url) {
      stopStoryboard();
      customVideo.src = url;
      customContainer.hidden = false;
      storyboardPlayer.hidden = true;
      resetBtn.hidden = false;
    }

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const objUrl = URL.createObjectURL(file);
      activateCustomVideo(objUrl);
    });

    resetBtn.addEventListener('click', () => {
      customVideo.pause();
      customVideo.removeAttribute('src');
      customContainer.hidden = true;
      storyboardPlayer.hidden = false;
      resetBtn.hidden = true;
      fileInput.value = '';
    });

    window.ElevateAPI.get('/api/wellness?type=video_config')
      .then((res) => {
        const cfg = res.resources && res.resources[0];
        const url = (cfg && (cfg.file_url || (cfg.extra_json && cfg.extra_json.videoUrl))) || '';
        if (url && url.trim()) {
          activateCustomVideo(url.trim());
        }
      })
      .catch(() => {});
  }

  async function loadEveryonePreview() {
    const grid = document.getElementById('home-everyone-grid');
    try {
      const res = await window.ElevateAPI.get('/api/articles?section_type=everyone');
      const list = (res.articles || []).slice(0, 8);
      grid.innerHTML = list
        .map(
          (a) => `
          <article class="card">
            <img src="${escapeHtml(a.image_url)}" alt="${escapeHtml(a.image_alt || a.title)}" class="card-img" loading="lazy">
            <div class="card-body">
              <h3>${escapeHtml(a.title)}</h3>
              <p>${escapeHtml(a.summary)}</p>
              <div class="card-footer">
                <a href="/pages/everyone.html?group=${encodeURIComponent(a.slug)}" class="btn btn-soft btn-sm">Read Guide</a>
              </div>
            </div>
          </article>
        `
        )
        .join('');
    } catch {
      grid.innerHTML = '<p>Unable to load community guides right now. Please verify the backend server is running.</p>';
    }
  }

  async function loadUnderstandPreview() {
    const grid = document.getElementById('home-understand-grid');
    try {
      const res = await window.ElevateAPI.get('/api/articles?section_type=understand');
      const list = (res.articles || []).slice(0, 6);
      grid.innerHTML = list
        .map(
          (a) => `
          <article class="card">
            <img src="${escapeHtml(a.image_url)}" alt="${escapeHtml(a.image_alt || a.title)}" class="card-img" loading="lazy">
            <div class="card-body">
              <span class="badge badge-info">Educational Guide</span>
              <h3>${escapeHtml(a.title)}</h3>
              <p>${escapeHtml(a.summary)}</p>
              <div class="card-footer">
                <a href="/pages/understand.html?topic=${encodeURIComponent(a.slug)}" class="btn btn-soft btn-sm">Explore Topic</a>
              </div>
            </div>
          </article>
        `
        )
        .join('');
    } catch {
      grid.innerHTML = '<p>Unable to load educational topics right now.</p>';
    }
  }

  function statusBadgeClass(status) {
    if (status === 'verified') return 'badge-verified';
    if (status === 'outdated') return 'badge-outdated';
    return 'badge-pending';
  }

  async function openHelplineDetails(id) {
    const modal = document.getElementById('helpline-modal');
    const body = document.getElementById('helpline-modal-body');
    body.innerHTML = '<p>Loading verification history...</p>';
    modal.classList.add('open');
    try {
      const res = await window.ElevateAPI.get(`/api/helplines/${id}`);
      const h = res.helpline;
      const logs = res.verification_logs || [];
      body.innerHTML = `
        <span class="badge ${statusBadgeClass(h.verification_status)}">${escapeHtml(h.verification_status.toUpperCase())}</span>
        <h2 id="helpline-modal-title" style="margin-top:10px;">${escapeHtml(h.organization_name)}</h2>
        <p>${escapeHtml(h.description || '')}</p>
        <p><strong>Phone:</strong> <a href="tel:${escapeHtml(h.phone_number)}">${escapeHtml(h.phone_number)}</a> ${h.alternate_phone ? ` / ${escapeHtml(h.alternate_phone)}` : ''}</p>
        <p><strong>Location:</strong> ${escapeHtml(h.state_location)}${h.city ? ` (${escapeHtml(h.city)})` : ''}</p>
        <p><strong>Languages:</strong> ${escapeHtml(h.languages)}</p>
        <p><strong>Hours:</strong> ${escapeHtml(h.operating_hours)}</p>
        <p><strong>Last Verified:</strong> ${h.last_verified_date ? String(h.last_verified_date).slice(0, 10) : 'Pending'}</p>
        <p><strong>Official Source:</strong> <a href="${escapeHtml(h.official_source_url)}" target="_blank" rel="noopener">${escapeHtml(h.official_source_url)}</a></p>
        <hr style="border:none;border-top:1px solid var(--border);margin:16px 0;">
        <h3>TrustTrack Verification History</h3>
        ${
          logs.length
            ? `<ul style="padding-left:18px;display:grid;gap:8px;">${logs
                .map(
                  (l) => `<li><strong>${String(l.verified_on).slice(0, 10)}</strong> — <em>${escapeHtml(l.new_status)}</em>: ${escapeHtml(l.verification_notes)}</li>`
                )
                .join('')}</ul>`
            : '<p>No verification log entries yet.</p>'
        }
      `;
    } catch {
      body.innerHTML = '<p>Could not load helpline details.</p>';
    }
  }

  async function loadHelplines() {
    const grid = document.getElementById('home-helplines-grid');
    const q = document.getElementById('home-help-q').value.trim();
    const language = document.getElementById('home-help-lang').value;
    const state = document.getElementById('home-help-state').value;

    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (language !== 'all') params.set('language', language);
    if (state !== 'all') params.set('state', state);

    try {
      const res = await window.ElevateAPI.get(`/api/helplines?${params.toString()}`);
      const list = (res.helplines || []).filter((h) => !h.is_sample).slice(0, 6);
      if (!list.length) {
        grid.innerHTML = '<div class="notice-box" style="grid-column:1/-1;">No matching helplines found. Try clearing filters or calling national 24/7 Tele-MANAS at <strong>14416</strong>.</div>';
        return;
      }
      grid.innerHTML = list
        .map(
          (h) => `
          <article class="card">
            <div class="card-body">
              <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;">
                <span class="badge ${statusBadgeClass(h.verification_status)}">${escapeHtml(h.verification_status.toUpperCase())}</span>
                <small style="color:var(--ink-muted);">Verified: ${h.last_verified_date ? String(h.last_verified_date).slice(0, 10) : 'Pending'}</small>
              </div>
              <h3>${escapeHtml(h.organization_name)}</h3>
              <p style="font-size:1.2rem;font-weight:800;color:var(--forest);">${escapeHtml(h.phone_number)}</p>
              <p><strong>Support:</strong> ${escapeHtml(h.support_type)}</p>
              <p><strong>Languages:</strong> ${escapeHtml(h.languages)}</p>
              <p><strong>Hours:</strong> ${escapeHtml(h.operating_hours)}</p>
              <div class="card-footer">
                <a href="tel:${escapeHtml(h.phone_number)}" class="btn btn-primary btn-sm">Call Now</a>
                <button type="button" class="btn btn-soft btn-sm view-help-btn" data-id="${h.id}">View Details</button>
                <a href="${escapeHtml(h.official_website || h.official_source_url)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Official Website</a>
              </div>
            </div>
          </article>
        `
        )
        .join('');

      grid.querySelectorAll('.view-help-btn').forEach((btn) => {
        btn.addEventListener('click', () => openHelplineDetails(btn.dataset.id));
      });
    } catch {
      grid.innerHTML = '<p>Unable to reach the helpline directory API right now.</p>';
    }
  }

  async function loadNewsPreview() {
    const grid = document.getElementById('home-news-grid');
    try {
      const res = await window.ElevateAPI.get('/api/news');
      const list = (res.news || []).slice(0, 3);
      grid.innerHTML = list
        .map(
          (n) => `
          <article class="card">
            <img src="${escapeHtml(n.image_url)}" alt="${escapeHtml(n.image_alt || n.headline)}" class="card-img" loading="lazy">
            <div class="card-body">
              <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <span class="badge badge-info">${escapeHtml(n.topic_tag)}</span>
                <small style="color:var(--ink-muted);">${String(n.publication_date).slice(0, 10)}</small>
              </div>
              <h3>${escapeHtml(n.headline)}</h3>
              <p>${escapeHtml(n.summary)}</p>
              <div class="card-footer">
                <a href="${escapeHtml(n.source_url)}" target="_blank" rel="noopener" class="btn btn-soft btn-sm">Source: ${escapeHtml(n.source_name)}</a>
              </div>
            </div>
          </article>
        `
        )
        .join('');
    } catch {
      grid.innerHTML = '<p>Unable to load MindWatch news.</p>';
    }
  }

  async function loadActivitiesPreview() {
    const grid = document.getElementById('home-activities-grid');
    try {
      const res = await window.ElevateAPI.get('/api/activities');
      const list = (res.activities || []).slice(0, 3);
      grid.innerHTML = list
        .map(
          (act) => `
          <article class="card">
            <img src="${escapeHtml(act.image_url)}" alt="${escapeHtml(act.image_alt || act.title)}" class="card-img" loading="lazy">
            <div class="card-body">
              <span class="badge badge-lavender">${escapeHtml(act.activity_type.replace(/_/g, ' '))}</span>
              <h3>${escapeHtml(act.title)}</h3>
              <p>${escapeHtml(act.summary)}</p>
              <small style="color:var(--ink-muted);">${escapeHtml(act.location || 'CIT Gubbi')}</small>
            </div>
          </article>
        `
        )
        .join('');
    } catch {
      grid.innerHTML = '<p>Unable to load community activities.</p>';
    }
  }

  async function loadDailyEngagement() {
    try {
      const tipRes = await window.ElevateAPI.get('/api/wellness/daily-tip');
      tips = tipRes.tips || [];
      if (tipRes.tip) {
        tipIndex = tips.findIndex((t) => t.id === tipRes.tip.id);
        if (tipIndex < 0) tipIndex = 0;
        renderTip();
      }
    } catch {}

    try {
      const mythRes = await window.ElevateAPI.get('/api/wellness?type=myth_fact');
      myths = mythRes.resources || [];
      if (myths.length) renderMyth();
    } catch {}
  }

  function renderTip() {
    if (!tips.length) return;
    const t = tips[tipIndex % tips.length];
    document.getElementById('home-tip-title').textContent = t.title;
    document.getElementById('home-tip-body').textContent = t.content;
  }

  function renderMyth() {
    if (!myths.length) return;
    const m = myths[mythIndex % myths.length];
    const kind = (m.extra_json && m.extra_json.status) || 'Myth';
    document.getElementById('home-myth-statement').textContent = `"${m.title}"`;
    const ans = document.getElementById('home-myth-answer');
    ans.textContent = `${kind.toUpperCase()}: ${m.content}`;
    ans.hidden = true;
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupIntroVideo();
    loadEveryonePreview();
    loadUnderstandPreview();
    loadHelplines();
    loadNewsPreview();
    loadActivitiesPreview();
    loadDailyEngagement();

    document.getElementById('home-helpline-filter').addEventListener('submit', (e) => {
      e.preventDefault();
      loadHelplines();
    });

    document.getElementById('home-next-tip-btn').addEventListener('click', () => {
      tipIndex += 1;
      renderTip();
    });

    document.getElementById('home-reveal-myth-btn').addEventListener('click', () => {
      const ans = document.getElementById('home-myth-answer');
      ans.hidden = !ans.hidden;
    });

    document.getElementById('home-next-myth-btn').addEventListener('click', () => {
      mythIndex += 1;
      renderMyth();
    });

    const modal = document.getElementById('helpline-modal');
    document.getElementById('helpline-modal-close').addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') modal.classList.remove('open');
    });
  });
})();
