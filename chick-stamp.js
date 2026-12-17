/* きらプリ♡ — 採用された黄色いひよこのPNGを使用。うさぎ・ほかの動物は未変更。 */
(() => {
  'use strict';
  const asset = 'assets/stamps/chick.png?v=20261217-1';
  const chick = new Image();
  chick.src = asset;
  const priorButton = stampButton;
  stampButton = function(v) {
    if (v !== 'animal:chick') return priorButton(v);
    const button = kButton('', () => { stamp = v; kRender(); }, stamp === v, 'animal-preview');
    button.title = 'ひよこ';
    button.setAttribute('aria-label', 'ひよこ');
    const preview = document.createElement('img');
    preview.src = asset;
    preview.alt = '';
    preview.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;pointer-events:none';
    button.append(preview);
    return button;
  };
  const priorDraw = draw;
  draw = function(q) {
    if (mode === 'stamp' && stamp === 'animal:chick' &&
        chick.complete && chick.naturalWidth > 0) {
      const width = size * Math.max(a.width, a.height) / 800 * 1.8;
      const height = width * chick.naturalHeight / chick.naturalWidth;
      a.getContext('2d').drawImage(chick, q[0] - width / 2, q[1] - height / 2, width, height);
      last = q;
      return;
    }
    return priorDraw(q);
  };
})();
