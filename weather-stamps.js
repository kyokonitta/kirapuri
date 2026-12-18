/* きらプリ♡ 天気スタンプ6種類。採用された透過PNGをそのまま表示・配置する。 */
(() => {
  'use strict';
  const VERSION = '20261218-1';
  const defs = [
    ['sun', 'おひさま', '☀️'],
    ['cloud', 'くも', '☁️'],
    ['rain', 'あめ・かさ', '☂️'],
    ['snow', 'ゆきだるま', '⛄'],
    ['thunder', 'かみなり', '⚡'],
    ['wind', 'かぜ', '🍃']
  ];
  const images = new Map();
  for (const [id, label, fallback] of defs) {
    const image = new Image();
    image.decoding = 'async';
    image.src = 'assets/stamps/weather-' + id + '.png?v=' + VERSION;
    images.set('weather:' + id, {image, label, fallback});
  }

  // 既存の絵柄は残し、メニューの先頭を「どうぶつ → アイコン → ゆめかわ」に整理。
  const former = STAMP_SECTIONS['スタンプ'] || [];
  const animals = former.filter(id => id.startsWith('animal:'));
  const dreamy = former.filter(id => id.startsWith('illustration:'));
  const other = former.filter(id => !id.startsWith('animal:') && !id.startsWith('illustration:'));
  const emoji = STAMP_SECTIONS['えもじ'] || [];
  const words = STAMP_SECTIONS['ことば'] || [];
  for (const key of Object.keys(STAMP_SECTIONS)) delete STAMP_SECTIONS[key];
  STAMP_SECTIONS['どうぶつ'] = animals;
  STAMP_SECTIONS['アイコン'] = defs.map(([id]) => 'weather:' + id);
  STAMP_SECTIONS['ゆめかわ'] = dreamy.concat(other);
  STAMP_SECTIONS['えもじ'] = emoji;
  STAMP_SECTIONS['ことば'] = words;
  if (!STAMP_SECTIONS[stampSection]) stampSection = 'どうぶつ';

  const previousStampButton = stampButton;
  stampButton = function(value) {
    const item = images.get(value);
    if (!item) return previousStampButton(value);
    const button = kButton('', () => { stamp = value; kRender(); }, stamp === value, 'animal-preview');
    button.title = item.label;
    button.setAttribute('aria-label', item.label);
    const preview = new Image();
    preview.src = item.image.src;
    preview.alt = item.label;
    preview.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;pointer-events:none';
    button.append(preview);
    return button;
  };

  const previousDraw = draw;
  draw = function(point) {
    const item = mode === 'stamp' ? images.get(stamp) : null;
    if (!item) return previousDraw(point);
    const ctx = a.getContext('2d');
    const d = size * Math.max(a.width, a.height) / 800 * 1.8;
    if (item.image.complete && item.image.naturalWidth) {
      ctx.drawImage(item.image, point[0] - d / 2, point[1] - d / 2, d, d);
    } else {
      ctx.save();
      ctx.font = d * 0.8 + 'px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.fallback, point[0], point[1]);
      ctx.restore();
    }
    last = point;
  };
  if (mode === 'stamp') kRender();
})();
