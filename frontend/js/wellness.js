/**
 * ELEVATE Wellness Corner — All 22 Interactive Modules (A–V)
 */
(function initWellnessCorner() {
  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  // Voice guidance toggle
  function initVoiceToggle() {
    const toggle = document.getElementById('wellness-voice-toggle');
    toggle.checked = window.ElevateA11y.isVoiceEnabled();
    toggle.addEventListener('change', (e) => {
      window.ElevateA11y.setVoiceEnabled(e.target.checked);
      if (!e.target.checked) window.ElevateAudio.stopSpeech();
    });
  }

  // A. Breathing Exercises
  function initBreathing() {
    const patterns = {
      deep: [
        { label: 'Inhale', cls: 'inhale', sec: 4 },
        { label: 'Hold', cls: 'hold', sec: 2 },
        { label: 'Exhale', cls: 'exhale', sec: 6 }
      ],
      box: [
        { label: 'Inhale', cls: 'inhale', sec: 4 },
        { label: 'Hold', cls: 'hold', sec: 4 },
        { label: 'Exhale', cls: 'exhale', sec: 4 },
        { label: 'Rest', cls: 'exhale', sec: 4 }
      ],
      478: [
        { label: 'Inhale', cls: 'inhale', sec: 4 },
        { label: 'Hold', cls: 'hold', sec: 7 },
        { label: 'Exhale', cls: 'exhale', sec: 8 }
      ],
      relax: [
        { label: 'Inhale', cls: 'inhale', sec: 5 },
        { label: 'Exhale', cls: 'exhale', sec: 5 }
      ]
    };

    let mode = 'deep';
    let timer = null;
    let paused = false;
    let totalCycles = 5;
    let cycle = 1;
    let stepIdx = 0;
    let rem = 0;

    const circle = document.getElementById('breath-circle');
    const phaseEl = document.getElementById('breath-phase');
    const secEl = document.getElementById('breath-step-sec');
    const statusEl = document.getElementById('breath-status');
    const btnStart = document.getElementById('breath-start');
    const btnPause = document.getElementById('breath-pause');
    const btnResume = document.getElementById('breath-resume');
    const btnRestart = document.getElementById('breath-restart');

    function resetUI() {
      clearInterval(timer);
      timer = null;
      paused = false;
      circle.className = 'breath-circle';
      phaseEl.textContent = 'Ready';
      secEl.textContent = '0s';
      statusEl.textContent = 'Select a pattern and press Start.';
      btnStart.disabled = false;
      btnPause.disabled = true;
      btnResume.disabled = true;
    }

    function applyStep() {
      const step = patterns[mode][stepIdx];
      rem = step.sec;
      circle.className = `breath-circle ${step.cls}`;
      phaseEl.textContent = step.label;
      secEl.textContent = `${rem}s`;
      statusEl.textContent = `Cycle ${cycle} of ${totalCycles} — ${step.label} calmly`;
      window.ElevateAudio.speak(`${step.label} for ${step.sec} seconds`);
    }

    function tick() {
      if (paused) return;
      rem -= 1;
      if (rem > 0) {
        secEl.textContent = `${rem}s`;
        return;
      }
      stepIdx += 1;
      if (stepIdx >= patterns[mode].length) {
        stepIdx = 0;
        cycle += 1;
      }
      if (cycle > totalCycles) {
        clearInterval(timer);
        timer = null;
        circle.className = 'breath-circle';
        phaseEl.textContent = 'Complete';
        secEl.textContent = 'Done';
        statusEl.textContent = 'Breathing exercise complete. Notice how your body feels.';
        btnStart.disabled = false;
        btnPause.disabled = true;
        btnResume.disabled = true;
        window.ElevateAudio.playCompletionBell();
        window.ElevateAudio.speak('Breathing exercise complete. Take a gentle moment.', true);
        return;
      }
      applyStep();
    }

    document.querySelectorAll('#breath-mode-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#breath-mode-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        mode = btn.dataset.mode;
        resetUI();
      });
    });

    btnStart.addEventListener('click', () => {
      clearInterval(timer);
      totalCycles = Number(document.getElementById('breath-cycles').value);
      cycle = 1;
      stepIdx = 0;
      paused = false;
      btnStart.disabled = true;
      btnPause.disabled = false;
      btnResume.disabled = true;
      applyStep();
      timer = setInterval(tick, 1000);
    });

    btnPause.addEventListener('click', () => {
      paused = true;
      btnPause.disabled = true;
      btnResume.disabled = false;
      statusEl.textContent = 'Paused. Resume whenever you are ready.';
    });

    btnResume.addEventListener('click', () => {
      paused = false;
      btnPause.disabled = false;
      btnResume.disabled = true;
    });

    btnRestart.addEventListener('click', resetUI);
  }

  // B. Guided Meditation (Audio Bell + Spoken Completion Announcement)
  function initMeditation() {
    const scripts = {
      morning: 'Settle comfortably. Notice your breath entering naturally, welcoming clarity and kindness for the day ahead.',
      relaxation: 'Allow your shoulders to soften and your jaw to relax. With every exhale, let go of today’s tension.',
      sleep: 'Rest your eyes gently. Let your breath slow down and allow your body to sink comfortably into rest.'
    };
    let interval = null;
    let remaining = 300;
    let paused = false;

    const display = document.getElementById('med-timer-display');
    const guidance = document.getElementById('med-guidance-text');
    const startBtn = document.getElementById('med-start');
    const pauseBtn = document.getElementById('med-pause');
    const resumeBtn = document.getElementById('med-resume');
    const stopBtn = document.getElementById('med-stop');
    const durSel = document.getElementById('med-duration');

    function resetMed() {
      clearInterval(interval);
      interval = null;
      paused = false;
      remaining = Number(durSel.value) * 60;
      display.textContent = fmtMMSS(remaining);
      guidance.textContent = 'Press Start when seated comfortably. You may close your eyes.';
      startBtn.disabled = false;
      pauseBtn.disabled = true;
      resumeBtn.disabled = true;
      window.ElevateAudio.stopAmbient();
    }

    durSel.addEventListener('change', () => {
      if (!interval) {
        remaining = Number(durSel.value) * 60;
        display.textContent = fmtMMSS(remaining);
      }
    });

    startBtn.addEventListener('click', () => {
      clearInterval(interval);
      const theme = document.getElementById('med-theme').value;
      const mins = Number(durSel.value);
      const bgSound = document.getElementById('med-sound').value;
      remaining = mins * 60;
      paused = false;
      display.textContent = fmtMMSS(remaining);

      if (bgSound !== 'none') window.ElevateAudio.startAmbient(bgSound);
      guidance.textContent = scripts[theme];
      window.ElevateAudio.speak(`Starting ${mins} minute ${theme} meditation. ${scripts[theme]}`);

      startBtn.disabled = true;
      pauseBtn.disabled = false;
      resumeBtn.disabled = true;

      interval = setInterval(() => {
        if (paused) return;
        remaining -= 1;
        display.textContent = fmtMMSS(Math.max(0, remaining));
        if (remaining <= 0) {
          clearInterval(interval);
          interval = null;
          window.ElevateAudio.stopAmbient();
          window.ElevateAudio.playCompletionBell();
          // Always speak completion alert so eyes-closed users hear the end clearly
          window.ElevateAudio.speak('Your guided meditation session is now complete. Slowly open your eyes when ready.', true);
          guidance.textContent = 'Meditation session complete! Take a moment before standing up.';
          startBtn.disabled = false;
          pauseBtn.disabled = true;
          resumeBtn.disabled = true;
        }
      }, 1000);
    });

    pauseBtn.addEventListener('click', () => {
      paused = true;
      pauseBtn.disabled = true;
      resumeBtn.disabled = false;
      window.ElevateAudio.stopAmbient();
    });

    resumeBtn.addEventListener('click', () => {
      paused = false;
      pauseBtn.disabled = false;
      resumeBtn.disabled = true;
      const bgSound = document.getElementById('med-sound').value;
      if (bgSound !== 'none') window.ElevateAudio.startAmbient(bgSound);
    });

    stopBtn.addEventListener('click', resetMed);
  }

  // C. 5-4-3-2-1 Grounding
  function initGrounding() {
    const steps = [
      { t: '5 Things You Can See', d: 'Look slowly around your space and silently name five objects you notice (colors, shapes, or light).' },
      { t: '4 Things You Can Feel', d: 'Notice four physical sensations: your feet on the ground, clothes on your shoulders, a chair, or cool air.' },
      { t: '3 Things You Can Hear', d: 'Listen gently for three sounds nearby or far away—birds, a fan, distant voices, or your own breath.' },
      { t: '2 Things You Can Smell', d: 'Notice two subtle scents in the air, or recall two calming aromas you enjoy.' },
      { t: '1 Thing You Can Taste', d: 'Notice one taste in your mouth right now, or take a slow sip of water.' }
    ];
    let idx = 0;

    const prog = document.getElementById('grounding-progress');
    const title = document.getElementById('grounding-title');
    const desc = document.getElementById('grounding-desc');
    const prev = document.getElementById('ground-prev');
    const next = document.getElementById('ground-next');

    function render(speakIt = false) {
      if (idx >= steps.length) {
        prog.textContent = 'Completed (5 of 5)';
        title.textContent = 'Grounding Exercise Complete';
        desc.textContent = 'You are anchored in the present moment. Take one slow breath.';
        next.disabled = true;
        prev.disabled = false;
        window.ElevateAudio.playCompletionBell();
        window.ElevateAudio.speak('5-4-3-2-1 grounding exercise complete.', true);
        return;
      }
      const s = steps[idx];
      prog.textContent = `Step ${idx + 1} of 5`;
      title.textContent = s.t;
      desc.textContent = s.d;
      prev.disabled = idx === 0;
      next.disabled = false;
      next.textContent = idx === steps.length - 1 ? 'Finish' : 'Next Step';
      if (speakIt) window.ElevateAudio.speak(`${s.t}. ${s.d}`);
    }

    prev.addEventListener('click', () => {
      if (idx > 0) idx -= 1;
      render(true);
    });
    next.addEventListener('click', () => {
      idx += 1;
      render(true);
    });
    document.getElementById('ground-speak').addEventListener('click', () => {
      const s = steps[Math.min(idx, steps.length - 1)];
      window.ElevateAudio.speak(`${s.t}. ${s.d}`, true);
    });
    document.getElementById('ground-reset').addEventListener('click', () => {
      idx = 0;
      render(false);
    });
  }

  // D. Progressive Muscle Relaxation
  function initPMR() {
    const areas = [
      { area: 'Shoulders', text: 'Gently lift your shoulders toward your ears for 5 seconds, then drop them completely and notice the release.' },
      { area: 'Hands & Arms', text: 'Make gentle fists for 5 seconds, then open your fingers wide and let your arms rest heavily.' },
      { area: 'Face & Jaw', text: 'Scrunch your forehead slightly, then unclench your jaw and let your tongue and cheeks soften.' },
      { area: 'Neck', text: 'Slowly tilt your head gently side to side without straining, releasing stiffness.' },
      { area: 'Full Body', text: 'Press your feet softly into the floor, inhale deeply, and exhale letting your whole body relax.' }
    ];
    let idx = 0;
    let sec = 15;
    let timer = null;

    const label = document.getElementById('pmr-step-label');
    const inst = document.getElementById('pmr-instruction');
    const disp = document.getElementById('pmr-timer');

    function showArea() {
      const a = areas[idx];
      label.textContent = `Area ${idx + 1} of ${areas.length}: ${a.area}`;
      inst.textContent = a.text;
      sec = 15;
      disp.textContent = `${sec}s`;
    }

    document.getElementById('pmr-start').addEventListener('click', () => {
      clearInterval(timer);
      showArea();
      window.ElevateAudio.speak(`${areas[idx].area}. ${areas[idx].text}`);
      timer = setInterval(() => {
        sec -= 1;
        disp.textContent = `${Math.max(0, sec)}s`;
        if (sec <= 0) {
          if (idx < areas.length - 1) {
            idx += 1;
            showArea();
            window.ElevateAudio.speak(`${areas[idx].area}. ${areas[idx].text}`);
          } else {
            clearInterval(timer);
            timer = null;
            window.ElevateAudio.playCompletionBell();
            window.ElevateAudio.speak('Muscle relaxation sequence complete.', true);
            label.textContent = 'Muscle Relaxation Complete';
          }
        }
      }, 1000);
    });

    document.getElementById('pmr-next').addEventListener('click', () => {
      idx = (idx + 1) % areas.length;
      showArea();
    });

    document.getElementById('pmr-stop').addEventListener('click', () => {
      clearInterval(timer);
      timer = null;
      idx = 0;
      showArea();
    });
  }

  // E. Relaxing Sounds
  function initSounds() {
    let sleepTimer = null;
    const status = document.getElementById('sound-status-text');
    const volInput = document.getElementById('sound-volume');
    const volLabel = document.getElementById('sound-vol-label');
    const sleepSel = document.getElementById('sound-sleep-min');

    function setSleepTimer() {
      clearTimeout(sleepTimer);
      const mins = Number(sleepSel.value);
      if (mins > 0 && window.ElevateAudio.getActiveSound()) {
        sleepTimer = setTimeout(() => {
          window.ElevateAudio.stopAmbient();
          document.querySelectorAll('#sound-buttons .tab-btn').forEach((b) => b.classList.remove('active'));
          status.textContent = 'Stopped automatically by sleep timer';
          window.ElevateAudio.playCompletionBell();
        }, mins * 60 * 1000);
      }
    }

    document.querySelectorAll('#sound-buttons .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#sound-buttons .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const sound = btn.dataset.sound;
        window.ElevateAudio.startAmbient(sound);
        status.textContent = `Playing: ${btn.textContent}`;
        setSleepTimer();
      });
    });

    volInput.addEventListener('input', (e) => {
      volLabel.textContent = `${e.target.value}%`;
      window.ElevateAudio.setVolume(Number(e.target.value) / 100);
    });

    sleepSel.addEventListener('change', setSleepTimer);

    document.getElementById('sound-stop-btn').addEventListener('click', () => {
      clearTimeout(sleepTimer);
      window.ElevateAudio.stopAmbient();
      document.querySelectorAll('#sound-buttons .tab-btn').forEach((b) => b.classList.remove('active'));
      status.textContent = 'Paused';
    });
  }

  // F. Personal Journal (Device-only localStorage)
  function initJournal() {
    const KEY = 'elevate_private_journal_v1';
    const form = document.getElementById('journal-form');
    const listEl = document.getElementById('journal-entries-list');

    function render() {
      const entries = loadJson(KEY, []);
      if (!entries.length) {
        listEl.innerHTML = '<p style="color:var(--ink-muted);font-size:0.9rem;">No journal entries saved on this device yet.</p>';
        return;
      }
      listEl.innerHTML = entries
        .map(
          (e) => `
          <div class="notice-box" style="background:var(--cream);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <small><strong>${esc(e.date)}</strong></small>
              <button type="button" class="btn btn-danger btn-sm del-j-btn" data-id="${e.id}" style="min-height:30px;padding:3px 10px;">Delete</button>
            </div>
            <p style="margin:6px 0 2px;"><strong>Feeling:</strong> ${esc(e.feeling)}</p>
            ${e.happy ? `<p style="margin:2px 0;"><strong>Happy:</strong> ${esc(e.happy)}</p>` : ''}
            ${e.worry ? `<p style="margin:2px 0;"><strong>Worrying:</strong> ${esc(e.worry)}</p>` : ''}
            ${e.grateful ? `<p style="margin:2px 0;"><strong>Grateful:</strong> ${esc(e.grateful)}</p>` : ''}
          </div>
        `
        )
        .join('');

      listEl.querySelectorAll('.del-j-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const updated = loadJson(KEY, []).filter((x) => String(x.id) !== btn.dataset.id);
          saveJson(KEY, updated);
          render();
        });
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const entries = loadJson(KEY, []);
      entries.unshift({
        id: Date.now(),
        date: new Date().toLocaleString(),
        feeling: document.getElementById('j-feeling').value.trim(),
        happy: document.getElementById('j-happy').value.trim(),
        worry: document.getElementById('j-worry').value.trim(),
        grateful: document.getElementById('j-grateful').value.trim()
      });
      saveJson(KEY, entries);
      form.reset();
      render();
    });

    document.getElementById('journal-clear-all').addEventListener('click', () => {
      localStorage.removeItem(KEY);
      render();
    });

    render();
  }

  // G. Mood Check-In
  function initMood() {
    const suggestions = {
      happy: 'Wonderful! Consider saving what sparked your joy in your Gratitude Journal or sharing kindness with someone today.',
      calm: 'Enjoy this steady feeling. A short mindful walk or gentle affirmation helps anchor calm.',
      stressed: 'Try 3 cycles of Box Breathing (Module A) or step away for a 10-minute Digital Detox screen break.',
      worried: 'Try the 5-4-3-2-1 Grounding tool (Module C) and break one concern down in Worry to Action (Module I).',
      sad: 'Be gentle with yourself today. Consider reaching out to a trusted loved one or speaking confidentially via Tele-MANAS (14416).',
      tired: 'Rest is essential, not optional. Hydrate, stretch gently, or try our Sleep & Relaxation checklist (Module O).'
    };
    const box = document.getElementById('mood-suggestion-box');
    document.querySelectorAll('#mood-buttons .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#mood-buttons .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        box.hidden = false;
        box.innerHTML = `<strong>Gentle Wellness Suggestion:</strong> ${esc(suggestions[btn.dataset.mood])}`;
      });
    });
  }

  // H, K, L, M — Backend-fed Affirmations, Daily Tips, Little Acts, Kindness
  async function initResources() {
    let affirmations = [];
    let affIdx = 0;
    let tips = [];
    let tipIdx = 0;
    const FAV_KEY = 'elevate_fav_affirmations';

    function renderFavs() {
      const favs = loadJson(FAV_KEY, []);
      document.getElementById('aff-favorites').innerHTML = favs.length
        ? `<strong>Saved Favorites:</strong> ${favs.map((f) => `<span class="badge badge-lavender" style="margin:3px;">${esc(f)}</span>`).join('')}`
        : '';
    }

    function renderAff() {
      if (!affirmations.length) return;
      document.getElementById('affirmation-text').textContent = affirmations[affIdx % affirmations.length].content;
    }

    function renderTip() {
      if (!tips.length) return;
      const t = tips[tipIdx % tips.length];
      document.getElementById('wc-tip-title').textContent = t.title;
      document.getElementById('wc-tip-body').textContent = t.content;
    }

    function renderChecklist(containerId, items, storageKey) {
      const checked = loadJson(storageKey, []);
      const el = document.getElementById(containerId);
      el.innerHTML = items
        .map(
          (item) => `
          <label style="display:flex;gap:8px;align-items:flex-start;font-size:0.93rem;">
            <input type="checkbox" value="${item.id}" ${checked.includes(item.id) ? 'checked' : ''}>
            <span><strong>${esc(item.title)}</strong> — <span style="color:var(--ink-muted);">${esc(item.content)}</span></span>
          </label>
        `
        )
        .join('');
      el.querySelectorAll('input[type="checkbox"]').forEach((chk) => {
        chk.addEventListener('change', () => {
          const ids = Array.from(el.querySelectorAll('input:checked')).map((i) => Number(i.value));
          saveJson(storageKey, ids);
        });
      });
    }

    try {
      const [affRes, tipRes, littleRes, kindRes] = await Promise.all([
        window.ElevateAPI.get('/api/wellness?type=affirmation'),
        window.ElevateAPI.get('/api/wellness/daily-tip'),
        window.ElevateAPI.get('/api/wellness?type=little_act'),
        window.ElevateAPI.get('/api/wellness?type=kindness_act')
      ]);
      affirmations = affRes.resources || [];
      tips = tipRes.tips || [];
      renderAff();
      renderFavs();
      renderTip();
      renderChecklist('little-acts-list', littleRes.resources || [], 'elevate_little_acts');
      renderChecklist('kindness-list', kindRes.resources || [], 'elevate_kindness_acts');
    } catch {}

    document.getElementById('aff-next').addEventListener('click', () => {
      affIdx += 1;
      renderAff();
    });
    document.getElementById('aff-listen').addEventListener('click', () => {
      window.ElevateAudio.speak(document.getElementById('affirmation-text').textContent, true);
    });
    document.getElementById('aff-save').addEventListener('click', () => {
      const txt = document.getElementById('affirmation-text').textContent;
      const favs = loadJson(FAV_KEY, []);
      if (!favs.includes(txt)) {
        favs.unshift(txt);
        saveJson(FAV_KEY, favs.slice(0, 6));
        renderFavs();
      }
    });
    document.getElementById('wc-next-tip').addEventListener('click', () => {
      tipIdx += 1;
      renderTip();
    });
  }

  // I. Worry to Action, J. Self-Care Planner, Q. Exam Revision, S. Routine Planner
  function initLocalPlanners() {
    // I. Worry to Action
    const WORRY_KEY = 'elevate_worry_actions';
    const wForm = document.getElementById('worry-form');
    const wList = document.getElementById('worry-list');
    function renderWorries() {
      const items = loadJson(WORRY_KEY, []);
      wList.innerHTML = items
        .map(
          (w) => `<div class="notice-box"><strong>Concern:</strong> ${esc(w.concern)}<br><strong>In Control:</strong> ${esc(w.control)}<br><strong>Next Step:</strong> ${esc(w.step)} <button type="button" class="btn btn-soft btn-sm del-w" data-id="${w.id}" style="min-height:26px;padding:2px 8px;margin-left:6px;">Done</button></div>`
        )
        .join('');
      wList.querySelectorAll('.del-w').forEach((b) =>
        b.addEventListener('click', () => {
          saveJson(WORRY_KEY, loadJson(WORRY_KEY, []).filter((x) => String(x.id) !== b.dataset.id));
          renderWorries();
        })
      );
    }
    wForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const items = loadJson(WORRY_KEY, []);
      items.unshift({
        id: Date.now(),
        concern: document.getElementById('worry-concern').value.trim(),
        control: document.getElementById('worry-control').value.trim(),
        step: document.getElementById('worry-step').value.trim()
      });
      saveJson(WORRY_KEY, items);
      wForm.reset();
      renderWorries();
    });
    renderWorries();

    // J. Self-Care Planner
    const SC_KEY = 'elevate_selfcare_goals';
    const scForm = document.getElementById('selfcare-form');
    const scList = document.getElementById('selfcare-list');
    function renderSC() {
      const items = loadJson(SC_KEY, []);
      scList.innerHTML = items
        .map(
          (g) => `<label style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 12px;background:var(--cream);border-radius:10px;">
            <span><input type="checkbox" class="sc-chk" data-id="${g.id}" ${g.done ? 'checked' : ''}> <span class="badge badge-info">${esc(g.period)}</span> ${esc(g.goal)}</span>
            <button type="button" class="btn btn-soft btn-sm sc-del" data-id="${g.id}" style="min-height:28px;padding:2px 8px;">&times;</button>
          </label>`
        )
        .join('');
      scList.querySelectorAll('.sc-chk').forEach((c) =>
        c.addEventListener('change', () => {
          const all = loadJson(SC_KEY, []).map((g) => (String(g.id) === c.dataset.id ? { ...g, done: c.checked } : g));
          saveJson(SC_KEY, all);
        })
      );
      scList.querySelectorAll('.sc-del').forEach((b) =>
        b.addEventListener('click', () => {
          saveJson(SC_KEY, loadJson(SC_KEY, []).filter((g) => String(g.id) !== b.dataset.id));
          renderSC();
        })
      );
    }
    scForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const all = loadJson(SC_KEY, []);
      all.push({ id: Date.now(), period: document.getElementById('sc-period').value, goal: document.getElementById('sc-goal').value.trim(), done: false });
      saveJson(SC_KEY, all);
      document.getElementById('sc-goal').value = '';
      renderSC();
    });
    renderSC();

    // Q. Exam Revision Planner
    const EX_KEY = 'elevate_exam_blocks';
    const exForm = document.getElementById('exam-form');
    const exList = document.getElementById('exam-list');
    function renderEx() {
      const items = loadJson(EX_KEY, []);
      exList.innerHTML = items
        .map(
          (b) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:var(--cream);border-radius:10px;">
            <span><strong>${esc(b.slot)}</strong> — ${esc(b.subject)}</span>
            <button type="button" class="btn btn-soft btn-sm ex-del" data-id="${b.id}" style="min-height:28px;padding:2px 8px;">Done</button>
          </div>`
        )
        .join('');
      exList.querySelectorAll('.ex-del').forEach((b) =>
        b.addEventListener('click', () => {
          saveJson(EX_KEY, loadJson(EX_KEY, []).filter((x) => String(x.id) !== b.dataset.id));
          renderEx();
        })
      );
    }
    exForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const all = loadJson(EX_KEY, []);
      all.push({ id: Date.now(), subject: document.getElementById('exam-subject').value.trim(), slot: document.getElementById('exam-slot').value.trim() });
      saveJson(EX_KEY, all);
      exForm.reset();
      renderEx();
    });
    renderEx();

    // S. Daily Routine Planner
    const RT_KEY = 'elevate_daily_routine';
    const rtForm = document.getElementById('routine-form');
    const rtList = document.getElementById('routine-list');
    function renderRt() {
      const items = loadJson(RT_KEY, []).sort((a, b) => a.time.localeCompare(b.time));
      rtList.innerHTML = items
        .map(
          (r) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:var(--cream);border-radius:10px;">
            <label><input type="checkbox" class="rt-chk" data-id="${r.id}" ${r.done ? 'checked' : ''}> <strong>${esc(r.time)}</strong> — ${esc(r.task)}</label>
            <button type="button" class="btn btn-soft btn-sm rt-del" data-id="${r.id}" style="min-height:28px;padding:2px 8px;">&times;</button>
          </div>`
        )
        .join('');
      rtList.querySelectorAll('.rt-chk').forEach((c) =>
        c.addEventListener('change', () => {
          saveJson(RT_KEY, loadJson(RT_KEY, []).map((r) => (String(r.id) === c.dataset.id ? { ...r, done: c.checked } : r)));
        })
      );
      rtList.querySelectorAll('.rt-del').forEach((b) =>
        b.addEventListener('click', () => {
          saveJson(RT_KEY, loadJson(RT_KEY, []).filter((r) => String(r.id) !== b.dataset.id));
          renderRt();
        })
      );
    }
    rtForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const all = loadJson(RT_KEY, []);
      all.push({ id: Date.now(), time: document.getElementById('routine-time').value, task: document.getElementById('routine-task').value.trim(), done: false });
      saveJson(RT_KEY, all);
      rtForm.reset();
      renderRt();
    });
    renderRt();
  }

  // N. Detox, P. Movement, R. Pomodoro, T. Balance, U. Work-Break, V. Habits
  function initTimersAndTrackers() {
    // N. Digital Detox
    let detoxInt = null;
    let detoxSec = 1800;
    const detoxDisp = document.getElementById('detox-display');
    const detoxSel = document.getElementById('detox-mins');
    detoxSel.addEventListener('change', () => {
      clearInterval(detoxInt);
      detoxSec = Number(detoxSel.value) * 60;
      detoxDisp.textContent = fmtMMSS(detoxSec);
    });
    document.getElementById('detox-start').addEventListener('click', () => {
      clearInterval(detoxInt);
      detoxSec = Number(detoxSel.value) * 60;
      detoxInt = setInterval(() => {
        detoxSec -= 1;
        detoxDisp.textContent = fmtMMSS(Math.max(0, detoxSec));
        if (detoxSec <= 0) {
          clearInterval(detoxInt);
          window.ElevateAudio.playCompletionBell();
          window.ElevateAudio.speak('Digital detox screen break complete!', true);
        }
      }, 1000);
    });
    document.getElementById('detox-stop').addEventListener('click', () => {
      clearInterval(detoxInt);
      detoxSec = Number(detoxSel.value) * 60;
      detoxDisp.textContent = fmtMMSS(detoxSec);
    });

    // P. Movement & Walk Reminder
    const stretches = [
      '1. Roll both shoulders slowly backward 5 times.',
      '2. Interlace fingers and stretch palms gently upward for 10 seconds.',
      '3. Stand up, relax knees, and take 20 slow steps around your room or yard.',
      '4. Gently turn your head left and right to ease neck tension.'
    ];
    let stIdx = 0;
    document.getElementById('stretch-next').addEventListener('click', () => {
      stIdx = (stIdx + 1) % stretches.length;
      document.getElementById('stretch-text').textContent = stretches[stIdx];
    });
    let walkTimeout = null;
    document.getElementById('walk-remind-btn').addEventListener('click', () => {
      clearTimeout(walkTimeout);
      document.getElementById('walk-status').textContent = 'Walk reminder scheduled for 20 minutes from now.';
      walkTimeout = setTimeout(() => {
        window.ElevateAudio.playCompletionBell();
        window.ElevateAudio.speak('Time for a gentle 2-minute walking and stretch break.', true);
        document.getElementById('walk-status').textContent = 'Time for a gentle walk and stretch!';
      }, 20 * 60 * 1000);
    });

    // R. Pomodoro Timer
    let pomoInt = null;
    let pomoSec = 1500;
    let pomoPaused = false;
    let pomoLabel = 'Focus Session';
    let pomoCount = Number(localStorage.getItem('elevate_pomo_count') || 0);
    const pomoDisp = document.getElementById('pomo-display');
    const pomoStart = document.getElementById('pomo-start');
    const pomoPause = document.getElementById('pomo-pause');
    document.getElementById('pomo-count').textContent = String(pomoCount);

    document.querySelectorAll('#pomo-modes .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#pomo-modes .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        clearInterval(pomoInt);
        pomoSec = Number(btn.dataset.mins) * 60;
        pomoLabel = btn.dataset.label;
        pomoDisp.textContent = fmtMMSS(pomoSec);
        pomoStart.disabled = false;
        pomoPause.disabled = true;
      });
    });

    pomoStart.addEventListener('click', () => {
      clearInterval(pomoInt);
      pomoPaused = false;
      pomoStart.disabled = true;
      pomoPause.disabled = false;
      pomoInt = setInterval(() => {
        if (pomoPaused) return;
        pomoSec -= 1;
        pomoDisp.textContent = fmtMMSS(Math.max(0, pomoSec));
        if (pomoSec <= 0) {
          clearInterval(pomoInt);
          pomoStart.disabled = false;
          pomoPause.disabled = true;
          if (pomoLabel === 'Focus Session') {
            pomoCount += 1;
            localStorage.setItem('elevate_pomo_count', String(pomoCount));
            document.getElementById('pomo-count').textContent = String(pomoCount);
          }
          window.ElevateAudio.playCompletionBell();
          window.ElevateAudio.speak(`${pomoLabel} completed.`, true);
        }
      }, 1000);
    });

    pomoPause.addEventListener('click', () => {
      pomoPaused = !pomoPaused;
      pomoPause.textContent = pomoPaused ? 'Resume' : 'Pause';
    });

    document.getElementById('pomo-reset').addEventListener('click', () => {
      clearInterval(pomoInt);
      const act = document.querySelector('#pomo-modes .tab-btn.active');
      pomoSec = Number(act ? act.dataset.mins : 25) * 60;
      pomoDisp.textContent = fmtMMSS(pomoSec);
      pomoPaused = false;
      pomoPause.textContent = 'Pause';
      pomoStart.disabled = false;
      pomoPause.disabled = true;
    });

    // T. Study-Life Balance
    const bStudy = document.getElementById('bal-study');
    const bSleep = document.getElementById('bal-sleep');
    const bLife = document.getElementById('bal-life');
    function updateBalance() {
      const st = Number(bStudy.value);
      const sl = Number(bSleep.value);
      const lf = Number(bLife.value);
      document.getElementById('bal-study-val').textContent = `${st}h`;
      document.getElementById('bal-sleep-val').textContent = `${sl}h`;
      document.getElementById('bal-life-val').textContent = `${lf}h`;
      const fb = document.getElementById('bal-feedback');
      if (sl < 7) {
        fb.textContent = 'Sleep is below 7 hours—protecting steady sleep supports memory and mood.';
      } else if (lf < 1) {
        fb.textContent = 'Try reserving at least 1 hour for outdoors, hobbies, or relaxed family conversation.';
      } else if (st + sl + lf > 24) {
        fb.textContent = 'Your planned hours exceed 24 hours—trim a little workload to keep expectations gentle and realistic.';
      } else {
        fb.textContent = `Balanced day! You still have ${24 - (st + sl + lf)}h buffer for meals, commute, and quiet transitions.`;
      }
    }
    [bStudy, bSleep, bLife].forEach((el) => el.addEventListener('input', updateBalance));
    updateBalance();

    // U. Work-Break Timer
    let wbInt = null;
    let wbSec = 45 * 60;
    const wbSel = document.getElementById('wb-mins');
    const wbDisp = document.getElementById('wb-display');
    wbSel.addEventListener('change', () => {
      clearInterval(wbInt);
      wbSec = Number(wbSel.value) * 60;
      wbDisp.textContent = fmtMMSS(wbSec);
    });
    document.getElementById('wb-start').addEventListener('click', () => {
      clearInterval(wbInt);
      wbSec = Number(wbSel.value) * 60;
      wbInt = setInterval(() => {
        wbSec -= 1;
        wbDisp.textContent = fmtMMSS(Math.max(0, wbSec));
        if (wbSec <= 0) {
          clearInterval(wbInt);
          window.ElevateAudio.playCompletionBell();
          window.ElevateAudio.speak('Work interval complete. Please pause for water, eye rest, and gentle stretching.', true);
        }
      }, 1000);
    });
    document.getElementById('wb-reset').addEventListener('click', () => {
      clearInterval(wbInt);
      wbSec = Number(wbSel.value) * 60;
      wbDisp.textContent = fmtMMSS(wbSec);
    });

    // V. Healthy Habits Tracker
    const HAB_KEY = 'elevate_habits_today';
    let habits = loadJson(HAB_KEY, { water: 0, walk: false, sleep: false, connect: false });
    function renderHabits() {
      document.getElementById('hab-water').textContent = String(habits.water);
      document.getElementById('hab-walk').checked = Boolean(habits.walk);
      document.getElementById('hab-sleep').checked = Boolean(habits.sleep);
      document.getElementById('hab-connect').checked = Boolean(habits.connect);
      saveJson(HAB_KEY, habits);
    }
    document.getElementById('hab-water-plus').addEventListener('click', () => {
      habits.water = Math.min(16, habits.water + 1);
      renderHabits();
    });
    document.getElementById('hab-water-minus').addEventListener('click', () => {
      habits.water = Math.max(0, habits.water - 1);
      renderHabits();
    });
    ['walk', 'sleep', 'connect'].forEach((k) => {
      document.getElementById(`hab-${k}`).addEventListener('change', (e) => {
        habits[k] = e.target.checked;
        renderHabits();
      });
    });
    document.getElementById('hab-reset').addEventListener('click', () => {
      habits = { water: 0, walk: false, sleep: false, connect: false };
      renderHabits();
    });
    renderHabits();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initVoiceToggle();
    initBreathing();
    initMeditation();
    initGrounding();
    initPMR();
    initSounds();
    initJournal();
    initMood();
    initResources();
    initLocalPlanners();
    initTimersAndTrackers();
  });
})();
