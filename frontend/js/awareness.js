(function initAwarenessPage() {
  const quizQuestions = [
    {
      q: 'What is India’s 24/7 toll-free National Tele Mental Health Helpline launched by MoHFW with NIMHANS?',
      options: ['14416 (or 1800-891-4416)', '99999', '10001'],
      answer: 0,
      explain: 'Tele-MANAS can be reached 24/7 toll-free at 14416 or 1800-891-4416 in English and 20 regional Indian languages.'
    },
    {
      q: 'Which statement about mental health is accurate?',
      options: [
        'Only people facing severe crisis have mental health.',
        'Every person has mental health, just like physical health.',
        'Talking calmly about stress always makes it worse.'
      ],
      answer: 1,
      explain: 'Mental health belongs to every person across all ages and professions; early, compassionate conversation reduces isolation.'
    },
    {
      q: 'Can self-care exercises like breathing or journaling cure clinical depression on their own?',
      options: [
        'Yes, breathing alone replaces doctors.',
        'No — self-care supports everyday calm, while clinical conditions need qualified professional care.'
      ],
      answer: 1,
      explain: 'Self-care tools are helpful daily habits, but persistent depression or anxiety warrants evaluation by a qualified healthcare professional.'
    },
    {
      q: 'What does the 5-4-3-2-1 grounding technique help with?',
      options: [
        'Bringing attention gently back to the present moment using the 5 senses.',
        'Diagnosing mental health disorders.'
      ],
      answer: 0,
      explain: '5-4-3-2-1 grounding helps calm racing thoughts by noticing 5 sights, 4 textures, 3 sounds, 2 scents, and 1 taste.'
    },
    {
      q: 'What is the best first response when a friend shares they are feeling overwhelmed?',
      options: [
        'Tell them others have bigger problems and to stop overthinking.',
        'Listen patiently without judgement and ask how you can support them.'
      ],
      answer: 1,
      explain: 'Warm, non-judgemental listening helps loved ones feel safe and open to reaching out for help.'
    },
    {
      q: 'Where are Personal Journal entries stored on ELEVATE?',
      options: [
        'Uploaded to a public cloud profile.',
        'Stored strictly on your own device in browser localStorage and never uploaded.'
      ],
      answer: 1,
      explain: 'ELEVATE keeps personal journal reflections strictly on your own device for complete privacy.'
    }
  ];

  let glossaryItems = [];
  let quizIndex = 0;
  let correctCount = 0;

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  async function loadMyths() {
    const grid = document.getElementById('awareness-myths-grid');
    try {
      const res = await window.ElevateAPI.get('/api/wellness?type=myth_fact');
      const list = res.resources || [];
      grid.innerHTML = list
        .map((m) => {
          const tag = (m.extra_json && m.extra_json.status) || 'Myth';
          return `
            <article class="card">
              <div class="card-body">
                <span class="badge ${tag === 'Fact' ? 'badge-verified' : 'badge-pink'}">Statement (${esc(tag)})</span>
                <h3>"${esc(m.title)}"</h3>
                <p class="myth-explain" hidden><strong>${esc(tag)}:</strong> ${esc(m.content)}</p>
                <div class="card-footer">
                  <button type="button" class="btn btn-soft btn-sm toggle-myth-btn">Show Explanation</button>
                </div>
              </div>
            </article>
          `;
        })
        .join('');

      grid.querySelectorAll('.toggle-myth-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const p = btn.closest('.card-body').querySelector('.myth-explain');
          p.hidden = !p.hidden;
          btn.textContent = p.hidden ? 'Show Explanation' : 'Hide Explanation';
        });
      });
    } catch {
      grid.innerHTML = '<p>Unable to load Myth vs Fact cards.</p>';
    }
  }

  function renderQuiz() {
    const box = document.getElementById('quiz-container');
    if (quizIndex >= quizQuestions.length) {
      box.innerHTML = `
        <span class="badge badge-verified">Educational Quiz Completed</span>
        <h3 style="margin-top:10px;">You answered ${correctCount} out of ${quizQuestions.length} educational questions accurately!</h3>
        <p style="color:var(--ink-muted);">Reminder: This quiz is strictly educational—no personal data is saved and no diagnosis is made. Thank you for learning about mental health awareness!</p>
        <button type="button" class="btn btn-primary btn-sm" id="restart-quiz-btn">Retake Educational Quiz</button>
      `;
      document.getElementById('restart-quiz-btn').addEventListener('click', () => {
        quizIndex = 0;
        correctCount = 0;
        renderQuiz();
      });
      return;
    }

    const item = quizQuestions[quizIndex];
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span class="badge badge-info">Question ${quizIndex + 1} of ${quizQuestions.length}</span>
        <small style="color:var(--ink-muted);">Educational Learning • No Data Stored</small>
      </div>
      <h3>${esc(item.q)}</h3>
      <div style="display:grid;gap:10px;margin:16px 0;" id="quiz-options">
        ${item.options
          .map((opt, idx) => `<button type="button" class="btn btn-secondary quiz-opt-btn" data-idx="${idx}" style="justify-content:flex-start;text-align:left;border-radius:12px;">${esc(opt)}</button>`)
          .join('')}
      </div>
      <div id="quiz-feedback" class="notice-box" hidden></div>
      <div style="margin-top:14px;">
        <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn" hidden>Next Question</button>
      </div>
    `;

    box.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.dataset.idx);
        const isCorrect = chosen === item.answer;
        if (isCorrect) correctCount += 1;

        box.querySelectorAll('.quiz-opt-btn').forEach((b) => (b.disabled = true));
        const fb = document.getElementById('quiz-feedback');
        fb.hidden = false;
        fb.className = `notice-box ${isCorrect ? '' : 'warning'}`;
        fb.innerHTML = `<strong>${isCorrect ? 'Correct!' : 'Good to know:'}</strong> ${esc(item.explain)}`;
        document.getElementById('quiz-next-btn').hidden = false;
      });
    });

    document.getElementById('quiz-next-btn').addEventListener('click', () => {
      quizIndex += 1;
      renderQuiz();
    });
  }

  function renderGlossary(list) {
    const grid = document.getElementById('glossary-grid');
    if (!list.length) {
      grid.innerHTML = '<div class="notice-box">No glossary terms match your search.</div>';
      return;
    }
    grid.innerHTML = list
      .map(
        (g) => `
        <article class="card" style="padding:18px;">
          <h3>${esc(g.title)}</h3>
          <p style="margin:6px 0 0;color:var(--ink-muted);">${esc(g.content)}</p>
        </article>
      `
      )
      .join('');
  }

  async function loadGlossaryAndDownloads() {
    try {
      const [glRes, posRes, guideRes] = await Promise.all([
        window.ElevateAPI.get('/api/wellness?type=glossary'),
        window.ElevateAPI.get('/api/wellness?type=poster'),
        window.ElevateAPI.get('/api/wellness?type=guide')
      ]);

      glossaryItems = glRes.resources || [];
      renderGlossary(glossaryItems);

      const downloads = [...(posRes.resources || []), ...(guideRes.resources || [])];
      const dGrid = document.getElementById('posters-guides-grid');
      dGrid.innerHTML = downloads
        .map(
          (d) => `
          <article class="card" style="padding:20px;">
            <span class="badge ${d.resource_type === 'poster' ? 'badge-verified' : 'badge-info'}">${d.resource_type === 'poster' ? 'Printable Poster' : 'Pocket Guide'}</span>
            <h3 style="margin-top:8px;">${esc(d.title)}</h3>
            <p>${esc(d.content)}</p>
            <div class="card-footer">
              <a href="${esc(d.file_url)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Open &amp; Print / Save PDF</a>
              <a href="${esc(d.file_url)}" download class="btn btn-soft btn-sm">Download HTML</a>
            </div>
          </article>
        `
        )
        .join('');
    } catch {
      document.getElementById('glossary-grid').innerHTML = '<p>Unable to load glossary and downloads.</p>';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    loadMyths();
    renderQuiz();
    loadGlossaryAndDownloads();

    document.getElementById('glossary-search').addEventListener('input', (e) => {
      const term = e.target.value.trim().toLowerCase();
      renderGlossary(
        !term
          ? glossaryItems
          : glossaryItems.filter((g) => g.title.toLowerCase().includes(term) || g.content.toLowerCase().includes(term))
      );
    });
  });
})();
