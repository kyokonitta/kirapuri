/* きらプリ♡ — 承認された耳の長いピンクうさぎ画像（ねこ・パンダ・他スタンプ変更なし） */
(() => {
  'use strict';
  const asset = 'assets/stamps/rabbit.png?v=20261217-2';
  const rabbit = new Image();
  rabbit.src = asset;
  const previousStampButton = stampButton;
  stampButton = function(v) {
    if (v !== 'animal:rabbit') return previousStampButton(v);
    const button = kButton('', () => { stamp = v; kRender(); }, stamp === v, 'animal-preview');
    button.title = 'うさぎ';
    button.setAttribute('aria-label', 'うさぎ');
    const preview = document.createElement('img');
    preview.src = asset;
    preview.alt = '';
    preview.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;pointer-events:none';
    button.append(preview);
    return button;
  };
  const previousDraw = draw;
  draw = function(q) {
    if (mode === 'stamp' && stamp === 'animal:rabbit' &&
        rabbit.complete && rabbit.naturalWidth > 0) {
      const width = size * Math.max(a.width, a.height) / 800 * 1.8;
      const height = width * rabbit.naturalHeight / rabbit.naturalWidth;
      a.getContext('2d').drawImage(rabbit, q[0] - width / 2, q[1] - height / 2, width, height);
      last = q;
      return;
    }
    return previousDraw(q);
  };
})();
