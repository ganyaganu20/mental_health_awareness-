(function initCommunityPage() {
  let allActivities = [];

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function render(type) {
    const grid = document.getElementById('community-grid');
    const list = type === 'all' ? allActivities : allActivities.filter((a) => a.activity_type === type);
    if (!list.length) {
      grid.innerHTML = '<div class="notice-box" style="grid-column:1/-1;">No activities listed under this category yet.</div>';
      return;
    }

    grid.innerHTML = list
      .map(
        (a) => `
        <article class="card">
          <img src="${escapeUrl(a.image_url)}" alt="${esc(a.image_alt || a.title)}" class="card-img" loading="lazy">
          <div class="card-body">
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span class="badge badge-lavender">${esc(a.activity_type.replace(/_/g, ' '))}</span>
              ${a.is_sample ? '<span class="badge badge-pending">Sample Template</span>' : '<span class="badge badge-verified">Community Event</span>'}
            </div>
            <h3>${esc(a.title)}</h3>
            <p>${esc(a.summary)}</p>
            ${a.details ? `<p style="font-size:0.88rem;color:var(--ink-muted);">${esc(a.details)}</p>` : ''}
            <div class="card-footer" style="font-size:0.86rem;color:var(--ink-muted);">
              <span>${esc(a.location || 'Gubbi, Karnataka')}</span>
              ${a.event_date ? `<span>• ${String(a.event_date).slice(0, 10)}</span>` : ''}
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  function escapeUrl(u) {
    return esc(u || '/assets/images/community_workshop.svg');
  }

  document.addEventListener('DOMContentLoaded', async () => {
    try {
      const res = await window.ElevateAPI.get('/api/activities');
      allActivities = res.activities || [];
      render('all');
    } catch {
      document.getElementById('community-grid').innerHTML = '<p>Unable to load community activities.</p>';
    }

    document.querySelectorAll('#community-filter-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#community-filter-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.type);
      });
    });
  });
})();
