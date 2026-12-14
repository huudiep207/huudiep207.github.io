'use strict';
(() => {
  const landing = document.getElementById('landing');
  const stage = document.getElementById('stage');
  const game = document.getElementById('game');
  const loading = document.getElementById('loading');
  const tip = document.getElementById('rotate-tip');
  let playing = false;
  let tipTimer;
  let session = 0;
  function fit() {
    if (!playing) return;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    stage.style.setProperty('--surface-width', `${width}px`);
    stage.style.setProperty('--surface-height', `${height}px`);
    // Rotate the entire iframe when OS orientation locking is unavailable.
    // The browser maps touch coordinates into the iframe's landscape viewport.
    const portrait = height > width;
    stage.classList.toggle('virtual-landscape', portrait);
    if (!portrait) tip.hidden = true;
  }
  async function enter() {
    if (playing) return;
    playing = true;
    const token = ++session;
    landing.hidden = true;
    stage.hidden = false;
    document.body.classList.add('playing');
    loading.hidden = false;
    fit();
    const request = stage.requestFullscreen || stage.webkitRequestFullscreen;
    let fullscreen;
    try { fullscreen = request ? request.call(stage, { navigationUI: 'hide' }) : Promise.resolve(); }
    catch { fullscreen = Promise.resolve(); }
    game.src = 'game/index.html';
    try {
      await fullscreen;
      if (playing && token === session && screen.orientation?.lock) await screen.orientation.lock('landscape');
    } catch { /* Browser restriction: CSS landscape fallback is already in place. */ }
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
    session++;
    clearTimeout(tipTimer);
    tip.hidden = true;
    game.src = 'about:blank';
    stage.hidden = true;
    landing.hidden = false;
    document.body.classList.remove('playing');
    try { screen.orientation?.unlock?.(); } catch { /* Unsupported. */ }
    try { if (document.fullscreenElement) await document.exitFullscreen(); } catch { /* Already exited. */ }
    document.getElementById('play').focus({ preventScroll: true });
  }
  game.addEventListener('load', () => { if (playing && game.getAttribute('src') !== 'about:blank') loading.hidden = true; });
  document.getElementById('play').addEventListener('click', enter);
  document.getElementById('exit').addEventListener('click', exit);
  window.addEventListener('resize', fit);
  window.visualViewport?.addEventListener('resize', fit);
  document.addEventListener('fullscreenchange', fit);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && playing) exit(); });
  new ResizeObserver(fit).observe(stage);
})();
