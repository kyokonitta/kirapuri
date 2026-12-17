/* きらプリ♡: 承認されたパンダのPNGをそのままスタンプに使用（ほかの動物は変更しない） */
(() => {
  'use strict';
  const asset = 'assets/stamps/panda.png?v=20261217-1';
  const panda = new Image();
  panda.src = asset;
  const originalStampButton = stampButton;
  stampButton = function(v) {
    if (v !== 'animal:panda') return originalStampButton(v);
    const button = kButton('', () => { stamp = v; kRender(); }, stamp === v, 'animal-preview');
    button.title = 'パンダ';
    button.setAttribute('aria-label', 'パンダ');
    const preview = document.createElement('img');
    preview.src = asset;
    preview.alt = '';
    preview.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;pointer-events:none';
    button.append(preview);
    return button;
  };
  const originalDraw = draw;
  draw = function(q) {
    if (mode === 'stamp' && stamp === 'animal:panda' &&
        panda.complete && panda.naturalWidth > 0) {
      const width = size * Math.max(a.width, a.height) / 800 * 1.8;
      const height = width * panda.naturalHeight / panda.naturalWidth;
      a.getContext('2d').drawImage(panda, q[0] - width / 2, q[1] - height / 2, width, height);
      last = q;
      return;
    }
    return originalDraw(q);
  };
})();
