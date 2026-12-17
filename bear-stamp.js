/* きらプリ♡ — 採用された茶色の縁取りつき、くまPNGを使用（ほかのスタンプは変更しない） */
(() => {
  'use strict';
  const asset = 'assets/stamps/bear.png?v=20261217-1';
  const bear = new Image();
  bear.src = asset;
  const previousStampButton = stampButton;
  stampButton = function(v) {
    if (v !== 'animal:bear') return previousStampButton(v);
    const button = kButton('', () => { stamp = v; kRender(); }, stamp === v, 'animal-preview');
    button.title = 'くま';
    button.setAttribute('aria-label', 'くま');
    const preview = document.createElement('img');
    preview.src = asset;
    preview.alt = '';
    preview.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;pointer-events:none';
    button.append(preview);
    return button;
  };
  const previousDraw = draw;
  draw = function(q) {
    if (mode === 'stamp' && stamp === 'animal:bear' &&
        bear.complete && bear.naturalWidth > 0) {
      const width = size * Math.max(a.width, a.height) / 800 * 1.8;
      const height = width * bear.naturalHeight / bear.naturalWidth;
      a.getContext('2d').drawImage(bear, q[0] - width / 2, q[1] - height / 2, width, height);
      last = q;
      return;
    }
    return previousDraw(q);
  };
})();
