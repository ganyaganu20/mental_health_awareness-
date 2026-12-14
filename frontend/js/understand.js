(function initUnderstandPage() {
  let articles = [];
  let activeSlug = new URLSearchParams(window.location.search).get('topic') || 'stress';

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderList(items) {
    if (!Array.isArray(items) || !items.length) return '';
    return `<ul style="margin:8px 0 0;padding-left:20px;display:grid;gap:6px;">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
  }

  async function selectTopic(slug) {
    activeSlug = slug;
    const url = new URL(window.location.href);
    url.searchParams.set('topic', slug);
    window.history.replaceState({}, '', url);

    document.querySelectorAll('#understand-topic-tabs .tab-btn').forEach((btn) => {
      const isAct = btn.dataset.slug === slug;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });

    const panel = document.getElementById('understand-detail-panel');
    panel.innerHTML = '<p>Loading detailed guide...</p>';

    try {
      const res = await window.ElevateAPI.get(`/api/articles/${encodeURIComponent(slug)}`);
      const a = res.article;
      const c = a.content_json || {};
      const refs = a.references_json || [];
      const faqs = res.faqs || [];

      panel.innerHTML = `
        <div class="grid-2" style="align-items:center;margin-bottom:24px;">
          <div>
            <span class="badge badge-info">Topic Deep Dive</span>
            <h2 style="margin-top:10px;">${esc(a.title)}</h2>
            <p class="lead">${esc(a.summary)}</p>
          </div>
          <div>
            <img src="${esc(a.image_url)}" alt="${esc(a.image_alt || a.title)}" style="border-radius:16px;width:100%;max-height:280px;object-fit:cover;">
          </div>
        </div>

        <div class="grid-2" style="gap:20px;">
          <section class="notice-box">
            <h3>1. Simple Explanation</h3>
            <p>${esc(c.simple_explanation)}</p>
          </section>
          <section class="notice-box privacy">
            <h3>2. Common Signs</h3>
            ${renderList(c.common_signs)}
          </section>
          <section class="card" style="padding:18px;">
            <h3>3. Possible Contributing Factors</h3>
            ${renderList(c.contributing_factors)}
          </section>
          <section class="card" style="padding:18px;">
            <h3>4. Effects on Everyday Life</h3>
            <p>${esc(c.everyday_effects)}</p>
          </section>
          <section class="card" style="padding:18px;background:var(--sage-soft);">
            <h3>5. Practical Self-Care Suggestions</h3>
            ${renderList(c.self_care)}
          </section>
          <section class="card" style="padding:18px;background:var(--lavender);">
            <h3>6. How to Support Someone</h3>
            ${renderList(c.support_someone)}
          </section>
        </div>

        <section class="notice-box warning" style="margin-top:22px;">
          <h3>7. When to Seek Professional Help</h3>
          <p style="margin:6px 0 0;">${esc(c.when_to_seek_help)}</p>
          <div class="btn-group" style="margin-top:12px;">
            <a href="/pages/find-help.html" class="btn btn-primary btn-sm">Find Verified Helplines</a>
            <a href="/pages/experts.html" class="btn btn-secondary btn-sm">Talk to an Expert Guide</a>
            <a href="/pages/wellness.html" class="btn btn-soft btn-sm">Try Wellness Corner Tools</a>
          </div>
        </section>

        <section style="margin-top:26px;">
          <h3>8. Frequently Asked Questions</h3>
          ${
            faqs.length
              ? faqs
                  .map(
                    (f) => `
                  <details class="card" style="padding:14px 18px;margin-bottom:10px;">
                    <summary style="font-weight:700;cursor:pointer;">${esc(f.question)}</summary>
                    <p style="margin:10px 0 0;color:var(--ink-muted);">${esc(f.answer)}</p>
                  </details>
                `
                  )
                  .join('')
              : '<p style="color:var(--ink-muted);">See our <a href="/pages/awareness.html">Awareness &amp; Learning page</a> for general mental health FAQs.</p>'
          }
        </section>

        <section style="margin-top:22px;">
          <h3>9. Trusted References</h3>
          <ul style="padding-left:20px;">
            ${refs.map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}</a></li>`).join('')}
          </ul>
        </section>
      `;
    } catch {
      panel.innerHTML = '<p>Could not load this topic. Please ensure the backend server and MySQL database are running.</p>';
    }
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const tabsEl = document.getElementById('understand-topic-tabs');
    try {
      const res = await window.ElevateAPI.get('/api/articles?section_type=understand');
      articles = res.articles || [];
      if (!articles.some((a) => a.slug === activeSlug) && articles.length) {
        activeSlug = articles[0].slug;
      }
      tabsEl.innerHTML = articles
        .map(
          (a) => `<button type="button" role="tab" class="tab-btn ${a.slug === activeSlug ? 'active' : ''}" data-slug="${esc(a.slug)}">${esc(a.title)}</button>`
        )
        .join('');

      tabsEl.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => selectTopic(btn.dataset.slug));
      });

      await selectTopic(activeSlug);
    } catch {
      document.getElementById('understand-detail-panel').innerHTML = '<p>Unable to connect to the ELEVATE API.</p>';
    }
  });
})();
