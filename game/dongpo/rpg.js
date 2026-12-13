/* ===== 東坡穿越 RPG 共用引擎（rpg.js）=====
   形式參考老派中文 RPG（斜角場景、小人物紙偶、大頭像對話、回憶片段），畫面全部是本專案自己畫的。
   每一章是一個 async 函式（ch_*.js），用這裡的工具組出場景與劇情。 */
(function(){
const $=id=>document.getElementById(id);
const W=1600,H=900,Q=location.search;
// 2026-12-13 第二階段：學生版關掉測試模式（?auto、?fast 只在老師版、試做版有效）
const DEV=!window.STUDENT;
const FAST=DEV&&/fast/.test(Q);if(DEV&&/auto/.test(Q)){window.AUTO=1;window.requestAnimationFrame=cb=>setTimeout(()=>cb(performance.now()),16)}
const R=window.RPG={W,H,FAST,gender:/g=f/.test(Q)?'f':'m',flags:{}};

/* ---------- DOM ---------- */
document.body.insertAdjacentHTML('beforeend',`
<div id="view"><div id="stage"></div></div>
<div id="fade"></div><div id="hint"></div><div id="clues"></div>${window.STUDENT||window.TEACHER?'':'<div id="tag">試做版・部分場景為暫代圖</div>'}
<button id="act">調查</button>
<div id="dlg"><div class="box"><div class="face"></div><div class="nm"></div><div class="tx"></div><div class="ops"></div><div class="more">▼</div></div></div>
<div id="fb"><div class="fbimg"></div><div class="fbtx"></div><div class="fbmore">▼</div></div>
<div id="toast"></div>`);
const stage=$('stage');let S=1;
function fit(){S=Math.min(innerWidth/W,innerHeight/H);document.documentElement.style.setProperty('--S',S.toFixed(4));document.documentElement.style.setProperty('--z',Math.max(.55,Math.min(1,innerHeight/330,innerWidth/620)).toFixed(3));stage.style.transform=`translate(${(innerWidth-W*S)/2}px,${(innerHeight-H*S)/2}px) scale(${S})`}
addEventListener('resize',fit);fit();
R.stage=stage;

/* ---------- 紙偶（暫代：程式畫的 Q 版學生，四方向；f=女生） ---------- */
function kidSVG(g,dir,ph){
  const lL=ph>0?-ph*8:0,lR=ph<0?ph*8:0,flip=dir==='l'?'scale(-1,1)':'';
  const skin=dir==='u'?'#f1c9a5':'#f6d2b0',hair='#1c1a1f';
  const low=g==='f'
   ?`<rect x="-15" y="-40" width="11" height="32" rx="5" fill="${skin}" transform="translate(0,${lL})"/><rect x="4" y="-40" width="11" height="32" rx="5" fill="${skin}" transform="translate(0,${lR})"/>
     <ellipse cx="-10" cy="${-7+lL}" rx="10" ry="6" fill="#f4f4f4" stroke="#999"/><ellipse cx="10" cy="${-7+lR}" rx="10" ry="6" fill="#f4f4f4" stroke="#999"/>
     <path d="M-26 -50 L26 -50 L32 -28 L-32 -28 Z" fill="#1f2c52"/><path d="M-20 -50 L-24 -28 M-8 -50 L-9 -28 M8 -50 L9 -28 M20 -50 L24 -28" stroke="#15203d" stroke-width="2"/>`
   :`<rect x="-17" y="-44" width="14" height="36" rx="5" fill="#1f2c52" transform="translate(0,${lL})"/><rect x="3" y="-44" width="14" height="36" rx="5" fill="#1f2c52" transform="translate(0,${lR})"/>
     <ellipse cx="-10" cy="${-7+lL}" rx="11" ry="6" fill="#f4f4f4" stroke="#999"/><ellipse cx="10" cy="${-7+lR}" rx="11" ry="6" fill="#f4f4f4" stroke="#999"/>`;
  const body=`<path d="M-24 -92 Q0 -100 24 -92 L26 -46 L-26 -46 Z" fill="#fbfbf6" stroke="#bbb" stroke-width="2"/>`;
  let head,arms;
  if(dir==='u'){head=`<circle cx="0" cy="-126" r="32" fill="${skin}"/>`+(g==='f'
      ?`<path d="M-36 -126 Q-38 -166 0 -164 Q38 -166 36 -126 L38 -92 Q0 -86 -38 -92Z" fill="${hair}"/>`
      :`<path d="M-33 -126 Q-34 -164 0 -162 Q34 -164 33 -126 Q34 -104 0 -100 Q-34 -104 -33 -126Z" fill="${hair}"/>`);
    arms=`<rect x="-34" y="-90" width="11" height="36" rx="5" fill="${skin}" transform="rotate(${ph*12} -28 -90)"/><rect x="23" y="-90" width="11" height="36" rx="5" fill="${skin}" transform="rotate(${-ph*12} 28 -90)"/>`}
  else if(dir==='d'){head=(g==='f'?`<path d="M-37 -124 Q-40 -96 -30 -88 L30 -88 Q40 -96 37 -124Z" fill="${hair}"/>`:'')+`<circle cx="0" cy="-126" r="32" fill="${skin}"/>`+(g==='f'
      ?`<path d="M-36 -118 Q-38 -168 0 -165 Q38 -168 36 -118 Q30 -142 12 -146 Q-6 -136 -30 -140 Q-34 -130 -36 -118Z" fill="${hair}"/><circle cx="22" cy="-148" r="5" fill="#e8c34a"/>`
      :`<path d="M-34 -122 Q-36 -166 0 -164 Q36 -166 34 -122 Q26 -146 6 -142 Q-14 -150 -34 -122Z" fill="${hair}"/>`)+
     `<ellipse cx="-11" cy="-122" rx="4" ry="5.5" fill="#2a2228"/><ellipse cx="11" cy="-122" rx="4" ry="5.5" fill="#2a2228"/><path d="M-16 -134 l9 2 M16 -134 l-9 2" stroke="#2a2228" stroke-width="2.5"/><path d="M-5 -108 q5 -2 10 0" stroke="#a5584a" stroke-width="2.5" fill="none"/><circle cx="-20" cy="-112" r="5" fill="rgba(240,130,120,.35)"/><circle cx="20" cy="-112" r="5" fill="rgba(240,130,120,.35)"/>`;
    arms=`<rect x="-34" y="-90" width="11" height="36" rx="5" fill="${skin}" transform="rotate(${-ph*12} -28 -90)"/><rect x="23" y="-90" width="11" height="36" rx="5" fill="${skin}" transform="rotate(${ph*12} 28 -90)"/><circle cx="14" cy="-82" r="4" fill="#2b4a8a"/>`}
  else{head=`<circle cx="2" cy="-126" r="31" fill="${skin}"/>`+(g==='f'
      ?`<path d="M-34 -112 Q-40 -168 4 -163 Q36 -160 34 -132 Q20 -146 6 -140 Q-4 -126 -10 -100 Q-30 -88 -36 -96Z" fill="${hair}"/>`
      :`<path d="M-32 -118 Q-36 -166 4 -162 Q34 -160 33 -132 Q20 -146 6 -140 Q-2 -126 -14 -110 Q-30 -104 -32 -118Z" fill="${hair}"/>`)+
     `<ellipse cx="20" cy="-122" rx="3.8" ry="5.5" fill="#2a2228"/><path d="M14 -134 l10 1" stroke="#2a2228" stroke-width="2.5"/><circle cx="18" cy="-110" r="5" fill="rgba(240,130,120,.35)"/><path d="M26 -108 q3 -1 6 0" stroke="#a5584a" stroke-width="2.5" fill="none"/>`;
    arms=`<rect x="-5" y="-90" width="12" height="38" rx="6" fill="${skin}" transform="rotate(${ph*25} 1 -90)"/>`}
  const order=dir==='u'?low+body+arms+head:low+body+head+arms;
  return `<svg width="100" height="180" viewBox="-50 -172 100 180" style="display:block;overflow:visible"><g transform="${flip}">${order}</g></svg>`;
}
R.kidSVG=kidSVG;
/* 主角頭像：R.calm=true（赤壁之後）且有釋懷版時換成釋懷的臉 */
R.CALMFACE={m:'img/boy_face_calm.jpg',f:'img/girl_face_calm.jpg'};
/* 2026-12-11 老師：主角的第三種表情「迷惘」（鬱悶 → 迷惘 → 釋然）。對話的頭像寫 'me?' 就用這張 */
R.LOSTFACE={m:'img/boy_face_lost.jpg',f:'img/girl_face_lost.jpg'};
const kidFace=lost=>lost&&R.LOSTFACE[R.gender]?R.LOSTFACE[R.gender]:R.calm&&R.CALMFACE[R.gender]?R.CALMFACE[R.gender]:R.gender==='m'?'img/boy_face.jpg':R.gender==='f'?'img/girl_face.jpg':('data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -175 120 130"><rect x="-60" y="-175" width="120" height="130" fill="#3a4660"/>${kidSVG(R.gender,'d',0).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`));

/* ---------- 場景與實體 ---------- */
let ents=[],spots=[],walk=null,blocks=[],me=null;
R.scene=function(o){stage.innerHTML='';R._goal=null;R._pend=null;stage.className=o.night?'night':'';ents=[];spots=[];R.follower=null;walk=o.walk;blocks=o.block||[];R.depth=o.depth||null;
  if(o.bg)stage.insertAdjacentHTML('beforeend',o.bg);
  if(o.fx)stage.insertAdjacentHTML('beforeend',`<div class="fx" style="${o.fx}"></div>`);
  if(o.fg)stage.insertAdjacentHTML('beforeend',`<div class="fg">${o.fg}</div>`);
  me=R.ent(o.start[0],o.start[1],'',{w:100,h:180});me.dir=o.dir||'d';me.isMe=1;R.me=me;target=null;$('clues').style.display='none';hint('')};
R.ent=function(x,y,html,o={}){const d=document.createElement('div');d.className='ent';d.innerHTML=(o.shadow===false?'':'<div class="shd"></div>')+html+(o.spark?'<div class="spark">✦</div>':'');stage.appendChild(d);
  const e={el:d,x,y,...o};ents.push(e);put(e);return e};
/* R.depth(y)＝遠近：場景有往遠處延伸的路時（沙湖道），越往畫面上方（越遠）人物越小 */
function put(e){const w=e.el.offsetWidth||e.w||100,h=e.el.offsetHeight||e.h||100,sc=R.depth?R.depth(e.y):1;e.el.style.transformOrigin='50% 100%';e.el.style.transform=`translate(${e.x-w/2}px,${e.y-h+(e.dy||0)}px)`+(sc!==1?` scale(${sc.toFixed(3)})`:'');e.el.style.zIndex=Math.round(e.y+(e.z||0))}
R.put=put;
/* 光柱：標示主線下一個要去的地方（借自 3D 重製版截圖的點子） */
R.beam=e=>{document.querySelectorAll('#stage .beam').forEach(b=>b.remove());if(!e)return;const b=document.createElement('div');b.className='beam';e.el.appendChild(b)};
R.unspark=e=>{const s=e.el.querySelector('.spark');if(s)s.remove()};
/* 會走路的立繪（2026-12-08）：同一張圖疊三層＝身體＋左腳＋右腳，走路時兩腳輪流抬起、擺動 */
R.puppet=(src,h,legTop)=>{const L=Math.round(legTop*100),c=`position:absolute;left:0;top:0;height:${h}px;z-index:2;transform-origin:50% ${L}%`;
  return `<div class="pup" data-l="${L}" style="position:relative;height:${h}px;transform-origin:50% 100%"><img class="pb" src="${src}" style="position:relative;z-index:1;height:${h}px;display:block;clip-path:inset(0 0 ${100-L-4}% 0)" draggable="false" alt=""><img class="plg" src="${src}" style="${c};clip-path:inset(${L}% 50% 0 0)" draggable="false" alt=""><img class="prg" src="${src}" style="${c};clip-path:inset(${L}% 0 0 50%)" draggable="false" alt=""></div>`};
R.pupSrc=(el,src)=>{el.querySelectorAll('img').forEach(i=>{if(i.getAttribute('src')!==src)i.setAttribute('src',src)})};
/* 正面／背面：兩腳輪流輕輕抬起；側面：兩份完整的腿像剪刀一樣前後擺（後腳暗一點） */
R.pupStep=(el,s,moving,side)=>{const l=el.querySelector('.plg'),r=el.querySelector('.prg');if(!l)return;const L=el.dataset.l;
  if(side){l.style.clipPath=r.style.clipPath=`inset(${L}% 0 0 0)`;r.style.zIndex=0;r.style.filter='brightness(.72)';l.style.zIndex=2}
  else{l.style.clipPath=`inset(${L}% 50% 0 0)`;r.style.clipPath=`inset(${L}% 0 0 50%)`;r.style.zIndex=2;r.style.filter=''}
  if(!moving){l.style.transform=r.style.transform='';return}
  if(side){l.style.transform=`rotate(${s*11}deg)`;r.style.transform=`rotate(${-s*11}deg)`}
  else{l.style.transform=`translateY(${-Math.max(0,s)*4}px)`;r.style.transform=`translateY(${-Math.max(0,-s)*4}px)`}};
/* 走路圖：4 欄（步伐）× 8 列（下、右下、右、右上、上、左上、左、左下） */
R.wsheet=(src,w,h)=>`<div class="wk" style="width:${w}px;height:${h}px;background:url(${src}${src.includes('?')?'':'?v=1213'}) 0 0/${w*4}px ${h*8}px no-repeat"></div>`;
R.wstep=(e,wk,vx,vy,mv,ph)=>{if(mv){const ang=Math.atan2(vy,vx),k=(Math.round(ang/(Math.PI/4))+8)%8;
    // 2026-12-12 老師：蘇軾走路一下朝前一下朝後 → 斜走剛好在兩個方向交界時，每一步都在兩張圖之間跳。加緩衝：離目前的方向超過 35° 才換圖
    let keep=false;if(e.row!=null&&e.wkMv){const ck=((10-e.row)%8+8)%8,ca=ck*Math.PI/4;let df=Math.abs(ang-ca)%(2*Math.PI);if(df>Math.PI)df=2*Math.PI-df;keep=df<35*Math.PI/180}
    if(!keep)e.row=(10-k)%8;e.rowDir=e.dir;e.wkMv=1}
  else if(!(e.wkMv=0)&&(e.row==null||e.rowDir!==e.dir)){e.row={d:0,r:2,u:4,l:6}[e.dir]||0;e.rowDir=e.dir}
  // 2026-12-12 試過「照距離換腳＋身體起伏」，老師覺得原本的比較好（大地圖人物還會變大），已還原
  const w=wk.offsetWidth,h=wk.offsetHeight,col=mv?Math.floor(ph/(Math.PI/2))%4:1;wk.style.backgroundPosition=`${-col*w}px ${-e.row*h}px`};
R.sprite=(src,h,extra)=>`<img src="${src}" style="height:${h}px;display:block;${extra||''}" draggable="false" alt="">`;
/* 有走路圖的角色走過去（腳會動） */
R.walkTo=async function(e,x,y,ms){const wk=e.el.querySelector('.wk'),x0=e.x,y0=e.y,n=Math.max(1,Math.round((FAST?300:ms||1200)/30));for(let i=1;i<=n;i++){e.x=x0+(x-x0)*i/n;e.y=y0+(y-y0)*i/n;if(wk)R.wstep(e,wk,x-x0,y-y0,true,i*.33);put(e);await R.wait(30)}if(wk)R.wstep(e,wk,0,0,false,0)};
R.move=async function(e,x,y,ms){const x0=e.x,y0=e.y,n=Math.max(1,Math.round((FAST?60:ms||1200)/30));for(let i=1;i<=n;i++){e.x=x0+(x-x0)*i/n;e.y=y0+(y-y0)*i/n;put(e);await R.wait(30)}};
/* 互動點：{x,y,r,label,fn,when,auto} */
R.spot=o=>{spots.push(o);return o};
R.clearSpots=()=>{spots=[]};

/* ---------- 走路 ---------- */
function inPoly(p,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [xi,yi]=poly[i],[xj,yj]=poly[j];if(((yi>p[1])!==(yj>p[1]))&&(p[0]<(xj-xi)*(p[1]-yi)/(yj-yi)+xi))c=!c}return c}
function ok(x,y){if(!walk||!inPoly([x,y],walk))return false;for(const b of blocks){if(b.length&&Array.isArray(b[0])){if(inPoly([x,y],b))return false}else if(Math.hypot((x-b[0])*.8,(y-b[1])*1.6)<b[2])return false}
  for(const e of ents)if(e.solid&&Math.hypot((x-e.x)*.8,(y-e.y)*1.6)<e.solid)return false;return true}
R.ok=ok;
let target=null,keys={},ph=0,last=performance.now();R.lock=true;R.busy=false;
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=1;if(/^arrow|^[wasd]$/i.test(e.key)){R._pend=null;R._goal=null}
  if((e.key===' '||e.key==='Enter'||e.key.toLowerCase()==='e')&&$('act').style.display==='block'&&$('dlg').style.display!=='block'&&!document.querySelector('.ov,.scr')){e.preventDefault();$('act').click()}});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0});
/* 2026-12-11 操作：點地面走過去；點發光的地方或人物 → 走過去後自動進入（不用再按右下角按鈕）；手指按住拖著 → 人物跟著手指走 */
let steer=false;
const tapAt=e=>{const r=stage.getBoundingClientRect();return [(e.clientX-r.left)/S,(e.clientY-r.top)/S]};
stage.addEventListener('pointerdown',e=>{if(R.lock)return;const [x,y]=tapAt(e);target=[x,y];steer=true;
  let best=null,bd=1e9;for(const s of spots){if(s.when&&!s.when())continue;const dx=x-s.x,dy=y-s.y;if(dy<-230||dy>90)continue;const d=Math.hypot(dx,Math.max(0,dy)*.8+Math.max(0,-dy)*.35);if(d<Math.max(110,(s.r||120)*.9)&&d<bd){bd=d;best=s}}
  R._pend=best&&!best.auto?best:null;R._goal=best?[best.x,best.y+10]:null;if(best)target=R._goal});   // 自動觸發的地點（例如地圖上的站）只要走過去就會開始
addEventListener('pointermove',e=>{if(!steer||R.lock||e.buttons===0&&e.pointerType==='mouse')return;const [x,y]=tapAt(e);if(R._pend&&Math.hypot(x-R._pend.x,y-R._pend.y)>160)R._pend=null;if(!R._pend)target=[x,y]});
addEventListener('pointerup',()=>{steer=false});addEventListener('pointercancel',()=>{steer=false});
R.goto=(x,y)=>{target=[x,y]};R.stop=()=>{target=null};R.isMoving=()=>!!target;
function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;let vx=0,vy=0;
 if(me&&!R.lock){if(keys.arrowleft||keys.a)vx--;if(keys.arrowright||keys.d)vx++;if(keys.arrowup||keys.w)vy--;if(keys.arrowdown||keys.s)vy++;
  if(vx||vy)target=null;else if(target){const dx=target[0]-me.x,dy=target[1]-me.y,d=Math.hypot(dx,dy);if(d<6)target=null;else{vx=dx/d;vy=dy/d}}}
 if(me){if(vx||vy){const n=Math.hypot(vx,vy),sp=(R.speed||230)*dt;const nx=me.x+vx/n*sp,ny=me.y+vy/n*sp*.8;
   let moved=true;const sx=me.x+Math.sign(vx)*sp,sy=me.y+Math.sign(vy)*sp*.8;
   if(ok(nx,ny)){me.x=nx;me.y=ny}else if(Math.abs(vx)>=Math.abs(vy)&&vx&&ok(sx,me.y)){me.x=sx}else if(vy&&ok(me.x,sy)){me.y=sy}else if(vx&&ok(sx,me.y)){me.x=sx}else{moved=false;target=null}
   me.dir=Math.abs(vx)>Math.abs(vy)*1.1?(vx<0?'l':'r'):(vy<0?'u':'d');const p0=ph;ph+=dt*11;if(moved&&Math.floor(ph/Math.PI)!==Math.floor(p0/Math.PI))step()}
  else if(!me.fw)ph=0;   // 2026-12-12 劇情帶著走（me.fw）時不歸零，腳才會動（承天寺散步主角腳不動）
  if(R.follower){const f=R.follower,dx=me.x-f.x,dy=me.y-f.y,d=Math.hypot(dx,dy);/* 2026-12-11 修正：跟到差不多的距離就停（原本在剛好的距離上一直原地踏步、方向轉來轉去）；拉開 14px 以上才再跟 */if(d>(f.gap||80)+(f.moving?1.5:14)){const sp2=Math.min(d-(f.gap||80),(R.speed||230)*.95*dt);f.x+=dx/d*sp2;f.y+=dy/d*sp2;const fw=f.el.querySelector('.wk');if(fw){f.fph=(f.fph||0)+dt*11;/* 2026-12-12 跟隨的人方向也要平滑（承天寺蘇軾一下前一下後） */const sk=Math.min(1,dt*4);f.svx=(f.svx==null?dx/d:f.svx+(dx/d-f.svx)*sk);f.svy=(f.svy==null?dy/d:f.svy+(dy/d-f.svy)*sk);R.wstep(f,fw,f.svx,f.svy,true,f.fph);f.moving=1;put(f)}else{const pu=f.el.querySelector('.pup'),im=pu||f.el.querySelector('img');const fs=Math.sin(t/110);if(im&&Math.abs(dx)>4)im.style.transform=`scaleX(${dx<0?-1:1}) rotate(${fs*2}deg)`;if(pu)R.pupStep(pu,fs,true,false);f.dy=-Math.abs(fs)*3;put(f)}}else if(f.moving){f.moving=0;f.fph=0;R.wstep(f,f.el.querySelector('.wk'),0,0,false,0)}else if(f.dy){f.dy=0;const pu=f.el.querySelector('.pup');if(pu){R.pupStep(pu,0,false);pu.style.transform=pu.style.transform.replace(/rotate\([^)]*\)/,'')}put(f)}}
  if(me.fw){vx=me.fw[0];vy=me.fw[1];ph+=dt*11}   // 劇情帶著走（例：沙湖道按住慢慢走）：腳照樣會動
  const s=Math.sin(ph),mv=!!(vx||vy);
  {/* 主角：8 方向 × 4 張走路圖（img/boy_walk.webp／girl_walk.webp） */
    let wk=me.el.querySelector('.wk');if(!wk){me.el.innerHTML=R.wsheet('img/'+(R.gender==='m'?'boy':'girl')+'_walk.webp',134,200);wk=me.el.firstChild}
    R.wstep(me,wk,vx,vy,mv,ph)}
  put(me);near()}
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
R.face=(dir)=>{if(me)me.dir=dir};
function near(){const a=$('act');if(R.lock||R.busy){a.style.display='none';return}
 let best=null,bd=1e9;for(const s of spots){if(s.when&&!s.when())continue;const d=Math.hypot(me.x-s.x,(me.y-s.y)*1.4);if(d<(s.r||120)&&d<bd){bd=d;best=s}}
 if(best&&best.auto){a.style.display='none';run(best);return}
 if(best&&R._pend===best&&performance.now()-(R.lastClose||0)>400){R._pend=null;a.style.display='none';target=null;run(best);return}
 if(best){a.style.display='block';a.textContent=best.label;a.onclick=()=>{if(performance.now()-(R.lastClose||0)<400)return;R._pend=null;run(best)}}else a.style.display='none'}
/* R.hold＝互動點按下去之後「先別放開」：劇情接手，等劇情自己再放開（R.hold=false;R.lock=false）。
   只要按下去的過程中設過 R.hold=true，就保持鎖住；否則劇情如果很快把 hold 設回 false，
   角色會在劇情中途被放開，走去跟別人說話，兩段對話搶同一個對話框就會卡死（2026-12-09 黃州的問題）。 */
let _hold=false;Object.defineProperty(R,'hold',{get:()=>_hold,set:v=>{_hold=!!v;if(v)R._held=true},configurable:true});
async function run(s){if(R.busy)return;R.busy=true;R.lock=true;R._held=false;target=null;$('act').style.display='none';try{await s.fn()}finally{R.busy=false;if(!R.hold&&!R._held){R.lock=false;if(R._goal&&R._pend!==s&&me&&Math.hypot(me.x-R._goal[0],me.y-R._goal[1])>40)target=R._goal;else R._goal=null}}}   // 半路被事件打斷，事件結束後繼續走向剛剛點的地方

/* ---------- 聲音（Web Audio 即時合成） ---------- */
let AC=null,amb=null;
R.audio=function(){if(AC)return;try{AC=window.__AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}};
// 瀏覽器要求「使用者點過」才能出聲：第一次點畫面時把聲音叫醒
// 2026-12-13 修正平板沒聲音：(1) 手指「按下」不算瀏覽器認可的點擊，要等「放開／click」才能叫醒聲音，所以每種點擊都試一次；(2) iPad 開靜音模式時，網頁合成的聲音會被一起靜音，改設成「播放媒體」模式＋播一段無聲音檔，讓它跟影片一樣照常出聲
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
let _sil=null;
const _wake=()=>{{const t=document.getElementById('sndtip2');if(t)t.remove()}if(!AC)R.audio();if(AC&&AC.state!=='running'){try{AC.resume().catch(()=>{})}catch(e){}}
 if(_sil&&_sil.paused){try{const p=_sil.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}   // 2026-12-13 老師：離開再回來就沒音樂 → 回來後第一次點畫面，把暫停的聲音叫回來
 if(!_sil){try{_sil=new Audio('data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==');_sil.setAttribute('playsinline','');_sil.loop=true;_sil.volume=0.01;const p=_sil.play();if(p&&p.catch)p.catch(()=>{_sil=null})}catch(e){_sil=null}}};
['pointerdown','pointerup','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,_wake,true));
// 2026-12-13 老師：遊戲關掉（切到別的 App、回主畫面、鎖螢幕）還聽得到音樂 → 「播放媒體」模式會在背景繼續播；離開頁面就暫停全部聲音，回來再接著播
const _sleep=()=>{try{if(AC&&AC.state==='running')AC.suspend().catch(()=>{})}catch(e){}try{if(_sil)_sil.pause()}catch(e){}};
const _back=()=>{try{if(AC&&AC.state!=='running')AC.resume().catch(()=>{})}catch(e){}try{if(_sil){const p=_sil.play();if(p&&p.catch)p.catch(()=>{})}}catch(e){}
  setTimeout(()=>{try{if(document.hidden||!AC||AC.state==='running'&&!(_sil&&_sil.paused))return;if(document.getElementById('sndtip2'))return;const t=document.createElement('div');t.id='sndtip2';t.className='sndtip2';t.textContent='🔊 點一下畫面，打開音樂';document.body.appendChild(t)}catch(e){}},600)};   // iPad 回來時不准自動出聲 → 提示點一下
document.addEventListener('visibilitychange',()=>{if(document.hidden)_sleep();else _back()});
addEventListener('pagehide',_sleep);addEventListener('blur',()=>{if(document.hidden)_sleep()});
R.ambient=function(kind){if(!AC)return;if(amb){try{amb.stop()}catch(e){}amb=null}if(!kind)return;
 const len=AC.sampleRate*2,b=AC.createBuffer(1,len,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<len;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3}
 const src=AC.createBufferSource();src.buffer=b;src.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=kind==='water'?500:260;const g=AC.createGain();g.gain.value=kind==='water'?.25:.12;
 if(kind==='water'){const lfo=AC.createOscillator(),lg=AC.createGain();lfo.frequency.value=.15;lg.gain.value=.12;lfo.connect(lg);lg.connect(g.gain);lfo.start()}
 src.connect(f);f.connect(g);g.connect(AC.destination);src.start();amb=src};
const tone=R.tone=function(fq,dur,vol,type){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.value=fq;g.gain.setValueAtTime(vol,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+dur);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+dur)};
function step(){tone(120+Math.random()*30,.08,.05,'triangle')}
R.chime=()=>{tone(880,.6,.06);setTimeout(()=>tone(1320,.8,.05),120)};
R.ping=()=>{tone(1046,.15,.08);setTimeout(()=>tone(1318,.2,.08),150)};

/* ---------- 對話 ---------- */
R.FACES={su:'img/su_sad_face.jpg','su+':'img/su_face.jpg','卒':'img/jailer_face.jpg','親':'img/kin_face.jpg','童':'img/kid_face.jpg','懷':'img/huai_face.jpg','醉':'img/drunk_face.jpg','醉+':'img/drunk_face_sorry.jpg','漁':'img/fisher_face.jpg','樵':'img/wood_face.jpg'};
const wait=R.wait=ms=>new Promise(r=>setTimeout(r,FAST?Math.min(ms,30):ms));
function setFace(d,face){d.classList.toggle('noface',!face);if(face){const f=d.querySelector('.face');f.textContent='';
  if(face==='me'||face==='me?')f.style.backgroundImage=`url("${kidFace(face==='me?')}")`;else if(R.FACES[face])f.style.backgroundImage=`url("${R.FACES[face]}")`;else{f.style.backgroundImage='none';f.textContent=face}}}
/* 2026-12-11 老師（優化 2）：回看剛才的對話（最近 30 句，右上角「💬 回看對話」） */
R.log=[];function logPush(n,t){if(!t)return;R.log.push([n||'',String(t).replace(/<span class="pmore">.*?<\/span>/,'')]);if(R.log.length>30)R.log.shift();logBtn()}
function logBtn(){let b=$('logb');if(!b){b=document.createElement('button');b.id='logb';b.textContent='💬 回看對話';document.body.appendChild(b);b.onpointerdown=e=>e.stopPropagation();b.onclick=e=>{e.stopPropagation();R.openLog()}}b.style.display=R.log.length?'':'none'}
R.openLog=function(){if(document.querySelector('.ov.logov'))return;
  const o=R.overlay(`<div class="loglist"><h2>💬 剛才說了什麼</h2><div class="logitems">${R.log.map(([n,t])=>`<p>${n?`<b>${n}</b>`:''}${t}</p>`).join('')}</div><button class="qn logclose">關閉</button></div>`,'logov');
  o.onpointerdown=e=>e.stopPropagation();const it=o.querySelector('.logitems');it.scrollTop=it.scrollHeight;o.querySelector('.logclose').onclick=e=>{e.stopPropagation();o.remove()}};
R.say=function(name,text,face){logPush(name,text);return new Promise(res=>{const d=$('dlg');d.style.display='block';setFace(d,face);
  const nm=d.querySelector('.nm');nm.textContent=name||'';nm.style.display=name?'':'none';d.querySelector('.ops').innerHTML='';
  const tx=d.querySelector('.tx'),more=d.querySelector('.more');more.style.display='none';let i=0,done=false;tx.innerHTML='';
  const tick=()=>{if(done)return;i+=FAST?999:1;if(i>=text.length){tx.innerHTML=text;done=true;more.style.display='';return}const s=text.slice(0,i);if(/<[^>]*$/.test(s)){tick();return}tx.innerHTML=s;setTimeout(tick,28)};tick();
  const go=e=>{e&&e.stopPropagation&&e.stopPropagation();if(!done){done=true;tx.innerHTML=text;more.style.display='';return}document.removeEventListener('pointerdown',gd,true);removeEventListener('keydown',kg);d.style.display='none';R.lastClose=performance.now();res()};
  // 2026-12-11：點畫面任何地方都可以繼續（不用剛好點在對話框上）；按鈕和其他視窗不算
  const gd=e=>{const t=e.target;if(!(t.closest&&t.closest('#dlg'))&&t.closest&&t.closest('button,a,input,textarea,select,.ov,.scr,#pbook,#home,#mus,.pv'))return;e.preventDefault();go(e)};
  const kg=e=>{if(e.key===' '||e.key==='Enter'||e.key==='ArrowRight'){e.preventDefault();go(e)}};
  setTimeout(()=>{document.addEventListener('pointerdown',gd,true);addEventListener('keydown',kg)},FAST?0:200);
  if(window.AUTO)setTimeout(()=>{done=true;go()},20)})};
R.choose=function(name,text,face,opts){return new Promise(res=>{const d=$('dlg');d.style.display='block';setFace(d,face);
  const nm=d.querySelector('.nm');nm.textContent=name||'';nm.style.display=name?'':'none';d.querySelector('.tx').innerHTML=text||'';d.querySelector('.more').style.display='none';
  const o=d.querySelector('.ops');o.innerHTML='';opts.forEach((t,i)=>{const b=document.createElement('button');b.innerHTML=`<span class="kn">${i+1}</span>`+t;b.onpointerdown=e=>e.stopPropagation();b.onclick=e=>{e.stopPropagation();o.innerHTML='';d.style.display='none';R.lastClose=performance.now();res(i)};o.appendChild(b)});
  if(window.AUTO)setTimeout(()=>o.firstChild.click(),20)})};
/* lines: 字串＝旁白；[名字, 文字, 頭像]；性別分岔用 {m:..., f:...} */
R.talk=async function(lines){for(let l of lines){if(l&&l.m!==undefined)l=l[R.gender];if(l==null)continue;if(typeof l==='string')await R.say('',l);else await R.say(l[0],l[1],l[2])}};
R.pick=o=>o&&o.m!==undefined?o[R.gender]:o;
R.fade=(v,ms)=>{$('fade').style.transition=`opacity ${FAST?.05:(ms||1200)/1000}s`;$('fade').style.opacity=v;return wait(ms||1200)};
const hint=R.hint=t=>{const h=$('hint');const was=h.textContent;h.style.display=t?'block':'none';h.textContent=t||'';
  // 2026-12-12 老師：上方要強調的字太小 → 放大、金色；換新提示時跳一下；短的急促提示（例：快過去！）更大、一直脈動
  h.classList.toggle('urgent',!!t&&t.length<=8&&/[！!]/.test(t));if(t&&t!==was){h.classList.remove('pop');void h.offsetWidth;h.classList.add('pop')}};
R.panel=html=>{const c=$('clues');c.style.display=html?'block':'none';c.innerHTML=html||''};
R.toast=async t=>{const el=$('toast');el.innerHTML=t;el.classList.add('on');R.chime();await wait(2200);el.classList.remove('on')};

/* ---------- 回憶片段（灰暗、模糊程度可調） ----------
   level 0＝最灰最糊 … 4＝全彩清楚；lines 同 talk */
/* 2026-12-11 老師第 5 項（選 B）：回憶之前，沒有訊號的手機自己震動、亮起一則通知（主角也不知道為什麼）→ 才陷入回憶 */
R.phoneBuzz=async function(){if(window.AUTO||FAST)return;const p=document.createElement('div');p.className='fphone';
  p.innerHTML='<div class="fpbar"><span>無服務</span><span>23:47</span></div><div class="fpnote"><b>🔔 1 則新通知</b><i>████ ██ ██████</i></div>';document.body.appendChild(p);
  tone(140,.18,.06);setTimeout(()=>tone(140,.18,.06),260);await wait(60);p.classList.add('on');await wait(1500);setTimeout(()=>{tone(140,.18,.05);setTimeout(()=>tone(140,.18,.05),260)},0);await wait(900);p.classList.add('off');await wait(500);p.remove()};
R.flashback=async function(level,lines,img,o){o=o||{};const fb=$('fb');if(level>0&&o.phone!==false)await R.phoneBuzz();const blur=[3,1.6,.6,0,0][level],gray=[1,1,.85,.4,0][level],sep=[0,0,.2,.5,0][level];
  fb.style.setProperty('--blur',blur+'px');fb.style.setProperty('--gray',gray);fb.style.setProperty('--sep',sep);
  fb.querySelector('.fbimg').style.backgroundImage=img?`url("${img}")`:'none';fb.classList.toggle('noimg',!img);
  if(R.musicDuck)R.musicDuck(.45);   // 2026-12-12 回憶時音樂慢慢變小（原本換成鋼琴，但換來換去聽起來忽大忽小、像卡掉）
   document.body.classList.add('rip');tone(392,1.2,.05);setTimeout(()=>tone(311,1.4,.05),300);await wait(700);fb.classList.add('on');await wait(500);
  const tx=fb.querySelector('.fbtx');
  for(let l of lines){if(l&&l.m!==undefined)l=l[R.gender];if(l==null)continue;tx.innerHTML=typeof l==='string'?l:`<b>${l[0]}</b>${l[1]}`;tx.style.opacity=1;logPush(typeof l==='string'?'（回憶）':l[0],typeof l==='string'?l:l[1]);
    await new Promise(r=>{const go=()=>{fb.removeEventListener('pointerdown',go);removeEventListener('keydown',kg);r()};const kg=e=>{if(e.key===' '||e.key==='Enter')go()};setTimeout(()=>{fb.addEventListener('pointerdown',go);addEventListener('keydown',kg)},FAST?0:300);if(window.AUTO)setTimeout(go,20)});
    tx.style.opacity=0;await wait(200)}
  fb.classList.remove('on');if(R.musicDuck)R.musicDuck(1);await wait(500);document.body.classList.remove('rip')};

/* ---------- 小遊戲面板 ---------- */
R.wrong=[];
/* 學生一路對蘇軾說的話（點他）：承天寺時蘇軾一句一句還給學生（點破自己）。
   k＝哪一站；ret＝蘇軾還給學生時說的話；self＝學生可以留給自己的一句話 */
R.words=[];R.word=(k,ret,self)=>{R.words=R.words.filter(w=>w.k!==k);R.words.push({k,ret,self})};
R.overlay=function(html,cls){const o=document.createElement('div');o.className='ov '+(cls||'');o.innerHTML=html;document.body.appendChild(o);return o};
/* 選擇題：回傳是否答對；答錯記進 R.wrong（結束時回饋）。graded=false 為情意題，不打分 */
R.quiz=function(q,opts,ans,why,src,graded=true){return new Promise(res=>{
  // 2026-12-11 老師：答案都在中間 → 計分的題目每次把選項順序打亂，答案位置隨機
  if(graded&&ans>=0){const right=opts[ans];opts=opts.slice();for(let i=opts.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[opts[i],opts[j]]=[opts[j],opts[i]]}ans=opts.indexOf(right)}const o=R.overlay(`<div class="qz"><div class="qq">${q}</div><div class="qo${opts.length>6?' many':''}">${opts.map((t,i)=>`<button data-i="${i}">${t}</button>`).join('')}</div><div class="qw"></div><button class="qn" style="display:none">繼續</button></div>`);
  // 2026-12-11 老師：答錯第一次不要馬上公布答案 → 先給提示再選一次，第二次才公布
  let picked=-1,tries=0,first=-1;o.querySelectorAll('.qo button').forEach(b=>b.onclick=()=>{if(picked>=0||b.disabled)return;const i0=+b.dataset.i;
   if(graded&&ans>=0&&i0!==ans&&tries===0){tries=1;first=i0;b.classList.add('no');b.disabled=true;tone(220,.25,.06);
     o.querySelector('.qw').innerHTML='<b>不對喔，再想一想。</b>'+(src?`提示：答案在${src}。`:'');
     if(window.AUTO)setTimeout(()=>o.querySelector('.qo button[data-i="'+ans+'"]').click(),20);return}
   picked=i0;
   if(graded){o.querySelectorAll('.qo button').forEach((x,i)=>{if(i===ans)x.classList.add('ok');else if(i===picked)x.classList.add('no')});
     if(tries)R.wrong.push({q,mine:opts[first],right:opts[ans],why,src});
     if(picked!==ans)tone(220,.25,.06);else R.chime();
     o.querySelector('.qw').innerHTML=(picked===ans?(tries?'<b class="okm">✔ 答對了。</b>':'<b class="okm">✔ 答對了。</b>'):'<b>再看一次：</b>')+(why||'')}
   else{b.classList.add('sel');o.querySelector('.qw').innerHTML=why||''}
   const n=o.querySelector('.qn');n.style.display='';try{n.scrollIntoView({block:'nearest'})}catch(e){}n.onclick=()=>{o.remove();res(graded?(picked===ans&&!tries):picked)};if(window.AUTO)setTimeout(()=>n.click(),20)});
  if(window.AUTO)setTimeout(()=>o.querySelector('.qo button[data-i="'+(graded?ans:0)+'"]').click(),20)})};
/* 配對：pairs=[[左,右],...]，點左再點右 */
R.match=function(title,pairs,note){return new Promise(res=>{const L=pairs.map((p,i)=>({t:p[0],i})),Rr=pairs.map((p,i)=>({t:p[1],i})).sort(()=>Math.random()-.5);
  const o=R.overlay(`<div class="mt"><div class="qq">${title}</div><div class="mtc"><div class="ml">${L.map(x=>`<button data-i="${x.i}">${x.t}</button>`).join('')}</div><div class="mr">${Rr.map(x=>`<button data-i="${x.i}">${x.t}</button>`).join('')}</div></div><div class="qw">${note||'先點左邊的課文，再點右邊的意思。'}</div></div>`);
  let sel=null,done=0;const miss=new Set();
  o.querySelectorAll('.ml button').forEach(b=>b.onclick=()=>{if(b.classList.contains('ok'))return;o.querySelectorAll('.ml button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=b});
  o.querySelectorAll('.mr button').forEach(b=>b.onclick=()=>{if(!sel||b.classList.contains('ok'))return;
    if(sel.dataset.i===b.dataset.i){sel.classList.remove('sel');sel.classList.add('ok');b.classList.add('ok');R.chime();sel=null;if(++done===pairs.length)setTimeout(()=>{o.remove();res(miss.size)},FAST?20:900)}
    else{miss.add(sel.dataset.i);b.classList.add('no');tone(220,.2,.05);setTimeout(()=>b.classList.remove('no'),500)}});
  if(window.AUTO){(async()=>{for(const p of pairs){const i=pairs.indexOf(p);o.querySelector(`.ml button[data-i="${i}"]`).click();o.querySelector(`.mr button[data-i="${i}"]`).click();await wait(10)}})()}})};
/* 依序點出畫面上的東西：items=[{x,y,label,line}]（x,y 為百分比），每點對一個就出現一句 */
R.seqTap=function(bgHTML,items,title){return new Promise(res=>{const o=R.overlay(`<div class="sq">${bgHTML}<div class="sqt">${title||''}</div><div class="sql"></div>${items.map((it,i)=>`<button class="sqb" data-i="${i}" style="left:${it.x}%;top:${it.y}%">${it.label}</button>`).join('')}</div>`,'dark');
  let k=0;const lines=o.querySelector('.sql');const hintNext=()=>{o.querySelectorAll('.sqb').forEach((b,i)=>b.classList.toggle('next',i===k))};hintNext();
  o.querySelectorAll('.sqb').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i!==k){b.classList.add('no');setTimeout(()=>b.classList.remove('no'),400);return}
    b.classList.add('ok');lines.insertAdjacentHTML('beforeend',`<div>${items[i].line}</div>`);R.chime();k++;hintNext();
    if(k===items.length){const n=document.createElement('button');n.className='qn';n.textContent='繼續';o.querySelector('.sq').appendChild(n);n.onclick=()=>{o.remove();res()};if(window.AUTO)setTimeout(()=>n.click(),20)}});
  if(window.AUTO)(async()=>{for(let i=0;i<items.length;i++){o.querySelector(`.sqb[data-i="${i}"]`).click();await wait(10)}})()})};

/* ---------- 詩稿紙（2026-12-07）：蘇軾一句一句寫；可以「卡住一個字」問學生；可以加注釋 ----------
   const P=R.paper('〈卜算子〉','黃州定慧院寓居作');
   await P.write('缺月掛疏桐，');                        // 逐字寫出
   await P.blank('揀盡寒枝不肯','，',['棲','飛','歸'],0,{1:'為什麼不是飛',2:'…'},'對，是棲……', 'src');
   await P.note('幽人：孤獨的人，就是他自己');            // 小注
   await P.say('蘇軾','……','su');                        // 紙下方的說話
   const k=await P.ask(['選項一','選項二']);               // 學生回答
   await P.end('繼續');                                  // 收起 */
/* 詩稿紙左右捲動：直書從右往左寫，寫長了會超出畫面左邊。兩側有箭頭可以點，也可以用手指左右滑。 */
/* 2026-12-13 第四階段：詩稿一句一行不斷行；最長那一句放不下詩稿紙時，整首詩的字一起縮小（同一首每行一樣大）。
   量的是排版位置（offsetTop/Height），不受縮放、浮現動畫影響。 */
/* 2026-12-13 長句只能在「，。？！；：」後面折行：每一小段包成 .seg（不能拆開） */
const PUNC=/[，。？！；：]/;
function openSeg(d){let s=d.lastElementChild;if(!s||!s.classList.contains('seg')||s.dataset.done){s=document.createElement('span');s.className='seg';d.appendChild(s)}return s}
function segify(el,mk){const items=[];const walk=n=>{for(const c of [...n.childNodes]){if(c.nodeType===3){for(const ch of c.textContent)if(ch.trim())items.push(ch)}else if(c.classList&&c.classList.contains('seg'))walk(c);else items.push(c)}};walk(el);
  el.innerHTML='';let seg=null;for(const it of items){if(!seg){seg=document.createElement('span');seg.className='seg';el.appendChild(seg)}seg.appendChild(mk(it));if(PUNC.test(typeof it==='string'?it:it.textContent))seg=null}}
R.segify=segify;
/* 2026-12-13 老師：iPad 上詩句會跳動 → 一開始就用「最長那一句」決定字的大小，寫的過程中不再一直縮小 */
const PMAX={'〈答李端叔書〉':11,'〈卜算子〉':14,'〈定風波〉':19,'〈記承天寺夜遊〉':13,'〈念奴嬌〉':17};
function fitPaper(root){const pap=root&&root.querySelector('.ppaper');if(!pap)return;const cs=getComputedStyle(pap);
  const avail=pap.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);if(!(avail>50))return;
  let n=+(root.dataset.pmax||0);pap.querySelectorAll('.pl').forEach(l=>n=Math.max(n,[...l.textContent].length));n=Math.min(n,14);   // 超過 14 字的長句在標點處折行（.seg）
  let fs=40;if(n)fs=Math.max(14,Math.min(40,Math.floor((avail-n*5)/n*0.96)));if(root._fs)fs=Math.min(fs,root._fs);root._fs=fs;root.style.setProperty('--plfs',fs+'px');
  let need=0;pap.querySelectorAll('.pl').forEach(l=>{let m=0;for(const c of l.children)m=Math.max(m,c.offsetTop+c.offsetHeight);need=Math.max(need,m)});
  if(need>avail+1){root._fs=Math.max(14,Math.floor(fs*avail/need*0.98));root.style.setProperty('--plfs',root._fs+'px')}}   // 只縮不放，避免對話框變高變矮時字一直縮放
R.fitPaper=fitPaper;
function watchPaper(root){const pap=root.querySelector('.ppaper');if(!pap)return;fitPaper(root);if(window.ResizeObserver)new ResizeObserver(()=>fitPaper(root)).observe(pap);if(document.fonts)document.fonts.ready.then(()=>fitPaper(root))}   // 下面的對話框變高（出現選項、主旨題）→ 詩稿紙變矮 → 重新檢查
const SCRL='<button class="pscrl l" aria-label="往左看">◀</button><button class="pscrl r" aria-label="往右看">▶</button>';
function scrl(o){const pap=o.querySelector('.ppaper'),l=o.querySelector('.pscrl.l'),r=o.querySelector('.pscrl.r');
  const upd=()=>{const max=pap.scrollWidth-pap.clientWidth,x=Math.abs(pap.scrollLeft);l.classList.toggle('on',max>4&&x<max-4);r.classList.toggle('on',max>4&&x>4)};
  const go=(d,e)=>{e.stopPropagation();pap.scrollBy({left:d*pap.clientWidth*.7,behavior:'smooth'})};
  l.onclick=e=>go(-1,e);r.onclick=e=>go(1,e);l.onpointerdown=r.onpointerdown=e=>e.stopPropagation();
  pap.addEventListener('scroll',upd);new ResizeObserver(upd).observe(pap.querySelector('.plines'));addEventListener('resize',upd);setTimeout(upd,50)}
/* ---------- 詩稿冊：寫完的作品都收在這裡，隨時可以再看一次 ---------- */
/* 每首作品的主旨題（2026-12-10 老師要求）：遊戲裡寫完就問（答錯記錯題），詩稿冊讀完最後一句也可以再練習。
   主旨依課本〈黃州突圍〉與注釋的說法；上課前請老師再核對。no＝選錯時的說明 */
R.THEMES={
 '〈答李端叔書〉':{q:'這段〈答李端叔書〉的主旨是什麼？',ans:1,
   opts:['描寫黃州山水的美，表達隱居的快樂','寫被貶後把自己關起來，連被醉漢推罵都慶幸沒人認得他，透露內心的驚恐與孤獨','抱怨黃州百姓粗魯，對他不禮貌'],
   no:{0:'他是「放浪山水間」沒錯，可是重點在「深自閉塞」：他是在躲。',2:'他被推罵，不但沒抱怨，反而「自喜」。為什麼？'},
   why:'「深自閉塞」「輒自喜漸不為人識」：沒人認得他，就不會再惹禍。這是怕到極點的孤獨。'},
 '〈卜算子〉':{q:'〈卜算子〉的主旨是什麼？',ans:2,
   opts:['描寫秋夜在院子裡賞月的閒適','思念遠方的家人，盼望早日團圓','借孤鴻比喻自己，寫貶居黃州的孤獨、驚恐，和寧可寂寞也不隨便依附的孤高'],
   no:{0:'缺月、疏桐、深夜，一個人走來走去……這不是閒適，是睡不著。',1:'詞裡沒有寫到家人。「有恨無人省」是說心事沒人明白。'},
   why:'「幽人」「孤鴻」都是他自己：驚起卻回頭（驚恐）、有恨無人省（孤獨）、揀盡寒枝不肯棲（孤高）。'},
 '〈定風波〉':{q:'〈定風波〉的主旨是什麼？',ans:0,
   opts:['藉途中遇雨的小事，表達面對人生風雨時坦然自在、以順處逆、忘懷得失的態度','抱怨天氣變化太快，出門沒帶雨具','描寫雨過天晴後的山野風景'],
   no:{1:'同行的人都狼狽，只有他「何妨吟嘯且徐行」，一點都沒有抱怨。',2:'雨後的斜陽只是一句，最後他說「也無風雨也無晴」——重點在心境。'},
   why:'雨是人生的風雨。「一蓑煙雨任平生」「也無風雨也無晴」：不管順境逆境，都能坦然面對。'},
 '〈念奴嬌〉':{q:'〈念奴嬌・赤壁懷古〉的主旨是什麼？',ans:1,
   opts:['讚美周瑜的戰功，希望自己也能帶兵打仗','憑弔赤壁、追想周瑜，感嘆自己功業未成、早生華髮，最後以「人生如夢」超脫得失','描寫長江的壯闊景色'],
   no:{0:'他想到周瑜，是拿來對照自己「早生華髮」，最後也沒有要去打仗，而是「一尊還酹江月」。',2:'前半寫景沒錯，可是寫景是為了引出懷古和自己的感慨。'},
   why:'從江山、英雄，回到自己的白髮；「人生如夢，一尊還酹江月」——放下得失，走向超越。'},
 '〈記承天寺夜遊〉':{q:'〈記承天寺夜遊〉的主旨是什麼？',ans:2,
   opts:['抱怨被貶以後無事可做，日子很苦悶','說明承天寺的建築特色','寫月夜和張懷民散步賞月，在貶謫中自得其樂，有朋友相伴的閒適心境'],
   no:{0:'「閑人」有一點自嘲，可是更多是自在：因為閒，才看得見月色。',1:'文章寫的是庭中的月光和竹柏影，不是寺院建築。'},
   why:'「何夜無月？何處無竹柏？但少閑人如吾兩人者耳」：月色到處都有，懂得欣賞、又有朋友一起看的人卻很少。'}};
R.poems=[];R.poemExtra={};   // poemExtra：某首作品在詩稿冊裡多一個按鈕（例：〈卜算子〉再看一次孤鴻）
R.savePoem=function(title,sub,html){const i=R.poems.findIndex(p=>p.title===title),it={title,sub,html:html.replace(/ class="ink"/g,'')};if(i>=0)R.poems[i]=it;else R.poems.push(it);pbook()};
function pbook(){let b=$('pbook');if(!b){b=document.createElement('button');b.id='pbook';document.body.appendChild(b);b.onpointerdown=e=>e.stopPropagation();b.onclick=e=>{e.stopPropagation();R.openPoems()}}
  b.textContent=`📜 詩稿冊（${R.poems.length}）`;b.style.display=R.poems.length?'':'none'}
R.openPoems=function(){if(document.querySelector('.ov.pbookov'))return;
  const o=R.overlay(`<div class="pblist"><h2>📜 詩稿冊</h2><p>你陪蘇軾寫下的作品，點一下就能再看一次。</p><div class="pbitems">${R.poems.map((p,i)=>`<button data-i="${i}">${p.title}<small>${p.sub||''}</small></button>`).join('')}</div><button class="qn pbclose">關閉</button></div>`,'pbookov');
  o.onpointerdown=e=>e.stopPropagation();
  o.querySelector('.pbclose').onclick=e=>{e.stopPropagation();o.remove()};
  o.querySelectorAll('.pbitems button').forEach(b=>b.onclick=e=>{e.stopPropagation();const p=R.poems[+b.dataset.i];
    const v=R.overlay(`<div class="pp"><div class="pwrap"><div class="ppaper"><div class="pttl">${p.title}${p.sub?`<small>${p.sub}</small>`:''}</div><div class="plines">${p.html}</div></div>${SCRL}</div><div class="pbot on"><div class="pmain"><div class="pops">${R.poemExtra[p.title]?`<button class="qn pvextra">${R.poemExtra[p.title].label}</button>`:''}<button class="qn pvback">回詩稿冊</button><button class="qn pvclose">關閉</button></div></div></div></div>`,'paperbg pbookov pview');
    v.onpointerdown=e=>e.stopPropagation();scrl(v);
    // 一頁看完，但一句一句自己浮現（像歌詞、字幕）：每個字從模糊淡淡地亮起來，一句寫完再出現它的注釋。
    // 點詩稿紙可以直接全部顯示；全部浮現後出主旨題練習（不計分），也可以「再播一次」。
    const kids=[...v.querySelectorAll('.plines>*')],pops=v.querySelector('.pops'),ptx=document.createElement('div');ptx.className='ptx';pops.before(ptx);
    kids.forEach(k=>{if(k.classList.contains('pl'))segify(k,it=>{const x=document.createElement('span');x.className='lyr';if(typeof it==='string')x.textContent=it;else x.appendChild(it);return x});k.classList.add('lyrw')});   // 填空填對的紅字保留
    watchPaper(v);const pap=v.querySelector('.ppaper');let run=0;
    const T=R.THEMES[p.title];
    const ask=()=>{v.querySelector('.pvq')?.remove();if(!T){ptx.innerHTML='';return}
      ptx.innerHTML=`<b>想一想：</b>${T.q}`;const box=document.createElement('div');box.className='pops pvq';ptx.after(box);
      T.opts.forEach((t,i)=>{const x=document.createElement('button');x.innerHTML=t;x.onclick=e=>{e.stopPropagation();
        if(i===T.ans){R.chime();box.remove();ptx.innerHTML=`<b class="okm">✔ 答對了。</b>${T.why}`}else{tone(220,.2,.05);x.disabled=true;x.style.opacity=.45;ptx.innerHTML=`<b>再想一想：</b>${T.q}<br><small>${T.no[i]||''}</small>`}};box.appendChild(x)})};
    const showAll=()=>{run++;kids.forEach(k=>{k.classList.add('on');k.querySelectorAll('.lyr').forEach(c=>c.classList.add('on'))});ask();rp.style.display=''};
    const play=async()=>{const my=++run;v.querySelector('.pvq')?.remove();ptx.innerHTML='<small>（點一下詩稿，可以直接全部顯示）</small>';rp.style.display='none';
      kids.forEach(k=>{k.classList.remove('on');k.querySelectorAll('.lyr').forEach(c=>c.classList.remove('on'))});pap.scrollLeft=0;
      const W=ms=>new Promise(r=>setTimeout(r,FAST?1:ms));await W(400);
      for(const k of kids){if(run!==my)return;k.classList.add('on');try{k.scrollIntoView({inline:'nearest',block:'nearest',behavior:'smooth'})}catch(e){}
        if(k.classList.contains('pl')){for(const c of k.querySelectorAll('.lyr')){if(run!==my)return;c.classList.add('on');await W(/[，。？！、；：]/.test(c.textContent)?260:120)}await W(550)}
        else await W(450)}
      if(run===my){ask();rp.style.display=''}};
    pap.onclick=e=>{e.stopPropagation();if(rp.style.display==='none')showAll()};
    const rp=document.createElement('button');rp.className='qn pvreplay';rp.textContent='↻ 再播一次';rp.onclick=e=>{e.stopPropagation();play()};pops.prepend(rp);
    play();
    const ex=v.querySelector('.pvextra');if(ex)ex.onclick=e=>{e.stopPropagation();R.poemExtra[p.title].fn()};
    v.querySelector('.pvback').onclick=e=>{e.stopPropagation();v.remove()};
    v.querySelector('.pvclose').onclick=e=>{e.stopPropagation();v.remove();o.remove()}})};
R.paper=function(title,sub){
  const o=R.overlay(`<div class="pp"><div class="pwrap"><div class="ppaper"><div class="pttl">${title}${sub?`<small>${sub}</small>`:''}</div><div class="plines"></div></div>${SCRL}</div><div class="pbot"><div class="pface"></div><div class="pmain"><div class="pnm"></div><div class="ptx"></div><div class="pops"></div></div></div></div>`,'paperbg');
  const pap=o.querySelector('.ppaper');if(PMAX[title])o.dataset.pmax=PMAX[title];scrl(o);watchPaper(o);
  // 2026-12-11 老師：寫詩的當下也能重看動畫（例：〈卜算子〉再看一次孤鴻）
  if(R.poemExtra[title]){const xb=document.createElement('button');xb.className='pextra pxrow';xb.textContent=R.poemExtra[title].label;xb.onpointerdown=e=>e.stopPropagation();xb.onclick=e=>{e.stopPropagation();R.poemExtra[title].fn()};const pp=o.querySelector('.pp');pp.insertBefore(xb,pp.querySelector('.pbot'))}   // 2026-12-11 第 58 項：放在詩稿紙和對話框中間，不擋詩句
  const L=o.querySelector('.plines'),bot=o.querySelector('.pbot'),tx=o.querySelector('.ptx'),nm=o.querySelector('.pnm'),ops=o.querySelector('.pops'),fc=o.querySelector('.pface');
  const face=f=>{fc.style.display=f?'':'none';if(!f)return;fc.style.backgroundImage=f==='me'||f==='me?'?`url("${kidFace(f==='me?')}")`:R.FACES[f]?`url("${R.FACES[f]}")`:'none'};
  const show=el=>{try{el.scrollIntoView({block:'nearest',inline:'nearest',behavior:FAST?'auto':'smooth'})}catch(e){}};   // 寫到左邊看不到的地方，自動跟過去
  const line=()=>{fitPaper(o);const d=document.createElement('div');d.className='pl';L.appendChild(d);show(d);return d};
  const ink=async(el,t)=>{show(el);for(const ch of t){const sg=openSeg(el);sg.insertAdjacentHTML('beforeend',`<span class="ink">${ch}</span>`);if(PUNC.test(ch))sg.dataset.done=1;if(!o.dataset.pmax)fitPaper(o);if(!/[，。？！、；：]/.test(ch))tone(900+Math.random()*200,.03,.012);await wait(FAST?1:110)}};
  const P={el:o};
  P.write=async t=>{const d=line();await ink(d,t);await wait(250);return d};
  P.say=(name,text,f)=>new Promise(res=>{logPush(name,text);bot.classList.add('on');face(f);nm.textContent=name||'';nm.style.display=name?'':'none';ops.innerHTML='';tx.innerHTML=text+' <span class="pmore">▼</span>';
    const go=e=>{if(e&&e.target&&e.target.closest&&e.target.closest('button,.pextra'))return;o.removeEventListener('pointerdown',go);removeEventListener('keydown',kg);res()};
    const kg=e=>{if(e.key===' '||e.key==='Enter'||e.key==='ArrowRight'){e.preventDefault();go()}};
    setTimeout(()=>{o.addEventListener('pointerdown',go);addEventListener('keydown',kg)},FAST?0:250);if(window.AUTO)setTimeout(go,20)});
  P.ask=(opts,text,name,f)=>new Promise(res=>{bot.classList.add('on');face(f===undefined?'me':f);nm.textContent=name===undefined?'我':name;nm.style.display=nm.textContent?'':'none';tx.innerHTML=text||'';ops.innerHTML='';
    opts.forEach((t,i)=>{const b=document.createElement('button');b.innerHTML=t;b.onclick=e=>{e.stopPropagation();ops.innerHTML='';res(i)};ops.appendChild(b)});if(window.AUTO)setTimeout(()=>ops.firstChild.click(),20)});
  P.note=async t=>{const n=document.createElement('div');n.className='pnote';n.innerHTML=t;L.appendChild(n);show(n);await wait(200)};
  /* 卡住的字：before□after；第一次選錯會記到錯題（溫和地由蘇軾解釋） */
  /* 2026-12-10 老師：整句先完整寫出來（空格在句子中間），學生看得到前後文，才判斷得出文意 */
  P.blank=async function(before,after,opts,ans,whyNot,okLine,src,ask){const d=line();await ink(d,before);
    const b=document.createElement('span');b.className='pblank';b.textContent='？';openSeg(d).appendChild(b);await wait(200);await ink(d,after);await wait(300);
    await P.say('蘇軾',ask||'這裡……該用哪個字？','su');let first=true;const bad=new Set();
    while(true){const k=await new Promise(res=>{bot.classList.add('on');face('me');nm.textContent='我';nm.style.display='';tx.innerHTML='（選一個字給他）';ops.innerHTML='';
        opts.forEach((t,i)=>{const x=document.createElement('button');x.className='pword'+(bad.has(i)?' xo':'');x.textContent=t;if(bad.has(i))x.disabled=true;else x.onclick=e=>{e.stopPropagation();ops.innerHTML='';res(i)};ops.appendChild(x)});
        if(window.AUTO)setTimeout(()=>ops.querySelectorAll('button')[ans].click(),20)});
      if(k===ans)break;
      if(first){R.wrong.push({q:`${src||''}「${before}□${after}」該填哪個字？`,mine:opts[k],right:opts[ans],why:whyNot[k]||'',src:src||''});first=false}
      bad.add(k);tone(220,.2,.05);b.textContent=opts[k];b.classList.add('no');await P.say('蘇軾',whyNot[k]||'嗯……不太對。','su');b.classList.remove('no');b.textContent='？'}
    b.textContent=opts[ans];b.classList.add('ok');R.chime();await wait(300);await P.say('蘇軾',okLine,'su+');return d};
  /* 主旨題：寫完一首、按「繼續」之前先問；答錯第一次記進錯題，說明為什麼不對，再選一次 */
  P.theme=async function(){const T=R.THEMES[title];if(!T)return;let first=true;const bad=new Set();
    while(true){const k=await new Promise(res=>{bot.classList.add('on');face(null);nm.textContent='想一想';nm.style.display='';tx.innerHTML=T.q;ops.innerHTML='';
        T.opts.forEach((t,i)=>{const x=document.createElement('button');x.innerHTML=t;if(bad.has(i)){x.className='xo';x.disabled=true}else x.onclick=e=>{e.stopPropagation();ops.innerHTML='';res(i)};ops.appendChild(x)});
        if(window.AUTO)setTimeout(()=>ops.querySelectorAll('button')[T.ans].click(),20)});
      if(k===T.ans)break;
      if(first){R.wrong.push({q:T.q,mine:T.opts[k],right:T.opts[T.ans],why:T.why,src:title});first=false}
      bad.add(k);tone(220,.2,.05);await P.say('',`<b>再想一想。</b>${T.no[k]||''}`)}
    R.chime();await P.say('',`<b class="okm">✔ 答對了。</b>${T.why}`)};
  P.end=btn=>P.theme().then(()=>new Promise(res=>{bot.classList.add('on');face(null);nm.style.display='none';tx.innerHTML='';ops.innerHTML='';const x=document.createElement('button');x.className='qn';x.textContent=btn||'繼續';x.onclick=e=>{e.stopPropagation();o.remove();res()};ops.appendChild(x);if(window.AUTO)setTimeout(()=>x.click(),20);R.savePoem(title,sub,L.innerHTML)}));
  return P};
/* 按住不放：ms 毫秒 */
R.holdBtn=function(title,label,ms,onProg,top){return new Promise(res=>{const o=R.overlay(`<div class="hb"><div class="qq">${title}</div><div class="bar"><i></i></div><button>${label}</button></div>`,'clear'+(top?' top':''));   // top：框放在畫面上方，不擋住走路的人
  const b=o.querySelector('button'),bar=o.querySelector('.bar i');let p=0,down=false,last=0;
  const tick=t=>{if(!last)last=t;const dt=t-last;last=t;p=Math.max(0,Math.min(1,p+(down?dt/ms:-dt/ms/2)));bar.style.width=(p*100)+'%';onProg&&onProg(p);if(p>=1){o.remove();res();return}requestAnimationFrame(tick)};requestAnimationFrame(tick);
  // 2026-12-11：不用剛好按在按鈕上——畫面任何地方按住都算；電腦可以按住空白鍵
  const dn=e=>{if(e.target.closest&&e.target.closest('#home,#mus,#pbook'))return;e.preventDefault();down=true;b.classList.add('down')},up=()=>{down=false;b.classList.remove('down')};
  document.addEventListener('pointerdown',dn,true);addEventListener('pointerup',up);addEventListener('pointercancel',up);
  const kd=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();down=true;b.classList.add('down')}},ku=e=>{if(e.key===' '||e.key==='Enter')up()};addEventListener('keydown',kd);addEventListener('keyup',ku);
  const _r=res;res=()=>{document.removeEventListener('pointerdown',dn,true);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);removeEventListener('keydown',kd);removeEventListener('keyup',ku);_r()};
  if(window.AUTO){p=.99;down=true}})};

/* ---------- 章節卡、結束卡 ---------- */
R.card=function(html,btn){return new Promise(r=>{const s=document.createElement('div');s.className='scr';s.innerHTML=html+(btn?`<button>${btn}</button>`:'');document.body.appendChild(s);
  const b=s.querySelector('button');if(b)b.onclick=()=>{s.remove();r()};if(window.AUTO)setTimeout(()=>{s.remove();r()},20)})};
R.title=async function(t,sub){await R.fade(1,600);const s=document.createElement('div');s.className='scr title';s.innerHTML=`<h1>${t}</h1>${sub?`<p>${sub}</p>`:''}`;document.body.appendChild(s);$('fade').style.opacity=0;await wait(2400);await R.fade(1,800);s.remove()};

/* ---------- 配樂（2026-12-11 老師：每個地方配符合情境的音樂）
   全部用 Web Audio 即時合成，沒有外部音樂檔（不用擔心授權）。五聲音階（宮、商、徵、羽調）＋撥弦（像古琴）／笛／鐘／電鋼琴／持續音／鼓。
   R.music('情境名')：換情境時舊的淡出、新的淡入。右下角 🎵 可以開關。 ---------- */
(function(){
 const PENT={gong:[0,2,4,7,9],shang:[0,2,5,7,10],zhi:[0,2,5,7,9],yu:[0,3,5,7,10]};
 const hz=m=>440*Math.pow(2,(m-69)/12);
 // root＝主音 MIDI；lo/hi＝旋律音域（主音上下幾度）；den＝每個八分音符出音機率；step＝只在第幾拍出音（1＝每個八分、2＝每拍）
 const M={
  night:{root:57,sc:'yu',bpm:58,ins:'ep',den:.38,step:2,lo:0,hi:9,pad:[45,52,60],pv:.05,vol:.8},          // 現代深夜：孤單、悶
  glory:{root:60,sc:'gong',bpm:100,ins:'pl',den:.72,step:1,lo:3,hi:12,pad:[48,55,64],pv:.05,drum:[1,0,0,0,.5,0,0,0,.8,0,0,0,.5,0,.3,0],vol:.9,fl:.12}, // 年輕蘇軾、國民偶像：明亮熱鬧
  boat:{root:50,sc:'yu',bpm:52,ins:'pl',den:.26,step:2,lo:-2,hi:7,pad:[38,45],pv:.07,fl:.08,vol:.9},      // 太湖夜船：絕望、冷
  prison:{root:52,sc:'yu',bpm:44,ins:'bell',den:.14,step:2,lo:-3,hi:5,pad:[28,35],pv:.08,drum:[.6,0,.35,0,0,0,0,0,0,0,0,0,0,0,0,0],vol:.85}, // 大牢：壓迫、心跳
  huang:{root:50,sc:'shang',bpm:64,ins:'pl',den:.4,step:1,lo:0,hi:9,pad:[38,45],pv:.05,vol:.85},          // 黃州地圖：荒涼但溫和
  ding:{root:57,sc:'yu',bpm:48,ins:'fl',den:.3,step:2,lo:2,hi:9,pad:[45,52,57],pv:.075,pl:.12,vol:.85,lv:.55,norest:1},   // 2026-12-12 老師：定惠院音樂忽大忽小 → 笛聲調小、背景加厚、不要長時間留白    // 定惠院：孤鴻、寂寞沙洲冷
  farm:{root:55,sc:'gong',bpm:84,ins:'pl',den:.6,step:1,lo:0,hi:9,pad:[43,50],pv:.05,drum:[.5,0,0,0,.35,0,0,0,.5,0,0,0,.35,0,0,0],vol:.85}, // 東坡：踏實、溫暖、有希望
  rain:{root:52,sc:'yu',bpm:72,ins:'pl',den:.55,step:1,lo:-2,hi:7,pad:[40,47],pv:.06,vol:.8},             // 沙湖道雨中：從容慢走
  rain2:{root:53,sc:'gong',bpm:66,ins:'pl',den:.45,step:1,lo:2,hi:11,pad:[41,48,57],pv:.05,fl:.18,vol:.85}, // 雨停：也無風雨也無晴
  moon:{root:62,sc:'gong',bpm:56,ins:'bell',den:.3,step:2,lo:2,hi:12,pad:[50,57,66],pv:.04,pl:.1,vol:.8}, // 承天寺：月光、寧靜、友情
  chibi:{root:50,sc:'shang',bpm:78,ins:'pl',den:.55,step:1,lo:-2,hi:9,pad:[38,45,50],pv:.08,drum:[1,0,0,.4,0,0,.7,0,1,0,0,0,.6,0,.4,0],big:1,fl:.15,vol:.95}, // 赤壁：大江東去、壯闊
  mirror:{root:62,sc:'gong',bpm:40,ins:'bell',den:.16,step:2,lo:0,hi:9,pad:[50,57],pv:.04,vol:.7},        // 杯中倒影：安靜、內省
  home:{root:57,sc:'yu',bpm:60,ins:'ep',den:.3,step:2,lo:0,hi:9,pad:[45,52,60],pv:.04,vol:.75},           // 醒來的房間
  title:{root:62,sc:'gong',bpm:56,ins:'ep',den:.3,step:2,lo:0,hi:9,pad:[50,57],pv:.04,vol:.75},        // 開始畫面（老師 Gemini 配樂 title.mp3）
  huang2:{root:50,sc:'gong',bpm:72,ins:'pl',den:.45,step:1,lo:0,hi:9,pad:[38,45,54],pv:.05,fl:.12,vol:.85}, // 東坡之後的黃州：振作、溫暖（老師 Gemini 配樂 huang2.mp3）
  memory:{root:57,sc:'yu',bpm:60,ins:'ep',den:.3,step:2,lo:0,hi:9,pad:[45,52,60],pv:.04,vol:.7},          // 主角回憶片段（程式作曲 memory.mp3）
  dawn:{root:60,sc:'gong',bpm:70,ins:'ep',den:.5,step:1,lo:2,hi:12,pad:[48,55,64],pv:.05,fl:.1,vol:.85}   // 天亮：黑夜看到光明
 };
 let AC=null,out=null,rev=null,cur=null,curName='',on=true,tid=0,btn=null,duck=1;
 const ctx=()=>{if(AC)return AC;try{AC=window.__AC||new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}
  out=AC.createGain();out.gain.value=on?.5:0;out.connect(AC.destination);
  rev=AC.createConvolver();const L=AC.sampleRate*3,b=AC.createBuffer(2,L,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.6)}
  rev.buffer=b;const rg=AC.createGain();rg.gain.value=.55;rev.connect(rg);rg.connect(out);return AC};
 function env(g,t,a,v,d){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
 function send(node,bus,wet){node.connect(bus);const w=AC.createGain();w.gain.value=wet;node.connect(w);w.connect(rev)}
 const I={
  pl(bus,f,t,v){const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain(),lp=AC.createBiquadFilter();o.type='triangle';o2.type='sine';
    o.frequency.setValueAtTime(f*.985,t);o.frequency.exponentialRampToValueAtTime(f,t+.06);o2.frequency.value=f*2;
    const g2=AC.createGain();g2.gain.value=.25;o2.connect(g2);g2.connect(lp);o.connect(lp);lp.type='lowpass';lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(600,t+1.2);
    lp.connect(g);env(g,t,.006,v,2.4);send(g,bus,.35);o.start(t);o2.start(t);o.stop(t+2.6);o2.stop(t+2.6)},
  fl(bus,f,t,v,dur){const o=AC.createOscillator(),g=AC.createGain(),vb=AC.createOscillator(),vg=AC.createGain();o.type='sine';o.frequency.value=f;
    vb.frequency.value=5;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*.006,t+.6);vb.connect(vg);vg.connect(o.frequency);
    const d=dur||2;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v*.8,t+.25);g.gain.setValueAtTime(v*.8,t+d*.7);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(g);send(g,bus,.5);o.start(t);vb.start(t);o.stop(t+d+.1);vb.stop(t+d+.1)},
  bell(bus,f,t,v){[[1,1],[2.76,.3],[5.4,.1]].forEach(([r,a])=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f*r;o.connect(g);env(g,t,.004,v*a,3.5/r+.6);send(g,bus,.5);o.start(t);o.stop(t+4.5)})},
  ep(bus,f,t,v){[[1,1],[2,.22],[3,.06]].forEach(([r,a])=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f*r;o.connect(g);env(g,t,.01,v*a,2.2);send(g,bus,.3);o.start(t);o.stop(t+2.4)})},
  drum(bus,t,v,big){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(big?95:75,t);o.frequency.exponentialRampToValueAtTime(big?38:45,t+.35);o.connect(g);env(g,t,.004,v*(big?.9:.5),big?.7:.4);send(g,bus,.2);o.start(t);o.stop(t+.9)}
 };
 function pad(bus,notes,v){const nodes=[];notes.forEach(m=>{[-4,4].forEach(dt=>{const o=AC.createOscillator(),lp=AC.createBiquadFilter(),g=AC.createGain();o.type='triangle';o.frequency.value=hz(m);o.detune.value=dt;
   lp.type='lowpass';lp.frequency.value=700;g.gain.value=v/notes.length;o.connect(lp);lp.connect(g);send(g,bus,.4);o.start();nodes.push(o)})});return nodes}
 // 2026-12-11 老師用 Suno 生成的配樂（audio/*.mp3）：有檔案的情境就播檔案（循環），沒有的照舊用程式合成；讀不到檔案也退回合成
 const FILES={chibi:'audio/chibi.mp3',mirror:'audio/mirror.mp3',boat:'audio/boat.mp3',huang:'audio/huang.mp3',dawn:'audio/dawn.mp3',night:'audio/night.mp3',home:'audio/night.mp3',rain:'audio/rain.mp3',rain2:'audio/rain2.mp3',title:'audio/title.mp3',huang2:'audio/huang2.mp3',farm:'audio/farm.mp3',glory:'audio/glory.mp3',prison:'audio/prison.mp3',moon:'audio/moon.mp3',ding:'audio/ding.mp3'},BUF={};
 const RAW={};   // 原始音檔（壓縮過的 mp3，2～3MB）先下載好；解碼後的聲音很佔記憶體，只留正在播的那首
 function fetchRaw(name){const src=FILES[name];if(!RAW[src])RAW[src]=fetch(src).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});return RAW[src]}
 function loadBuf(name){if(BUF[name])return BUF[name];for(const k in BUF)if(FILES[k]!==FILES[name])delete BUF[k];
   BUF[name]=fetchRaw(name).then(b=>new Promise((ok,no)=>AC.decodeAudioData(b.slice(0),ok,no)));BUF[name].catch(()=>{delete BUF[name]});return BUF[name]}
 fetchRaw('title').catch(()=>{}).then(()=>fetchRaw('night')).catch(()=>{});// 一打開頁面就先下載封面音樂＋序章房間音樂（按「開始」後馬上有聲音）
 function startFile(name){const bus=AC.createGain();bus.gain.value=.0001;bus.connect(out);const st={file:1,src:FILES[name],bus,pads:[]};
   loadBuf(name).then(buf=>{if(st.dead)return;const s=AC.createBufferSource();s.buffer=buf;s.loop=true;s.connect(bus);s.start();st.pads.push(s);
     const t=AC.currentTime;bus.gain.setValueAtTime(.0001,t);bus.gain.exponentialRampToValueAtTime(1.6,t+2)}).catch(()=>{if(st.dead||cur!==st)return;delete FILES[name];cur=start(name)});
   return st}
 function start(name){if(FILES[name]&&ctx())return startFile(name);const c=M[name];if(!c||!ctx())return null;const bus=AC.createGain();bus.gain.setValueAtTime(.0001,AC.currentTime);bus.gain.exponentialRampToValueAtTime(c.vol||.8,AC.currentTime+2.5);bus.connect(out);
   const sc=PENT[c.sc],notes=[];for(let o=-2;o<3;o++)sc.forEach(s=>notes.push(c.root+o*12+s));const base=notes.indexOf(c.root);
   const st={c,bus,notes,lo:base+c.lo,hi:base+c.hi,idx:base+Math.round((c.lo+c.hi)/2*0.6),t:AC.currentTime+.3,n:0,rest:0,pads:pad(bus,c.pad,c.pv)};return st}
 function stop(st){if(!st)return;st.dead=1;const t=AC.currentTime;st.bus.gain.cancelScheduledValues(t);st.bus.gain.setValueAtTime(Math.max(.0001,st.bus.gain.value),t);st.bus.gain.exponentialRampToValueAtTime(.0001,t+2.2);
   st.pads.forEach(o=>{try{o.stop(t+2.4)}catch(e){}});setTimeout(()=>{try{st.bus.disconnect()}catch(e){}},2600)}
 function tick(){if(!cur||!AC||cur.file)return;const st=cur,c=st.c,e8=60/c.bpm/2;
  while(st.t<AC.currentTime+.4){const t=st.t,k=st.n%16;
   if(c.drum&&c.drum[k])I.drum(st.bus,t,c.drum[k],c.big);
   if(!c.norest&&st.n%16===0&&Math.random()<.25)st.rest=4;   // 樂句之間留白
   if(st.rest>0)st.rest--;
   else if(k%c.step===0&&Math.random()<c.den){const r=Math.random();st.idx+=r<.35?-1:r<.7?1:r<.8?-2:r<.9?2:0;
     if(st.idx<st.lo)st.idx=st.lo+1;if(st.idx>st.hi)st.idx=st.hi-1;const f=hz(st.notes[st.idx]),v=.13*(c.lv||1)*(k%4===0?1:.75)*(.85+Math.random()*.3);
     if(c.ins==='fl')I.fl(st.bus,f,t,v*.9,e8*c.step*(2+Math.floor(Math.random()*3)));else I[c.ins](st.bus,f,t,v);
     if(c.pl&&Math.random()<c.pl*3)I.pl(st.bus,hz(st.notes[Math.max(st.lo,st.idx-5)]),t,v*.6);
     if(c.fl&&k%8===0&&Math.random()<c.fl*3)I.fl(st.bus,hz(st.notes[Math.min(st.hi+3,st.idx+5)]),t,v*.5,e8*8)}
   if(k===0&&st.n%32===0)I.pl(st.bus,hz(c.root-12),t,.08);   // 每兩小節一個低音
   st.t+=e8;st.n++}}
 let want=null;
 // 2026-12-12 老師：一開始的畫面沒有馬上有聲音 → 平板、手機規定「要先碰一下畫面才能出聲」，沒辦法自動播；所以顯示提示，請學生點一下
 let tip=null;const tipOff=()=>{if(tip){tip.remove();tip=null}};
 const tipOn=()=>{if(tip||!document.body)return;tip=document.createElement('div');tip.id='sndtip';tip.textContent='🔊 點一下畫面，打開音樂';document.body.appendChild(tip)};
 ['pointerdown','pointerup','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,()=>{tipOff();if(want){const w=want;want=null;R.music(w)}},true));
 R.musicNow=()=>curName;
 R.musicDuck=function(k){if(!AC||!out)return;duck=k;const t=AC.currentTime;out.gain.cancelScheduledValues(t);out.gain.setValueAtTime(out.gain.value,t);out.gain.linearRampToValueAtTime(on?.5*k:0,t+1.5)};
 // 2026-12-12 老師：開頭房間的音樂好像沒有 → 音檔要整個下載完才會開始播。改成：每換一首，就在背景先下載「接下來兩首」的原始檔（不解碼）。
 // 不一次全下載：全班同時開，一人 20MB 會塞爆學校網路
 const SEQ=['title','night','boat','glory','mirror','prison','huang','ding','farm','huang2','rain','rain2','moon','chibi','dawn'];
 const preload=name=>{const i=SEQ.indexOf(name);if(i<0)return;setTimeout(()=>{SEQ.slice(i+1,i+3).reduce((p,n)=>p.then(()=>FILES[n]?fetchRaw(n).catch(()=>{}):0),Promise.resolve())},1500)};
 R.music=function(name){if(name===curName)return;if(!window.__AC&&!AC){want=name;if(name)tipOn();else tipOff();return}if(!ctx())return;preload(name);curName=name;if(AC.state==='suspended')AC.resume();
   if(cur&&cur.file&&cur.src===FILES[name])return;   // 同一個音檔（深夜房間 night／home）就繼續播，不重來
   if(cur){stop(cur);cur=null}if(name&&M[name])cur=start(name);if(name==='title'&&FILES.night)setTimeout(()=>{try{if(curName==='title')loadBuf('night').catch(()=>{})}catch(e){}},3000);/* 2026-12-13 老師：iPad 序章一開始沒聲音 → 在封面時就先把序章音樂解碼好 */if(!tid)tid=setInterval(tick,100);if(btn)btn.style.display='block'};
 R.musicOn=function(v){on=v;if(btn)btn.textContent=on?'🎵 音樂：開':'🔇 音樂：關';if(out){const t=AC.currentTime;out.gain.cancelScheduledValues(t);out.gain.setTargetAtTime(on?.5*duck:0,t,.3)}};
 // 右下角開關
 btn=document.createElement('button');btn.id='mus';btn.textContent='🎵 音樂：開';btn.style.display='none';btn.onclick=e=>{e.stopPropagation();R.musicOn(!on)};
 document.addEventListener('DOMContentLoaded',()=>document.body.appendChild(btn));if(document.body)document.body.appendChild(btn);
 // 依場景圖自動換配樂
 const BYBG=[['boat_deck','boat'],['prison','prison'],['huang_map',()=>{const h=R.flags&&R.flags.huang;return h&&h.done&&h.done.farm?'huang2':'huang'}],['huang_ding','ding'],['huang_farm','farm'],['huang_rain','rain'],['huang_moon','moon'],['huang_chibi','chibi']];
 const sc0=R.scene;R.scene=function(o){const r=sc0.apply(this,arguments);try{const s=String(o&&o.bg||'');const hit=BYBG.find(([k])=>s.includes(k));if(hit)R.music(typeof hit[1]==='function'?hit[1]():hit[1])}catch(e){}return r};
 if(FAST)R.musicOn(false);
})();

/* ---------- 2026-12-11 各種裝置都好操作（電腦、平板、Chromebook、手機） ----------
   鍵盤：空白鍵／Enter＝繼續、確定；數字鍵 1～9＝選第幾個選項；方向鍵／WASD＝走路；E＝互動。
   手機直拿時提醒「橫過來玩」；支援的瀏覽器（Android、Chromebook、電腦）選單上有「全螢幕」。 */
(function(){
 const vis=el=>el&&el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden'&&getComputedStyle(el).display!=='none';   // 固定定位的視窗 offsetParent 是 null，要用 getClientRects 判斷
 const top=()=>{const L=[...document.querySelectorAll('.scr,.ov,.paper')].filter(vis);return L[L.length-1]||null};
 addEventListener('keydown',e=>{if(e.repeat)return;const t=e.target;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return;
  const dlg=document.getElementById('dlg'),dlgOn=dlg&&dlg.style.display==='block';
  // 對話框裡的選項
  if(dlgOn){const ob=[...dlg.querySelectorAll('.ops button')];if(ob.length&&/^[1-9]$/.test(e.key)){const b=ob[+e.key-1];if(b){e.preventDefault();b.click()}}return}
  const T=top();if(!T)return;
  if(T.querySelector('.hb'))return;                      // 按住的關卡自己處理
  const btns=[...T.querySelectorAll('button')].filter(b=>vis(b)&&!b.disabled&&!b.classList.contains('xo'));
  const opts=btns.filter(b=>b.closest('.qo,.pops,.ops,.ml,.mr,.menu'));
  if(/^[1-9]$/.test(e.key)&&opts.length){const b=opts[+e.key-1];if(b){e.preventDefault();b.click()}return}
  if(e.key===' '||e.key==='Enter'){
    if(document.activeElement&&document.activeElement.tagName==='BUTTON'&&T.contains(document.activeElement))return;   // 瀏覽器自己會按
    const main=btns.filter(b=>!b.closest('.qo,.pops,.ops,.ml,.mr,.menu')&&!/pvback|pvclose|pbclose|pextra|pvreplay/.test(b.className));
    const b=main[main.length-1];if(b){e.preventDefault();b.click()}}
  if(e.key==='Escape'){const c=T.querySelector('.pvback,.pbclose,.pvclose');if(c)c.click()}});
 // 手機、平板直拿：提醒橫過來（可以按「直接玩」不理它；2026-12-12 平板直拿也提醒）
 let dismissed=false;
 const rot=document.createElement('div');rot.id='rotate';rot.innerHTML='<div class="rbox"><div class="ricon">📱↻</div><p>把手機或平板<b>橫過來</b>玩，畫面會大很多。</p><button>直接玩</button></div>';
 rot.querySelector('button').onclick=e=>{e.stopPropagation();dismissed=true;chk()};
 const chk=()=>{const portrait=innerHeight>innerWidth*1.15&&innerWidth<1100&&matchMedia('(pointer:coarse)').matches;rot.style.display=portrait&&!dismissed?'flex':'none'};
 const add=()=>{document.body.appendChild(rot);chk()};if(document.body)add();else addEventListener('DOMContentLoaded',add);
 addEventListener('resize',chk);addEventListener('orientationchange',()=>setTimeout(chk,300));
 // 全螢幕（iPhone 的 Safari 不支援，就不顯示）
 R.fullscreenBtn=function(){if(!document.fullscreenEnabled)return '';return '<button id="fsbtn" class="fsbtn">⛶ 全螢幕</button>'};
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#fsbtn');if(!b)return;e.stopPropagation();
   if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{})},true);
 document.addEventListener('fullscreenchange',()=>{const b=document.getElementById('fsbtn');if(b)b.textContent=document.fullscreenElement?'⛶ 離開全螢幕':'⛶ 全螢幕'});
})();

/* ---------- 回選單按鈕（試做版：隨時回首頁重玩；按兩下才生效，避免誤觸） ---------- */
(function(){const b=document.createElement('button');b.id='home';const HL=window.STUDENT?['⌂ 回首頁','再按一次，回到首頁']:['⌂ 回選單','再按一次，回到選單'];b.textContent=HL[0];document.body.appendChild(b);let armed=0,t=0;
  b.onclick=e=>{e.stopPropagation();if(!armed){armed=1;b.textContent=HL[1];b.classList.add('arm');clearTimeout(t);t=setTimeout(()=>{armed=0;b.textContent=HL[0];b.classList.remove('arm')},3000);return}
    location.href=location.pathname+'?g='+R.gender+'&r='+Date.now()};
  b.addEventListener('pointerdown',e=>e.stopPropagation())})();
})();
