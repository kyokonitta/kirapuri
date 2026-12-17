/* きらプリ♡ — 承認された白い顔・閉じた口の犬PNGを利用。他の動物はそのまま。 */
(() => {
  'use strict';
  const asset = 'assets/stamps/dog.png?v=20261217-1';
  const dog = new Image();
  dog.src = asset;
  const previousStampButton = stampButton;
  stampButton = function(v) {
    if (v !== 'animal:dog') return previousStampButton(v);
    const button = kButton('', () => { stamp = v; kRender(); }, stamp === v, 'animal-preview');
    button.title = 'いぬ';
    button.setAttribute('aria-label', 'いぬ');
    const preview = document.createElement('img');
    preview.src = asset;
    preview.alt = '';
    preview.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;pointer-events:none';
    button.append(preview);
    return button;
  };
  const previousDraw = draw;
  draw = function(q) {
    if (mode === 'stamp' && stamp === 'animal:dog' &&
        dog.complete && dog.naturalWidth > 0) {
      const width = size * Math.max(a.width, a.height) / 800 * 1.8;
      const height = width * dog.naturalHeight / dog.naturalWidth;
      a.getContext('2d').drawImage(dog, q[0] - width / 2, q[1] - height / 2, width, height);
      last = q;
      return;
    }
    return previousDraw(q);
  };
})();
