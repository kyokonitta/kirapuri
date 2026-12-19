/* きらプリ♡ v4 — 手描き風モチーフと、キラキラ専用アニメーション */
(() => {
  const INK = '#866273';
  const faces = {
    cat: ['#fff2e3','#ffe9d7'], rabbit: ['#fff2f8','#fbd8eb'],
    bear: ['#eec9ab','#dba783'], panda: ['#fffef9','#f7f0ef'],
    dog: ['#fff0de','#e7c4a6'], penguin: ['#dceafa','#a5c5e8'],
    chick: ['#fff6b6','#ffdf7b'], tabby: ['#ffe7c4','#f0bc83']
  };

  function outline(c, path, fill, width = 2.3) {
    c.save();
    c.shadowColor = '#e8a8c38a';
    c.shadowBlur = 5;
    c.shadowOffsetY = 2;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.lineWidth = width + 7;
    c.strokeStyle = '#fffdfa';
    c.stroke(path);
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.fillStyle = fill;
    c.fill(path);
    c.strokeStyle = INK;
    c.lineWidth = width;
    c.stroke(path);
    c.restore();
  }
  function shape(fn) {
    const p = new Path2D();
    fn(p);
    return p;
  }
  function mouth(c, k) {
    c.save(); c.strokeStyle = INK; c.lineCap = 'round';
    c.lineWidth = 1.65;
    if (k === 'chick' || k === 'penguin') {
      c.fillStyle = '#f7ad6b';
      const p = shape(p=>{p.moveTo(-5,13);p.quadraticCurveTo(0,10,5,13);p.quadraticCurveTo(1,21,-1,20);p.closePath()});
      c.fill(p); c.stroke(p);
    } else {
      c.fillStyle = k==='bear'?'#9c695c':'#c48998';
      c.beginPath(); c.moveTo(-3,12); c.quadraticCurveTo(0,9,3,12);c.quadraticCurveTo(0,16,-3,12);c.fill();
      c.beginPath();c.moveTo(0,14);c.quadraticCurveTo(-5,22,-9,17);
      c.moveTo(0,14);c.quadraticCurveTo(5,22,9,17);c.stroke();
    }
    c.restore();
  }
  function eye(c,x,y) {
    c.save();
    c.fillStyle = '#5f475a';
    c.beginPath();c.ellipse(x,y,3.5,4.8,-0.14,0,Math.PI*2);c.fill();
    c.fillStyle = '#fff';c.beginPath();c.arc(x-1.2,y-1.9,1.3,0,7);c.fill();
    c.restore();
  }

  stickerFace = function(c, k, x, y, d) {
    c.save(); c.translate(x,y+2); c.scale(d/100,d/100);
    const pair = faces[k] || faces.cat;
    const wash = c.createLinearGradient(-34,-37,35,38);
    wash.addColorStop(0,pair[0]); wash.addColorStop(1,pair[1]);
    if(k==='rabbit'){
      for(const side of [-1,1]){
        const e=shape(p=>{
          p.moveTo(side*13,-24);
          p.bezierCurveTo(side*22,-58,side*34,-60,side*34,-46);
          p.bezierCurveTo(side*35,-31,side*28,-19,side*24,-18);
          p.closePath()
        });
        outline(c,e,wash,2.2);
        c.strokeStyle='#f7adc9';c.lineWidth=5.5;c.lineCap='round';
        c.beginPath();c.moveTo(side*24,-40);c.quadraticCurveTo(side*29,-30,side*23,-23);c.stroke();
      }
    }
    if(k==='bear'||k==='panda'){
      for(const side of [-1,1]){
        const p=shape(p=>{
          p.moveTo(side*18,-25);p.bezierCurveTo(side*16,-49,side*44,-48,side*41,-29);
          p.quadraticCurveTo(side*36,-18,side*18,-25);p.closePath();
        });
        outline(c,p,k==='panda'?'#67616e':pair[1],2.2);
        if(k==='bear'){c.fillStyle='#f5c5b8';c.beginPath();c.arc(side*30,-34,6,0,7);c.fill()}
      }
    }
    if(k==='dog'){
      for(const side of [-1,1]){
        const p=shape(p=>{p.moveTo(side*26,-24);
          p.bezierCurveTo(side*53,-35,side*53,17,side*34,18);
          p.quadraticCurveTo(side*23,11,side*26,-24);p.closePath()});
        outline(c,p,'#d5a084',2.2);
      }
    }
    const head=shape(p=>{
      if(k==='cat'||k==='tabby'){
        p.moveTo(-39,-15);p.bezierCurveTo(-43,-28,-42,-49,-35,-47);
        p.bezierCurveTo(-28,-45,-22,-34,-16,-30);
        p.quadraticCurveTo(0,-34,16,-30);
        p.bezierCurveTo(24,-42,34,-49,38,-47);
        p.bezierCurveTo(44,-30,42,-21,39,-15);
      } else if(k==='chick'){
        p.moveTo(-39,-17);p.bezierCurveTo(-44,-41,-8,-41,-5,-41);
        p.quadraticCurveTo(-11,-52,-4,-48);p.quadraticCurveTo(0,-51,6,-42);
        p.quadraticCurveTo(15,-49,14,-39);p.bezierCurveTo(37,-36,43,-16,40,-3);
      } else {
        p.moveTo(-39,-13);p.bezierCurveTo(-42,-33,-20,-39,0,-37);
        p.bezierCurveTo(24,-39,43,-26,41,-4);
      }
      p.bezierCurveTo(46,19,33,38,15,40);
      p.bezierCurveTo(-3,46,-24,41,-34,31);
      p.bezierCurveTo(-44,20,-47,-2,-39,k==='cat'||k==='tabby'?-15:-13);
      p.closePath();
    });
    outline(c,head,wash,2.5);
    if(k==='cat'||k==='tabby'){
      c.fillStyle='#f5b6bf';
      for(const side of [-1,1]){
        const e=shape(p=>{p.moveTo(side*29,-36);p.quadraticCurveTo(side*36,-42,side*35,-29);p.lineTo(side*25,-24);p.closePath()});
        c.fill(e);
      }
    }
    if(k==='penguin'){
      c.fillStyle='#fffefb';
      c.beginPath();c.moveTo(-27,-11);
      c.bezierCurveTo(-14,-21,-4,-8,0,-13);
      c.bezierCurveTo(9,-24,27,-14,28,10);
      c.bezierCurveTo(23,42,-23,42,-30,15);
      c.quadraticCurveTo(-34,-1,-27,-11);c.fill();
    }
    if(k==='panda'){
      c.fillStyle='#85808d';
      for(const side of [-1,1]){
        c.beginPath();c.ellipse(side*15,0,10,13,side*.15,0,7);c.fill();
      }
    }
    if(k==='tabby'){
      c.strokeStyle='#d79664';c.lineCap='round';c.lineWidth=3;
      for(const tx of [-17,0,17]){
        c.beginPath();c.moveTo(tx*.94,-31);c.quadraticCurveTo(tx*.8,-25,tx*.6,-20);c.stroke();
      }
    }
    c.globalAlpha=.6;c.fillStyle='#ffb6c9';
    for(const side of [-1,1]){
      c.beginPath();c.ellipse(side*27,14,10,5.4,side*.1,0,7);c.fill();
      c.strokeStyle='#ee9bb7';c.lineWidth=.8;c.beginPath();
      c.moveTo(side*21,14);c.lineTo(side*25,15);c.stroke();
    }
    c.globalAlpha=1;
    eye(c,-14,2);eye(c,14,1.5);mouth(c,k);
    if(k==='cat'||k==='tabby'){
      c.strokeStyle=INK;c.lineWidth=1.15;c.lineCap='round';
      for(const side of [-1,1])for(const z of [-1,1]){
        c.beginPath();c.moveTo(side*20,13+z*3);
        c.quadraticCurveTo(side*32,10+z*7,side*43,13+z*8);c.stroke();
      }
    }
    c.restore();
  };

  function v4Heart(c,x,y,s,col) {
    c.save();c.translate(x,y);c.scale(s/20,s/20);
    const p=shape(p=>{
      p.moveTo(0,13);p.bezierCurveTo(-18,-1,-12,-11,-4,-9);
      p.quadraticCurveTo(0,-8,0,-3);p.quadraticCurveTo(8,-17,14,-8);
      p.bezierCurveTo(19,0,6,10,0,13);p.closePath();
    });
    c.fillStyle=col;c.fill(p);c.strokeStyle='#fffafc';c.lineWidth=1.7;c.stroke(p);
    c.restore();
  }
  function v4Bow(c,x,y,s,col) {
    c.save();c.translate(x,y);c.scale(s/20,s/20);
    c.lineJoin='round';c.lineWidth=1.8;c.strokeStyle='#c879a0';c.fillStyle=col;
    for(const side of [-1,1]){
      c.beginPath();c.moveTo(0,0);
      c.bezierCurveTo(side*19,-19,side*23,1,side*13,5);
      c.quadraticCurveTo(side*5,7,0,0);c.fill();c.stroke();
      c.beginPath();c.moveTo(side*3,4);
      c.quadraticCurveTo(side*6,20,side*12,15);
      c.lineTo(side*15,8);c.stroke();
    }
    c.fillStyle='#fff9e8';c.beginPath();c.ellipse(0,0,4.5,4,0,0,7);c.fill();
    c.restore();
  }
  function v4Flower(c,x,y,s,col) {
    c.save();c.translate(x,y);c.scale(s/20,s/20);
    c.fillStyle=col;c.strokeStyle='#fffdfb';c.lineWidth=1.9;
    for(let i=0;i<5;i++){
      c.save();c.rotate(i*Math.PI*2/5);
      c.beginPath();c.moveTo(-4,-3);
      c.bezierCurveTo(-13,-22,10,-25,6,-4);
      c.quadraticCurveTo(2,3,-4,-3);c.fill();c.stroke();c.restore();
    }
    c.fillStyle='#ffe69c';c.beginPath();c.arc(0,0,4,0,7);c.fill();c.restore();
  }
  function v4Cloud(c,x,y,s) {
    c.save();c.translate(x,y);c.scale(s/20,s/20);
    c.fillStyle='#fbfeff';c.strokeStyle='#a2c8f1';c.lineWidth=1.5;
    c.beginPath();c.moveTo(-17,8);c.bezierCurveTo(-27,-2,-10,-12,-4,-8);
    c.bezierCurveTo(1,-21,15,-15,14,-6);
    c.bezierCurveTo(27,-5,21,11,11,10);c.quadraticCurveTo(-7,12,-17,8);
    c.fill();c.stroke();c.restore();
  }
  function v4Star(c,x,y,s,col) {
    c.save();c.translate(x,y);c.fillStyle=col;c.strokeStyle='#fffdf9';c.lineWidth=Math.max(1,s*.15);
    c.beginPath();for(let i=0;i<10;i++){
      const t=-Math.PI/2+i*Math.PI/5, rr=i%2?s*.43:s;
      if(i===0)c.moveTo(Math.cos(t)*rr,Math.sin(t)*rr);
      else c.lineTo(Math.cos(t)*rr,Math.sin(t)*rr);
    }c.closePath();c.fill();c.stroke();c.restore();
  }
  function scallopedEdge(c,w,h,m,z) {
    const gap=Math.max(7,z*8);c.beginPath();
    for(let x=m;x<w-m;x+=gap){const end=Math.min(w-m,x+gap);c.moveTo(x,m);c.quadraticCurveTo((x+end)/2,m-z*2.2,end,m);
      c.moveTo(x,h-m);c.quadraticCurveTo((x+end)/2,h-m+z*2.2,end,h-m);}
    for(let y=m;y<h-m;y+=gap){const end=Math.min(h-m,y+gap);
      c.moveTo(m,y);c.quadraticCurveTo(m-z*2.2,(y+end)/2,m,end);
      c.moveTo(w-m,y);c.quadraticCurveTo(w-m+z*2.2,(y+end)/2,w-m,end);}
    c.stroke();
  }

  // ピンクリボン：採用デザイン（直線的な帯・平面色・ハイライトなし）
  // 描画サイズに応じて拡縮するため、縦長写真や小さなプレビューにも対応。
  function straightRibbonFrame(c,w,h) {
    const u=Math.min(w,h)/1000;
    const X=n=>n*u, edge=Math.max(20,Math.min(w,h)*.058);
    const L=edge, R=w-edge, T=edge, B=h-edge;
    c.save();c.lineJoin='round';c.lineCap='round';
    const dark='#9e3657', mid='#d85d91', pale='#ffd9e8', pink='#f995b8', white='#fff9eb';
    function polygon(points,fill,stroke=dark,sw=X(6)){
      c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
      c.fillStyle=fill;c.fill();if(sw){c.lineWidth=sw;c.strokeStyle=stroke;c.stroke();}
    }
    function line(points,col,width,dashes=null){
      c.beginPath();c.moveTo(...points[0]);for(let i=1;i<points.length;i++)c.lineTo(...points[i]);
      c.strokeStyle=col;c.lineWidth=width;c.setLineDash(dashes||[]);c.stroke();c.setLineDash([]);
    }
    function dot(x,y,r,fill=white,stroke=dark){
      c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();
      c.strokeStyle=stroke;c.lineWidth=X(3);c.stroke();
    }
    function heart(x,y,s){
      c.save();c.translate(x,y);c.scale(s,s);
      c.beginPath();c.moveTo(0,15);c.bezierCurveTo(-18,2,-21,-11,-10,-15);
      c.bezierCurveTo(-4,-17,0,-13,0,-10);
      c.bezierCurveTo(0,-13,5,-17,11,-15);
      c.bezierCurveTo(22,-11,17,2,0,15);
      c.fillStyle=pink;c.fill();c.strokeStyle=dark;c.lineWidth=2.4;c.stroke();c.restore();
    }
    function star(x,y,s){
      polygon([[x,y-s],[x+s*.36,y-s*.33],[x+s,y],[x+s*.36,y+s*.33],[x,y+s],[x-s*.36,y+s*.33],[x-s,y],[x-s*.36,y-s*.33]],'#ffe56b',dark,X(4));
    }
    function bow(x,y,s){
      c.save();c.translate(x,y);c.scale(s,s);
      // 左右のリボンと垂れた先。光沢線は入れない。
      polygon([[-7,5],[-50,65],[-71,46],[-84,49],[-45,-3]],pink,dark,5);
      polygon([[7,5],[50,65],[71,46],[84,49],[45,-3]],pink,dark,5);
      polygon([[-8,-5],[-50,-46],[-72,-52],[-77,-29],[-55,-4],[-13,13]],pink,dark,5);
      polygon([[8,-5],[50,-46],[72,-52],[77,-29],[55,-4],[13,13]],pink,dark,5);
      line([[-60,-25],[-24,0]],dark,3);line([[60,-25],[24,0]],dark,3);
      polygon([[-13,-10],[13,-10],[16,10],[0,16],[-16,10]],pink,dark,5);
      c.restore();
    }
    // 四辺は波形レースではなく、まっすぐなリボン状の帯にする。
    c.lineWidth=edge*.96;c.strokeStyle=pale;c.strokeRect(L,T,R-L,B-T);
    c.lineWidth=X(7);c.strokeStyle=dark;c.strokeRect(L-edge*.48,T-edge*.48,R-L+edge*.96,B-T+edge*.96);
    c.lineWidth=X(5);c.strokeStyle=mid;c.strokeRect(L-edge*.34,T-edge*.34,R-L+edge*.68,B-T+edge*.68);
    c.lineWidth=X(4);c.strokeStyle='#fff1f7';c.strokeRect(L-edge*.2,T-edge*.2,R-L+edge*.4,B-T+edge*.4);
    // 四辺に縫い目状のドット（写真エリアに入りすぎない）。
    c.strokeStyle='#ef7da5';c.lineWidth=X(4);c.setLineDash([X(2),X(17)]);
    c.strokeRect(L,T,R-L,B-T);c.setLineDash([]);
    // リボン端の折り返し（上・下）。
    const flap=X(75), fold=X(35);
    polygon([[L,T-edge*.7],[L-flap,T-edge*.7],[L-flap+fold,T],[L-flap,T+edge*.7],[L,T+edge*.7]],pale,dark,X(5));
    polygon([[R,T-edge*.7],[R+flap,T-edge*.7],[R+flap-fold,T],[R+flap,T+edge*.7],[R,T+edge*.7]],pale,dark,X(5));
    polygon([[L,B-edge*.7],[L-flap,B-edge*.7],[L-flap+fold,B],[L-flap,B+edge*.7],[L,B+edge*.7]],pale,dark,X(5));
    polygon([[R,B-edge*.7],[R+flap,B-edge*.7],[R+flap-fold,B],[R+flap,B+edge*.7],[R,B+edge*.7]],pale,dark,X(5));
    // ハートとパールを規則的に並べる。
    for(let i=1;i<=5;i++){
      const yy=T+(B-T)*i/6;
      if(i%2) {heart(L,yy,X(2.2));heart(R,yy,X(2.2));}
      else {dot(L,yy,X(12));dot(R,yy,X(12));}
    }
    for(let i=1;i<=5;i++)dot(L+(R-L)*i/6,B,X(10));
    // 上部のパールガーランド
    for(const dir of [-1,1]){
      const cx=w/2+dir*X(340);
      for(let i=0;i<=7;i++){
        const t=i/7,xx=cx+dir*(t-.5)*X(155),yy=T+X(5)+Math.sin(t*Math.PI)*X(40);
        dot(xx,yy,X(10),white,'#b67c89');
      }
      star(w/2+dir*X(400),T-X(4),X(21));
    }
    // 主役の大きなリボン、下部のハートと小リボン。
    bow(w/2,T-X(16),X(2.1));
    heart(L+X(50),B-X(8),X(5.2));
    dot(L+X(10),B+X(24),X(15));
    dot(L+X(44),B+X(35),X(14));
    star(L+X(185),B-X(54),X(25));
    star(R-X(185),B-X(54),X(25));
    bow(R-X(45),B-X(10),X(1.18));
    c.restore();
  }

  // ゆめのそら：虹とシャボン玉（星を使わず淡い水色を維持）
  function skyBubble(c,x,y,r){
    c.save();
    const fill=c.createRadialGradient(x-r*.32,y-r*.3,r*.05,x,y,r);
    fill.addColorStop(0,'rgba(255,255,255,.36)');
    fill.addColorStop(.65,'rgba(197,232,255,.26)');
    fill.addColorStop(1,'rgba(206,181,255,.46)');
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);
    c.fillStyle=fill;c.fill();
    c.lineWidth=Math.max(1,r*.15);
    c.strokeStyle='#c5b4f0';c.stroke();
    c.beginPath();c.arc(x,y,r*.78,Math.PI*1.04,Math.PI*1.55);
    c.strokeStyle='#ffd2f2';c.lineWidth=Math.max(1,r*.14);c.stroke();
    c.restore();
  }
  function skyRainbow(c,x,y,rx,ry){
    c.save();c.lineCap='butt';
    const colors=['#f3b0d6','#f9c4b5','#fff0a3','#bde8b9','#a9e5eb','#b1c9f8','#d7bbef'];
    for(let i=0;i<colors.length;i++){
      c.beginPath();c.ellipse(x,y,rx-i*rx*.083,ry-i*ry*.09,0,Math.PI,Math.PI*2);
      c.strokeStyle=colors[i];c.lineWidth=Math.max(1,rx*.08);c.stroke();
    }
    c.restore();
  }
  // ハピプリ♡ハート：ハピプリ版のピンクのハート枠（画像なし・コードだけで描く）
  function happyHeartFrame(c,w,h){
    const z=Math.max(3,Math.min(w,h)/35),t=z*3.4,r=t*.8;
    const heart=(x,y,s,fill)=>{
      c.beginPath();c.moveTo(x,y-.35*s);
      c.bezierCurveTo(x-.2*s,y-.85*s,x-s,y-.85*s,x-s,y-.2*s);
      c.bezierCurveTo(x-s,y+.3*s,x-.4*s,y+.55*s,x,y+s);
      c.bezierCurveTo(x+.4*s,y+.55*s,x+s,y+.3*s,x+s,y-.2*s);
      c.bezierCurveTo(x+s,y-.85*s,x+.2*s,y-.85*s,x,y-.35*s);
      c.closePath();
      c.lineWidth=Math.max(1.2,s*.34);c.strokeStyle='#fff';c.stroke();
      c.fillStyle=fill;c.fill();
      if(s>=3){c.beginPath();c.ellipse(x-s*.45,y-s*.4,s*.2,s*.12,-.6,0,Math.PI*2);c.fillStyle='rgba(255,255,255,.75)';c.fill();}
    };
    const inner=()=>{
      c.moveTo(t+r,t);c.arcTo(w-t,t,w-t,h-t,r);c.arcTo(w-t,h-t,t,h-t,r);
      c.arcTo(t,h-t,t,t,r);c.arcTo(t,t,w-t,t,r);c.closePath();
    };
    c.save();c.lineJoin='round';c.lineCap='round';
    const g=c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,'#ff8cc4');g.addColorStop(.5,'#ffd6ea');g.addColorStop(1,'#ff7ab8');
    c.beginPath();c.rect(0,0,w,h);inner();
    c.fillStyle=g;c.fill('evenodd');
    c.beginPath();inner();c.strokeStyle='#fff';c.lineWidth=Math.max(1,z*.5);c.stroke();
    const cols=['#ff4f9e','#ff8fc3','#ff6bb0'],sx=z*3.6,a=t*2.4;
    const nx=Math.max(1,Math.round((w-2*a)/sx)),ny=Math.max(1,Math.round((h-2*a)/sx));
    for(let i=0;i<=nx;i++){const x=a+(w-2*a)*i/nx;heart(x,t*.5,z*1.05,cols[i%3]);heart(x,h-t*.5,z*1.05,cols[(i+1)%3]);}
    for(let i=0;i<=ny;i++){const y=a+(h-2*a)*i/ny;heart(t*.5,y,z*1.05,cols[(i+2)%3]);heart(w-t*.5,y,z*1.05,cols[i%3]);}
    [[t*.95,t*.95],[w-t*.95,t*.95],[t*.95,h-t*.95],[w-t*.95,h-t*.95]].forEach(([x,y])=>heart(x,y,z*2,'#ff2f8e'));
    c.restore();
  }
  // 採用画像を直接重ねる。PNGが未登録・未読込の間は既存描画へフォールバックする。
  const approvedFrameImages={};
  const approvedFramePaths={
    0:'./assets/frames/pink-ribbon.png',
    1:'./assets/frames/sky-cloud-rainbow.png'
  };
  for(const [frameIndex,srcPath] of Object.entries(approvedFramePaths)){
    const image=new Image();
    image.onload=()=>{
      approvedFrameImages[frameIndex]=image;
      if(mode==='frame' && typeof kRender==='function')kRender();
    };
    image.onerror=()=>{ /* Keep existing illustrated frame if PNG is unavailable. */ };
    image.src=srcPath;
  }
  fancyFrame = function(c,w,h,which) {
    if(which===4){happyHeartFrame(c,w,h);return;}
    if((which===0||which===1)&&approvedFrameImages[which]){c.drawImage(approvedFrameImages[which],0,0,w,h);return;}
    if(which===0){straightRibbonFrame(c,w,h);return;}
    const j=Math.max(0,Math.min(3,which)),z=Math.max(.65,Math.min(w,h)/110);
    const colors=[
      ['#ffd6e9','#ef85b9','#fff0f8'],
      ['#c8e9ff','#81b7ee','#fff9db'],
      ['#e5d5ff','#bf9ae9','#fff0fb'],
      ['#bbf3e7','#79ccbf','#f9eaf6']
    ][j],m=z*6;
    c.save();c.lineCap='round';c.lineJoin='round';
    c.strokeStyle=colors[0];c.lineWidth=z*9;
    c.strokeRect(m,m,w-2*m,h-2*m);
    c.strokeStyle='#fffdfa';c.lineWidth=z*3;
    scallopedEdge(c,w,h,m,z);
    c.strokeStyle=colors[1];c.lineWidth=z*1.4;
    scallopedEdge(c,w,h,m,z);
    c.strokeStyle=colors[1];c.globalAlpha=.7;c.lineWidth=z;
    c.setLineDash([z*.8,z*4]);
    c.strokeRect(z*11,z*11,w-z*22,h-z*22);
    c.setLineDash([]);c.globalAlpha=1;
    const sides=Math.max(3,Math.floor((h-m*2)/(z*13)));
    for(let i=1;i<sides;i++){
      const y=m+(h-m*2)*i/sides;
      v4Heart(c,m,y,z*3.7,colors[2]);
      v4Heart(c,w-m,y,z*3.7,colors[2]);
    }
    const across=Math.max(3,Math.floor((w-m*2)/(z*17)));
    for(let i=1;i<across;i++){
      const x=m+(w-m*2)*i/across;
      if(j===1){skyBubble(c,x,m,z*3.5);skyBubble(c,x,h-m,z*3.2);}
      else if(j===2){v4Flower(c,x,m,z*4.5,'#f7addb');v4Flower(c,x,h-m,z*4.5,'#d3b6ff');}
      else {v4Heart(c,x,m,z*3.3,'#fff7fa');v4Heart(c,x,h-m,z*3.3,'#fff7fa');}
    }
    if(j===0){v4Bow(c,w/2,m,z*10,'#f6a6cb');v4Bow(c,w-m,h-m,z*8,'#ef9fc6');
      v4Heart(c,m*1.9,h-m*1.7,z*5.5,'#f596be');}
    if(j===1){
      // 虹を先に描き、雲が虹の端を隠す配置にする。
      skyRainbow(c,m*4.6,m*1.65,z*18,z*9.5);
      skyRainbow(c,w-m*4.5,h-m*1.55,z*18,z*9.5);
      v4Cloud(c,m*2.1,m*1.7,z*12);
      v4Cloud(c,w-m*1.6,h-m*1.8,z*10);
      const bubbles=[
        [w-m*1.4,m*1.1,5],[w-m*2.5,m*3.8,3.1],
        [m*1.5,h*.35,3.8],[w-m*1.3,h*.58,3.7],
        [m*1.6,h-m*2.7,4.8],[w*.45,h-m*1.1,3.8]
      ];
      for(const [x,y,r] of bubbles)skyBubble(c,x,y,z*r);
    }
    if(j===2){v4Flower(c,m*1.4,m*1.5,z*10,'#f7a2d9');v4Flower(c,w-m*1.3,h-m*1.6,z*10,'#bba5ed');
      v4Bow(c,w/2,h-m,z*8,'#efd0ff');}
    if(j===3){v4Bow(c,w/2,m,z*10,'#9ae7d9');v4Bow(c,m*1.3,h-m*1.4,z*7,'#f9c4dc');
      v4Heart(c,w-m*1.4,m*1.5,z*6,'#ffa6c7');}
    c.restore();
  };

  // 描画処理を分離。ペンの滑らかな線と写真本体は変更しない。
  const penOrStampDown=a.onpointerdown;
  const penOrStampMove=a.onpointermove;
  const penOrStampUp=a.onpointerup;
  let gesture=null;
  function addEffect(effect) {
    sparks.push(effect);
    if(sparks.length>320)sparks=sparks.slice(-320);
  }
  function fxSize(){return Math.max(8,(15+Number($('width').value)*2)*Math.max(a.width,a.height)/1950)}
  function spawn(q, i) {
    const sz=fxSize(),now=Date.now();
    if(kSpark===3){
      addEffect({effect:'bubble',x:q[0]+(Math.random()-.5)*sz*.8,
        y:q[1]+(Math.random()-.5)*sz*.6,r:sz*(.64+Math.random()*.72),
        born:now,seed:Math.random()*10});
    }else{
      addEffect({effect:'twinkle',kind:kSpark,x:q[0],y:q[1],
        r:sz*(.75+Math.random()*.5),born:now,seed:Math.random()*10});
    }
  }
  a.onpointerdown=function(e){
    if(mode!=='glitter')return penOrStampDown.call(a,e);
    if(active!==null)return;
    e.preventDefault();
    active=e.pointerId;
    a.setPointerCapture(active);
    remember();
    const q=pos(a,e),now=Date.now();
    if(kSpark===4){
      gesture={kind:'rainbow',last:q,fx:{effect:'rainbow',points:[q],r:fxSize(),born:now}};
      addEffect(gesture.fx);
    } else {
      gesture={kind:'particle',last:q,travel:0};
      spawn(q);
      if(kSpark===3){spawn([q[0]+fxSize()*.8,q[1]-fxSize()*.4]);}
    }
  };
  a.onpointermove=function(e){
    if(mode!=='glitter')return penOrStampMove.call(a,e);
    if(e.pointerId!==active||!gesture)return;
    e.preventDefault();
    const q=pos(a,e),prev=gesture.last,delta=Math.hypot(q[0]-prev[0],q[1]-prev[1]);
    if(gesture.kind==='rainbow'){
      if(delta>=Math.max(2,fxSize()*.22))gesture.fx.points.push(q);
    }else if(delta){
      gesture.travel+=delta;
      const step=Math.max(10,fxSize()*1.7);
      while(gesture.travel>=step){
        gesture.travel-=step;
        const share=(delta-gesture.travel)/delta;
        spawn([prev[0]+(q[0]-prev[0])*share,prev[1]+(q[1]-prev[1])*share]);
      }
    }
    gesture.last=q;
  };
  a.onpointerup=a.onpointercancel=function(e){
    if(mode!=='glitter')return penOrStampUp.call(a,e);
    if(e.pointerId!==active)return;
    if(gesture?.kind==='rainbow'&&gesture.fx.points.length>1){
      const q=pos(a,e),p=gesture.fx.points.at(-1);
      if(Math.hypot(q[0]-p[0],q[1]-p[1])>1)gesture.fx.points.push(q);
    }
    gesture=null;active=null;last=null;persist();
  };

  function bubble(c,fx,now) {
    const phase=((now-fx.born)/1000+fx.seed*.31)%5.5;
    const life=(phase+5.5)%5.5, r=fx.r;
    const alpha=Math.max(0,Math.min(1,life*3,(5.5-life)*2.4));
    const x=fx.x+Math.sin(now/830+fx.seed)*r*.65;
    const y=fx.y-life*r*.5+Math.sin(now/1250+fx.seed)*r*.23;
    c.save();c.translate(x,y);c.globalAlpha=alpha*.93;
    const g=c.createRadialGradient(-r*.28,-r*.32,r*.08,0,0,r);
    g.addColorStop(0,'#f7fcff22');g.addColorStop(.52,'#c2f2ff27');
    g.addColorStop(.82,'#e6b6fc33');g.addColorStop(1,'#effdff10');
    c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill();
    const band=c.createLinearGradient(-r,-r,r,r);
    band.addColorStop(0,'#aee9fb');band.addColorStop(.25,'#f7b9e9');
    band.addColorStop(.5,'#fff8b8');band.addColorStop(.75,'#b8f3da');
    band.addColorStop(1,'#c5bcff');
    c.strokeStyle=band;c.lineWidth=Math.max(1.3,r*.13);c.stroke();
    c.strokeStyle='#ffffffcc';c.lineWidth=Math.max(1,r*.1);
    c.beginPath();c.arc(-r*.12,-r*.1,r*.67,3.5,5.1);c.stroke();
    c.fillStyle='#fffefa';c.beginPath();c.ellipse(-r*.34,-r*.42,r*.16,r*.09,-.8,0,7);c.fill();
    c.restore();
  }
  // 指の移動点をなめらかに補間。虹の七色と光彩で同じ曲線を使う。
  function smoothRainbowPath(c,pts) {
    c.beginPath();
    c.moveTo(pts[0][0],pts[0][1]);
    if(pts.length===2){
      c.lineTo(pts[1][0],pts[1][1]);
      return;
    }
    for(let i=1;i<pts.length-1;i++){
      c.quadraticCurveTo(
        pts[i][0],pts[i][1],
        (pts[i][0]+pts[i+1][0])/2,
        (pts[i][1]+pts[i+1][1])/2
      );
    }
    c.lineTo(pts[pts.length-1][0],pts[pts.length-1][1]);
  }
  // A案：両端14％だけ透明にし、虹の7色と淡い光彩を同じようにフェードさせる。
  function rainbowEndFade(c,pts,hex) {
    const start=pts[0],end=pts[pts.length-1];
    if(Math.hypot(end[0]-start[0],end[1]-start[1])<.01)return hex;
    const g=c.createLinearGradient(start[0],start[1],end[0],end[1]);
    g.addColorStop(0,hex+'00');
    g.addColorStop(.14,hex);
    g.addColorStop(.86,hex);
    g.addColorStop(1,hex+'00');
    return g;
  }
  function rainbow(c,fx,now) {
    const pts=fx.points;
    if(!pts?.length)return;
    let path=pts;
    if(pts.length===1){
      const [x,y]=pts[0];path=[];
      for(let i=0;i<=20;i++){
        const t=Math.PI-i*Math.PI/20;
        path.push([x+Math.cos(t)*fx.r*2.1,y-fx.r*.4-Math.sin(t)*fx.r*1.5]);
      }
    }
    const age=Math.max(0,now-fx.born);
    const reveal=Math.min(1,age/420);
    const count=Math.max(2,Math.floor((path.length-1)*reveal)+1);
    const chosen=path.slice(0,count);
    if(chosen.length<2)return;
    const cols=['#ff6eaa','#ffad73','#ffe27b','#a4e9a7','#7cdfea','#aeb0ff','#d8a2f1'];
    const unit=Math.max(1.7,fx.r*.35);
    c.save();c.lineCap='round';c.lineJoin='round';
    // 雲・星は描かず、透明なオーバーレイで光彩だけがゆっくり呼吸する。
    const glow=(1-Math.cos(age*Math.PI*2/3400))/2;
    c.save();
    c.globalAlpha=.08+.16*glow;
    c.strokeStyle=rainbowEndFade(c,chosen,'#fff8ff');
    c.shadowColor='#f4dfff';
    c.shadowBlur=unit*(5.5+2.5*glow);
    c.lineWidth=unit*7.5;
    smoothRainbowPath(c,chosen);
    c.stroke();
    c.restore();
    c.shadowColor='#fffaf6';c.shadowBlur=unit*2.5;
    for(let j=0;j<7;j++){
      const offset=(j-3)*unit;
      const shifted=chosen.map((p,i)=>{
        const before=chosen[Math.max(0,i-1)],after=chosen[Math.min(chosen.length-1,i+1)];
        const dx=after[0]-before[0],dy=after[1]-before[1],len=Math.hypot(dx,dy)||1;
        return [p[0]-dy/len*offset,p[1]+dx/len*offset];
      });
      c.strokeStyle=rainbowEndFade(c,shifted,cols[j]);c.lineWidth=unit*1.15;
      smoothRainbowPath(c,shifted);
      c.stroke();
    }
    c.restore();
  }
  function twinkle(c,fx,now) {
    const scale=.86+Math.sin(now/360+fx.seed)*.14;
    const x=fx.x+Math.sin(now/1200+fx.seed)*fx.r*.2;
    const y=fx.y+Math.cos(now/1500+fx.seed)*fx.r*.2;
    c.save();
    const r=fx.r*scale;
    if(fx.kind===2||fx.kind===5||fx.kind===8) v4Heart(c,x,y,r*1.8,['#ffc3e8','#ff93c4','#ffb8db'][fx.kind%3]);
    else if(fx.kind===1||fx.kind===6)v4Star(c,x,y,r,'#ffe37f');
    else if(fx.kind===7){v4Flower(c,x,y,r*1.7,'#fbc5e9')}
    else v4Star(c,x,y,r,fx.kind===9?'#f6feab':'#fff9dc');
    c.restore();
  }
  decorate=function(c,w,h,t){
    c.save();
    if(frameOn&&kFrame>=0)fancyFrame(c,w,h,kFrame);
    const now=Date.now();
    for(const fx of sparks){
      if(!fx||!fx.effect)continue; // 以前のペンに残る不要な点滅は表示しない
      if(fx.effect==='bubble')bubble(c,fx,now);
      else if(fx.effect==='rainbow')rainbow(c,fx,now);
      else if(fx.effect==='twinkle')twinkle(c,fx,now);
    }
    c.restore();
  };
})();
