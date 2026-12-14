(function initEveryonePage() {
  let groups = [];

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function ul(items) {
    if (!Array.isArray(items) || !items.length) return '';
    return `<ul style="margin:6px 0 0;padding-left:18px;display:grid;gap:5px;">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  }

  function renderGroups(list) {
    const container = document.getElementById('everyone-sections-list');
    if (!list.length) {
      container.innerHTML = '<div class="notice-box">No matching community groups found.</div>';
      return;
    }

    container.innerHTML = list
      .map((g) => {
        const c = g.content_json || {};
        return `
          <article class="card fade-in" id="group-${esc(g.slug)}" style="padding:24px;">
            <div class="grid-2" style="align-items:center;margin-bottom:18px;">
              <div>
                <span class="badge badge-verified">Community Guide</span>
                <h2 style="margin-top:8px;">${esc(g.title)}</h2>
                <p class="lead">${esc(g.summary)}</p>
              </div>
              <div>
                <img src="${esc(g.image_url)}" alt="${esc(g.image_alt || g.title)}" style="border-radius:16px;width:100%;max-height:260px;object-fit:cover;" loading="lazy">
              </div>
            </div>

            <div class="grid-2" style="gap:16px;">
              <div class="notice-box privacy">
                <h3>Everyday Challenges</h3>
                ${ul(c.everyday_challenges)}
              </div>
              <div class="notice-box">
                <h3>Practical Self-Care Suggestions</h3>
                ${ul(c.self_care)}
              </div>
              <div class="card" style="padding:16px;background:var(--lavender);">
                <h3>How Family &amp; Friends Can Support</h3>
                ${ul(c.family_friend_support)}
              </div>
              <div class="card" style="padding:16px;background:var(--soft-pink);">
                <h3>When to Seek Professional Support</h3>
                <p style="margin:6px 0 0;">${esc(c.when_to_seek_help)}</p>
              </div>
            </div>

            <p style="margin:14px 0 0;font-size:0.9rem;color:var(--ink-muted);"><em>Note: ${esc(c.note || '')}</em></p>
          </article>
        `;
      })
      .join('');
  }

  document.addEventListener('DOMContentLoaded', async () => {
    try {
      const res = await window.ElevateAPI.get('/api/articles?section_type=everyone');
      groups = res.articles || [];
      renderGroups(groups);

      const jump = document.getElementById('everyone-jump');
      jump.innerHTML = '<option value="">Select a group (14)...</option>' +
        groups.map((g) => `<option value="group-${esc(g.slug)}">${esc(g.title)}</option>`).join('');

      jump.addEventListener('change', (e) => {
        if (!e.target.value) return;
        const target = document.getElementById(e.target.value);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      document.getElementById('everyone-search').addEventListener('input', (e) => {
        const term = e.target.value.trim().toLowerCase();
        const filtered = !term
          ? groups
          : groups.filter((g) => g.title.toLowerCase().includes(term) || g.summary.toLowerCase().includes(term));
        renderGroups(filtered);
      });

      const requested = new URLSearchParams(window.location.search).get('group');
      if (requested) {
        const el = document.getElementById(`group-${requested}`);
        if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 150);
      }
    } catch {
      document.getElementById('everyone-sections-list').innerHTML = '<p>Unable to load community guides right now.</p>';
    }
  });
})();
