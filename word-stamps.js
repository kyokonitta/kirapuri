/* きらプリ♡ — ことばスタンプ。ノーマルペンと同じ KC の12色を使う。 */
(() => {
  'use strict';
  const WORDS = new Set(STAMP_SECTIONS['ことば']);
  const INK = '#624657';
  let wordColor = '#ff56a9';
  const cache = new Map();
  const variants = {
    'LOVE':             { shape:'cloud',     layout:'love',   tilt:-.035, decor:'hearts' },
    'だいすき♡':         { shape:'pill',      layout:'heart',  tilt:.04, decor:'ribbon' },
    'なかよし':           { shape:'wavy',      layout:'arch',   tilt:-.05, decor:'stars' },
    'かわいい♡':         { shape:'cloud',     layout:'cute',   tilt:.03, decor:'bows' },
    'すき♡':             { shape:'heart',     layout:'heart',  tilt:-.065, decor:'sparkles' },
    'たのしい':           { shape:'burst',     layout:'dance',  tilt:.015, decor:'stars' },
    'ありがとう♡':       { shape:'ticket',    layout:'thanks', tilt:-.02, decor:'flowers' },
    'だいすき':           { shape:'double',    layout:'dance',  tilt:.045, decor:'hearts' },
    'BEST FRIENDS':     { shape:'banner',    layout:'english',tilt:-.035, decor:'sparkles' }
  };
  function mix(first, second, amount) {
    const a = first.replace('#',''), b = second.replace('#','');
    const x = [0,2,4].map(i => Math.round(parseInt(a.slice(i,i+2),16)*(1-amount) + parseInt(b.slice(i,i+2),16)*amount));
    return '#' + x.map(v=>v.toString(16).padStart(2,'0')).join('');
  }
  function path(c, shape) {
    c.beginPath();
    if (shape === 'heart') {
      c.moveTo(180,157);c.bezierCurveTo(124,134,55,82,71,46);
      c.bezierCurveTo(87,8,142,21,180,51);c.bezierCurveTo(218,21,273,8,289,46);
      c.bezierCurveTo(305,82,236,134,180,157);c.closePath();
    } else if (shape === 'burst') {
      const sides=24;
      for(let i=0;i<sides;i++) { const a=Math.PI*2*i/sides-Math.PI/2,r=i%2?72:84;
        const x=180+Math.cos(a)*r*1.76,y=99+Math.sin(a)*r;
        if(i===0)c.moveTo(x,y);else c.lineTo(x,y);
      }c.closePath();
    } else if (shape==='cloud') {
      c.moveTo(78,146);c.bezierCurveTo(29,150,27,98,66,83);
      c.bezierCurveTo(40,44,95,19,127,42);c.bezierCurveTo(149,10,196,9,218,41);
      c.bezierCurveTo(264,10,313,43,297,84);c.bezierCurveTo(340,107,316,163,270,150);
      c.bezierCurveTo(223,177,126,171,78,146);c.closePath();
    } else if(shape==='wavy') {
      const n=72;
      for(let i=0;i<=n;i++){const a=2*Math.PI*i/n,r=1+0.035*Math.sin(9*a);
        const x=180+Math.cos(a)*148*r,y=101+Math.sin(a)*69*r;
        if(!i)c.moveTo(x,y);else c.lineTo(x,y);
      }c.closePath();
    } else if(shape==='ticket') {
      c.moveTo(55,51);c.quadraticCurveTo(55,37,72,37);c.lineTo(286,37);
      c.quadraticCurveTo(305,37,305,54);c.lineTo(305,80);
      c.quadraticCurveTo(287,100,305,119);c.lineTo(305,143);
      c.quadraticCurveTo(305,161,286,161);c.lineTo(72,161);
      c.quadraticCurveTo(55,161,55,144);c.lineTo(55,118);
      c.quadraticCurveTo(73,100,55,80);c.closePath();
    } else if(shape==='banner') {
      c.moveTo(54,35);c.lineTo(297,29);c.lineTo(318,59);c.lineTo(301,92);
      c.lineTo(318,135);c.lineTo(296,167);c.lineTo(54,162);c.lineTo(37,134);
      c.lineTo(51,94);c.lineTo(37,59);c.closePath();
    } else if(shape==='double') {
      c.moveTo(62,127);c.bezierCurveTo(18,94,57,38,108,43);
      c.bezierCurveTo(145,13,190,37,194,56);
      c.bezierCurveTo(250,17,324,49,305,109);
      c.bezierCurveTo(296,162,232,173,173,154);
      c.bezierCurveTo(111,174,80,157,62,127);c.closePath();
    } else {
      c.moveTo(87,36);c.lineTo(271,40);c.bezierCurveTo(345,42,343,160,268,159);
      c.lineTo(91,163);c.bezierCurveTo(17,160,19,34,87,36);c.closePath();
    }
  }
  function base(c, conf, selected) {
    const tint=mix(selected,'#ffffff',.64), light=mix(selected,'#ffffff',.86);
    c.save(); c.lineJoin='round';c.lineCap='round';
    c.shadowColor='#9d588966';c.shadowBlur=9;c.shadowOffsetY=5;
    path(c,conf.shape); c.strokeStyle=tint;c.lineWidth=21;c.stroke();
    c.shadowBlur=0;c.shadowOffsetY=0;
    c.strokeStyle='#fffdfa';c.lineWidth=13;c.stroke();
    c.strokeStyle=INK;c.lineWidth=4;c.stroke();
    const g=c.createLinearGradient(60,35,260,161);
    g.addColorStop(0,'#fffdfb');g.addColorStop(1,light);
    c.fillStyle=g;c.fill();
    c.globalAlpha=.54;c.strokeStyle='#ffffff';c.lineWidth=3;
    c.beginPath();c.moveTo(90,59);c.quadraticCurveTo(154,32,219,56);c.stroke();
    c.restore();
  }
  function heart(c,x,y,s,fill){c.save();c.translate(x,y);c.scale(s/18,s/18);
    c.beginPath();c.moveTo(0,12);c.bezierCurveTo(-24,-1,-12,-15,0,-5);
    c.bezierCurveTo(12,-15,24,-1,0,12);c.closePath();
    c.fillStyle=fill;c.strokeStyle=INK;c.lineWidth=2.2;c.lineJoin='round';c.stroke();c.fill();
    c.strokeStyle='#fff';c.lineWidth=1.6;c.stroke();c.restore();}
  function star(c,x,y,s,fill){c.save();c.translate(x,y);c.beginPath();
    for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?s*.44:s;
      if(i===0)c.moveTo(Math.cos(a)*r,Math.sin(a)*r);else c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}
    c.closePath();c.fillStyle=fill;c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=2.8;c.stroke();c.fill();
    c.strokeStyle='#fff';c.lineWidth=1.4;c.stroke();c.restore();}
  function flower(c,x,y,s,fill){c.save();c.translate(x,y);
    for(let j=0;j<5;j++){const a=2*Math.PI*j/5;
      c.beginPath();c.arc(Math.cos(a)*s*.44,Math.sin(a)*s*.44,s*.36,0,Math.PI*2);
      c.fillStyle=fill;c.strokeStyle='#fffdfb';c.lineWidth=2;c.fill();c.stroke();}
    c.beginPath();c.arc(0,0,s*.25,0,7);c.fillStyle='#ffe782';c.fill();c.restore();}
  function bow(c,x,y,s,fill){c.save();c.translate(x,y);c.lineWidth=2;c.strokeStyle=INK;
    c.fillStyle=fill;for(const k of [-1,1]){c.beginPath();c.moveTo(0,0);
      c.bezierCurveTo(k*s*1.25,-s*.9,k*s*1.4,s*.85,0,0);c.fill();c.stroke();}
    c.beginPath();c.arc(0,0,s*.23,0,7);c.fillStyle='#fff5e0';c.fill();c.restore();}
  function accents(c,kind,selected){const contrast=mix(selected,'#fff0a0',.4), pale=mix(selected,'#ffffff',.38);
    if(kind==='hearts'){heart(c,59,56,19,pale);heart(c,298,143,17,selected);star(c,301,53,10,'#ffe58a');}
    if(kind==='ribbon'){bow(c,83,42,13,pale);heart(c,295,138,18,selected);star(c,274,53,10,contrast);}
    if(kind==='stars'){star(c,65,47,13,'#ffe582');star(c,293,147,11,selected);heart(c,283,50,12,pale);}
    if(kind==='bows'){bow(c,67,61,11,pale);heart(c,295,65,16,selected);flower(c,291,140,11,pale);}
    if(kind==='sparkles'){star(c,67,56,11,'#ffe582');star(c,294,60,13,pale);star(c,277,140,8,selected);}
    if(kind==='flowers'){flower(c,70,45,13,pale);flower(c,294,143,12,selected);heart(c,278,48,12,pale);}
  }
  function textFace(c,fontSize) {
    c.font='900 '+fontSize+'px ui-rounded, "Hiragino Maru Gothic ProN", "Zen Maru Gothic", "Arial Rounded MT Bold", system-ui, sans-serif';
  }
  function line(c,str,centerY,color,opts={}){
    const maxWidth=opts.maxWidth||274, baseSize=opts.size||62;
    textFace(c,baseSize);
    const chars=Array.from(str), kerning=opts.kerning??-1.6;
    const base=chars.map(ch=>Math.max(10,c.measureText(ch).width));
    const natural=base.reduce((s,x)=>s+x,0)+kerning*Math.max(0,chars.length-1);
    const scale=Math.min(1,maxWidth/Math.max(1,natural));
    const fsize=baseSize*scale; textFace(c,fsize);
    const widths=chars.map(ch=>Math.max(9,c.measureText(ch).width));
    const spacing=kerning*scale, full=widths.reduce((s,x)=>s+x,0)+spacing*Math.max(0,chars.length-1);
    let cursor=180-full/2;
    c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineCap='round';
    const tint=mix(color,'#ffffff',.55);
    for(let i=0;i<chars.length;i++){
      const ch=chars[i],mid=cursor+widths[i]/2,up=opts.wave?(Math.sin(i*1.35)*5):0;
      const shift=opts.arch?Math.abs(i-(chars.length-1)/2)*3:0;
      c.save();c.translate(mid,centerY+up+shift);
      c.rotate(((i%3)-1)*.04+(opts.tilt||0));
      c.scale(1,(i%4===2?1.055:1));
      c.strokeStyle=tint;c.lineWidth=fsize*.29;c.strokeText(ch,0,0);
      c.strokeStyle='#fffefc';c.lineWidth=fsize*.22;c.strokeText(ch,0,0);
      c.strokeStyle=INK;c.lineWidth=fsize*.1;c.strokeText(ch,0,0);
      c.fillStyle=color;c.fillText(ch,0,0);
      c.restore();cursor+=widths[i]+spacing;
    }
  }
  function drawSticker(c,word,color){const conf=variants[word]||{shape:'cloud',decor:'hearts',layout:'dance',tilt:0};
    base(c,conf,color);
    if(word==='LOVE') {
      line(c,'LOVE',100,color,{size:76,maxWidth:260,wave:true,tilt:conf.tilt});
    } else if(word==='BEST FRIENDS') {
      line(c,'BEST',75,color,{size:59,maxWidth:220,tilt:-.02});
      line(c,'FRIENDS',127,color,{size:43,maxWidth:259,wave:true,tilt:.025});
    } else if(word==='だいすき♡') {
      line(c,'だいすき',99,color,{size:62,maxWidth:243,wave:true,tilt:conf.tilt});
      heart(c,290,94,23,color);
    } else if(word==='すき♡') {
      line(c,'すき',99,color,{size:82,maxWidth:193,wave:true,tilt:conf.tilt});
      heart(c,275,91,24,color);
    } else if(word==='かわいい♡') {
      line(c,'かわいい',99,color,{size:61,maxWidth:243,wave:true,tilt:conf.tilt});
      heart(c,294,99,21,color);
    } else if(word==='ありがとう♡') {
      line(c,'ありがとう',99,color,{size:60,maxWidth:257,tilt:conf.tilt});
      heart(c,295,122,15,color);
    } else {
      line(c,word,99,color,{size:67,maxWidth:265,wave:conf.layout==='dance',arch:conf.layout==='arch',tilt:conf.tilt});
    }
    accents(c,conf.decor,color);
    if(word==='なかよし')star(c,177,32,10,'#ffe58a');
  }
  function sticker(word, ink){
    const key=word+'|'+ink; if(cache.has(key))return cache.get(key);
    const out=document.createElement('canvas');out.width=720;out.height=400;
    const ctx=out.getContext('2d');ctx.scale(2,2);drawSticker(ctx,word,ink);
    if(cache.size>=24)cache.delete(cache.keys().next().value);
    cache.set(key,out);return out;
  }
  const oldButton=stampButton;
  stampButton=function(value){
    if(!WORDS.has(value))return oldButton(value);
    const b=kButton('',()=>{stamp=value;kRender()},stamp===value,'word-sticker-preview');
    b.title=value;b.setAttribute('aria-label',value+' の文字スタンプ');
    const cv=document.createElement('canvas');cv.width=216;cv.height=120;
    cv.getContext('2d').drawImage(sticker(value,wordColor),0,0,216,120);
    b.append(cv);return b;
  };
  const oldRender=kRender;
  kRender=function(){
    oldRender();if(mode!=='stamp'||stampSection!=='ことば')return;
    const panel=$('options'),grid=panel.querySelector('.option-grid');if(!grid)return;
    grid.classList.add('word-sticker-grid');
    const colors=document.createElement('div');colors.className='word-color-palette';
    const label=document.createElement('span');label.className='word-color-label';label.textContent='いろ';colors.append(label);
    const swatches=document.createElement('div');swatches.className='word-color-swatches';
    for(const ink of KC){
      const b=document.createElement('button');b.type='button';b.className='word-color-dot'+(wordColor===ink?' selected':'');
      b.style.setProperty('--dot',ink);b.title=ink;b.setAttribute('aria-label','ことばのいろ '+ink);
      b.setAttribute('aria-pressed',String(wordColor===ink));
      b.onclick=()=>{wordColor=ink;kRender()};swatches.append(b);
    }
    colors.append(swatches);grid.before(colors);
    $('hint').textContent='ことばをえらんで、まるいいろをタップしてね♡';
  };
  const oldDraw=draw;
  draw=function(point){
    if(mode!=='stamp'||!WORDS.has(stamp))return oldDraw(point);
    const ctx=a.getContext('2d');
    const d=size*Math.max(a.width,a.height)/800;
    const width=Math.min(a.width*.84,d*4.8),height=width*400/720;
    ctx.drawImage(sticker(stamp,wordColor),point[0]-width/2,point[1]-height/2,width,height);
    last=point;
  };
  const css=document.createElement('style');css.textContent=`
    .word-color-palette{display:flex;align-items:center;gap:7px;margin:2px 0 7px;min-width:0}
    .word-color-label{font-size:12px;font-weight:800;color:#974d79;flex:none}
    .word-color-swatches{display:flex;align-items:center;gap:5px;min-width:0;overflow-x:auto;overscroll-behavior-x:contain;padding:3px 3px 5px;scrollbar-width:thin}
    .word-color-dot{width:27px;height:27px;min-width:27px;padding:0!important;border-radius:50%!important;background:var(--dot)!important;border:2px solid #fff!important;box-shadow:0 0 0 1px #cda9c2;flex:none;aspect-ratio:1}
    .word-color-dot.selected{outline:3px solid #c63183!important;outline-offset:1px;box-shadow:0 0 0 2px #fff!important}
    .word-color-dot:focus-visible{outline:3px solid #8b2d72!important;outline-offset:2px}
    .option-grid.word-sticker-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
    .option-grid .word-sticker-preview{aspect-ratio:1.8!important;padding:0!important;background:#fffafc!important;border-radius:11px;overflow:hidden}
    .option-grid .word-sticker-preview canvas{width:100%;height:100%;object-fit:contain;display:block;background:transparent;pointer-events:none}
    .option-grid .word-sticker-preview.selected{outline:2px solid #de3b97;background:#ffedf8!important}
  `;document.head.append(css);
  if(mode==='stamp')kRender();
})();