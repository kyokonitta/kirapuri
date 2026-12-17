/* きらプリ♡ — 一発採用のペンギンPNGを使用。うさぎ含め他のスタンプは変更しない */
(() => {
  'use strict';
  const asset = 'assets/stamps/penguin.png?v=20261217-1';
  const penguin = new Image();
  penguin.src = asset;
  const priorButton = stampButton;
  stampButton = function(v) {
    if (v !== 'animal:penguin') return priorButton(v);
    const button = kButton('', () => { stamp = v; kRender(); }, stamp === v, 'animal-preview');
    button.title = 'ペンギン';
    button.setAttribute('aria-label', 'ペンギン');
    const preview = document.createElement('img');
    preview.src = asset;
    preview.alt = '';
    preview.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;pointer-events:none';
    button.append(preview);
    return button;
  };
  const priorDraw = draw;
  draw = function(q) {
    if (mode === 'stamp' && stamp === 'animal:penguin' &&
        penguin.complete && penguin.naturalWidth > 0) {
      const width = size * Math.max(a.width, a.height) / 800 * 1.8;
      const height = width * penguin.naturalHeight / penguin.naturalWidth;
      a.getContext('2d').drawImage(penguin, q[0] - width / 2, q[1] - height / 2, width, height);
      last = q;
      return;
    }
    return priorDraw(q);
  };
})();
