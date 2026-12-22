/* Browser lifecycle adapter; movement, collision and world generation stay in js/. */
// The desktop keyboard helper cancels every key. Let browser navigation and
// shortcuts bypass it while keeping the original game-key handlers unchanged.
const gameKeys = new Set([37, 38, 39, 40, 77, 82, 81, 27]);
for (const type of ['keydown', 'keyup']) {
  window.addEventListener(type, event => {
    if (!gameKeys.has(event.keyCode) || event.ctrlKey || event.metaKey || event.altKey) event.stopImmediatePropagation();
  }, true);
}
window.addEventListener('blur', () => {
  for (const name of ['left', 'right', 'up', 'down', 'map', 'esc', 'reset', 'newg']) {
    const key = window[name];
    if (!key || typeof key !== 'object') continue;
    key.isDown = false;
    key.isUp = true;
  }
  if (window.dude) {
    window.dude.vx = 0;
    window.dude.vy = 0;
  }
});
let failed = false;
function reportError() {
  failed = true;
  const panel = document.getElementById('game-error');
  if (panel) panel.hidden = false;
  parent.postMessage({type: 'dfg-game-error'}, location.origin);
}
document.addEventListener('DOMContentLoaded', () => { if (failed) reportError(); });
window.addEventListener('error', reportError);
if (window.PIXI) {
  PIXI.loader.on('error', reportError);
  PIXI.loader.on('progress', loader => window.dfgLoading?.progress('Loading game artwork', loader.progress, 100));
  PIXI.loader.on('complete', () => {
  // Run after the original loader's setup callback, without changing that callback.
  queueMicrotask(() => {
    if (window.dude && !failed) parent.postMessage({type: 'dfg-game-ready'}, location.origin);
  });
  });
} else reportError();
