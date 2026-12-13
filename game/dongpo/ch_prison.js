/* 第二章：烏臺大牢（約 5 分鐘）
   史實：1079 年 8 月入御史臺獄，12 月 28 日出獄，約 130 天。〈獄中寄子由〉、出獄詩字句請老師上課前核對。
   送錯的魚、王安石之語為宋人筆記「相傳」；梁成之名見〈獄中寄子由〉詩題；探監與對話是想像。 */
(function(){
const R=RPG,W=R.W,H=R.H;
const WALK=[[150,510],[420,440],[440,430],[700,365],[990,295],[1230,250],[1300,265],[1415,430],[1360,485],[1130,560],[860,635],[620,710],[400,780],[330,805],[320,890],[60,890],[60,560]];
/* 牢房圖 img/prison.jpg（Canva MAHdE-t1xCY）；中間那間（有小高窗月光）是蘇軾的牢房，柵欄切一塊當前景，蘇軾才會站在柵欄後面 */
const PRISONIMG='<img src="img/prison.jpg" style="position:absolute;left:0;top:0;width:1600px;height:900px" draggable="false" alt="">';
const FENCE='<div class="bgpiece" style="position:relative;width:1600px;height:900px;clip-path:polygon(405px 268px,705px 200px,712px 362px,410px 432px)">'+PRISONIMG+'</div>';
function bricks(x,y,w,h,c1,c2){let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c1}"/>`;for(let r=0;r*34<h;r++){const yy=y+r*34;s+=`<line x1="${x}" y1="${yy}" x2="${x+w}" y2="${yy}" stroke="${c2}" stroke-width="2"/>`;for(let k=(r%2?40:0);k<w;k+=80)s+=`<line x1="${x+k}" y1="${yy}" x2="${x+k}" y2="${Math.min(yy+34,y+h)}" stroke="${c2}" stroke-width="2"/>`}return s}
function torch(x,y){return `<rect x="${x-4}" y="${y}" width="8" height="40" fill="#3a2a1a"/><path d="M${x-14} ${y} L${x+14} ${y} L${x+8} ${y+10} L${x-8} ${y+10}Z" fill="#2a1d12"/>
  <ellipse class="flame" cx="${x}" cy="${y-14}" rx="11" ry="20" fill="#ffb347"/><ellipse class="flame" cx="${x}" cy="${y-10}" rx="6" ry="12" fill="#fff2b0"/>
  <ellipse cx="${x}" cy="${y+10}" rx="170" ry="130" fill="url(#tg)"/><ellipse cx="${x}" cy="${y+420}" rx="230" ry="90" fill="url(#tg)"/>`}
function prisonSVG(){let straw='';for(let i=0;i<70;i++){const x=140+((i*157)%1360),y=280+((i*61)%150);straw+=`<line x1="${x}" y1="${y}" x2="${x+18-(i%5)*7}" y2="${y+4+(i%3)*3}" stroke="rgba(190,160,90,.45)" stroke-width="2"/>`}
 let tiles='';for(let y=450;y<700;y+=50)tiles+=`<line x1="120" y1="${y}" x2="1540" y2="${y}" stroke="rgba(0,0,0,.35)" stroke-width="2"/>`;for(let x=120;x<1540;x+=90)for(let y=450;y<700;y+=50)tiles+=`<line x1="${x+((y/50)%2?45:0)}" y1="${y}" x2="${x+((y/50)%2?45:0)}" y2="${y+50}" stroke="rgba(0,0,0,.3)" stroke-width="2"/>`;
 return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>
  <radialGradient id="tg"><stop offset="0" stop-color="rgba(255,170,70,.32)"/><stop offset="1" stop-color="rgba(255,150,50,0)"/></radialGradient>
  <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(200,215,255,.28)"/><stop offset="1" stop-color="rgba(200,215,255,0)"/></linearGradient>
  <style>.flame{animation:fl .25s infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes fl{to{transform:scale(.9,1.08);opacity:.85}}</style></defs>
 <rect width="${W}" height="${H}" fill="#050403"/>
 ${bricks(110,40,1440,215,'#2f2925','#1c1815')}
 <rect x="110" y="250" width="1440" height="195" fill="#221d19"/>${straw}
 <rect x="1150" y="80" width="70" height="50" fill="#0c1020" stroke="#14100c" stroke-width="6"/><line x1="1173" y1="80" x2="1173" y2="130" stroke="#14100c" stroke-width="5"/><line x1="1197" y1="80" x2="1197" y2="130" stroke="#14100c" stroke-width="5"/>
 <polygon points="1150,130 1220,130 1330,440 1200,440" fill="url(#win)"/>
 ${[110,520,900,1545].map(x=>`<rect x="${x-10}" y="40" width="22" height="410" fill="#3b2a1b" stroke="#1a110a" stroke-width="2"/>`).join('')}
 <rect x="110" y="440" width="1440" height="265" fill="#3a3632"/>${tiles}
 <rect x="110" y="440" width="1440" height="8" fill="rgba(0,0,0,.4)"/>
 ${bricks(110,700,65,200,'#1d1916','#100d0b')}${bricks(335,700,1215,200,'#1d1916','#100d0b')}
 <rect x="175" y="700" width="160" height="200" fill="#2e2a26"/><rect x="175" y="860" width="160" height="40" fill="#000" opacity=".7"/>
 ${torch(330,150)}${torch(760,150)}${torch(1420,150)}
 <rect x="335" y="690" width="1215" height="14" fill="#2a2420"/>
 </svg>`}
const barsSVG=()=>{let s='';for(let x=0;x<=1440;x+=30){if(x>1050&&x<1150)continue;s+=`<rect x="${x}" y="10" width="9" height="215" rx="3" fill="#4a3220" stroke="#20140a" stroke-width="2"/>`}
 return `<svg width="1450" height="230" viewBox="0 0 1450 230" style="display:block"><rect x="0" y="4" width="1450" height="14" fill="#5a3c24" stroke="#20140a" stroke-width="2"/><rect x="0" y="120" width="1450" height="12" fill="#5a3c24" stroke="#20140a" stroke-width="2"/>
  <rect x="1050" y="10" width="100" height="215" fill="none" stroke="#5a3c24" stroke-width="10"/>${[1065,1090,1115,1135].map(x=>`<rect x="${x}" y="14" width="8" height="208" fill="#4a3220"/>`).join('')}<rect x="1086" y="110" width="30" height="22" fill="#777" stroke="#333"/></svg>`};
const deskSVG=`<svg width="170" height="120" viewBox="-85 -115 170 120"><polygon points="-75,-50 10,-78 80,-52 -5,-24" fill="#6a4628" stroke="#2a160a" stroke-width="2"/><polygon points="-75,-50 -5,-24 -5,0 -75,-26" fill="#4a3018"/><polygon points="-5,-24 80,-52 80,-28 -5,0" fill="#563820"/><rect x="18" y="-92" width="14" height="22" fill="#d9b25a"/><ellipse cx="25" cy="-96" rx="7" ry="10" fill="#ffd27a"/><ellipse cx="25" cy="-80" rx="60" ry="30" fill="rgba(255,190,90,.18)"/><polygon points="-40,-52 -10,-62 0,-56 -30,-46" fill="#efe6cf"/></svg>`;
const jailerSVG=`<svg width="90" height="160" viewBox="-45 -158 90 160"><rect x="-16" y="-50" width="12" height="44" rx="5" fill="#2b2b33"/><rect x="4" y="-50" width="12" height="44" rx="5" fill="#2b2b33"/><path d="M-26 -100 L26 -100 L30 -40 L-30 -40Z" fill="#6b5a44"/><rect x="-30" y="-62" width="60" height="7" fill="#2d241a"/><circle cx="0" cy="-122" r="25" fill="#e2b994"/><path d="M-26 -130 L26 -130 L20 -152 L-20 -152Z" fill="#1e1e22"/><path d="M-9 -122 h5 M5 -122 h5" stroke="#333" stroke-width="3"/><path d="M-6 -108 q6 3 12 0" stroke="#7a4a3a" stroke-width="2" fill="none"/></svg>`;
const kinSVG=`<svg width="90" height="160" viewBox="-45 -158 90 160"><rect x="-16" y="-50" width="12" height="44" rx="5" fill="#3a3a2a"/><rect x="4" y="-50" width="12" height="44" rx="5" fill="#3a3a2a"/><path d="M-26 -100 L26 -100 L32 -36 L-32 -36Z" fill="#5f6e5a"/><circle cx="0" cy="-122" r="25" fill="#e8c4a0"/><path d="M-22 -136 Q0 -160 22 -136Z" fill="#333"/><path d="M-8 -120 h4 M5 -120 h4" stroke="#333" stroke-width="3"/><path d="M-6 -108 q6 4 12 0" stroke="#7a4a3a" stroke-width="2" fill="none"/><g transform="translate(30,-62)"><path d="M-14 0 h28 l-4 18 h-20z" fill="#a87a40" stroke="#4a3018"/><path d="M-12 0 q12 -14 24 0" stroke="#4a3018" fill="none" stroke-width="2"/></g></svg>`;

window.CH_PRISON=async function(){
 await R.title('烏臺大牢','1079 年秋・京城 御史臺');
 R.scene({bg:PRISONIMG,walk:WALK,start:[190,850],dir:'u',night:1});
 R.ambient('drip');
 const su=R.ent(560,322,R.wsheet('img/su_sad_walk.webp',163,215),{w:163,h:215,shadow:false});R.wstep(su,su.el.querySelector('.wk'),0,0,false,0);
 R.ent(800,365,FENCE,{w:1600,h:900,dy:535,shadow:false});
 const desk=R.ent(200,640,deskSVG,{shadow:false,solid:60});
 const jailer=R.ent(330,600,`<img src="img/jailer.png" style="height:195px;display:block" draggable="false" alt="">`,{w:113,h:195,solid:30,shadow:false});
 await R.fade(0,1500);
 await R.talk([['','押解的船到了京城。蘇軾被關進了御史臺的監獄。'],['','御史臺的院子裡種著柏樹，上面住滿烏鴉，所以人們叫它「<b>烏臺</b>」。'],['','你一眨眼，又站在一條陰暗的走廊盡頭。'],['我','（他……就關在這裡面嗎？）','me']]);
 const F={};let step='guard';
 R.beam(jailer);R.hint('去跟獄卒說話');R.lock=false;
 const next=new Promise(done=>{
 R.spot({x:jailer.x,y:jailer.y+30,label:'跟獄卒說話',when:()=>step==='guard',fn:async()=>{R.hint('');
   await R.talk([['獄卒','什麼人？……小孩子，怎麼跑到這種地方來。',"卒"]]);
   const k=await R.choose('我','','me',['「我想見蘇學士。」','「我……是送飯的。」','「我是來陪他的。」']);
   await R.talk([['我',['我想見蘇學士，一下下就好。','我是……送飯的。（手上什麼都沒有。）','我是來陪他的。他一個人在這裡，一定很怕。'][k],'me'],['獄卒','……','卒'],['獄卒','我叫梁成，在這裡看守。','卒'],['梁成','蘇學士是個好人。這幾天審得緊，他吃不下，也睡不著。','卒'],['梁成','你去吧。有小窗的那一間。別待太久。','卒']]);
   step='su1';R.beam(su);R.hint('去有月光照進來的那一間')}});
 R.spot({x:560,y:450,r:150,label:'走近牢房',when:()=>step==='su1',fn:async()=>{R.hint('');R.face('u');
   await R.talk([['','牢房裡，他坐在稻草上，背靠著牆。桌上一張紙，寫滿了字。'],['蘇軾','……是你？太湖船上的那個孩子。','su'],['蘇軾','你怎麼會在這裡……罷了，這世上奇怪的事，我也見得夠多了。','su'],['','他把那張紙往前推了推，聲音很平靜，平靜得讓人害怕。'],['蘇軾','今天送來的飯裡，有一條魚。','su'],['蘇軾','我和兒子邁兒約好了：平常送菜和肉；若是聽到要判我死罪，就送魚。','su'],['蘇軾','所以……我寫了兩首詩，託人留給弟弟子由。','su']]);
   await R.card(`<h2>〈獄中寄子由〉（其一・節錄）</h2><div class="poemcard">是處青山可埋骨，他年夜雨獨傷神。<br>與君世世為兄弟，更結人間未了因。</div>
    <div class="card"><p>哪裡的青山都可以埋葬我。只是以後下雨的夜晚，剩你一個人傷心了。<br>生生世世，我們都要做兄弟，把這輩子沒了完的緣分，再接下去。</p>
    <p>「夜雨」是兄弟倆年輕時的約定：老了以後，要在下雨的夜晚一起睡、一起聊天（夜雨對床）。</p></div>`,'繼續');
   await R.talk([['我','（他以為自己要死了。因為一條魚。）','me'],['我','（可是……萬一那條魚，是誤會呢？）','me?']]);
   // 回憶二：被曲解的那一刻
   await R.flashback(1,[{m:'【那天】我只是跟老師說：被處罰的那個同學沒有作弊，作弊的是別人。',f:'【那天】「這樣真的很幼稚。」我說的，是那些在笑轉學生的人。'},
     {m:'隔天，大家都在傳：「他去告密，害別人被抓。」我變成了「抓耙仔」。',f:'可是被轉出去的截圖，只剩下後半句。'},
     {m:'沒有人問我，到底跟老師說了什麼。',f:'沒有人問我，前半句是什麼。'}]);
   await R.talk([['我','（一句話被截掉一半，意思就完全不一樣了。）','me'],['我','（一條魚……會不會也是這樣？）','me?'],['我','我去問問看，飯是誰送來的！','me']]);
   step='kin';kin.el.style.display='';R.beam(kin);R.hint('去入口問送飯的人')}});
 const kin=R.ent(200,790,`<img src="img/kin.png" style="height:185px;display:block" draggable="false" alt="">`,{w:97,h:185,shadow:false});kin.el.style.display='none';
 R.spot({x:kin.x,y:kin.y,label:'問送飯的人',when:()=>step==='kin',fn:async()=>{R.hint('');
   await R.talk([['送飯的人','你也是來看蘇學士的？我是蘇家的親戚。','親'],['送飯的人','邁兒出城去借錢了，託我這幾天幫忙送飯。','親'],['送飯的人','我看蘇學士在裡頭吃苦，特地買了條燻魚，給他補補身子——','親'],['送飯的人','怎麼了？有什麼不對嗎？','親'],['我','原來……是送錯了！','me']]);
   await R.toast('得到線索：送錯的魚');step='su2';R.beam(su);R.hint('快回去告訴他')}});
 R.spot({x:560,y:450,r:150,label:'告訴他',when:()=>step==='su2',fn:async()=>{R.hint('');R.face('u');
   const k=await R.choose('我','','me',['「那條魚是送錯的！」','「你兒子出城借錢，是親戚好心送的魚，他不知道你們的約定。」']);
   await R.talk([['我',['那條魚是送錯的！不是壞消息！','你兒子出城借錢去了。是親戚好心送的魚，他根本不知道你們的約定。'][k],'me'],['','他愣了很久，然後長長地吐了一口氣。'],['蘇軾','……原來如此。原來如此。','su'],['','可是他又低下頭。'],['蘇軾','就算不是今天，也是早晚的事。外頭的人……大概都躲我躲得遠遠的吧。','su'],['我','不是的！','me']]);
   // 告訴他：有很多人在救你（三張卡，任意順序）
   const C=[['你弟弟子由上書給皇帝，說願意辭掉自己的官，換你一命。','……子由。這個傻弟弟。'],['太皇太后病得很重，還跟皇帝說：當年仁宗皇帝說，替子孫找到了兩位宰相之才，就是你們兄弟。不可以冤枉你。','……老太后。'],['連王安石都說：「安有聖世而殺才士乎？」——哪有太平盛世，卻殺掉人才的道理？','他？……我們吵了那麼多年。']];
   const left=[0,1,2];
   while(left.length){const k2=await R.choose('我','（要先告訴他哪一件事？）','me',left.map(i=>['「子由……」','「太皇太后……」','「王安石……」'][i]));const c=left.splice(k2,1)[0];
     await R.talk([['我',C[c][0],'me'],['蘇軾',C[c][1],'su']])}
   await R.talk([['','他把臉埋進手裡，肩膀一直在抖。'],['蘇軾','我以為……全天下都要我死。','su'],['我','（我也以為，全班都站在另一邊。）','me'],['我','（會不會……也有人在乎我，只是沒有說出口？）','me?']]);
   await R.toast('蘇軾的心情：從絕望，到有一點點光');
   await R.talk([['蘇軾','孩子，你呢？','su'],['蘇軾','你看起來，也很難過。','su']]);
   const k3=await R.choose('我','','me',['「……我沒事。」','（低下頭，不說話。）']);R.flags.quiet=k3;   // 赤壁時蘇軾會問：「……現在呢？」
   await R.talk([['我',['……我沒事。','……'][k3],'me'],['蘇軾','沒事的人，不會在半夜的湖上。','su'],['蘇軾','等你想說的時候，再說吧。我等你。','su']]);
   step='out';R.beam(null);R.hold=true;done()}});
 });
 await next;R.hold=false;R.lock=true;
 await R.fade(1,1200);
 await R.card(`<p style="font-size:26px;line-height:2.2">一天、十天、一百天……<br><br>十二月二十八日，判決下來了。<br><b style="color:#ffe7b0">貶為黃州團練副使，本州安置。</b></p>`,'繼續');
 su.x=1000;su.y=525;R.put(su);R.me.x=860;R.me.y=575;R.face('r');
 await R.fade(0,1200);
 await R.talk([['','牢門打開了。他扶著牆，慢慢走了出來。'],['蘇軾','一百多天了……','su'],['蘇軾','出了這道門，風吹在臉上，像在做夢一樣。','su']]);
 await R.card(`<h2>出獄那天，他寫下</h2><div class="poemcard">卻對酒杯渾似夢，試拈詩筆已如神。</div><div class="card"><p>拿起酒杯，好像在做夢；試著提起筆，詩句又像有神助一樣湧出來。</p></div>`,'繼續');
 await R.talk([['我','你……又寫詩了？明明就是寫詩害你被關的。','me'],['蘇軾','是啊。','su'],['蘇軾','改不了。','su']]);
 // 2026-12-11 老師：不要突然「走吧去黃州」→ 謝謝孩子、問他的打算、孩子說要陪他（不說破任務）
 await R.talk([['蘇軾','孩子，謝謝你。湖上那一夜，是你拉住了我；這一百多天，你也一直來看我。','su'],['蘇軾','我要去黃州了。……你呢？接下來，有什麼打算？','su'],
   ['我','我……是從一個很遠、很遠的地方來的。','me'],['我','現在，也不知道該怎麼回去。','me'],['我','不如……我就跟著你，陪你一段時間吧。','me'],
   ['蘇軾','黃州很遠，又冷，什麼都沒有喔。','su'],['我','沒關係。','me'],['','他看著你，嘴角第一次，輕輕地揚了起來。'],['蘇軾','……好。那我們就一起走吧。','su']]);
 R.word('prison','在大牢裡，你一件一件告訴我：外面還有人在救我。','也許有人在乎我，只是還沒說出口。');R.flags.prison=1;await R.fade(1,1500);R.ambient(null);
 await R.card(`<div class="card">
  <p><span class="lab">史實</span> 1079 年 8 月，蘇軾被關進御史臺的監獄，12 月 28 日出獄，前後大約 130 天。最後被貶到黃州。</p>
  <p><span class="lab">相傳</span> 「送錯的魚」與王安石「安有聖世而殺才士乎」都出自宋人筆記，不是正史。蘇轍上書願以官職替兄贖罪、太皇太后替蘇軾說情，史書都有記載。</p></div>`,'繼續：黃州');
};
})();
