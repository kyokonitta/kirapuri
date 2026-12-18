/* きらプリ♡ — 採用済み「なかよし」C / A+B 画像を使った2種類の文字スタンプ。 */
(() => {
  'use strict';
  const options=STAMP_SECTIONS['ことば'];
  const oldIndex=options.indexOf('なかよし');
  if(oldIndex<0)return;
  const specs={
    'nakayoshi:C':{label:'シンプルぷく',src:'assets/stamps/nakayoshi-simple.webp?v=20261219',ratio:297/900},
    'nakayoshi:AB':{label:'ミックスポップ',src:'assets/stamps/nakayoshi-pop.webp?v=20261219',ratio:425/900}
  };
  options.splice(oldIndex,1,...Object.keys(specs));
  if(stamp==='なかよし')stamp='nakayoshi:C';
  const cache=new Map();
  let selectedInk='#ff56a9';
  const isVariant=x=>Object.prototype.hasOwnProperty.call(specs,x);
  const clamp=v=>Math.min(1,Math.max(0,v));
  function rgbToHsl(r,g,b){
    r/=255;g/=255;b/=255;
    const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2;
    let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));
      switch(max){case r:h=((g-b)/d)%6;break;case g:h=(b-r)/d+2;break;default:h=(r-g)/d+4;}
      h=(h*60+360)%360;
    }return[h,s,l];
  }
  function hslToRgb(h,s,l){
    const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;
    const z=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];
    return z.map(v=>Math.round((v+m)*255));
  }
  function recolor(img,ink){
    if(!img.complete||!img.naturalWidth)return null;
    const cv=document.createElement('canvas');cv.width=img.naturalWidth;cv.height=img.naturalHeight;
    const c=cv.getContext('2d');c.drawImage(img,0,0);
    // 元のピンクは承認画像のグラデーションをそのまま使う。
    if(ink==='#ff56a9')return cv;
    const target=ink.replace('#','').match(/.{2}/g).map(v=>parseInt(v,16));
    const [h,s,l]=rgbToHsl(...target),pixels=c.getImageData(0,0,cv.width,cv.height),data=pixels.data;
    for(let i=0;i<data.length;i+=4){
      const R=data[i],G=data[i+1],B=data[i+2];
      if(data[i+3]<10)continue;
      // ピンク部分だけ。茶色の輪郭、白フチ・ハイライト、黄色い星は維持。
      if(!(R>125&&R-G>38&&B-G>18&&B>65))continue;
      const [ph,ps,pl]=rgbToHsl(R,G,B);
      // ピンクの明暗差と軽いプリッとした陰影は保つ。
      const newL=clamp(l+(pl-.61)*.72);
      const newS=clamp(s*(.78+ps*.22));
      const [rr,gg,bb]=hslToRgb(h,newS,newL);
      data[i]=rr;data[i+1]=gg;data[i+2]=bb;
    }
    c.putImageData(pixels,0,0);return cv;
  }
  function art(value){
    const key=value+'|'+selectedInk;if(cache.has(key))return cache.get(key);
    const spec=specs[value],pic=spec.image;
    if(!pic?.complete||!pic.naturalWidth)return null;
    const cv=recolor(pic,selectedInk);if(!cv)return null;
    if(cache.size>30)cache.delete(cache.keys().next().value);
    cache.set(key,cv);return cv;
  }
  const previousButton=stampButton;
  stampButton=function(value){
    if(!isVariant(value))return previousButton(value);
    const spec=specs[value];
    const button=kButton('',()=>{stamp=value;kRender()},stamp===value,'word-sticker-preview nakayoshi-choice');
    button.title='なかよし '+spec.label;
    button.setAttribute('aria-label',button.title);
    const cv=document.createElement('canvas');cv.width=216;cv.height=120;
    const pic=art(value),ctx=cv.getContext('2d');
    if(pic){const width=210,height=width*spec.ratio;ctx.drawImage(pic,3,(118-height)/2,width,height);}
    else{ctx.font='bold 25px sans-serif';ctx.fillStyle='#e93596';ctx.textAlign='center';ctx.fillText('なかよし',108,66);}
    button.append(cv);
    const label=document.createElement('span');label.className='nakayoshi-variant-label';label.textContent=spec.label;
    button.append(label);
    return button;
  };
  // 既存の「ことば」12色の丸パレットと色を共有する。クリック直前に取得。
  $('options').addEventListener('click',e=>{
    const dot=e.target.closest?.('.word-color-dot');
    if(dot)selectedInk=dot.style.getPropertyValue('--dot')||selectedInk;
  },true);
  const previousDraw=draw;
  draw=function(q){
    if(mode!=='stamp'||!isVariant(stamp))return previousDraw(q);
    const pic=art(stamp),spec=specs[stamp];
    if(!pic){last=q;return;}
    const d=size*Math.max(a.width,a.height)/800;
    const width=Math.min(a.width*.84,d*4.8),height=width*spec.ratio;
    const c=a.getContext('2d');
    c.drawImage(pic,q[0]-width/2,q[1]-height/2,width,height);
    last=q;
  };
  const style=document.createElement('style');
  style.textContent=`
    .option-grid .nakayoshi-choice{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2px!important;gap:0;aspect-ratio:auto!important;min-height:86px}
    .option-grid .nakayoshi-choice canvas{height:64px;width:100%;object-fit:contain;background:transparent;pointer-events:none}
    .nakayoshi-variant-label{font:bold 10px sans-serif;color:#9d4d7d;padding:0 0 2px;pointer-events:none}
    .nakayoshi-choice.selected .nakayoshi-variant-label{color:#bc287b}
  `;
  document.head.append(style);
  for(const spec of Object.values(specs)){
    const img=new Image();spec.image=img;
    img.onload=()=>{cache.clear();if(mode==='stamp'&&stampSection==='ことば')kRender();};
    img.onerror=()=>{console.warn('なかよしスタンプ画像を開けませんでした',spec.src);};
    img.src=spec.src;
  }
  if(mode==='stamp'&&stampSection==='ことば')kRender();
})();
