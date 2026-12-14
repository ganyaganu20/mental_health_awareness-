(function initAdminDashboard() {
  const TOKEN_KEY = 'elevate_admin_token';
  let videoConfigId = null;

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showFeedback(msg, isError = false) {
    const el = document.getElementById('admin-feedback');
    el.hidden = false;
    el.className = `notice-box ${isError ? 'warning' : ''}`;
    el.textContent = msg;
    setTimeout(() => {
      el.hidden = true;
    }, 5500);
  }

  async function checkAuth() {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      showLogin();
      return;
    }
    try {
      await window.ElevateAPI.get('/api/auth/me');
      showDashboard();
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      showLogin();
    }
  }

  function showLogin() {
    document.getElementById('admin-login-view').hidden = false;
    document.getElementById('admin-dashboard-view').hidden = true;
    document.getElementById('admin-logout-btn').hidden = true;
  }

  async function showDashboard() {
    document.getElementById('admin-login-view').hidden = true;
    document.getElementById('admin-dashboard-view').hidden = false;
    document.getElementById('admin-logout-btn').hidden = false;
    await Promise.all([loadStats(), loadHelplines(false), loadNews(), loadArticles(), loadWellness(), loadActivities(), loadFaqs(), loadTranslations()]);
  }

  async function loadStats() {
    try {
      const res = await window.ElevateAPI.get('/api/admin/stats');
      const s = res.stats;
      document.getElementById('admin-stats-grid').innerHTML = `
        <div class="card" style="padding:18px;"><strong>Verified Helplines</strong><div style="font-size:2rem;font-weight:800;color:var(--success);">${s.verified_count || 0}</div><small>Total: ${s.total_helplines || 0}</small></div>
        <div class="card" style="padding:18px;"><strong>Due Re-verification</strong><div style="font-size:2rem;font-weight:800;color:var(--warning);">${s.due_reverify_count || 0}</div><small>Pending: ${s.pending_count || 0}</small></div>
        <div class="card" style="padding:18px;"><strong>MindWatch &amp; Articles</strong><div style="font-size:2rem;font-weight:800;color:var(--blue-accent);">${(s.news_count || 0) + (s.article_count || 0)}</div><small>News: ${s.news_count} • Articles: ${s.article_count}</small></div>
        <div class="card" style="padding:18px;"><strong>TrustTrack Audit Logs</strong><div style="font-size:2rem;font-weight:800;color:var(--lavender-accent);">${s.verification_log_count || 0}</div><small>Translations: ${s.translation_count}</small></div>
      `;
    } catch {}
  }

  async function loadHelplines(reverifyOnly) {
    const wrap = document.getElementById('admin-helplines-table');
    try {
      const url = reverifyOnly ? '/api/helplines/trusttrack/reverification' : '/api/helplines?includeSample=true';
      const res = await window.ElevateAPI.get(url);
      const list = res.helplines || [];
      wrap.innerHTML = `
        <table>
          <thead><tr><th>Organization</th><th>Phone</th><th>Status</th><th>Last Verified</th><th>Actions</th></tr></thead>
          <tbody>
            ${list
              .map(
                (h) => `
              <tr>
                <td><strong>${esc(h.organization_name)}</strong><br><small>${esc(h.state_location)} • ${esc(h.languages)}</small></td>
                <td>${esc(h.phone_number)}</td>
                <td><span class="badge ${h.verification_status === 'verified' ? 'badge-verified' : h.verification_status === 'outdated' ? 'badge-outdated' : 'badge-pending'}">${esc(h.verification_status)}</span></td>
                <td>${h.last_verified_date ? String(h.last_verified_date).slice(0, 10) : 'Never'}</td>
                <td>
                  <div class="btn-group">
                    <button type="button" class="btn btn-primary btn-sm verify-pick-btn" data-id="${h.id}">Verify</button>
                    <button type="button" class="btn btn-soft btn-sm edit-hl-btn" data-id="${h.id}">Edit</button>
                    <button type="button" class="btn btn-danger btn-sm del-hl-btn" data-id="${h.id}">Delete</button>
                  </div>
                </td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      `;

      wrap.querySelectorAll('.verify-pick-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const h = list.find((x) => String(x.id) === btn.dataset.id);
          if (!h) return;
          document.getElementById('vf-id').value = h.id;
          document.getElementById('vf-org').value = h.organization_name;
          document.getElementById('vf-source').value = h.official_source_url || '';
          document.getElementById('vf-date').value = new Date().toISOString().slice(0, 10);
          document.getElementById('vf-status').value = h.verification_status === 'outdated' ? 'outdated' : 'verified';
          document.getElementById('verify-form').scrollIntoView({ behavior: 'smooth' });
        });
      });

      wrap.querySelectorAll('.edit-hl-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const h = list.find((x) => String(x.id) === btn.dataset.id);
          if (!h) return;
          document.getElementById('hl-id').value = h.id;
          document.getElementById('hl-org').value = h.organization_name;
          document.getElementById('hl-phone').value = h.phone_number;
          document.getElementById('hl-alt').value = h.alternate_phone || '';
          document.getElementById('hl-state').value = h.state_location;
          document.getElementById('hl-city').value = h.city || '';
          document.getElementById('hl-langs').value = h.languages;
          document.getElementById('hl-support').value = h.support_type;
          document.getElementById('hl-hours').value = h.operating_hours;
          document.getElementById('hl-source').value = h.official_source_url;
          document.getElementById('hl-desc').value = h.description || '';
          document.getElementById('hl-status').value = h.verification_status;
          document.getElementById('hl-tollfree').checked = Boolean(h.is_toll_free);
          document.getElementById('hl-form-title').textContent = `Editing Helpline #${h.id}`;
        });
      });

      wrap.querySelectorAll('.del-hl-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
          if (!confirm('Delete this helpline record?')) return;
          await window.ElevateAPI.del(`/api/helplines/${btn.dataset.id}`);
          showFeedback('Helpline deleted.');
          loadHelplines(reverifyOnly);
          loadStats();
        });
      });
    } catch {
      wrap.innerHTML = '<p>Unable to load helplines.</p>';
    }
  }

  async function loadNews() {
    const res = await window.ElevateAPI.get('/api/news');
    const list = res.news || [];
    const wrap = document.getElementById('admin-news-table');
    wrap.innerHTML = `<table><thead><tr><th>Headline</th><th>Topic</th><th>Date</th><th>Source</th><th>Action</th></tr></thead><tbody>${list
      .map(
        (n) => `<tr><td>${esc(n.headline)}</td><td>${esc(n.topic_tag)}</td><td>${String(n.publication_date).slice(0, 10)}</td><td><a href="${esc(n.source_url)}" target="_blank" rel="noopener">${esc(n.source_name)}</a></td><td><button type="button" class="btn btn-danger btn-sm del-nw" data-id="${n.id}">Delete</button></td></tr>`
      )
      .join('')}</tbody></table>`;
    wrap.querySelectorAll('.del-nw').forEach((b) =>
      b.addEventListener('click', async () => {
        await window.ElevateAPI.del(`/api/news/${b.dataset.id}`);
        showFeedback('News item deleted.');
        loadNews();
        loadStats();
      })
    );
  }

  async function loadArticles() {
    const res = await window.ElevateAPI.get('/api/articles?includeUnpublished=true');
    const list = res.articles || [];
    const wrap = document.getElementById('admin-articles-table');
    wrap.innerHTML = `<table><thead><tr><th>Title</th><th>Section</th><th>Slug</th><th>Action</th></tr></thead><tbody>${list
      .map(
        (a) => `<tr><td>${esc(a.title)}</td><td>${esc(a.section_type)}</td><td><code>${esc(a.slug)}</code></td><td><button type="button" class="btn btn-danger btn-sm del-ar" data-id="${a.id}">Delete</button></td></tr>`
      )
      .join('')}</tbody></table>`;
    wrap.querySelectorAll('.del-ar').forEach((b) =>
      b.addEventListener('click', async () => {
        if (!confirm('Delete this article?')) return;
        await window.ElevateAPI.del(`/api/articles/${b.dataset.id}`);
        showFeedback('Article deleted.');
        loadArticles();
        loadStats();
      })
    );
  }

  async function loadWellness() {
    const res = await window.ElevateAPI.get('/api/wellness?includeInactive=true');
    const list = res.resources || [];
    const vCfg = list.find((r) => r.resource_type === 'video_config');
    if (vCfg) {
      videoConfigId = vCfg.id;
      document.getElementById('intro-video-url').value = vCfg.file_url || '';
    }
    const wrap = document.getElementById('admin-wellness-table');
    wrap.innerHTML = `<table><thead><tr><th>Type</th><th>Title</th><th>Content</th><th>Action</th></tr></thead><tbody>${list
      .map(
        (w) => `<tr><td>${esc(w.resource_type)}</td><td>${esc(w.title)}</td><td>${esc(w.content)}</td><td><button type="button" class="btn btn-danger btn-sm del-wr" data-id="${w.id}">Delete</button></td></tr>`
      )
      .join('')}</tbody></table>`;
    wrap.querySelectorAll('.del-wr').forEach((b) =>
      b.addEventListener('click', async () => {
        await window.ElevateAPI.del(`/api/wellness/${b.dataset.id}`);
        showFeedback('Wellness resource deleted.');
        loadWellness();
      })
    );
  }

  async function loadActivities() {
    const res = await window.ElevateAPI.get('/api/activities?includeUnpublished=true');
    const list = res.activities || [];
    const wrap = document.getElementById('admin-activities-table');
    wrap.innerHTML = `<table><thead><tr><th>Title</th><th>Type</th><th>Location</th><th>Action</th></tr></thead><tbody>${list
      .map(
        (a) => `<tr><td>${esc(a.title)}</td><td>${esc(a.activity_type)}</td><td>${esc(a.location || '')}</td><td><button type="button" class="btn btn-danger btn-sm del-ac" data-id="${a.id}">Delete</button></td></tr>`
      )
      .join('')}</tbody></table>`;
    wrap.querySelectorAll('.del-ac').forEach((b) =>
      b.addEventListener('click', async () => {
        await window.ElevateAPI.del(`/api/activities/${b.dataset.id}`);
        showFeedback('Activity deleted.');
        loadActivities();
        loadStats();
      })
    );
  }

  async function loadFaqs() {
    const res = await window.ElevateAPI.get('/api/faqs');
    const list = res.faqs || [];
    const wrap = document.getElementById('admin-faqs-table');
    wrap.innerHTML = `<table><thead><tr><th>Topic</th><th>Question</th><th>Answer</th><th>Action</th></tr></thead><tbody>${list
      .map(
        (f) => `<tr><td><code>${esc(f.topic_slug)}</code></td><td>${esc(f.question)}</td><td>${esc(f.answer)}</td><td><button type="button" class="btn btn-danger btn-sm del-fq" data-id="${f.id}">Delete</button></td></tr>`
      )
      .join('')}</tbody></table>`;
    wrap.querySelectorAll('.del-fq').forEach((b) =>
      b.addEventListener('click', async () => {
        await window.ElevateAPI.del(`/api/faqs/${b.dataset.id}`);
        showFeedback('FAQ deleted.');
        loadFaqs();
        loadStats();
      })
    );
  }

  async function loadTranslations() {
    const res = await window.ElevateAPI.get('/api/translations/all');
    const list = res.translations || [];
    const wrap = document.getElementById('admin-translations-table');
    wrap.innerHTML = `<table><thead><tr><th>Key</th><th>Lang</th><th>Translated Text</th><th>Action</th></tr></thead><tbody>${list
      .map(
        (t) => `<tr><td><code>${esc(t.translation_key)}</code></td><td>${esc(t.lang_code)}</td><td>${esc(t.translated_text)}</td><td><button type="button" class="btn btn-danger btn-sm del-tr" data-id="${t.id}">Delete</button></td></tr>`
      )
      .join('')}</tbody></table>`;
    wrap.querySelectorAll('.del-tr').forEach((b) =>
      b.addEventListener('click', async () => {
        await window.ElevateAPI.del(`/api/translations/${b.dataset.id}`);
        showFeedback('Translation deleted.');
        loadTranslations();
      })
    );
  }

  document.addEventListener('DOMContentLoaded', () => {
    checkAuth();

    document.getElementById('admin-login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('login-error');
      errEl.hidden = true;
      try {
        const res = await window.ElevateAPI.post('/api/auth/login', {
          username: document.getElementById('login-username').value.trim(),
          password: document.getElementById('login-password').value
        });
        localStorage.setItem(TOKEN_KEY, res.token);
        showDashboard();
      } catch (err) {
        errEl.hidden = false;
        errEl.textContent = err.message || 'Sign in failed.';
      }
    });

    document.getElementById('admin-logout-btn').addEventListener('click', () => {
      localStorage.removeItem(TOKEN_KEY);
      showLogin();
    });

    document.querySelectorAll('#admin-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#admin-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.admin-panel').forEach((p) => (p.hidden = true));
        document.getElementById(`tab-${btn.dataset.tab}`).hidden = false;
      });
    });

    document.getElementById('filter-all-hl').addEventListener('click', () => loadHelplines(false));
    document.getElementById('filter-reverify-hl').addEventListener('click', () => loadHelplines(true));

    document.getElementById('hl-reset-form').addEventListener('click', () => {
      document.getElementById('helpline-form').reset();
      document.getElementById('hl-id').value = '';
      document.getElementById('hl-form-title').textContent = 'Add / Edit Helpline';
    });

    document.getElementById('helpline-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const id = document.getElementById('hl-id').value;
        const payload = {
          organization_name: document.getElementById('hl-org').value.trim(),
          phone_number: document.getElementById('hl-phone').value.trim(),
          alternate_phone: document.getElementById('hl-alt').value.trim() || null,
          state_location: document.getElementById('hl-state').value.trim(),
          city: document.getElementById('hl-city').value.trim() || null,
          languages: document.getElementById('hl-langs').value.trim(),
          support_type: document.getElementById('hl-support').value.trim(),
          operating_hours: document.getElementById('hl-hours').value.trim(),
          official_source_url: document.getElementById('hl-source').value.trim(),
          description: document.getElementById('hl-desc').value.trim(),
          verification_status: document.getElementById('hl-status').value,
          is_toll_free: document.getElementById('hl-tollfree').checked
        };
        if (id) {
          await window.ElevateAPI.put(`/api/helplines/${id}`, payload);
          showFeedback('Helpline updated.');
        } else {
          await window.ElevateAPI.post('/api/helplines', payload);
          showFeedback('New helpline added and logged in TrustTrack.');
        }
        document.getElementById('helpline-form').reset();
        document.getElementById('hl-id').value = '';
        loadHelplines(false);
        loadStats();
      } catch (err) {
        showFeedback(err.message, true);
      }
    });

    document.getElementById('verify-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = document.getElementById('vf-id').value;
      if (!id) {
        showFeedback('Please click "Verify" on a helpline row first.', true);
        return;
      }
      try {
        await window.ElevateAPI.post(`/api/helplines/${id}/verify`, {
          verification_status: document.getElementById('vf-status').value,
          verified_on: document.getElementById('vf-date').value,
          next_reverify_date: document.getElementById('vf-next').value || null,
          official_source_url: document.getElementById('vf-source').value.trim(),
          verification_notes: document.getElementById('vf-notes').value.trim()
        });
        showFeedback('TrustTrack verification recorded and audit log updated.');
        document.getElementById('verify-form').reset();
        loadHelplines(false);
        loadStats();
      } catch (err) {
        showFeedback(err.message, true);
      }
    });

    document.getElementById('news-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await window.ElevateAPI.post('/api/news', {
          headline: document.getElementById('nw-headline').value.trim(),
          topic_tag: document.getElementById('nw-tag').value,
          summary: document.getElementById('nw-summary').value.trim(),
          publication_date: document.getElementById('nw-date').value,
          source_name: document.getElementById('nw-source').value.trim(),
          source_url: document.getElementById('nw-url').value.trim()
        });
        e.target.reset();
        showFeedback('MindWatch news item published.');
        loadNews();
        loadStats();
      } catch (err) {
        showFeedback(err.message, true);
      }
    });

    document.getElementById('article-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await window.ElevateAPI.post('/api/articles', {
          slug: document.getElementById('ar-slug').value.trim(),
          title: document.getElementById('ar-title').value.trim(),
          section_type: document.getElementById('ar-type').value,
          summary: document.getElementById('ar-summary').value.trim(),
          image_url: '/assets/images/community_workshop.svg',
          content_json: {
            simple_explanation: document.getElementById('ar-explain').value.trim(),
            self_care: ['Take brief restorative breaks and connect with supportive people.'],
            when_to_seek_help: 'Reach out to a qualified professional or Tele-MANAS (14416) whenever support is needed.'
          }
        });
        e.target.reset();
        showFeedback('Article created.');
        loadArticles();
        loadStats();
      } catch (err) {
        showFeedback(err.message, true);
      }
    });

    document.getElementById('media-upload-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const file = document.getElementById('media-file').files[0];
      if (!file) return;
      try {
        const fd = new FormData();
        fd.append('file', file);
        const res = await window.ElevateAPI.post('/api/admin/upload', fd);
        const box = document.getElementById('media-upload-result');
        box.hidden = false;
        box.textContent = `Uploaded! File URL: ${res.fileUrl}`;
        if (file.type.startsWith('video/')) {
          document.getElementById('intro-video-url').value = res.fileUrl;
        }
      } catch (err) {
        showFeedback(err.message, true);
      }
    });

    document.getElementById('save-intro-video-btn').addEventListener('click', async () => {
      const url = document.getElementById('intro-video-url').value.trim();
      try {
        if (videoConfigId) {
          await window.ElevateAPI.put(`/api/wellness/${videoConfigId}`, {
            file_url: url,
            extra_json: { videoUrl: url, durationSeconds: 60 }
          });
        } else {
          await window.ElevateAPI.post('/api/wellness', {
            resource_type: 'video_config',
            title: 'ELEVATE 1-Minute Introduction Video',
            content: 'Homepage intro video',
            file_url: url,
            extra_json: { videoUrl: url, durationSeconds: 60 }
          });
        }
        showFeedback('Homepage 1-minute intro video setting saved.');
        loadWellness();
      } catch (err) {
        showFeedback(err.message, true);
      }
    });

    document.getElementById('wellness-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await window.ElevateAPI.post('/api/wellness', {
          resource_type: document.getElementById('wr-type').value,
          title: document.getElementById('wr-title').value.trim(),
          content: document.getElementById('wr-content').value.trim()
        });
        e.target.reset();
        showFeedback('Wellness resource added.');
        loadWellness();
      } catch (err) {
        showFeedback(err.message, true);
      }
    });

    document.getElementById('activity-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await window.ElevateAPI.post('/api/activities', {
          title: document.getElementById('ac-title').value.trim(),
          activity_type: document.getElementById('ac-type').value,
          event_date: document.getElementById('ac-date').value || null,
          location: document.getElementById('ac-loc').value.trim(),
          summary: document.getElementById('ac-summary').value.trim()
        });
        e.target.reset();
        showFeedback('Community activity published.');
        loadActivities();
        loadStats();
      } catch (err) {
        showFeedback(err.message, true);
      }
    });

    document.getElementById('faq-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await window.ElevateAPI.post('/api/faqs', {
          topic_slug: document.getElementById('fq-topic').value.trim(),
          question: document.getElementById('fq-question').value.trim(),
          answer: document.getElementById('fq-answer').value.trim()
        });
        e.target.reset();
        showFeedback('FAQ added.');
        loadFaqs();
        loadStats();
      } catch (err) {
        showFeedback(err.message, true);
      }
    });

    document.getElementById('translation-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await window.ElevateAPI.post('/api/translations', {
          translation_key: document.getElementById('tr-key').value.trim(),
          lang_code: document.getElementById('tr-lang').value,
          context_group: document.getElementById('tr-group').value.trim() || 'ui',
          translated_text: document.getElementById('tr-text').value.trim()
        });
        e.target.reset();
        showFeedback('Translation saved to MySQL.');
        loadTranslations();
        loadStats();
      } catch (err) {
        showFeedback(err.message, true);
      }
    });
  });
})();
