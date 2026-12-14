(function initFindHelpPage() {
  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function statusClass(st) {
    if (st === 'verified') return 'badge-verified';
    if (st === 'outdated') return 'badge-outdated';
    return 'badge-pending';
  }

  async function openDetails(id) {
    const modal = document.getElementById('helpline-modal');
    const body = document.getElementById('helpline-modal-body');
    body.innerHTML = '<p>Loading verification history...</p>';
    modal.classList.add('open');
    try {
      const res = await window.ElevateAPI.get(`/api/helplines/${id}`);
      const h = res.helpline;
      const logs = res.verification_logs || [];
      body.innerHTML = `
        <span class="badge ${statusClass(h.verification_status)}">${esc(h.verification_status.toUpperCase())}</span>
        ${h.is_sample ? '<span class="badge badge-pending" style="margin-left:6px;">Sample Demo Record</span>' : ''}
        <h2 id="helpline-modal-title" style="margin-top:10px;">${esc(h.organization_name)}</h2>
        <p>${esc(h.description || '')}</p>
        <p><strong>Phone:</strong> <a href="tel:${esc(h.phone_number)}">${esc(h.phone_number)}</a> ${h.alternate_phone ? ` / <a href="tel:${esc(h.alternate_phone)}">${esc(h.alternate_phone)}</a>` : ''}</p>
        <p><strong>Location:</strong> ${esc(h.state_location)}${h.city ? ` • ${esc(h.city)}` : ''}</p>
        <p><strong>Languages:</strong> ${esc(h.languages)}</p>
        <p><strong>Support Type:</strong> ${esc(h.support_type)}</p>
        <p><strong>Operating Hours:</strong> ${esc(h.operating_hours)}</p>
        <p><strong>Official Source:</strong> <a href="${esc(h.official_source_url)}" target="_blank" rel="noopener">${esc(h.official_source_url)}</a></p>
        <p><strong>Last Verified:</strong> ${h.last_verified_date ? String(h.last_verified_date).slice(0, 10) : 'Pending verification'}</p>
        <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;">
        <h3>TrustTrack Audit History</h3>
        ${
          logs.length
            ? `<ul style="padding-left:18px;display:grid;gap:8px;">${logs
                .map(
                  (l) => `<li><strong>${String(l.verified_on).slice(0, 10)}</strong> (${esc(l.new_status)}) — ${esc(l.verification_notes)}<br><small>Checked: ${esc(l.source_checked)}</small></li>`
                )
                .join('')}</ul>`
            : '<p>No verification logs recorded yet.</p>'
        }
      `;
    } catch {
      body.innerHTML = '<p>Unable to load helpline verification logs.</p>';
    }
  }

  async function fetchAndRender(extraParams = {}) {
    const grid = document.getElementById('helplines-directory-grid');
    const q = document.getElementById('dir-q').value.trim();
    const status = extraParams.status ?? document.getElementById('dir-status').value;
    const state = extraParams.state ?? document.getElementById('sf-state').value;
    const language = extraParams.language ?? document.getElementById('sf-lang').value;
    const category = extraParams.category ?? document.getElementById('sf-cat').value;

    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (status && status !== 'all') params.set('status', status);
    if (state && state !== 'all') params.set('state', state);
    if (language && language !== 'all') params.set('language', language);
    if (category && category !== 'all') params.set('category', category);

    try {
      const res = await window.ElevateAPI.get(`/api/helplines?${params.toString()}`);
      const list = res.helplines || [];
      if (!list.length) {
        grid.innerHTML = '<div class="notice-box" style="grid-column:1/-1;">No matching helplines found for your filter combination. You can always reach 24/7 national support via <strong>Tele-MANAS (14416)</strong>.</div>';
        return;
      }

      grid.innerHTML = list
        .map(
          (h) => `
          <article class="card">
            <div class="card-body">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="badge ${statusClass(h.verification_status)}">${esc(h.verification_status.toUpperCase())}</span>
                ${h.is_toll_free ? '<span class="badge badge-info">Toll-Free</span>' : ''}
              </div>
              <h3>${esc(h.organization_name)}</h3>
              <p style="font-size:1.25rem;font-weight:800;color:var(--forest);">${esc(h.phone_number)}${h.alternate_phone ? ` <small style="font-weight:600;">/ ${esc(h.alternate_phone)}</small>` : ''}</p>
              <p><strong>Location:</strong> ${esc(h.state_location)}${h.city ? ` (${esc(h.city)})` : ''}</p>
              <p><strong>Support Type:</strong> ${esc(h.support_type)}</p>
              <p><strong>Languages:</strong> ${esc(h.languages)}</p>
              <p><strong>Hours:</strong> ${esc(h.operating_hours)}</p>
              <p style="font-size:0.84rem;color:var(--ink-muted);">
                Last Verified: ${h.last_verified_date ? String(h.last_verified_date).slice(0, 10) : 'Pending'} •
                <a href="${esc(h.official_source_url)}" target="_blank" rel="noopener">Official Source</a>
              </p>
              <div class="card-footer">
                ${h.is_sample ? '<span class="badge badge-pending">Demo Record</span>' : `<a href="tel:${esc(h.phone_number)}" class="btn btn-primary btn-sm" data-i18n="btn.callNow">Call Now</a>`}
                <button type="button" class="btn btn-soft btn-sm view-btn" data-id="${h.id}" data-i18n="btn.viewDetails">View Details</button>
                <a href="${esc(h.official_website || h.official_source_url)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" data-i18n="btn.officialSite">Official Website</a>
              </div>
            </div>
          </article>
        `
        )
        .join('');

      grid.querySelectorAll('.view-btn').forEach((btn) => {
        btn.addEventListener('click', () => openDetails(btn.dataset.id));
      });
    } catch {
      grid.innerHTML = '<p>Unable to load helpline directory. Please ensure backend and MySQL are running.</p>';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    fetchAndRender();

    document.getElementById('smart-finder-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const st = document.getElementById('sf-state').value;
      const lang = document.getElementById('sf-lang').value;
      const cat = document.getElementById('sf-cat').value;
      const rec = document.getElementById('sf-recommendation');
      rec.hidden = false;
      rec.innerHTML = `<strong>Smart Support Guidance:</strong> Showing verified helplines matching <strong>${esc(st === 'all' ? 'All India' : st)}</strong> • Language: <strong>${esc(lang === 'all' ? 'Any' : lang)}</strong>. You can also explore <a href="/pages/experts.html">Talk to an Expert</a> for District Mental Health Programme (DMHP) clinics.`;
      document.getElementById('dir-status').value = 'verified';
      fetchAndRender({ status: 'verified', state: st, language: lang, category: cat });
    });

    document.getElementById('dir-filter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      fetchAndRender();
    });

    document.getElementById('dir-reset-btn').addEventListener('click', () => {
      document.getElementById('dir-q').value = '';
      document.getElementById('dir-status').value = 'verified';
      document.getElementById('sf-state').value = 'all';
      document.getElementById('sf-lang').value = 'all';
      document.getElementById('sf-cat').value = 'all';
      document.getElementById('sf-recommendation').hidden = true;
      fetchAndRender();
    });

    const modal = document.getElementById('helpline-modal');
    document.getElementById('helpline-modal-close').addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  });
})();
