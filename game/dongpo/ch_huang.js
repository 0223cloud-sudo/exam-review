/* 第三～五章：黃州（2026-12-10 改版：照年代順序）
   大地圖 img/huang_map.jpg：定惠院 1080 → 東坡 1081 → 沙湖道 1082 春 →（ch_end.js）承天寺 → 赤壁（在赤壁醒來）。
   2026-12-10 老師：還是喜歡從赤壁醒來，所以承天寺排在赤壁前面；這兩站不標年份，避免年代倒置的誤會。
   每站有自己的場景圖（huang_ding／farm／rain／rain2／chibi／moon.jpg），進場打出年份。
   學生每站說的關鍵一句話存進 R.words，承天寺時由蘇軾還給學生。
   課文引文、詩詞字句請老師上課前對照課本再核對一次。 */
(function(){
const R=RPG;
/* 大地圖上的位置（1600×900 座標） */
const P={ding:{x:400,y:315,n:'定惠院',yr:'1080'},farm:{x:1200,y:600,n:'東坡',yr:'1081'},rain:{x:1180,y:215,n:'沙湖道',yr:'1082 春'},
  chibi:{x:235,y:425,n:'赤壁',yr:'懷古'},moon:{x:700,y:335,n:'承天寺',yr:'夜遊'},river:{x:690,y:600,n:'江邊'}};
const ORDER=['ding','farm','rain','moon','chibi'];
const ITEM={ding:['✉️','一封回信'],farm:['🌾','一把麥穗'],rain:['🎋','一根竹杖'],chibi:['🍶','一杯敬江月的酒'],moon:['🌕','一地月光']};
const MAPWALK=[[30,70],[1570,70],[1570,720],[1400,722],[1120,684],[800,652],[620,618],[300,592],[30,592]];
const G=R.flags.huang=R.flags.huang||{done:{}};
const FR={m:'阿凱',f:'小涵'};            // 好朋友（虛構）
const PEER={m:'那個被冤枉的同學',f:'那個轉學生'};
const done=()=>ORDER.filter(k=>G.done[k]).length;
const nextK=()=>ORDER.find(k=>!G.done[k]);
/* 沙湖道之前是難過、拖著腳的蘇軾；拿到竹杖之後換成拄杖、走得輕快的蘇軾 */
const suImg=()=>R.wsheet(G.done.rain?'img/su_walk.webp':'img/su_sad_walk.webp',163,215);
// 2026-12-11 老師：拿到的東西改金黃色、還沒拿到的「？ ……」調亮、剛拿到的那一行閃一下
function bag(){G.seen=G.seen||{};R.panel('<b>帶在身上</b><br>'+ORDER.map(k=>G.done[k]?`<span class="bgot${G.seen[k]?'':' bnew'}">${ITEM[k][0]} ${ITEM[k][1]}</span>`:`<span class="bnot">？ ……</span>`).join('<br>')+eggLine());ORDER.forEach(k=>{if(G.done[k])G.seen[k]=1})}
/* ---------- 東坡的小祕密（2026-12-11 老師：3 個彩蛋，可找可不找，不影響分數）----------
   地圖上淡淡發光的小點，點到跳出卡片；找到的會在後面的劇情被提起（farm 之後／承天寺／赤壁），
   赤壁酒杯那段「想帶走的話」也會多一句蘇軾的話。 */
R.eggs=R.eggs||{};
const EGG={
  fish:{x:1340,y:695,ic:'🐟',n:'長江的魚',img:'img/egg_fish.jpg',
    t:'<b>「長江繞郭知魚美，好竹連山覺筍香。」</b><br>蘇軾剛到黃州寫的〈初到黃州〉：長江繞著城，魚一定很鮮美；山上滿是竹子，竹筍一定很香。<br>開頭還自嘲「自笑平生為口忙」——被貶到這裡，他先想到的竟然是好吃的。',
    keep:'長江繞郭知魚美，好竹連山覺筍香。'},
  pork:{x:840,y:385,ic:'🥩',n:'東坡肉',img:'img/egg_pork.jpg',
    t:'<b>「慢著火，少著水，火候足時他自美。」</b><br>黃州的豬肉很便宜，「貴者不肯吃，貧者不解煮」。蘇軾自己研究出燉法，寫成〈豬肉頌〉。<br>小火、少水、慢慢等——這就是後來的「東坡肉」。',
    keep:'慢著火，少著水，火候足時他自美。'},
  hanshi:{x:1290,y:525,ic:'📜',n:'寒食帖',img:'img/egg_hanshi.jpg',when:()=>G.yr83,
    t:'<b>「自我來黃州，已過三寒食。」</b><br>1082 年寒食節，雨下了兩個月。蘇軾寫下兩首詩，裡面有一句「死灰吹不起」：心像燒完的灰，吹也吹不起來。<br>這幅字越寫越大、越寫越亂，看得出心情的起伏，被稱為「天下第三行書」，現在收藏在臺北故宮。',
    keep:'自我來黃州，已過三寒食。'}};
const EGGK=Object.keys(EGG);
const eggN=()=>EGGK.filter(k=>R.eggs[k]).length;
function eggLine(){const n=eggN();return n?`<br><span class="beg">✨ 東坡的小祕密 ${n}／${EGGK.length}</span>`:''}
function eggSpots(){EGGK.forEach(k=>{const E=EGG[k];if(R.eggs[k])return;
  const e=R.ent(E.x,E.y,'<div class="egg"></div>',{w:20,h:20,shadow:false});
  const vis=()=>!R.eggs[k]&&(!E.when||E.when());
  const upd=()=>{if(!e.el.isConnected)return;e.el.style.display=vis()?'':'none';setTimeout(upd,500)};upd();
  R.spot({x:E.x,y:E.y,r:70,label:'看看這是什麼',when:vis,fn:async()=>{R.eggs[k]=1;e.el.remove();R.chime();
    await R.card(`<div class="eggcard"><div class="eghd">✨ 東坡的小祕密　${eggN()}／${EGGK.length}</div><img src="${E.img}" alt=""><h2>${E.ic} ${E.n}</h2><p>${E.t}</p></div>`,'收好');
    bag();if(window.SAVEPT_EGG)SAVEPT_EGG()}})})}
R.EGG=EGG;R.eggKeep=()=>EGGK.filter(k=>R.eggs[k]).map(k=>EGG[k].keep);
/* 從中間某站直接開始（老師試玩）：前面沒走過的站當作走過，學生說過的話用預設句 */
const DEMO={boat:['你在太湖的船上跟我說：「不會到此為止的。」','不會到此為止的。'],prison:['在大牢裡，你一件一件告訴我：外面還有人在救我。','也許有人在乎我，只是還沒說出口。'],
  ding:['在定惠院，你跟我說：「把你現在真正的樣子，告訴他。」','把真正的自己說出來。'],farm:['在東坡，你跟我說：「拿不好就慢慢學，今天先清一小塊就好。」','今天先清一小塊就好。'],
  rain:['在沙湖道的雨裡，你陪我慢慢走，還看穿了我其實也在怕。','怕，也可以慢慢往前走。'],moon:['在承天寺那晚，你跟我說：「我們去找他！」','孤單的時候，可以去找另一個人。'],chibi:['在赤壁，你跟我說：「頭髮白了，可是你還站在這裡啊。」','我還站在這裡。']};
function skipTo(k){const pre=['boat','prison',...ORDER];for(const x of pre){if(x===k)break;if(ORDER.includes(x))G.done[x]=1;if(DEMO[x]&&!R.words.some(w=>w.k===x))R.word(x,...DEMO[x])}}

/* ---------- 黃州大地圖 ---------- */
function mapScene(at){
  const labels=ORDER.map(k=>`<div class="mlab" id="ml_${k}" style="left:${P[k].x}px;top:${P[k].y-118}px"></div>`).join('');
  const pos=at||[560,590];
  R.scene({bg:`<img id="hmap" src="img/huang_map.jpg" style="position:absolute;left:0;top:0;width:1600px;height:900px;transition:filter 1.5s" draggable="false">${labels}`,walk:MAPWALK,block:[[1355,152,120]],/* 右上角的池塘不能走 */start:pos});
  R.stage.classList.add('hmapst');if(G.done.farm)R.music('huang2');   // 2026-12-12 東坡之後，黃州地圖換成振作、溫暖的配樂
  const su=R.ent(pos[0]+40,pos[1]+10,suImg(),{w:163,h:215,shadow:false});su.gap=55;R.follower=su;G.su=su;
  // 城裡的人（課文〈答李端叔書〉「與樵漁雜處，往往為醉人所推罵」）：剛到黃州一定會遇到；之後對話隨走過的站數改變（2026-12-11 拿掉小孩）
  // 2026-12-11 老師第 37 項：城裡的人在自己的位置附近走來走去（只有一張站姿圖：左右移動＋身體上下晃）
  G.npc={};
  const npc=(id,x,y,src,h,label,fn,extra,still)=>{const e=R.ent(x,y,`<img src="${src}" style="height:${h}px;display:block;${extra||''}" draggable="false" alt="">`,{w:h*.6,h,solid:14,shadow:false});
    const N={e,img:e.el.querySelector('img'),base:extra?(extra.match(/transform:([^;]+)/)||[])[1]||'':'',hx:x,hy:y,sp:[R.spot({x,y,r:80,label,fn})],still,stop:0,tx:x,ty:y,wait:1+Math.random()*2,ph:0};G.npc[id]=N;return N};
  const Nf=npc('fisher',600,640,'img/npc_fisher.png',95,'跟漁夫說話',fisher);
  const Nd=npc('drunk',475,470,'img/npc_drunk.png',95,'跟醉漢說話',drunk,'transform:rotate(-6deg);transform-origin:50% 100%',()=>{const n=done();return n>=1&&n<3});   // 睡著的時候不動
  const Nw=npc('wood',330,420,'img/npc_wood.png',95,'跟樵夫說話',wood);
  npc('kid',930,450,'img/npc_kid.png',76,'跟小孩說話',kid);   // 2026-12-11 老師第 57 項：小孩加回來
  // 剛到黃州：漁夫（一出發就在旁邊）、醉漢（路中間）、樵夫（定惠院前）都一定會遇到
  Nf.sp.push(R.spot({x:600,y:640,r:150,auto:true,when:()=>!G.fisher&&done()===0,fn:fisher}));
  Nd.sp.push(R.spot({x:475,y:470,r:95,auto:true,when:()=>!G.drunk&&done()===0,fn:drunk}));
  Nw.sp.push(R.spot({x:330,y:420,r:120,auto:true,when:()=>!G.wood&&done()===0,fn:wood}));
  wander();eggSpots();
  refresh();bag();return su}
function npcPose(N,dx,mv){if(dx)N.flip=dx<0;N.ph=mv?N.ph+.35:0;N.e.dy=mv?-Math.abs(Math.sin(N.ph))*5:0;
  N.img.style.transform=(N.flip?'scaleX(-1) ':'')+(N.base||'');R.put(N.e);N.sp.forEach(s=>{s.x=N.e.x;s.y=N.e.y})}
/* 2026-12-12 老師：城裡的人站著時也要「晃來晃去」：輕輕左右搖、呼吸起伏；醉漢晃得比較大 */
function npcIdle(N,k){N.ip=(N.ip||Math.random()*6)+.06;N.img.style.transformOrigin='50% 100%';
  const amp=k==='drunk'?4.5:1.8,rot=Math.sin(N.ip)*amp;N.e.dy=-Math.abs(Math.sin(N.ip*.5))*1.6;
  N.img.style.transform=(N.flip?'scaleX(-1) ':'')+(N.base||'')+` rotate(${rot.toFixed(2)}deg)`;R.put(N.e)}
const ROAM=[[250,250],[470,365],[600,200],[700,390],[880,330],[1000,180],[1120,280],[1250,420],[1450,450],[1050,600],[1260,640],[690,585],[300,470],[560,520],[150,520],[820,500]];   // 2026-12-11 老師第 57 項：整張黃州地圖（避開右上池塘）
function wander(){const tick=()=>{if(!document.getElementById('hmap')||!G.npc)return;
  for(const k in G.npc){const N=G.npc[k];if(!N.e.el.isConnected)continue;
    const busy=N.stop||R.lock||(N.still&&N.still())||(R.me&&Math.hypot(R.me.x-N.e.x,R.me.y-N.e.y)<95);   // 2026-12-12 原本 150：玩家一出場就站在漁夫、醉漢旁邊，他們整場不動
    if(busy){if(N.still&&N.still()){if(N.e.dy)npcPose(N,0,false)}else if(!N.stop)npcIdle(N,k);continue}   // 醉漢睡著時不晃
    const dx=N.tx-N.e.x,dy=N.ty-N.e.y,d=Math.hypot(dx,dy);
    if(d<3){if((N.wait-=.05)<=0){N.wait=.8+Math.random()*2;
        // 2026-12-11 老師第 44 項：剛到黃州（三個人都還沒遇到）只在原地附近；之後會走到定惠院、東坡、沙湖道、江邊一帶
        // 2026-12-12：剛到黃州時也會走到附近（離家 320 以內）的地方，範圍加大，停得短一點
        if(done()>=1&&Math.random()<.75){const a=ROAM[Math.floor(Math.random()*ROAM.length)];N.ax=a[0];N.ay=a[1]}
        else if(!G[k]&&done()===0&&k!=='kid'){N.ax=0;N.ay=0;N.tx=N.hx+(Math.random()*2-1)*55;N.ty=N.hy+(Math.random()*2-1)*14;npcIdle(N,k);continue}   // 還沒遇到的人留在路上，劇情一定會遇到
        else if(Math.random()<.5){const near=ROAM.filter(a=>Math.hypot(a[0]-N.hx,a[1]-N.hy)<320);if(near.length){const a=near[Math.floor(Math.random()*near.length)];N.ax=a[0];N.ay=a[1]}}
        else{N.ax=0;N.ay=0}
        if(Math.random()<.35)N.flip=!N.flip;   // 東張西望
        const ax=N.ax||N.hx,ay=N.ay||N.hy;N.tx=ax+(Math.random()*2-1)*130;N.ty=ay+(Math.random()*2-1)*34}npcIdle(N,k);continue}
    const sp=Math.min(d,N.ax?3:2.2);N.e.x+=dx/d*sp;N.e.y+=dy/d*sp;npcPose(N,dx,true)}
  setTimeout(tick,50)};tick()}
/* 某個城裡的人走到 (x,y)（劇情用） */
function npcWalk(N,x,y,ms){return new Promise(r=>{const x0=N.e.x,y0=N.e.y,n=Math.max(1,Math.round((R.FAST?60:ms)/40));let i=0;N.stop=1;
  const f=()=>{i++;N.e.x=x0+(x-x0)*i/n;N.e.y=y0+(y-y0)*i/n;npcPose(N,x-x0,i<n);if(i<n)setTimeout(f,40);else{npcPose(N,x-x0,false);r()}};f()})}
function refresh(){const n=done(),nx=nextK();const m=document.getElementById('hmap');if(m)m.style.filter=`grayscale(${Math.max(0,.85-n*.18)}) brightness(${.78+n*.05})`;
  ORDER.forEach(k=>{const l=document.getElementById('ml_'+k);if(!l)return;const lock=!G.done[k]&&k!==nx;
    l.className='mlab'+(G.done[k]?' done':'')+(lock?' lock':'')+(k===nx?' next':'');
    l.innerHTML=(G.done[k]?'✓ ':lock?'🔒 ':'')+P[k].n+`<small>${P[k].yr}</small>`});
  if(G.su&&G.su.el){G.su.el.innerHTML=suImg();G.su.row=null}}
async function fisher(){const n=done();
  if(n<1){G.fisher=1;R.stop();await R.talk([['','漁夫看了你們一眼，趕緊收起網子走開。'],['漁夫','聽說城裡來了個犯官……離遠一點。','漁']])}
  else if(n<3)await R.talk([['漁夫','喂！穿長衫的，擋到我的路了！','漁'],['蘇軾','（小聲）……他不認得我了。','su'],['','他的嘴角，好像動了一下。']]);
  else await R.talk([['漁夫','老蘇！今天網到好幾條，拿一條回去煮！','漁'],['蘇軾','好啊！改天換我請你喝一杯。','su+']])}
async function drunk(){const n=done();
  if(!G.drunk&&n<1){G.drunk=1;R.stop();R.tone(160,.3,.08);await R.talk([['醉漢','走開走開！擋什麼路！','醉'],['','醉漢推了蘇軾一把，罵罵咧咧。'],['我','你……不生氣嗎？','me'],['蘇軾','他不知道我是誰。這裡，已經沒有人認得我了。','su'],['','他的語氣，竟然有一點點高興。']])}
  else if(n<3)await R.talk([['','醉漢靠在樹下呼呼大睡。'],['蘇軾','讓他睡吧。','su']]);
  else{const N=G.npc&&G.npc.drunk;
    // 2026-12-11 老師第 39 項：沙湖道之後，醉漢自己從遠處走過來，邊走邊喊，走到面前才道歉
    if(N&&!G.drunkSorry&&G.su){G.drunkSorry=1;await comeTo(N,[['','遠遠地，有個人一邊揮手、一邊朝你們跑過來。'],['醉漢','老兄——！等一下！等一下啊！','醉+']])}
    await R.talk([['醉漢','老兄……那天推了你，對不住啊，喝多了。','醉+'],['蘇軾','哈哈，我也常喝多。','su+']]);if(N)N.stop=0}}
async function kid(){const n=done();
  if(n<1)await R.talk([['','小孩躲到樹後面，偷偷看著你們。'],['小孩','娘說……那是從京城來的犯官。','童']]);
  else if(n<3)await R.talk([['小孩','你……你會寫字嗎？','童'],['','蘇軾蹲下來，用樹枝在地上寫了一個「人」字。'],['小孩','哇……','童']]);
  else await R.talk([['小孩','東坡先生！再教我一個字！','童'],['蘇軾','好！今天教你一個「晴」字。','su+']])}
/* 城裡的人自己走到蘇軾旁邊（邊走邊說 pre 那幾句） */
async function comeTo(N,pre){R.stop();const tx=G.su.x+(N.e.x<G.su.x?-110:110),ty=G.su.y+6;
  const w=npcWalk(N,tx,ty,Math.min(3200,Math.max(1400,Math.hypot(tx-N.e.x,ty-N.e.y)*4)));
  await R.talk(pre);await w;N.flip=N.e.x>G.su.x;npcPose(N,0,false)}
async function wood(){const n=done(),N=G.npc&&G.npc.wood;
  // 2026-12-11 老師第 46 項：東坡之後，樵夫自己走過來和兩人相遇
  if(n===2&&N&&!G.woodCome&&G.su){G.woodCome=1;
    await comeTo(N,[['','一個樵夫背著柴，朝你們走過來。']]);
    await R.talk([['樵夫','城東那片碎瓦地，是你們清出來的？','樵'],['樵夫','我還以為讀書人拿不動鋤頭呢。','樵'],['蘇軾','……慢慢來，一小塊一小塊清。','su+']]);N.stop=0;return}
  if(n<1){G.wood=1;R.stop();await R.talk([['','一個樵夫背著柴迎面走來，看都沒看你們一眼，就擦身走過去了。'],['蘇軾','……','su']])}
  else if(n<2)await R.talk([['樵夫','聽說你在城東那片荒地種麥？那裡全是碎瓦，難喔。','樵'],['蘇軾','……慢慢來。','su']]);
  else if(n<3)await R.talk([['樵夫','麥子長得不錯嘛。','樵'],['蘇軾','托你的福。','su+']]);
  else await R.talk([['樵夫','看這天色，傍晚就放晴了。','樵'],['蘇軾','放不放晴，都好。','su+']])}

/* 在大地圖上走到下一站（光柱指引）；自動測試時直接送到 */
function walkTo(k){return new Promise(res=>{refresh();const tgt=R.ent(P[k].x,P[k].y,'',{w:10,h:10,shadow:false});R.beam(tgt);R.hint(`跟著光柱，走到「${P[k].n}」`);
  let gone=0;R.spot({x:P[k].x,y:P[k].y,r:85,auto:true,when:()=>!gone,fn:async()=>{gone=1;R.beam(null);R.hint('');R.hold=true;res()}});
  R.hold=false;R.lock=false;if(window.AUTO)setTimeout(()=>{R.me.x=P[k].x;R.me.y=P[k].y},300)})}
async function gain(k){G.done[k]=1;bag();R.chime();await R.toast(`得到 ${ITEM[k][0]} ${ITEM[k][1]}`)}
/* 一站：大地圖走過去 → 打出年份 → 進場景 → 回到大地圖 */
async function visit(k,fn,o={}){if(k!=='ding'&&window.SAVEPT)SAVEPT(k);   // 學生版：存到黃州的這一站
  if(!o.direct){if(!document.getElementById('hmap')){mapScene(o.at);await R.fade(0,900)}
    await walkTo(k);R.hold=false;R.lock=true;R.stop()}
  await R.title(P[k].n,o.sub||P[k].yr);
  await fn();
  if(o.noReturn)return;
  await R.fade(1,800);R.panel('');mapScene([P[k].x,P[k].y+40]);await R.fade(0,900);
  if(o.after)await R.talk(typeof o.after==='function'?o.after():o.after);
  // 回到地圖：城裡的人主動來搭話，看得到他們對蘇軾的態度在變（老師 12-11）
  // 2026-12-11 老師第 57 項：回到地圖時，該說話的路人自己迎上來、走到面前才開口（樵夫、醉漢在自己的函式裡走過來）
  const gk={1:'fisher',2:'wood',3:'drunk',4:'kid'}[done()],greet={fisher,wood,drunk,kid}[gk];
  if(greet&&!o.noGreet){const N=G.npc&&G.npc[gk];
    if(N&&G.su&&(gk==='fisher'||gk==='kid')){await comeTo(N,gk==='kid'?[['','一個小孩從遠處跑過來，一把拉住蘇軾的袖子。']]:[['','漁夫扛著網子，從江邊朝你們走過來。']]);await greet();N.stop=0}
    else await greet()}
  if(o.after2)await R.talk(o.after2)}
/* 場景：背景圖＋可走範圍＋跟在身後的蘇軾 */
function stage(bg,walk,start,suAt,o={}){
  R.scene({bg:`<img class="bg1" src="img/${bg}.jpg" style="position:absolute;left:0;top:0;width:1600px;height:900px" draggable="false">${o.bg2?`<img class="bg2" id="bg2" src="img/${o.bg2}.jpg" draggable="false">`:''}${o.extra||''}`,walk,block:o.block||[],start,night:o.night,dir:o.dir||'u',depth:o.depth});
  const su=R.ent(suAt[0],suAt[1],suImg(),{w:163,h:215,shadow:false});su.gap=110;R.follower=su;bag();return su}
/* 等學生走到某處（自動測試時直接送到） */
/* 2026-12-11 老師：要學生走去的地方都有發光 ✦（比照船上），走到就消失 */
function reach(x,y,label,r){return new Promise(res=>{R.hint(label);let gone=0;const mk=R.ent(x,y,'',{w:10,h:60,spark:1,shadow:false});R.spot({x,y,r:r||110,auto:true,when:()=>!gone,fn:async()=>{gone=1;R.hint('');mk.el.remove();R.hold=true;res()}});R.hold=false;R.lock=false;
  if(window.AUTO)setTimeout(()=>{R.me.x=x;R.me.y=y},300)}).then(()=>{R.hold=false;R.lock=true;R.stop()})}

/* ---------- 黃州：定惠院 → 東坡 → 沙湖道（赤壁、承天寺在 ch_end.js） ---------- */
window.CH_HUANG=async function(first){
  const seq=['ding','farm','rain'];let i=first?seq.indexOf(first):0;if(i<0)i=0;
  if(first)skipTo(first);
  else{await R.title('黃州','1080 年二月・湖北黃州');mapScene();await R.fade(0,1200);
    await R.talk([['','從京城到黃州，走了一個多月。一路上很冷。'],['','他很少說話。我就跟在旁邊，一步一步地走。'],['','長江邊的小城。犯官不能隨便離開，也不能過問公事。'],['蘇軾','……先找個地方住下吧。聽說城外有座小寺院，叫定惠院。','su']])}
  const ST={ding:stDing,farm:stFarm,rain:stRain};
  const AFTER={ding:[['','你們回到街上。'],['蘇軾','……走吧。日子，總還是要過下去。','su'],['','在黃州的第一個冬天，他很少說話。'],['','我每天陪他到江邊走一走。他看著江水，我看著他。']],
    farm:[['','麥子收了第一次。他走路的樣子，好像比剛來的時候快了一點。'],
      ['','一年過去了。我好像也習慣了這裡：早上的雞叫、田裡的泥土味。有時候，我會忘記自己是從很遠的地方來的。'],
      ['蘇軾','孩子，說說你那邊吧。你們那裡的孩子，平常都在做什麼？','su+'],['我','上學、考試、補習……還有滑手機。','me'],['蘇軾','手機？','su+'],
      ['我','一個小小的、會發亮的東西。可以跟很遠很遠的人說話。','me'],['蘇軾','……那很好啊。','su+'],['蘇軾','那你想說話的時候，找得到人說嗎？','su+'],
      ['我','（……）','me?'],['','他沒有再問，只是拍了拍你的肩膀。'],['蘇軾','明年春天，去沙湖那邊看看田吧。','su']],
    rain:[['','他拄著那根竹杖，眉頭鬆開了，嘴角帶著笑。'],['蘇軾','走吧，回家。今晚的月亮，一定很好看。','su+']]};
  const AFTER2={rain:[['','那天晚上，他睡得很熟。我卻醒著，想起好久沒去想的那些事。']]};
  const SUB={ding:'1080 年春・到黃州的第一個月',farm:'1081 年・到黃州的第二年',rain:'1082 年春・三月七日'};
  for(;i<seq.length;i++){const k=seq[i];await visit(k,ST[k],{direct:first&&i===seq.indexOf(first),sub:SUB[k],after:k==='farm'?()=>R.eggs.fish?[AFTER.farm[0],['蘇軾','今天在江邊跟漁夫換了一條魚。你看，我說長江的魚好吧？今晚加菜！','su+'],['我','（「長江繞郭知魚美」……原來他不是說說而已。）','me?'],...AFTER.farm.slice(1)]:AFTER.farm:AFTER[k],after2:AFTER2[k]})}
};
window.CH_DING=()=>window.CH_HUANG('ding');
window.CH_FARM=()=>window.CH_HUANG('farm');
window.CH_RAIN=()=>window.CH_HUANG('rain');

/* ---------- 孤鴻特寫（2026-12-10 改用老師用 Gemini 生成的影片 img/goose.mp4） ----------
   20 秒、沒有聲音。原片 2～16 秒沙洲上多一隻「影子鳥」，已經用 ffmpeg delogo 擦掉（只剩一隻孤鴻）。
   字幕照〈卜算子〉的句子出現；點畫面可以跳過；播完停在最後一格（低頭站在沙洲上）再淡出。 */
const GCAP=[];   // 2026-12-11 老師：影片不放字幕（後面的〈卜算子〉詩稿就有文字了）
R.goose=function(){return new Promise(done=>{
  const o=R.overlay(`<style>
   .ov.gcine{background:#000;padding:0;z-index:90}
   .gview{position:relative;overflow:hidden;width:min(100vw,177.8vh);aspect-ratio:16/9;box-shadow:0 0 80px #000}
   .gview video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
   .gcap{position:absolute;left:0;right:0;bottom:6%;text-align:center;font-size:clamp(24px,3.6vw,44px);letter-spacing:4px;color:#f3ead8;text-shadow:0 2px 10px #000,0 0 3px #000;font-family:'LXGW WenKai TC',DFKai-SB,BiauKai,KaiTi,serif;transition:opacity .6s}
   .gskip{position:absolute;right:2%;top:3%;font-size:16px;color:#bbb;background:rgba(0,0,0,.45);padding:4px 12px;border-radius:12px}
  </style><div class="gview"><video src="img/goose.mp4" muted playsinline preload="auto"></video><div class="gcap"></div><button class="gskip">⏭ 跳過</button></div>`,'gcine');
  const v=o.querySelector('video'),cap=o.querySelector('.gcap');let fin=false,ci=-1,blocked=false;
  const end=()=>{if(fin)return;fin=true;o.style.transition='opacity .8s';o.style.opacity=0;setTimeout(()=>{o.remove();done()},R.FAST?10:800)};
  o.onpointerdown=e=>{e.stopPropagation();if(blocked){blocked=false;v.play()}};   // 2026-12-13 老師：點畫面不能跳過，只有按「跳過」才跳
  {const sk=o.querySelector('.gskip');sk.onpointerdown=e=>{e.stopPropagation()};sk.onclick=e=>{e.stopPropagation();end()};sk.classList.add('later');if(window.NOSKIP)sk.style.display='none';else setTimeout(()=>sk.classList.remove('later'),R.FAST||window.AUTO?0:3000)}   // 2026-12-13 老師：動畫先跑一下下，3 秒後才出現「跳過」
  const say=t=>{cap.style.opacity=0;setTimeout(()=>{cap.innerHTML=t;cap.style.opacity=1},300)};
  v.ontimeupdate=()=>{let k=-1;GCAP.forEach((c,i)=>{if(v.currentTime>=c[0])k=i});if(k>=0&&k!==ci){ci=k;say(GCAP[k][1])}};
  v.onended=()=>setTimeout(end,3000);          // 停在最後一格：低頭站在沙洲上
  v.onerror=()=>end();                          // 影片讀不到就直接跳過
  if(window.AUTO||R.FAST){setTimeout(end,30);return}
  const p=v.play();if(p&&p.catch)p.catch(()=>{blocked=true;cap.innerHTML='（點一下畫面，看孤鴻）'})})};
R._gooseCaps=GCAP;
/* 通用過場短片（東坡耕作等）：caps=[[秒,字幕],...]；點畫面可跳過；播完停 1.5 秒再淡出 */
R.clip=function(src,caps,dur,opt){opt=opt||{};return new Promise(done=>{
  const o=R.overlay(`<div class="gview"><video src="${src}"${opt.poster?` poster="${opt.poster}"`:''} muted playsinline preload="auto"></video>${opt.rain?'<div class="rainfx cliprain"></div>':''}<div class="gcap"></div><button class="gskip">⏭ 跳過</button></div>`,'gcine');
  const v=o.querySelector('video'),cap=o.querySelector('.gcap');let fin=false,ci=-1,blocked=false;
  const end=()=>{if(fin)return;fin=true;o.style.transition='opacity .8s';o.style.opacity=0;setTimeout(()=>{o.remove();done()},R.FAST?10:800)};
  o.onpointerdown=e=>{e.stopPropagation();if(blocked){blocked=false;v.play()}};   // 2026-12-13 老師：點畫面不能跳過，只有按「跳過」才跳
  {const sk=o.querySelector('.gskip');sk.onpointerdown=e=>{e.stopPropagation()};sk.onclick=e=>{e.stopPropagation();end()};sk.classList.add('later');if(window.NOSKIP)sk.style.display='none';else setTimeout(()=>sk.classList.remove('later'),R.FAST||window.AUTO?0:3000)}   // 2026-12-13 老師：動畫先跑一下下，3 秒後才出現「跳過」
  const say=t=>{cap.style.opacity=0;setTimeout(()=>{cap.innerHTML=t;cap.style.opacity=1},300)};
  v.ontimeupdate=()=>{let k=-1;caps.forEach((c,i)=>{if(v.currentTime>=c[0])k=i});if(k>=0&&k!==ci){ci=k;say(caps[k][1])}};
  v.onended=()=>setTimeout(end,1500);v.onerror=()=>end();
  if(opt.dimAt){let dd=0;v.addEventListener('timeupdate',()=>{if(!dd&&v.currentTime>=opt.dimAt){dd=1;o.classList.add('dim');[0,.55,1.6,2.15].forEach(t=>setTimeout(()=>R.tone(52,.22,.22),t*1000))}})}   // 2026-12-12 太湖踩欄杆：最後畫面拉近、變暗，加心跳聲
  if(window.AUTO||R.FAST){setTimeout(end,30);return}
  if(dur)setTimeout(end,dur*1000);   // 只播前幾秒（例：驚濤裂岸）
  const p=v.play();if(p&&p.catch)p.catch(()=>{blocked=true;cap.innerHTML='（點一下畫面，開始播放）'})})};

R.poemExtra['〈卜算子〉']={label:'🪶 再看一次孤鴻',fn:()=>R.goose()};
R.poemExtra['〈定風波〉']={label:'🎋 再看一次竹杖芒鞋',fn:()=>R.clip('img/rain_walk.mp4',[],0,{rain:1})};

/* ---------- 定惠院 1080：答李端叔書＋卜算子 ---------- */
async function stDing(){
  const su=stage('huang_ding',[[560,525],[1380,480],[1440,620],[1320,880],[140,880],[110,720],[540,650]],[760,820],[880,760],{night:1});
  await R.fade(0,900);
  await R.talk([['','定惠院的小屋，只有一盞燈。他白天睡覺，晚上才一個人出門走走。'],['蘇軾','……門口好像有東西。','su']]);
  await reach(470,640,'走到屋子門口看看',120);R.face('u');
  await R.talk([['','門口放著一封信：<b>李端叔　寄　蘇子瞻</b>。'],['我','有人寫信給你！','me'],['蘇軾','出事以後，我寫給別人的信，幾乎都沒有回音。<b>平生親友，無一字見及。</b>','su']]);
  await R.flashback(2,[{m:`【下課】我傳訊息給${FR.m}：「你也覺得我是抓耙仔嗎？」`,f:`【下課】我傳訊息給${FR.f}：「你也覺得我在罵大家嗎？」`},'已讀。沒有回。'],R.gender==='m'?'img/fb_m_alone.jpg':'img/fb_f_friend.jpg');
  const k=await R.choose('我','','me',['「……沒人回，真的很痛。」','「他們是不是都不在乎你了？」']);
  await R.talk([['我',['沒人回，真的很痛。我知道那種感覺。','他們是不是……都不在乎你了？'][k],'me'],['蘇軾','我不怪他們。他們怕受牽連。這些朋友，都不是壞人。','su'],['我','那……你回信給他吧。把你現在真正的樣子，告訴他。','me']]);
  R.word('ding','在定惠院，你跟我說：「把你現在真正的樣子，告訴他。」','把真正的自己說出來。');
  const W=R.paper('〈答李端叔書〉','節錄・課文第二段引用');
  await W.write('得罪以來，深自閉塞，');await W.note('深自閉塞：把自己關起來');
  await W.write('扁舟草屨，放浪山水間，');await W.note('扁舟草屨：坐小船、穿草鞋');
  await W.write('與樵漁雜處，');await W.note('樵漁：砍柴的、打魚的人');
  if(G.fisher||G.wood)await W.say('我','（就像路上那個收起網子走開的漁夫，還有看都不看我們一眼的樵夫……）','me');
  await W.write('往往為醉人所推罵，');await W.note('常常被喝醉的人推擠、罵');
  if(G.drunk)await W.say('我','（就像那天在路上推他的醉漢！）','me');
  await W.blank('輒自','漸不為人識。',['喜','悲','怒'],0,{1:'照理說該難過……可是我寫不出「悲」。被推、被罵的時候，我心裡其實是……',2:'生氣？不。他不認得我，我反而……'},'是「喜」。沒人認得我，就不會再惹禍。……被罵還高興，很奇怪吧。','〈答李端叔書〉','被醉漢推罵的時候，我是什麼心情？');
  await W.note('輒自喜：就暗自高興　不為人識：沒人認得我');
  await W.say('我','（被罵還覺得高興……他到底有多怕？）','me');
  await W.end('繼續');
  await R.fade(1,700);await R.card(`<p style="font-size:30px">那天深夜。</p>`,'繼續');
  su.x=1180;su.y=640;R.put(su);R.me.x=1020;R.me.y=720;R.put(R.me);R.face('r');await R.fade(0,700);
  await R.talk([['','缺月掛在梧桐樹上。人都睡了，他又一個人在院子裡走來走去。'],['蘇軾','……你看，牆外的沙洲。','su']]);
  await R.goose();   // 2026-12-10 老師：看完孤鴻，直接出現詩稿（中間不再對話）
  const B=R.paper('〈卜算子〉','黃州定慧院寓居作');
  await B.write('缺月掛疏桐，漏斷人初靜。');await B.note('漏斷：滴漏停了，夜深了');
  await B.blank('誰見','人獨往來？',['幽','故','行'],0,{1:'故人？老朋友都不寫信了……我說的不是別人。',2:'行人是趕路的人。我說的，是一個孤孤單單、躲著人的人。'},'「幽人」，幽居孤獨的人。……就是我自己。','〈卜算子〉','深夜一個人走來走去，誰看得見？');
  await B.note('幽人：孤獨的人——就是他自己');
  await B.blank('縹緲孤','影。',['鴻','燕','雲'],0,{1:'燕子成群結隊……剛剛那隻，只有一隻。',2:'雲不會驚起、不會回頭。是剛剛那隻……'},'「鴻」，就是剛剛那隻大雁。孤孤單單，影子飄飄忽忽。','〈卜算子〉','剛剛牆外飛過的，是什麼？');
  await B.note('縹緲：隱隱約約　孤鴻：孤單的大雁');
  await B.say('蘇軾','（那隻大雁……也是我。）','su');
  await B.blank('驚起卻回頭，有','無人省。',['恨','話','淚'],0,{1:'有話？不只是話……是壓在心裡、說不清楚的委屈。',2:'淚是看得見的。我說的，是藏在心裡、沒人看得見的東西。'},'「恨」，是心裡的委屈和遺憾。這份恨，沒有人明白。','〈卜算子〉','被嚇了一跳，又回頭看……心裡有什麼，卻沒人明白？');
  await B.note('省：明白、理解');
  await B.blank('揀盡寒枝不','棲，寂寞沙洲冷。',['肯','能','敢'],0,{1:'不能？樹枝那麼多，不是沒地方停。',2:'不敢？不是怕……是牠自己不願意。'},'「不肯」。不是沒地方停，是牠不願意隨便停下來。寧可孤單，也要守住自己。','〈卜算子〉','挑遍了寒冷的樹枝，就是不停下來……是不能、不敢，還是？');
  await B.note('棲：停留、歇息');
  await B.end('繼續');
  R.toast('得到詩稿：〈答李端叔書〉〈卜算子〉');
  await R.talk([['蘇軾','孩子，那天在牢裡，我說等你想說的時候再說。……現在呢？','su']]);
  await R.flashback(3,[{m:'考試的時候，有人在傳答案。被抓的卻是沒參與的同學。',f:'班群裡，大家在笑那個轉學生。'},{m:'我私下跟老師說了真相。我只是不想看他被冤枉。',f:'我打了一句：「你們這樣真的很幼稚。」'},{m:'然後，我就變成了「抓耙仔」。',f:'然後，那句話只剩後半句，被轉到每一個群組。'}],R.gender==='m'?'img/fb_m_phone.jpg':null);
  await R.talk([['我','……我只是想幫一個人。為什麼最後，大家都討厭我？','me'],['蘇軾','我寫詩，是看見百姓受苦。你說話，是看見同學受委屈。','su'],['蘇軾','說真話的人，常常會先孤單一陣子。可是孤單，不等於錯。','su'],['我','（第一次，有人聽我把整件事說完。）','me']]);
  await R.card(`<div class="card"><p><span class="lab">課文</span> 第二段引用〈答李端叔書〉；第十段引用〈卜算子〉。</p><p><span class="lab">史實</span> 1080 年二月，蘇軾到黃州，先寄住在城東南的定惠院。</p></div>`,'繼續');
  await gain('ding');
}

/* ---------- 東坡 1081：開荒（課外，短） ---------- */
/* 東坡搬石頭（2026-12-11 老師選 A）：用手指把碎石、瓦片拖到竹籬邊的石堆；瓦片拖太快會碎成兩片。
   最後一塊大石頭：男生＝自己慢慢拖（很重、拖得慢）；女生＝拖不動 →「請蘇軾一起抬」→ 兩人走到石頭兩邊，一起抬著走過去。
   石頭搬走的地方，補上 huang_farm2.jpg（清好的地，和原圖對齊），原圖上的石頭就不會還留在那裡。 */
const PILE={x:1420,y:330};                     // 竹籬邊的石堆（送到這裡）
const ROCKS=[{x:1100,y:603,rx:48,ry:28},{x:1232,y:500,rx:78,ry:40,tile:1},{x:1290,y:712,rx:66,ry:38},{x:1515,y:722,rx:70,ry:42,tile:1},{x:1445,y:530,rx:85,ry:42,tile:1},{x:1405,y:668,rx:115,ry:72,big:1}];
function stoneGame(su){return new Promise(done=>{
  const st=R.stage,F=R.gender==='f',me=R.me,swk=su.el.querySelector('.wk'),lock0=R.lock;R.lock=true;R.stop();
  let left=ROCKS.length,helped=!F;
  const glow=document.createElement('div');glow.className='fpile';glow.style.cssText=`left:${PILE.x-130}px;top:${PILE.y-90}px`;st.appendChild(glow);
  R.hint(F?'用手指把碎瓦和石頭，一塊一塊拖到竹籬邊的石堆':'用手指把碎石和瓦片，一塊一塊拖到竹籬邊的石堆');
  const pos=e=>{const r=st.getBoundingClientRect();return [(e.clientX-r.left)*1600/r.width,(e.clientY-r.top)*900/r.height]};
  const mk=(o,x,y,sc)=>{   // 一塊石頭＝把原圖那一小塊剪下來
    const d=document.createElement('div');d.className='frock'+(o.big?' big':'');
    d.style.cssText=`left:${x-o.rx}px;top:${y-o.ry}px;width:${o.rx*2}px;height:${o.ry*2}px;transform:scale(${sc||1})`;d.innerHTML=`<i class="fimg" style="background-position:${o.rx-o.x}px ${o.ry-o.y}px"></i>`;
    st.appendChild(d);return d};
  // 2026-12-11 老師第 45 項：清掉第一塊之後，主角可以自己走來走去（拖石頭時才暫停走路）
  let first=true,holding=false;const free=()=>{if(!first&&!holding&&left>0){R.lock=false}};
  const finish=()=>{if(first){first=false;R.hint('也可以自己走過去，再把石頭拖到石堆')}free();if(--left>0)return;R.hint('');glow.remove();R.stop();R.lock=lock0;setTimeout(done,R.FAST?10:600)};
  const grab=()=>{holding=true;R.lock=true;R.stop()},drop=()=>{holding=false;free()};
  // 2026-12-11 修正：拖大石頭時主角跟在石頭旁，放下時可能站在「可走範圍」外面（石堆那邊）→ 之後完全走不動。放下後先走回田裡
  const IN=(x,y)=>[Math.max(220,Math.min(1380,x)),Math.max(650,Math.min(830,y))];
  const backIn=async()=>{heave(me,false);me.fw=null;const t=IN(me.x-40,me.y+60),w=[R.walkTo(me,t[0],t[1],600)];
    if(helped&&F){heave(su,false);const u=IN(t[0]-140,t[1]-10);w.push(R.walkTo(su,u[0],u[1],600))}await Promise.all(w);me.dir='l'};
  // 大石頭：人跟著石頭走（男生在右邊推；女生和蘇軾一人一邊抬）
  // 2026-12-11 老師第 38 項：搬得自然一點 → 腳會走、身體往前傾、偶爾冒出「嘿咻」；停下來就站好
  let hT=0,stopT=0;
  const heave=(e,on,dx)=>{e.el.classList.toggle('heave',on);e.el.style.setProperty('--lean',on?((dx||-1)<0?-8:8)+'deg':'0deg')};
  const pop=(e,t)=>{const p=document.createElement('div');p.className='heavepop';p.textContent=t;p.style.left=e.x+'px';p.style.top=(e.y-230)+'px';st.appendChild(p);setTimeout(()=>p.remove(),1000)};
  const carry=(cx,cy,o,mv,dx,dy)=>{me.x=cx+o.rx+25;me.y=cy+20;me.fw=mv?[dx||-1,dy||-.5]:null;if(!mv)me.dir='l';heave(me,mv,dx);
    if(helped&&F){su.x=cx-o.rx-25;su.y=cy+20;su.ph=(su.ph||0)+(mv?.5:0);if(swk)R.wstep(su,swk,mv?(dx||-1):1,mv?(dy||-.5):0,mv,su.ph);heave(su,mv,dx);R.put(su)}
    if(mv){const t=performance.now();if(t-hT>1300){hT=t;pop(me,F?'一、二！':'嘿咻！');if(helped&&F)setTimeout(()=>pop(su,'嘿咻！'),350)}
      clearTimeout(stopT);stopT=setTimeout(()=>carry(cx,cy,o,false),180)}};
  ROCKS.forEach(o=>{
    const sx=o.big?1.25:1.2;   // 補上清好的地（比石頭大一點，邊緣淡出）
    const hole=document.createElement('div');hole.className='fhole';
    hole.style.cssText=`left:${o.x-o.rx*sx}px;top:${o.y-o.ry*sx}px;width:${o.rx*2*sx}px;height:${o.ry*2*sx}px;background-position:${o.rx*sx-o.x}px ${o.ry*sx-o.y}px`;st.appendChild(hole);
    const add=(x,y,sc,broken)=>{const d=mk(o,x,y,sc);let cx=x,cy=y,drag=null,last=null;
      d.onpointerdown=async e=>{e.stopPropagation();e.preventDefault();
        if(o.big&&!helped){   // 女生：一個人抬不動
          d.classList.remove('shake');void d.offsetWidth;d.classList.add('shake');R.tone(110,.25,.08);R.hint('好重……一個人抬不起來。');
          if(!document.querySelector('.fhelp')){const b=document.createElement('button');b.className='fhelp';b.textContent='太重了……請蘇軾一起抬';
            b.onpointerdown=ev=>ev.stopPropagation();
            b.onclick=async ev=>{ev.stopPropagation();b.remove();R.hint('');grab();
              // 兩個人一起走到石頭兩邊
              me.fw=[o.x+o.rx+25-me.x,o.y+20-me.y];
              await Promise.all([R.walkTo(su,o.x-o.rx-25,o.y+20,1000),R.walkTo(me,o.x+o.rx+25,o.y+20,1000)]);
              me.fw=null;me.dir='l';if(swk)R.wstep(su,swk,1,0,false,0);
              await R.talk([['蘇軾','來，一起。我數到三——一、二、三！','su+']]);
              helped=true;d.classList.add('two');R.hint('兩個人一起，把大石頭拖到石堆');drop()};
            document.body.appendChild(b)}
          return}
        grab();try{d.setPointerCapture(e.pointerId)}catch(_){}const p=pos(e);drag=[p[0]-cx,p[1]-cy];last=[p[0],p[1],performance.now()];hole.classList.add('on');d.classList.add('up');
        if(o.big){R.hint(F?'一、二、一、二……慢慢走':'好重……一步一步，慢慢拖');carry(cx,cy,o,false)}};
      d.onpointermove=e=>{if(!drag)return;const p=pos(e),t=performance.now();
        const v=Math.hypot(p[0]-last[0],p[1]-last[1])/Math.max(1,t-last[2]);last=[p[0],p[1],t];
        let nx=p[0]-drag[0],ny=p[1]-drag[1];
        if(o.big){const k=F?.35:.18;nx=cx+(nx-cx)*k;ny=cy+(ny-cy)*k}
        if(o.big){nx=Math.max(200,Math.min(PILE.x+30,nx));ny=Math.max(PILE.y+10,Math.min(840,ny))}   // 不會拖過石堆、把人帶出畫面   // 大石頭很重：跟得慢（男生一個人更慢）
        const dx=nx-cx,dy=ny-cy;cx=nx;cy=ny;
        d.style.left=(cx-o.rx)+'px';d.style.top=(cy-o.ry)+'px';
        if(o.big)carry(cx,cy,o,Math.hypot(dx,dy)>.3,dx,dy);
        if(o.tile&&!broken&&v>2.6){   // 瓦片拖太快：喀，碎成兩片
          broken=true;R.tone(1300,.08,.06);setTimeout(()=>R.tone(900,.1,.05),60);d.style.transform='scale(.62)';left++;
          add(cx+40,cy+28,.55,true);R.hint('喀！瓦片碎成兩片了……慢一點拖');}};
      d.onpointerup=d.onpointercancel=async e=>{if(!drag)return;drag=null;d.classList.remove('up');
        const atPile=Math.hypot(cx-PILE.x,cy-PILE.y)<(o.big?200:170);
        if(atPile){d.style.transition='all .45s';d.style.left=(PILE.x-o.rx)+'px';d.style.top=(PILE.y-o.ry)+'px';d.style.transform='scale(.25)';d.style.opacity=0;
          R.tone(o.big?180:300,.15,.08);setTimeout(()=>d.remove(),500);if(o.big&&R.chime)R.chime()}
        if(o.big){carry(cx,cy,o,false);clearTimeout(stopT);await backIn()}
        holding=false;
        if(atPile)finish()
        else if(!o.big){d.style.transition='all .35s';cx=x;cy=y;d.style.left=(x-o.rx)+'px';d.style.top=(y-o.ry)+'px';setTimeout(()=>d.style.transition='',380);if(!broken)hole.classList.remove('on')}
        drop()};
      if(window.AUTO||R.FAST)setTimeout(()=>{d.remove();hole.classList.add('on');finish()},30+Math.random()*30)};
    add(o.x,o.y,1,false)})})}

async function stFarm(){
  const su=stage('huang_farm',[[430,470],[1000,390],[1260,430],[1500,560],[1500,880],[100,880],[60,590],[400,530]],[700,820],[820,760],{bg2:'huang_farm2',extra:`<style>#bg2.grow{transition:none;opacity:1}</style>`});
  await R.fade(0,900);
  await R.talk([['','到黃州的第二年，家裡的錢快用完了。他把每個月的錢分成三十份，掛在屋樑上，一天只拿一份。'],['','老朋友馬正卿看不下去，替他向官府要來城東一塊荒廢的舊營地。'],['蘇軾','你看，滿地都是荊棘和碎瓦。我一個讀書人，連鋤頭都拿不好……','su']]);
  const k=await R.choose('我','','me',['「拿不好就慢慢學，今天先清一小塊就好。」','「你連寫詩都學會了，種田一定也學得會！」']);
  await R.talk([['我',['拿不好就慢慢學。今天，先清一小塊就好。','你連那麼難的詩都會寫了，種田一定也學得會！'][k],'me'],['蘇軾','……好。那就從腳邊這一塊開始。','su']]);
  R.word('farm',['在東坡，你跟我說：「拿不好就慢慢學，今天先清一小塊就好。」','在東坡，你跟我說：「你一定也學得會。」'][k],['今天先清一小塊就好。','我學得會。'][k]);
  await reach(1300,700,'走到右邊的碎石堆，幫他把石頭搬開',140);R.face('r');
  const F=R.gender==='f';
  R.follower=null;await stoneGame(su);
  // 2026-12-11 老師：搬完大石頭，人停在石堆旁（畫面右邊外面）看不到 → 兩人走回田中間
  R.me.fw=null;await Promise.all([R.walkTo(R.me,1150,660,1100),R.walkTo(su,1010,640,1100)]);R.face('l');R.follower=su;
  await R.talk([['','碎石、瓦片，全都搬到竹籬邊了。蘇軾拿起鋤頭，開始翻土。']]);
  await R.clip(F?'img/farm_f.mp4':'img/farm.mp4',F?[[0,'好重……抬不起來。'],[3,'他放下鋤頭，蹲到石頭的另一邊。'],[5.5,'「來，一起。」'],[8,'……']]:[[0,'一鋤，又一鋤。'],[3.5,'一塊，又一塊。'],[7.5,'……']]);
  await R.talk([['','一整個春天，兩個人的手上都磨出了水泡。']]);
  // 麥苗一排一排長出來：之後版從畫面前面往後淡入
  st_grow:{const b2=document.getElementById('bg2');
  if(b2){b2.classList.add('grow');const T=R.FAST?50:4200,t0=performance.now();R.chime();
    await new Promise(r=>{const f=()=>{const q=Math.min(1,(performance.now()-t0)/T),a=-20+q*120;b2.style.webkitMaskImage=b2.style.maskImage=`linear-gradient(to top,#000 ${a}%,transparent ${a+20}%)`;if(q<1)setTimeout(f,30);else{b2.style.webkitMaskImage=b2.style.maskImage='none';r()}};f()})}}
  document.querySelectorAll('.fhole').forEach(e=>e.remove());
  await R.talk([['','田裡，終於冒出了一片綠。夕陽照在麥苗上。'],['蘇軾','這片坡地在城東，我就叫它「東坡」吧。','su+'],['蘇軾','從今天起，我是<b>東坡居士</b>。','su+'],['我','（「蘇東坡」這個名字……原來是從一塊荒地開始的。）','me'],['我','（我的那片荒地，是不是也可以從腳邊一小塊開始清？）','me?']]);
  // 2026-12-11 老師：文言加白話、說明「東坡」名字由來；刪掉「錢分三十份」的課外卡
  await R.card(`<div class="card"><p><span class="lab">課外</span> 〈東坡八首〉序</p><div class="poemcard">余至黃州二年，日以困匱，故人馬正卿哀余乏食，為於郡中請故營地數十畝，使得躬耕其中。</div>
   <p class="tr">白話：我到黃州的第二年，日子一天比一天窮困。老朋友馬正卿可憐我吃不飽，替我向州府要來一塊廢棄的舊營地，有幾十畝，讓我可以親自在那裡耕種。</p>
   <p><b>為什麼叫「東坡」？</b>這塊地在黃州城東邊的山坡上，蘇軾就叫它「東坡」，還替自己取了一個號——「東坡居士」。從此，大家叫他「蘇東坡」。</p></div>`,'繼續');
  await gain('farm');
}

/* ---------- 沙湖道 1082 春：定風波（你說一句，他寫一句） ---------- */
/* 泥土路：從畫面下方往右上彎進山裡（RAINROAD＝可以走的範圍，RAINPATH＝「慢慢走」時沿著走的路線） */
const RAINROAD=[[330,890],[1360,890],[1270,760],[1210,650],[1170,570],[1130,510],[1090,478],[1010,472],[930,515],[820,575],[730,615],[620,660],[500,730],[400,810]];
const RAINPATH=[[760,860],[850,760],[960,670],[1040,600],[1080,540],[1060,490]];
/* 沙湖道「跟著他的步伐」：蘇軾每一拍走一步（腳下光圈一明一暗）；學生點一下走一步。
   點太快 → 衝到他前面、泥巴打滑往回滑、雨聲變大；跟著節奏 → 並肩、雨變柔，他會輕輕哼一句。不會失敗。 */
// 2026-12-11 老師：按太久 → STEP 加大，約 8 下就走完
function stepWalk(su,along,rain){return new Promise(done=>{
  const BEAT=R.FAST?40:900,STEP=.12,END=.94,SIDE=55;let me=0,sv=.04,last=0,good=0,fin=false,slips=0;
  const swk=su.el.querySelector('.wk');R.follower=null;
  const ring=document.createElement('div');ring.className='beatring';su.el.appendChild(ring);
  const ui=document.createElement('div');ui.className='steptap';ui.innerHTML='<div class="stt">點一下，走一步——跟著他的步伐</div>';document.body.appendChild(ui);
  const hum=['（莫聽……）','（何妨……）','（吟嘯……）','（且徐行……）'];let hi=0;
  const place=(e,q,dx,mv,ph)=>{const [x,y,vx,vy]=along(q);e.x=x+dx;e.y=y;return [vx,vy]};
  const put=(mvMe,mvSu)=>{const [vx,vy]=place(R.me,me,SIDE);R.me.fw=mvMe?[vx,vy]:null;if(!mvMe){R.me.dir='d'}
    const [sx,sy]=place(su,sv,-SIDE);su.ph=(su.ph||0)+(mvSu?.6:0);if(swk)R.wstep(su,swk,mvSu?sx:0,mvSu?sy:1,mvSu,su.ph);R.put(su)};
  put(false,false);
  const anim=(from,to,ms,who)=>new Promise(r=>{const t0=performance.now();const f=()=>{const k=Math.min(1,(performance.now()-t0)/ms);const v=from+(to-from)*k;
    if(who==='me')me=v;else sv=v;put(who==='me'&&k<1,who==='su'&&k<1);if(k<1)setTimeout(f,30);else r()};f()});
  const rainLv=v=>{if(rain)rain.style.opacity=v};
  // 蘇軾的節拍：學生沒跟上就停下來回頭等
  const beat=async()=>{if(fin)return;ring.classList.remove('on');void ring.offsetWidth;ring.classList.add('on');
    if(sv<END+.04&&sv-me<.2){await anim(sv,Math.min(END+.05,sv+STEP*.9),BEAT*.6,'su')}
    else if(sv-me>=.2&&!fin){R.hint('他停下來，回頭等你。');}
    setTimeout(beat,BEAT*.4)};
  setTimeout(beat,300);
  ui.onpointerdown=async e=>{e.preventDefault();if(fin)return;const t=performance.now(),gap=t-last;last=t;
    if(gap<BEAT*.55){   // 太快：打滑
      slips++;R.tone(140,.3,.09);rainLv(1);R.hint(slips<2?'腳下一滑——泥巴好滑……':'又滑了一下。他回頭笑了笑：「急什麼？」');good=0;
      await anim(me,Math.max(0,me+STEP*.6),150,'me');await anim(me,Math.max(0,me-STEP*.8),350,'me');return}
    if(me>sv+.05){R.hint('你走到他前面了。等一等他吧。');return}
    await anim(me,me+STEP,Math.min(450,BEAT*.45),'me');good++;
    if(Math.abs(me-sv)<.14){rainLv(.45);R.hint('');if(good%2===0)R.hint(`他輕輕哼著：${hum[hi++%hum.length]}`)}
    if(me>=END&&!fin){fin=true;ui.remove();ring.remove();R.hint('');R.me.fw=null;R.me.dir='d';if(swk)R.wstep(su,swk,0,1,false,0);R.follower=su;rainLv(.6);setTimeout(done,R.FAST?10:600)}};
  if(window.AUTO||R.FAST){const go=()=>{if(fin)return;last=0;ui.onpointerdown({preventDefault(){}});setTimeout(go,R.FAST?60:BEAT)};setTimeout(go,100)}})}

async function stRain(){
  // 2026-12-10 老師：圖上有一條蜿蜒的泥土路，人物要順著路走（可以走的範圍＝這條路；越遠越小）
  const su=stage('huang_rain',RAINROAD,[1110,500],[1000,500],{bg2:'huang_rain2',dir:'d',depth:y=>Math.max(.32,Math.min(1,.32+(y-470)/410*.68))});
  await R.fade(0,900);
  await R.talk([['','到黃州的第三年。三月七日，他到沙湖去看田，回來的路上——天突然暗了。']]);
  R.stage.classList.add('rainy');const rain=document.createElement('div');rain.className='rainfx';document.body.appendChild(rain);R.ambient('water');
  await R.talk([['','嘩——大雨打在竹林上。拿雨具的僕人早就先走了，一起走的人全都抱著頭，往亭子裡跑。']]);
  const k0=await R.choose('','（怎麼辦？）','me',['跟著大家一起跑去亭子躲雨！','跟著蘇軾，慢慢走。']);
  if(k0===0){R.tone(140,.4,.1);await R.talk([['','你拔腿就跑——腳下一滑，跌進泥巴裡。'],['蘇軾','哈哈！急什麼，前面也是雨，後面也是雨。','su+'],['','他把你拉了起來。這一次，你跟著他慢慢走。']])}
  // 2026-12-11 老師：兩人「面對我們」走過來（從路的遠處往畫面下方，越走越大）；點一下＝走一步，跟著蘇軾的慢步伐
  const PATH=RAINPATH.slice().reverse();
  const along=p=>{const P=PATH,L=[];let T=0;for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);L.push(d);T+=d}
    p=Math.max(0,Math.min(1,p));let t=p*T;for(let i=1;i<P.length;i++){if(t<=L[i-1]||i===P.length-1){const u=Math.min(1,t/L[i-1]);return [P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u,P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]]}t-=L[i-1]}};
  await stepWalk(su,along,rain);
  // 2026-12-11 老師：走完那段路，播「竹杖芒鞋」短片（老師用 Gemini 生成，img/rain_walk.mp4；疊一層雨絲補足雨勢）
  await R.clip('img/rain_walk.mp4',[],0,{rain:1});
  const D=R.paper('〈定風波〉','三月七日，沙湖道中遇雨');
  await D.say('','雨打在竹林上，嘩啦嘩啦。他邊走邊吟詩，好像雨根本不存在。');
  let a=await D.ask(['「雨聲好大……好可怕。」','「反正都濕了，乾脆邊走邊唱吧！」']);
  await D.say('蘇軾',['那就別聽它。','說得好！'][a],'su+');
  await D.write('莫聽穿林打葉聲，何妨吟嘯且徐行。');await D.note('吟嘯：吟詩長嘯　徐行：慢慢走');
  a=await D.ask(['「可是我們沒有馬，只有竹杖和草鞋。」','「別人都在跑，只有我們慢慢走。」']);
  await D.say('蘇軾',['竹杖草鞋，比騎馬還輕快呢。','他們跑他們的，我們走我們的。'][a],'su+');
  await D.write('竹杖芒鞋輕勝馬，');await D.note('芒鞋：草鞋。拄竹杖、穿草鞋，比騎馬還輕快');
  await D.ask(['「你一直說『別聽』……其實你是在給自己壯膽吧？」','「你明明也在怕，對不對？」']);
  await D.say('蘇軾','……被你看穿了。怕，當然怕。可是怕也是一場雨，不怕也是一場雨。','su+');
  R.word('rain','在沙湖道的雨裡，你陪我慢慢走，還看穿了我其實也在怕。','怕，也可以慢慢往前走。');
  await D.write('誰怕？');await D.note('有什麼好怕的？');
  await D.blank('一蓑煙雨','平生。',['任','怕','避'],0,{1:'怕？我才剛寫了「誰怕」呢。',2:'避？這輩子的風雨，躲得掉嗎？'},'「任」。披著蓑衣，任憑一輩子的風雨。','〈定風波〉','披著蓑衣，對這一輩子的風雨……');
  await D.note('蓑：蓑衣。任憑一生風雨吹打');
  rain.remove();R.ambient(null);R.music('rain2');R.stage.classList.remove('rainy');const b2=document.getElementById('bg2');if(b2)b2.classList.add('on');
  await D.say('','雨停了。一陣冷風吹來，山頭的夕陽斜斜地照過來。');
  await D.write('料峭春風吹酒醒，微冷，山頭斜照卻相迎。');await D.note('料峭：春天微微的寒意');
  await D.ask(['「回頭看，剛剛那場雨好像也沒什麼了。」','「早知道會放晴，剛剛就不用那麼狼狽。」']);
  await D.say('蘇軾','回頭看……','su+');
  await D.write('回首向來蕭瑟處，歸去，');await D.note('向來：剛才　蕭瑟處：風雨吹打的地方');
  await D.blank('也無風雨也','晴。',['無','有','盼'],0,{1:'沒有風雨、只有晴天？那我還是在等天氣變好。我想說的不是這個……',2:'還盼著放晴，心裡就還掛著天氣。'},'「無」。風雨也好，晴天也好，都不再放在心上了。','〈定風波〉','回頭看剛剛淋雨的地方……風雨、晴天，我現在怎麼看？');
  // 2026-12-11 老師第 59 項：停在「晴」：先講課本（晴＝順境），再延伸（晴＝情），最後點出整首詞的真意
  {const pl=[...D.el.querySelectorAll('.pl')].pop(),q=pl&&[...pl.querySelectorAll('span')].reverse().find(x=>x.textContent==='晴');if(q)q.classList.add('qing')}
  await D.note('晴：課本解為「順境」；也可讀作諧音「情」，指心情的起伏');
  await D.say('蘇軾','……也無風雨也無晴。','su+');
  await D.say('','「風雨」是人生的逆境，「晴」是順境。走過這場雨，他發現：不管逆境、順境，都不必再放在心上。');
  await D.say('','「晴」，也可以讀成「情」——心情。風雨來了不慌張，天晴了也不狂喜，心情的起伏，他也放下了。');
  await D.say('蘇軾','雨會來，也會停。讓人狼狽的不是雨，是心裡一直怕著。','su+');
  await D.say('蘇軾','這首詞，就用〈定風波〉這個曲調來填吧。','su+');
  await D.say('','〈定風波〉是<b>詞牌名</b>：本來就有的曲調名稱，不是蘇軾取的題目。他挑了這個調子——心定了，風波也就定了。');
  await D.end('繼續');
  R.toast('得到詩稿：〈定風波〉');
  await R.quiz('有人說，「莫聽」「誰怕」其實是在<b>給自己壯膽</b>。你覺得呢？（沒有標準答案）',['我覺得是真的豁達','我覺得是壯膽：還在怕，所以叫自己別怕','兩個都有：先壯膽，走著走著就真的放下了'],-1,'蘇軾也這樣想過。課本讀成「豁達，坦然面對人生的橫逆」；也有人讀成壯膽。也許，豁達就是從一次又一次的壯膽裡長出來的。','',false);
  await R.flashback(3,['【這幾天】下課的時候，我都趴在桌上。','不是想睡。是不想看到任何人的眼睛。'],R.gender==='m'?'img/fb_m_desk.jpg':null);
  await R.talk([['我','（那些訊息、那些眼光……我一直聽得好清楚。）','me'],['我','（「莫聽」——也許，我也可以先不要一直聽。）','me?']]);
  await R.card(`<div class="card"><p><span class="lab">課文</span> 〈定風波〉寫於 1082 年春，已經是到黃州的第三年。序：「三月七日，沙湖道中遇雨。雨具先去，同行皆狼狽，余獨不覺。已而遂晴，故作此詞。」</p></div>`,'繼續');
  await gain('rain');
}
R.mapScene=mapScene;R.visit=visit;R.stage2=stage;R.reach=reach;R.skipTo=skipTo;R.gain=gain;R.P=P;R.G=G;R.refreshMap=refresh;R.FR=FR;R.PEER=PEER;R.ITEM=ITEM;R.bag=bag;
})();
