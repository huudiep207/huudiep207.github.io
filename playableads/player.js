'use strict';
(() => {
  const landing = document.getElementById('landing');
  const stage = document.getElementById('stage');
  const game = document.getElementById('game');
  const loading = document.getElementById('loading');
  const failure = document.getElementById('load-error');
  const tip = document.getElementById('rotate-tip');
  const buildVersion = '20261217-level2-bee-timing';
  let playing = false;
  let tipTimer;
  let session = 0;
  let loadAttempt = 0;
  let loadTimer;
  let readyTimer;
  let engine;
  const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement;
  async function leaveFullscreen() {
    const leave = document.exitFullscreen || document.webkitExitFullscreen;
    try { if (fullscreenElement() === stage && leave) await leave.call(document); } catch { /* Already exited. */ }
  }
  function fit() {
    if (!playing) return;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    stage.style.setProperty('--surface-width', `${width}px`);
    stage.style.setProperty('--surface-height', `${height}px`);
    // Transform the iframe, so native browser hit testing also transforms touches.
    const portrait = height > width;
    stage.classList.toggle('virtual-landscape', portrait);
    if (!portrait) tip.hidden = true;
  }
  function clearLoadWatch() {
    clearTimeout(loadTimer);
    clearInterval(readyTimer);
  }
  function showLoadError() {
    if (!playing) return;
    clearLoadWatch();
    loading.hidden = true;
    failure.hidden = false;
    game.src = 'about:blank';
  }
  function loadGame() {
    clearLoadWatch();
    const attempt = ++loadAttempt;
    failure.hidden = true;
    loading.hidden = false;
    game.src = `game-20261217-level2-bee-timing/index.html?v=${buildVersion}`;
    loadTimer = setTimeout(() => {
      if (playing && attempt === loadAttempt) showLoadError();
    }, 30000);
    readyTimer = setInterval(() => {
      if (!playing || attempt !== loadAttempt) return;
      try {
        const scene = engine?.director?.getScene();
        const round = scene?.getChildByName('Canvas')?.getChildByName('GameRoot')?.getComponent('GameRound');
        if (round?.enabled && round.bee) {
          clearLoadWatch();
          loading.hidden = true;
          failure.hidden = true;
        }
      } catch { /* A browser error document is handled by the timeout. */ }
    }, 150);
  }
  async function enter() {
    if (playing) return;
    playing = true;
    const token = ++session;
    landing.hidden = true;
    stage.hidden = false;
    document.body.classList.add('playing');
    fit();
    const request = stage.requestFullscreen || stage.webkitRequestFullscreen;
    let fullscreen;
    try { fullscreen = request ? request.call(stage, { navigationUI: 'hide' }) : Promise.resolve(); }
    catch { fullscreen = Promise.resolve(); }
    loadGame();
    try {
      await fullscreen;
      if (!playing || token !== session) {
        // Fullscreen can finish after the user has already pressed Exit.
        if (!playing) await leaveFullscreen();
        return;
      }
      if (screen.orientation?.lock) await screen.orientation.lock('landscape');
    } catch { /* The CSS landscape fallback is already in place. */ }
    if (!playing || token !== session) return;
    fit();
    if (stage.classList.contains('virtual-landscape')) {
      tip.hidden = false;
      clearTimeout(tipTimer);
      tipTimer = setTimeout(() => { tip.hidden = true; }, 4500);
    }
    document.getElementById('exit').focus({ preventScroll: true });
  }
  async function exit() {
    playing = false;
    const token = ++session;
    loadAttempt++;
    clearLoadWatch();
    clearTimeout(tipTimer);
    tip.hidden = true;
    game.src = 'about:blank';
    stage.hidden = true;
    landing.hidden = false;
    document.body.classList.remove('playing');
    try { screen.orientation?.unlock?.(); } catch { /* Unsupported. */ }
    await leaveFullscreen();
    if (!playing && session === token) document.getElementById('play').focus({ preventScroll: true });
  }
  game.addEventListener('load', () => {
    if (!playing || game.getAttribute('src') === 'about:blank') return;
    try {
      const doc = game.contentDocument;
      if (doc?.URL === 'about:blank') return;
      if (doc && !doc.getElementById('GameCanvas')) { showLoadError(); return; }
      const system = game.contentWindow?.System;
      if (system) system.import('cc').then(value => { engine = value; }).catch(() => {});
    } catch { /* Wait for the timeout on cross-origin browser error pages. */ }
  });
  game.addEventListener('error', showLoadError);
  document.getElementById('play').addEventListener('click', enter);
  document.getElementById('retry').addEventListener('click', loadGame);
  document.getElementById('exit').addEventListener('click', exit);
  window.addEventListener('resize', fit);
  window.visualViewport?.addEventListener('resize', fit);
  document.addEventListener('fullscreenchange', fit);
  document.addEventListener('webkitfullscreenchange', fit);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && playing) exit(); });
  if (typeof ResizeObserver === 'function') new ResizeObserver(fit).observe(stage);
})();
