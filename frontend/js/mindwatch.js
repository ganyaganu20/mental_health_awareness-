(function initMindWatchPage() {
  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  async function loadNews() {
    const grid = document.getElementById('mindwatch-grid');
    const q = document.getElementById('mw-search').value.trim();
    const tag = document.getElementById('mw-tag').value;
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (tag !== 'all') params.set('tag', tag);

    try {
      const res = await window.ElevateAPI.get(`/api/news?${params.toString()}`);
      const list = res.news || [];
      if (!list.length) {
        grid.innerHTML = '<div class="notice-box" style="grid-column:1/-1;">No MindWatch updates matched your search.</div>';
        return;
      }
      grid.innerHTML = list
        .map(
          (n) => `
          <article class="card">
            <img src="${esc(n.image_url || '/assets/images/community_workshop.svg')}" alt="${esc(n.image_alt || n.headline)}" class="card-img" loading="lazy">
            <div class="card-body">
              <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <span class="badge badge-info">${esc(n.topic_tag)}</span>
                <small style="color:var(--ink-muted);">${String(n.publication_date).slice(0, 10)}</small>
              </div>
              <h3>${esc(n.headline)}</h3>
              <p>${esc(n.summary)}</p>
              <div class="card-footer">
                <a href="${esc(n.source_url)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Original Source: ${esc(n.source_name)}</a>
              </div>
            </div>
          </article>
        `
        )
        .join('');
    } catch {
      grid.innerHTML = '<p>Unable to load MindWatch news right now.</p>';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    loadNews();
    document.getElementById('mw-filter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      loadNews();
    });
  });
})();
