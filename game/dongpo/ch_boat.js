/* 第一章：序章＋太湖夜船（約 7 分鐘）
   甲板＝img/boat_deck.jpg（Canva），前景欄杆用同一張圖裁出欄杆區域疊在人物前面。 */
(function(){
const R=RPG,W=R.W,H=R.H;
const DECK=[[150,360],[1000,170],[1380,300],[1520,470],[1400,620],[640,860],[140,700]];
const WALK=[[20,560],[270,455],[490,355],[565,335],[640,268],[760,198],[950,268],[1120,348],[1385,450],[1160,600],[1005,700],[790,855],[745,895],[20,895]];
const CABIN=[[0,0],[600,0],[600,300],[530,345],[0,560]];
const CANGUE=[[605,628],[800,528],[870,578],[690,695]];
const DECKIMG=`<img src="img/boat_deck.jpg" style="position:absolute;left:0;top:0;width:1600px;height:903px" draggable="false" alt=""><div class="dkfx dklamp" style="left:420px;top:175px;width:220px;height:220px"></div><div class="dkfx dklamp dk2" style="left:120px;top:300px;width:200px;height:200px"></div><div class="dkfx dkmoon" style="left:1180px;top:-30px;width:380px;height:260px"></div>`;   // 2026-12-12 甲板小動態：燈籠火光閃、門口燈光、湖面月光閃動
const RAILFG=`<img src="img/boat_deck.jpg" style="position:absolute;left:0;top:0;width:1600px;height:903px;clip-path:polygon(1400px 355px,1545px 365px,1600px 500px,1600px 903px,690px 903px,775px 750px,1015px 610px,1165px 512px)" draggable="false" alt="">`;
const pts=a=>a.map(p=>p.join(',')).join(' ');
function rail(path){let s='';for(let i=0;i<path.length-1;i++){const [x1,y1]=path[i],[x2,y2]=path[i+1],n=Math.max(1,Math.round(Math.hypot(x2-x1,y2-y1)/85));
  for(let k=0;k<=n;k++){const x=x1+(x2-x1)*k/n,y=y1+(y2-y1)*k/n;if(k<n||i===path.length-2)s+=`<rect x="${x-5}" y="${y-46}" width="10" height="48" rx="2" fill="#6b3f22" stroke="#2a160a" stroke-width="2"/>`}
  s+=`<line x1="${x1}" y1="${y1-44}" x2="${x2}" y2="${y2-44}" stroke="#7a4826" stroke-width="10" stroke-linecap="round"/><line x1="${x1}" y1="${y1-44}" x2="${x2}" y2="${y2-44}" stroke="#a8693a" stroke-width="3" stroke-linecap="round"/><line x1="${x1}" y1="${y1-20}" x2="${x2}" y2="${y2-20}" stroke="#5a3218" stroke-width="5"/>`}
  return s}
function deckSVG(){let planks='';for(let i=-12;i<26;i++){const oy=360+i*38;planks+=`<line x1="-260" y1="${oy+400*.2235}" x2="2140" y2="${oy-2000*.2235}" stroke="rgba(60,32,12,.55)" stroke-width="2"/>`}
  for(let i=0;i<60;i++){const x=150+((i*137)%1350),y=200+((i*251)%650);planks+=`<line x1="${x}" y1="${y}" x2="${x+12}" y2="${y+38}" stroke="rgba(60,32,12,.35)" stroke-width="2"/>`}
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>
   <linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1d3a"/><stop offset="1" stop-color="#040913"/></linearGradient>
   <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a5a34"/><stop offset="1" stop-color="#5e3a1f"/></linearGradient>
   <radialGradient id="moonp"><stop offset="0" stop-color="rgba(220,230,255,.42)"/><stop offset="1" stop-color="rgba(220,230,255,0)"/></radialGradient>
   <radialGradient id="lamp"><stop offset="0" stop-color="rgba(255,190,90,.55)"/><stop offset="1" stop-color="rgba(255,170,60,0)"/></radialGradient>
   <clipPath id="dk"><polygon points="${pts(DECK)}"/></clipPath></defs>
  <rect width="${W}" height="${H}" fill="url(#wat)"/>
  <circle cx="1480" cy="80" r="38" fill="#f4f1de"/><circle cx="1480" cy="80" r="110" fill="rgba(240,240,220,.08)"/>
  ${Array.from({length:18},(_,i)=>`<rect x="${1380+((i*53)%180)}" y="${640+i*14}" width="${60+((i*37)%90)}" height="3" rx="1.5" fill="rgba(230,235,210,${.08+(i%4)*.05})"/>`).join('')}
  ${Array.from({length:40},(_,i)=>`<path d="M${(i*197)%1600} ${(i*89)%900} q20 -6 40 0" stroke="rgba(120,150,200,.12)" stroke-width="2" fill="none"/>`).join('')}
  <polygon points="140,700 640,860 1400,620 1520,470 1520,540 1400,700 640,950 140,790" fill="#3b2212" stroke="#1d0f06" stroke-width="3"/>
  <polyline points="140,745 640,905 1400,665 1520,510" stroke="#5b3519" stroke-width="5" fill="none"/>
  <polygon points="${pts(DECK)}" fill="url(#wood)" stroke="#2a160a" stroke-width="4"/>
  <g clip-path="url(#dk)">${planks}<ellipse cx="960" cy="520" rx="330" ry="120" transform="rotate(-14 960 520)" fill="url(#moonp)"/><ellipse cx="470" cy="600" rx="190" ry="90" fill="url(#lamp)"/></g>
  ${rail([[150,360],[1000,170],[1380,300],[1520,470]])}
  <polygon points="265,575 610,470 610,300 265,405" fill="#7d5130" stroke="#2a160a" stroke-width="3"/>
  <polygon points="140,400 265,575 265,405 140,230" fill="#5c3a21" stroke="#2a160a" stroke-width="3"/>
  <polygon points="400,535 470,513 470,405 400,427" fill="#ffcf7a" opacity=".85"/><polygon points="400,535 470,513 470,405 400,427" fill="none" stroke="#3a1f0c" stroke-width="5"/>
  <line x1="435" y1="524" x2="435" y2="416" stroke="#3a1f0c" stroke-width="3"/><line x1="400" y1="481" x2="470" y2="459" stroke="#3a1f0c" stroke-width="3"/>
  <polygon points="300,520 360,502 360,440 300,458" fill="#3a2a20"/><polygon points="520,486 580,468 580,406 520,424" fill="#3a2a20"/>
  <polygon points="235,425 640,300 520,170 95,240" fill="#2f2a2e" stroke="#16121a" stroke-width="4"/>
  ${Array.from({length:9},(_,i)=>`<line x1="${235+i*45}" y1="${425-i*13.9}" x2="${95+i*47}" y2="${240-i*7.8}" stroke="#1d191f" stroke-width="3"/>`).join('')}
  <polygon points="235,425 640,300 650,316 240,446" fill="#3d3539" stroke="#16121a" stroke-width="2"/></svg>`}
const fgSVG=()=>`<svg width="${W}" height="${H}">${rail([[140,700],[640,860],[1400,620],[1520,470]])}</svg>`;
const guardSVG=`<img src="img/escort_sleep.png" style="height:240px;display:block" draggable="false" alt="">`;/* 兩個背靠背打瞌睡的差役 */
const papersSVG=`<svg width="150" height="70" viewBox="-75 -65 150 70"><g fill="#efe6cf" stroke="#8a7a5a" stroke-width="1.5"><polygon points="-60,-20 -10,-34 4,-16 -46,-2"/><polygon points="-14,-40 36,-52 46,-34 -4,-22" transform="rotate(8)"/><polygon points="10,-12 58,-26 68,-8 20,6"/></g><g stroke="#333" stroke-width="1.5"><line x1="-50" y1="-17" x2="-14" y2="-27"/><line x1="-46" y1="-11" x2="-10" y2="-21"/><line x1="20" y1="-6" x2="56" y2="-16"/></g><ellipse cx="38" cy="-12" rx="14" ry="6" fill="none" stroke="#c0392b" stroke-width="2"/></svg>`;
const cangueSVG=`<svg width="130" height="70" viewBox="-65 -65 130 70"><polygon points="-58,-18 30,-48 60,-26 -28,4" fill="#7a5430" stroke="#2a160a" stroke-width="3"/><polygon points="-58,-18 -28,4 -28,12 -58,-10" fill="#4e331b"/><polygon points="-28,4 60,-26 60,-18 -28,12" fill="#5e3e22"/><ellipse cx="2" cy="-22" rx="12" ry="7" fill="#2a160a"/><line x1="-14" y1="-32" x2="16" y2="-10" stroke="#2a160a" stroke-width="2"/></svg>`;
const crateSVG=`<svg width="110" height="100" viewBox="-55 -95 110 100"><polygon points="-44,-30 0,-46 44,-30 0,-14" fill="#a3743f" stroke="#3a1f0c" stroke-width="2"/><polygon points="-44,-30 0,-14 0,6 -44,-10" fill="#7a5430" stroke="#3a1f0c" stroke-width="2"/><polygon points="0,-14 44,-30 44,-10 0,6" fill="#8a6034" stroke="#3a1f0c" stroke-width="2"/><polygon points="-18,-34 14,-44 26,-36 -6,-26" fill="#f3ecd6" stroke="#8a7a5a"/><rect x="-6" y="-44" width="10" height="8" fill="#b02a1f" transform="rotate(-18)"/></svg>`;

const CLUE={
 guard:{n:'打瞌睡的差役',lines:[['','兩個差役背靠著背坐在艙門邊，睡得正熟，一串鑰匙掉在地上也沒發現。'],['差役','（夢話）……什麼大學士……詩寫得好又怎樣……還不是……押進京……'],['我','押進京？這艘船……是押犯人的？','me']]},
 papers:{n:'散落的詩稿',lines:[['','甲板上散著幾張紙，被人翻得亂七八糟，好幾句詩旁邊被畫了圈。'],['','<span class="poem">贏得兒童語音好，一年強半在城中。</span>'],['','這兩句旁邊，有人用朱筆寫著：<b>譏諷朝政</b>。'],['我','寫詩……也會被抓？','me']]},
 cangue:{n:'一副木枷',lines:[['','一副厚重的木枷，就丟在甲板上。'],['我','（抬了一下，好重。）這是……要套在人脖子上的？','me']]},
 doc:{n:'木箱上的公文',lines:[['','木箱上壓著一張公文，蓋著紅色的大印。'],['','上面有幾個字看得懂：<b>湖州</b>……<b>押赴御史臺</b>……<b>蘇</b>……'],['','後面的字被水漬暈開了，看不清楚。'],['我','湖州？御史臺？……這些字，好像在國文課本裡看過。','me']]},
};

/* 我印象中的蘇軾（學生腦中浮現的小檔案）：一條一條浮現，點一下可以全部顯示。
   參考意公子介紹蘇軾的影片；標「相傳」的是流傳的說法。 */
// 2026-12-10 晚上 老師：放大、放年輕意氣風發的蘇軾（img/su_young.jpg：汴京中進士、騎馬簪花、百姓歡呼），再對照眼前憔悴的他
const IMP=[
 '二十出頭，第一次進京考試，就考上了進士。',
 '主考官<b>歐陽修</b>讀了他的文章，說：「老夫當避路，放他出一頭地。」<span class="lab">史實</span>',
 '宋仁宗讀了他和弟弟的文章，高興地說：「我替子孫找到了兩個宰相的人才！」<span class="lab">相傳</span>',
 '詩、詞、文章、書法，樣樣頂尖；他寫了新作品，一下子就傳遍京城。',
 '<big>北宋的「國民偶像」。</big>'];
function impression(){R.music('glory');return new Promise(res=>{
  const pet=Array.from({length:18},(_,i)=>`<i style="left:${Math.random()*100}%;animation-delay:${-Math.random()*9}s;animation-duration:${7+Math.random()*5}s;transform:scale(${.6+Math.random()*.8})"></i>`).join('');
  const o=R.overlay(`<div class="impv"><div class="impbg"></div><div class="petals">${pet}</div><div class="imptag">💭 我印象中的蘇軾<small>（國文課本、影片裡的他）</small></div><div class="impcap"></div><div class="imptap">點一下，看下一句</div></div>
   <div class="impcmp"><div class="cc then"><div class="ph" style="background-image:url(img/su_young.jpg)"></div><b>1057・汴京</b><span>二十出頭・萬人歡呼</span></div><div class="vs">→</div><div class="cc now"><div class="ph" style="background-image:url(img/su_sad_face.jpg)"></div><b>1079・太湖</b><span>四十多歲・戴罪押解</span></div>
   <p class="l1">怎麼現在這個蘇軾……看起來這麼憔悴？</p><p class="l2">原來，他也曾經這麼淒慘、這麼失落過。</p><button class="qn">繼續</button></div>`,'impov');
  const cap=o.querySelector('.impcap');let k=-1,step=null,timer=0;
  const next=()=>new Promise(r=>{step=r});
  o.onpointerdown=e=>{if(e.target.tagName!=='BUTTON'&&step){const f=step;step=null;f()}};
  const fast=window.AUTO||R.FAST;
  (async()=>{
    await R.wait(fast?10:900);
    for(const t of IMP){cap.style.opacity=0;await R.wait(fast?5:350);cap.innerHTML=t;cap.style.opacity=1;R.tone(660+Math.random()*160,.3,.03);
      await Promise.race([next(),R.wait(fast?20:4200)]);step=null}
    await Promise.race([next(),R.wait(fast?20:1600)]);step=null;
    o.classList.add('fadeold');R.music('boat');await R.wait(fast?10:1800);   // 褪色 → 回到黑夜的船上
    o.classList.add('cmp');R.tone(196,1.4,.06);await R.wait(fast?10:1600);
    o.classList.add('s1');await R.wait(fast?10:2200);o.classList.add('s2');await R.wait(fast?10:1200);o.classList.add('s3');
    const btn=o.querySelector('.qn');btn.onclick=e=>{e.stopPropagation();o.remove();res()};
    if(window.AUTO)setTimeout(()=>btn.click(),20)})()})}

R._impression=impression;   // 測試用
window.CH_BOAT=async function(){
 // 序章：現代
 R.music('night');
 // 2026-12-13 老師：房間接到太湖動畫有點久 → 一進序章就先在背景下載太湖動畫
 try{fetch('img/taihu_open.mp4').catch(()=>{})}catch(e){}
 // 2026-12-11 老師第 28 項：先交代背景（主角心情不好，但不說是怎麼了），再出現限時動態
 {const rm=document.createElement('div');rm.style.cssText='position:fixed;inset:0;z-index:30;background:#000 url(img/room_night.jpg) center/cover;filter:brightness(.7)';document.body.appendChild(rm);
  await R.fade(0,1500);
  await R.talk([['','晚上十一點四十七分。'],['','房間的燈關著，只有手機的光。'],['','功課攤在桌上，一個字也沒寫。'],['我','（明天……真的不想去學校。）','me'],['我','（好想逃走。）','me'],['','手指滑著滑著，停在限時動態。打了一行字，按下發送。']]);
  await R.fade(1,1000);rm.remove()}
 const s=document.createElement('div');s.className='scr';
 s.innerHTML=`<div class="phone ig"><div class="igbar"><span>23:47</span><span>●●●○ 5G</span></div>
  <div class="ighd"><div class="me"></div><b>我的限時動態</b></div>
  <div class="post">${R.pick({m:'說實話的人，就活該被討厭嗎？',f:'幫別人說話，結果變成全班的敵人。'})}<div class="meta">23:47・0 個回應・0 個愛心</div></div>
  <div class="dm" id="dm"><div class="av"></div><div><div class="nm">子瞻 回覆了你的限時動態</div><div class="bub">揀盡寒枝不肯棲，寂寞沙洲冷。</div></div></div></div><p id="pp" class="igp" style="opacity:0;transition:opacity 1s">「子瞻」是誰？……我點開了訊息。</p>`;
 document.body.appendChild(s);document.getElementById('fade').style.opacity=0;
 await R.wait(2600);R.ping();document.getElementById('dm').style.opacity=1;await R.wait(2600);document.getElementById('pp').style.opacity=1;await R.wait(2600);
 await R.fade(1,900);s.remove();

 // 太湖夜船
 R.scene({bg:DECKIMG,fg:RAILFG,walk:WALK,block:[CABIN,CANGUE,[530,330,34],[565,850,95]],start:[420,620],night:1});R.ambient('water');
 const su=R.ent(1185,475,R.wsheet('img/su_sad_walk.webp',163,215),{w:163,h:215,solid:34,shadow:false});su.row=3;R.wstep(su,su.el.querySelector('.wk'),0,0,false,0);
 const CL={guard:R.ent(260,705,guardSVG,{w:335,h:240,spark:1,solid:60,shadow:false}),papers:R.ent(450,500,'',{w:10,h:60,spark:1,shadow:false}),
   cangue:R.ent(735,640,'',{w:10,h:80,spark:1,shadow:false}),doc:R.ent(590,270,'',{w:10,h:60,spark:1,shadow:false})};
 const found={};let phase='explore';
 const upd=()=>R.panel(`線索 ${Object.keys(found).length} / 4<br>`+Object.keys(found).map(k=>'<span class="bgot">・'+CLUE[k].n+'</span>').join('<br>'));
 let climaxDone;const climaxP=new Promise(r=>climaxDone=r);
 for(const k in CL)R.spot({x:CL[k].x,y:CL[k].y,label:'調查・'+CLUE[k].n,when:()=>phase==='explore'&&!found[k],fn:async()=>{
   await R.talk(CLUE[k].lines);found[k]=1;R.chime();R.unspark(CL[k]);upd();if(Object.keys(found).length>=4){phase='wait';R.hold=true;climaxDone()}}});
 R.spot({x:su.x,y:su.y,label:'靠近他',when:()=>phase==='explore',fn:()=>R.talk([['','船頭坐著一個人，背對著甲板，一動也不動，望著黑黑的湖水。'],['我','……那個，請問……','me'],['','他沒有回頭。好像根本沒聽見。'],['我','（先看看這艘船上到底發生了什麼事吧。）','me']])});
 // 2026-12-12 老師用 Gemini 做的太湖開場（img/taihu_open.mp4，原檔 taihu_open_src.mp4）：月夜湖面，鏡頭慢慢推近押解的官船
 await R.clip('img/taihu_open.mp4',[[0.8,'元豐二年，秋夜。'],[3.8,'太湖上，一艘押解犯人的官船，正往京城開去。'],[7.2,'船上，有一個人，一夜沒睡。']],0,{poster:'img/taihu_open.jpg'});
 await R.fade(0,1800);
 await R.talk([['','……好冷。'],['','水聲。木頭被風吹得吱吱作響。'],['我','這裡是……哪裡？','me'],['我','我剛剛不是在房間裡滑手機嗎？','me'],['','手機沒有訊號，螢幕上的時間，停在 23:47。'],['我','（先四處看看吧。）','me']]);
 upd();R.hint('靠近發光的東西，按「調查」');R.lock=false;setTimeout(()=>R.hint(''),6000);

 await climaxP;R.hold=false;R.lock=true;await R.wait(600);
 await R.talk([['我','押犯人的船、被畫圈的詩、木枷、御史臺……','me'],['我','所以……船頭那個人，就是被押的犯人？','me']]);
 await R.walkTo(su,1290,412,1200);R.tone(196,1.6,.08);   // 2026-12-12 老師：原本走到 1350,480 在船頭欄杆外，被前景欄杆蓋住像身體被切掉 → 改站在船頭甲板上、靠著欄杆
 // 2026-12-13 第一階段：降低輕生情節的刺激 → 拿掉踩欄杆的影片、變暗和心跳聲，改成兩句旁白
 await R.talk([['','他慢慢站了起來，走到船邊，扶著欄杆，望著黑黑的湖水。'],['','他看起來……好像隨時會被風吹走。']]);
 R.hint('快過去！');phase='rush';let rushDone;const rushP=new Promise(r=>rushDone=r);
 R.spot({x:su.x,y:su.y,r:150,auto:true,when:()=>phase==='rush',fn:async()=>{phase='done';R.hold=true;rushDone()}});
 R.lock=false;await rushP;R.hold=false;R.lock=true;R.hint('');R.tone(330,.3,.08);

 const i=await R.choose('我','（來不及多想——）','me',['「等一下！」','「外面很冷……你要不要先進來？」','（什麼都沒說，一把抓住他的袖子。）']);
 await R.talk([['',['你衝過去，大喊了一聲。','你的聲音在發抖。','你抓住了他的袖子，抓得好緊。'][i]],['','他愣住了，慢慢轉過身來。']]);
 await R.walkTo(su,1215,465,600);
 await R.talk([['船上的人','……你是誰家的孩子？這船上，怎麼會有你。','su'],['我','我……我也不知道我怎麼會在這裡。','me'],['','他沒有再問。他轉頭看著湖水，聲音很輕。'],['船上的人','這一去京城，不知道要牽連多少親友。','su'],['船上的人','要是一切都能到此為止，該有多好。','su']]);
 // 回憶一：只有感覺
 await R.flashback(0,['叮。叮。叮。','訊息一直跳出來，看不清楚寫什麼。',{m:'只看得到一個詞，一直出現：「抓耙仔」。',f:'只看得到半句話，一直被轉傳：「……真的很幼稚」。'},'好多雙眼睛，都在看我。']);
 await R.talk([['我','（到此為止……）','me'],['我','（我今天晚上，也好想逃開所有的事。）','me']]);
 const j=await R.choose('我','','me',['「不會到此為止的！」','「……可是，你的家人怎麼辦？」','（說不出話，只是拉著他的袖子不放。）']);
 await R.talk([['我',['不會到此為止的……我也說不上為什麼，可是我就是知道。','你的家人，一定在等你。','……'][j],'me'],['','他看了你很久。'],['船上的人','……夜深了，湖上風大。孩子，你也冷吧。','su'],['','他把自己的外衣，披在你的肩上。'],['我','請問……您叫什麼名字？','me'],['蘇軾','眉山蘇軾，字<b>子瞻</b>。','su']]);
 // 2026-12-10 老師：學生看到這麼落魄的蘇軾很驚訝 → 浮現自己印象中的蘇軾 → 原來他也失落過 → 他到底經歷了什麼蛻變？
 await R.talk([['我','蘇……蘇軾？！','me'],['我','是那個……國文課本裡的蘇軾？蘇東坡？','me'],['蘇軾','東坡？……沒聽過這個名字。我就是蘇軾。','su'],['我','（他還不知道……自己以後會被叫做「蘇東坡」。）','me']]);
 await impression();
 await R.talk([['我','（眼前這個人……被押著要進京城，心裡一定好怕。）','me'],['我','（被冤枉、被誤會的感覺……我好像懂。）','me']]);
 await R.card(`<div class="q3"><p class="qa">一個曾經是國民偶像的蘇軾，<br>為什麼現在會這麼絕望？</p><p class="qb">我們後來認識的那個豁達的蘇東坡，<br>是怎麼出現的？<small>（後來的他：雨中拄著竹杖吟嘯而行、半夜泛舟赤壁、自號東坡居士……）</small></p><h1 class="qc">他到底經歷了什麼？</h1></div>`,'跟著他走下去');
 R.ping();
 await R.talk([['','口袋裡的手機，忽然震了一下。'],['','沒有訊號的畫面上，只亮著那一則訊息——'],['','<b>子瞻</b>：揀盡寒枝不肯棲，寂寞沙洲冷。'],['我','子瞻……？','me'],['我','傳訊息給我的人……是他？','me']]);
 R.word('boat',['你在太湖的船上跟我說：「不會到此為止的。」','你在太湖的船上跟我說：「你的家人，一定在等你。」','在太湖的船上，你什麼都沒說，只是拉著我的袖子，不肯放手。'][j],['不會到此為止的。','有人在等我回去。','我可以拉住自己，不放手。'][j]);R.flags.boat=1;await R.fade(1,1500);R.ambient(null);
 await R.card(`<div class="card">
  <p><span class="lab">課外</span><span class="lab">相傳</span> 1079 年秋，蘇軾因為詩文被指控「譏諷朝政」，在湖州被捕，押往京城的御史臺。宋人筆記記載，押解的船停在太湖修理時，他曾經想投水自盡。</p>
  <p>他最後沒有跳下去。如果那一夜他跳了，就不會有後來的〈定風波〉、〈念奴嬌・赤壁懷古〉，也不會有「蘇東坡」這三個字。</p></div>`,'繼續：烏臺大牢');
};
})();
