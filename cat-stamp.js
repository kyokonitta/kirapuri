/* きらプリ♡ — 承認されたシンプルねこのPNGを使用。パンダ・他スタンプは変更しない */
(() => {
  'use strict';
  const asset = 'assets/stamps/cat.png?v=20261217-1';
  const cat = new Image();
  cat.src = asset;
  const previousStampButton = stampButton;
  stampButton = function(v) {
    if (v !== 'animal:cat') return previousStampButton(v);
    const button = kButton('', () => { stamp = v; kRender(); }, stamp === v, 'animal-preview');
    button.title = 'ねこ';
    button.setAttribute('aria-label', 'ねこ');
    const preview = document.createElement('img');
    preview.src = asset;
    preview.alt = '';
    preview.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;pointer-events:none';
    button.append(preview);
    return button;
  };
  const previousDraw = draw;
  draw = function(q) {
    if (mode === 'stamp' && stamp === 'animal:cat' &&
        cat.complete && cat.naturalWidth > 0) {
      const width = size * Math.max(a.width, a.height) / 800 * 1.8;
      const height = width * cat.naturalHeight / cat.naturalWidth;
      a.getContext('2d').drawImage(cat, q[0] - width / 2, q[1] - height / 2, width, height);
      last = q;
      return;
    }
    return previousDraw(q);
  };
})();
