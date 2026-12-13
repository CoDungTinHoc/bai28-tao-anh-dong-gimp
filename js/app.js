(function () {
  'use strict';

  window.Bai28 = window.Bai28 || {};
  const STORAGE_KEY = 'bai28_tin11_progress_v1';

  const DEFAULT_PROGRESS = {
    theorySections: {},
    practiceScenarios: {},
    games: {
      quiz: false,
      scenarios: false,
      matching: false,
      crossword: false,
      memory: false
    },
    videoWatched: false
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_PROGRESS));
      const parsed = JSON.parse(raw);
      return {
        theorySections: parsed.theorySections || {},
        practiceScenarios: parsed.practiceScenarios || {},
        games: Object.assign({}, DEFAULT_PROGRESS.games, parsed.games || {}),
        videoWatched: Boolean(parsed.videoWatched)
      };
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_PROGRESS));
    }
  }

  const progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {}
    updateGlobalProgressUI();
  }

  function updateGlobalProgressUI() {
    const theoryCount = Math.min(5, Object.keys(progress.theorySections).length);
    const practiceCount = Math.min(4, Object.keys(progress.practiceScenarios).length);
    const gameCount = Object.values(progress.games).filter(Boolean).length;
    const videoPoint = progress.videoWatched ? 1 : 0;

    const totalPoints = 5 + 4 + 5 + 1; // 15 milestones
    const earned = theoryCount + practiceCount + gameCount + videoPoint;
    const pct = Math.round((earned / totalPoints) * 100);

    const pctEl = document.getElementById('global-mastery-pct');
    if (pctEl) pctEl.textContent = pct + '%';

    const theoryPct = Math.round((theoryCount / 5) * 100);
    const bar = document.getElementById('theory-progress-bar');
    const txt = document.getElementById('theory-progress-text');
    if (bar) bar.style.width = theoryPct + '%';
    if (txt) txt.textContent = theoryPct + '%';
  }

  window.Bai28.markTheorySection = function (id) {
    if (!progress.theorySections[id]) {
      progress.theorySections[id] = true;
      saveProgress();
    }
  };

  window.Bai28.markPracticeDone = function (scenarioId) {
    if (!progress.practiceScenarios[scenarioId]) {
      progress.practiceScenarios[scenarioId] = true;
      saveProgress();
    }
  };

  window.Bai28.markGameDone = function (gameKey) {
    if (!progress.games[gameKey]) {
      progress.games[gameKey] = true;
      saveProgress();
    }
  };

  window.Bai28.markVideoWatched = function () {
    if (!progress.videoWatched) {
      progress.videoWatched = true;
      saveProgress();
    }
  };

  window.Bai28.getProgress = function () {
    return progress;
  };

  function activateTab(tabName, options) {
    const opts = options || {};
    const tabs = Array.from(document.querySelectorAll('.nav-tab'));
    const panels = Array.from(document.querySelectorAll('.tab-panel'));

    tabs.forEach((btn) => {
      const match = btn.dataset.tab === tabName;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-selected', match ? 'true' : 'false');
    });

    panels.forEach((panel) => {
      const match = panel.id === 'panel-' + tabName;
      panel.classList.toggle('is-active', match);
      panel.hidden = !match;
    });

    if (opts.updateHash !== false) {
      try {
        history.replaceState(null, '', '#' + tabName);
      } catch (e) {}
    }

    if (tabName === 'practice' && typeof window.Bai28.onPracticeTabShown === 'function') {
      window.Bai28.onPracticeTabShown(opts.scenario);
    }
    if (tabName === 'video' && typeof window.Bai28.onVideoTabShown === 'function') {
      window.Bai28.onVideoTabShown();
    }
    if (tabName === 'games' && typeof window.Bai28.onGamesTabShown === 'function') {
      window.Bai28.onGamesTabShown();
    }
    if (typeof window.Bai28.teacherNotify === 'function') {
      window.Bai28.teacherNotify('tab_change', { tab: tabName });
    }
  }

  window.Bai28.switchTab = activateTab;

  document.addEventListener('DOMContentLoaded', function () {
    const tabs = Array.from(document.querySelectorAll('.nav-tab'));
    tabs.forEach((btn, idx) => {
      btn.addEventListener('click', function () {
        activateTab(btn.dataset.tab);
      });
      btn.addEventListener('keydown', function (ev) {
        if (ev.key === 'ArrowRight') {
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          activateTab(next.dataset.tab);
        } else if (ev.key === 'ArrowLeft') {
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          activateTab(prev.dataset.tab);
        }
      });
    });

    document.addEventListener('click', function (ev) {
      const jumpBtn = ev.target.closest('[data-jump-tab]');
      if (jumpBtn) {
        const targetTab = jumpBtn.getAttribute('data-jump-tab');
        const scenario = jumpBtn.getAttribute('data-scenario') || undefined;
        activateTab(targetTab, { scenario: scenario });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    if (typeof window.Bai28.initVideo === 'function') window.Bai28.initVideo();
    if (typeof window.Bai28.initTheory === 'function') window.Bai28.initTheory();
    if (typeof window.Bai28.initPractice === 'function') window.Bai28.initPractice();
    if (typeof window.Bai28.initGames === 'function') window.Bai28.initGames();
    if (typeof window.Bai28.initTeacher === 'function') window.Bai28.initTeacher();

    const hashTab = (window.location.hash || '').replace('#', '');
    if (['video', 'theory', 'practice', 'games'].includes(hashTab)) {
      activateTab(hashTab, { updateHash: false });
    } else {
      activateTab('video', { updateHash: false });
    }

    updateGlobalProgressUI();
  });
})();
