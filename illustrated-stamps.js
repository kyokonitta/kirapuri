// 「スタンプ」だけに使う絵柄。「えもじ」は端末の絵文字のままにする。
(() => {
  'use strict';
  const designs = [
    ['unicorn', 'ユニコーン', '🦄'],
    ['pair-hearts', 'ふたつのハート', '💕'],
    ['ribbon', 'リボン', '🎀'],
    ['blossom', 'さくら', '🌸'],
    ['rainbow', 'にじ', '🌈'],
    ['star', 'おほしさま', '⭐'],
    ['layered-heart', 'かさねハート', '💗']
  ];
  const images = new Map();
  for (const [name, label, fallback] of designs) {
    const image = new Image();
    image.src = 'assets/stamps/' + name + '.png?v=1';
    images.set('illustration:' + name, { image, label, fallback });
  }
  const stamps = STAMP_SECTIONS['スタンプ'];
  for (const [name, , symbol] of designs) {
    const index = stamps.indexOf(symbol);
    if (index >= 0) stamps[index] = 'illustration:' + name;
  }
  stamps.splice(1, 0, 'illustration:unicorn');
  if (stamp === '💗') stamp = 'illustration:layered-heart';

  const makeButton = stampButton;
  stampButton = function (value) {
    const item = images.get(value);
    if (!item) return makeButton(value);
    const button = kButton('', () => { stamp = value; kRender(); }, stamp === value, 'animal-preview');
    button.title = item.label;
    button.setAttribute('aria-label', item.label);
    const preview = new Image();
    preview.alt = item.fallback;
    preview.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;pointer-events:none';
    preview.src = item.image.src;
    button.append(preview);
    return button;
  };

  const drawOther = draw;
  draw = function (point) {
    const item = mode === 'stamp' && images.get(stamp);
    if (!item) return drawOther(point);
    const ctx = a.getContext('2d');
    const d = size * Math.max(a.width, a.height) / 800 * 1.8;
    if (item.image.complete && item.image.naturalWidth) {
      ctx.drawImage(item.image, point[0] - d / 2, point[1] - d / 2, d, d);
    } else {
      ctx.save();
      ctx.font = d * 0.8 + 'px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.fallback, ...point);
      ctx.restore();
    }
    last = point;
  };
})();
