/* 第六～八章：承天寺 → 赤壁（念奴嬌，一尊還酹江月 → 醒來回到現代）＋突圍檢定＋尾聲
   〈念奴嬌〉各版本字句略有不同（穿空／崩雲、拍岸／裂岸），課文第十三段「成熟於」四句，請老師以課本為準核對。 */
(function(){
const R=RPG;
const QB=[
 ['余秋雨為什麼說，蘇東坡在黃州寫出的優美詩文，不是天生豁達的結果？',['那是他在苦難裡掙扎、再超越之後的成果','那是他為了讓朝廷早日召回自己而寫的','那是黃州山水喚醒了他天生的樂觀'],0,'課文第一段：黃州時期的蘇東坡其實很淒苦，那些詩文是「掙扎和超越」的成果。','課文第一段'],
 ['「平生親友，無一字見及」，朋友們不寫信的主要原因是什麼？',['怕和他通信，會被牽連進案子裡','怕寫信勸他，反而讓他更加難過','認為他確實有罪，不願再和他往來'],0,'烏臺詩案連和他通信的人都要交出書信，朋友們怕被波及。','課文第二～五段'],
 ['對於那些不回信的朋友，課文的看法是？',['他們不是壞人，只是害怕受到牽連','他們太膽小，不值得再當朋友了','他們早就看出他會惹禍，所以先疏遠'],0,'課文說：「我相信這些朋友都不是壞人。」他們只是害怕。','課文第三～五段'],
 ['蘇東坡在黃州喝酒只喝一點點，原因是什麼？',['怕喝醉以後說錯話，又惹出禍來','想保持清醒，好專心讀書寫作','在獄中傷了身體，不能多喝酒'],0,'經過烏臺詩案，他處處小心，連喝醉後失言都怕。','課文第七段'],
 ['余秋雨認為，蘇東坡在黃州去尋找什麼來對話？',['無言的山水、遠逝的古人','遠方的親友、京城的同僚','自己的詩稿、過去的作品'],0,'難言的孤獨，讓他去找無言的山水、遠逝的古人，在無法對話的地方尋找對話。','課文第十一段'],
 ['「成熟於一場災難之後，成熟於滅寂後的再生……」這幾句用了什麼修辭？',['類疊','映襯','轉化'],0,'「成熟於」一再重複出現，是類疊，加強語氣。','課文第十三段'],
 ['「引導千古傑作的前奏已經鳴響」，指的是什麼？',['〈念奴嬌〉、前後〈赤壁賦〉即將誕生','他即將被召回朝廷、重新受到重用','他即將離開黃州，遷往更遠的地方'],0,'經過黃州的沉澱，他即將寫出赤壁的千古傑作。','課文第十四段'],
 ['蘇東坡在烏臺詩案中，最怕的是什麼？',['說不清的誣陷，連死都死不出道理','死後家人無人照顧，弟弟孤單一人','詩文全被燒毀，從此不能再寫作'],0,'課文說他怕的不是死，而是那種說不清楚的誣陷。','課文第八～九段'],
];

/* 跨篇對比題（2026-12-11 老師：會考常考兩段比較；結尾檢定隨機出 2 題） */
const QX=[
 ['〈卜算子〉寫「揀盡寒枝不肯棲，寂寞沙洲冷」，〈定風波〉寫「一蓑煙雨任平生」。蘇軾的心境有什麼變化？',['從孤單不安，到坦然面對人生的風雨','從不肯妥協，到學會順從、不再堅持','從怨恨朝廷，到轉而思念遠方的家鄉'],0,'孤鴻找不到地方棲身，是剛到黃州時的孤單不安；披著蓑衣任憑一生風雨，是坦然面對的心境。','〈卜算子〉和〈定風波〉'],
 ['〈卜算子〉的孤鴻「寂寞沙洲冷」，到〈記承天寺夜遊〉的「但少閑人如吾兩人者耳」，蘇軾的孤單有什麼不同？',['從獨自一人，到找到能一起賞月的知己','從害怕人群，到喜歡熱鬧、四處交遊','從思念朋友，到不再需要任何人陪伴'],0,'孤鴻是獨自一個；承天寺那晚，他去找同樣被貶的張懷民，「吾兩人」一起散步賞月。','〈卜算子〉和〈記承天寺夜遊〉'],
 ['〈定風波〉「也無風雨也無晴」和〈念奴嬌〉「人生如夢，一尊還酹江月」，表現出蘇軾哪一種共同的態度？',['放下得失，不被順境、逆境牽動心情','看破一切，決定從此不再過問人世','感嘆時光易逝，為功業未成而悲傷'],0,'風雨和晴天都不放在心上；人生像一場夢，乾脆舉杯敬江月——兩句都是看開得失。','〈定風波〉和〈念奴嬌〉'],
];

/* ---------- 承天寺：記承天寺夜遊（2026-12-10 改到赤壁前面；不在這裡醒來） ---------- */
window.CH_MOON=async function(){R.FACES['su+']='img/su_face.jpg';
  if(!document.getElementById('hmap')){R.skipTo('moon');await R.title('黃州','');R.mapScene([R.P.rain.x,R.P.rain.y+40]);await R.fade(0,1000)}
  R.G.yr83=1;   // 彩蛋〈寒食帖〉從這時候起才會出現在地圖上（寒食帖寫於 1082 年寒食節）
  await R.card(`<p style="font-size:30px;line-height:2.2">又過了一些日子。<br><b style="color:#ffe7b0">十月十二日夜。</b></p>`,'繼續');
  await R.talk([['','夜裡，他脫了衣服正要睡，月光從門口照了進來。'],['蘇軾','好月色……可惜，沒有人可以一起看。','su+'],['我','張懷民不是也被貶到黃州，住在承天寺嗎？我們去找他！','me']]);
  await R.visit('moon',moon,{sub:'十月十二日夜',after:[['','回去的路上，月亮一路跟著你們。'],['蘇軾','孩子，城外江邊有一座紅色的山崖，人們說那就是三國的赤壁。','su+'],['蘇軾','改天，我們去那裡看月亮。','su+']]});
};
/* 2026-12-11 老師：「積水和竹柏影」小遊戲——先以為地上是水，點下去才發現是月光；水裡的「水草」原來是竹柏的影子（約 1 分鐘） */
function tapSpot(x,y,label){return new Promise(res=>{R.hint(label);const d=document.createElement('div');d.className='mtap';d.style.left=x+'px';d.style.top=y+'px';R.stage.appendChild(d);
  d.onpointerdown=e=>{e.stopPropagation();e.preventDefault();d.classList.add('hit');R.hint('');R.tone(900,.2,.04);setTimeout(()=>{d.remove();res()},500)};
  if(window.AUTO)setTimeout(()=>d.onpointerdown({stopPropagation(){},preventDefault(){}}),50)})}
async function waterGame(){
  await R.talk([['','月光從門外照進來，整個庭院的地上，亮晶晶的一片。'],['我','咦？地上什麼時候積了這麼多水？','me?']]);
  await tapSpot(560,740,'點一下地上的「水」');
  await R.talk([['我','（蹲下來摸了一下——）','me?'],['我','是乾的！地上根本沒有水！','me'],['蘇軾','哈哈，那不是水，是月光。月亮太亮了，照得滿地像一池清水。','su+']]);
  await R.talk([['我','可是你看，「水」裡還有水草，一條一條的，在晃耶。','me?']]);
  await tapSpot(760,500,'點一下「水」裡的水草');
  await R.talk([['','你順著「水草」抬起頭——'],['我','原來是竹子和柏樹的影子！','me'],['張懷民','風一吹，影子就在月光裡晃，像水草在水裡漂一樣。','懷'],['蘇軾','好。這一句，我知道怎麼寫了。','su+']])}
/* 2026-12-12 老師：承天寺要有「散步」的感覺——自動動畫：蘇軾和張懷民並肩在庭院裡來回走，主角跟在後面，最後停在「積水」旁邊
   三個人都照「路線的方向」換走路圖（不是朝目標點算方向），所以不會一下朝前一下朝後 */
function stroll(su,hm,path,lines){
  const me=R.me,ents=[[su,163,215],[hm,160,210]];const SP=R.FAST?900:62;
  const pos=(e,w,h)=>{e.el.style.transform=`translate(${e.x-w/2}px,${e.y-h}px)`;e.el.style.zIndex=Math.round(e.y)};
  const segs=[];let tot=0;for(let i=1;i<path.length;i++){const L=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);segs.push([path[i-1],path[i],L,tot]);tot+=L}
  const at=s=>{s=Math.max(0,Math.min(tot,s));const g=segs.find(g=>s<=g[3]+g[2])||segs[segs.length-1];const k=(s-g[3])/g[2];return [g[0][0]+(g[1][0]-g[0][0])*k,g[0][1]+(g[1][1]-g[0][1])*k]};
  R.follower=null;let s=0,last=performance.now(),ph=0,dvx=1,dvy=0;
  const walkP=new Promise(res=>{(function f(t){const dt=Math.min(.05,(t-last)/1000);last=t;s+=SP*dt;ph+=dt*9;
    const [lx,ly]=at(s),[ax,ay]=at(s+40),[bx,by]=at(s-40);let vx=ax-bx,vy=ay-by;const vl=Math.hypot(vx,vy)||1;vx/=vl;vy/=vl;
    const k=Math.min(1,dt*3);dvx+=(vx-dvx)*k;dvy+=(vy-dvy)*k;   // 轉彎慢慢轉
    let px=-dvy,py=dvx;if(py<0){px=-px;py=-py}               // 張懷民固定在靠鏡頭那一側，轉身時不會跟蘇軾換位置
    const done=s>=tot;
    [[su,-1],[hm,1]].forEach(([e,sd],i)=>{const tx=lx+px*sd*82,ty=ly+py*sd*48;e.x+=(tx-e.x)*Math.min(1,dt*6);e.y+=(ty-e.y)*Math.min(1,dt*6);
      const wk=e.el.querySelector('.wk');if(wk){if(done){e.dir=Math.abs(dvx)>Math.abs(dvy)?(dvx<0?'l':'r'):(dvy<0?'u':'d');R.wstep(e,wk,0,0,false,0)}else R.wstep(e,wk,dvx,dvy,true,ph+i*1.3)}
      pos(e,...ents[i].slice(1))});
    // 主角跟在兩人後面一點
    const [mx,my]=at(s-170);me.x+=(mx-me.x)*Math.min(1,dt*5);me.y+=(my+18-me.y)*Math.min(1,dt*5);
    if(done){me.fw=null;me.dir=Math.abs(dvx)>Math.abs(dvy)?(dvx<0?'l':'r'):(dvy<0?'u':'d');res();return}
    me.fw=[dvx,dvy];requestAnimationFrame(f)})(last)});
  return Promise.all([walkP,lines?R.talk(lines):0])}
/* 2026-12-12 老師：突圍卡改版（2～7）＋保存
   ・照作文四段排：我的烏臺詩案／我的黃州（＋那碗熱湯）／我的赤壁（轉念公式）／我的成熟微光（先選再寫）
   ・蘇軾給我的一句話：五首挑一句
   ・2026-12-12 老師：寫的字不留在網頁上（不自動存），只能「轉成照片」存下來；按「確定存」才存
     iPad／iPhone：跳出分享選單 →「儲存影像」存到照片；Android、Chromebook：下載到「下載」資料夾（相簿／檔案看得到）；
     電腦：可以選存到桌面（Chrome／Edge 會開存檔視窗，預設桌面），不行就下載
   ・破關後選單有「📝 突圍卡製作」，不滿意可以再做一張 */
const BK_KEY='dongpo_card';
const BK_WK=[['〈答李端叔書〉','輒自喜漸不為人識'],['〈卜算子〉','揀盡寒枝不肯棲，寂寞沙洲冷'],['〈定風波〉','回首向來蕭瑟處，歸去，也無風雨也無晴'],['〈記承天寺夜遊〉','但少閑人如吾兩人者耳'],['〈念奴嬌〉','人生如夢，一尊還酹江月']];
const BK_MAT=['從容','淡漠','厚實'];
try{localStorage.removeItem(BK_KEY)}catch(e){}   // 舊版自動存的文字清掉
const bkSave=()=>{};
R.breakCard=breakCard;
function breakCard(){return new Promise(done=>{
  const D={keep:R.keep||'',quote:-1};
  const esc=t=>String(t==null?'':t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
  const ta=(k,rows,ph)=>`<textarea data-k="${k}" rows="${rows}" placeholder="${ph}">${esc(D[k])}</textarea>`;
  const inp=(k,ph,w)=>`<input data-k="${k}" placeholder="${ph}" value="${esc(D[k])}" style="width:${w}">`;
  const words=(R.words||[]).map(w=>esc(w.ret)).join('<br>');
  const s=document.createElement('div');s.className='scr bkscr';
  s.innerHTML=`<h1>我的突圍卡</h1><p class="bknote">寫好後按「🖼 轉成照片」存起來。<b>寫的字不會留在網頁上</b>，也不會上傳。只寫稱呼，不寫名字。<br>不滿意？破關後在開始畫面按「📝 突圍卡製作」，可以再做一張。</p>
  <div class="card bk">
   <h3>蘇軾給我的一句話 <small>挑一句最打動你的</small></h3>
   <div class="bkq">${BK_WK.map((w,i)=>`<button data-q="${i}" class="${D.quote==i?'on':''}">${w[1]}<small>${w[0]}</small></button>`).join('')}</div>
   <h3>一、我的烏臺詩案 <small>遇到了什麼事</small></h3>${ta('wu',3,'我曾經被誤會、被曲解，或覺得撐不下去的一次經驗……')}
   <h3>二、我的黃州 <small>那時候的心情</small></h3>${ta('huang',3,'那段時間，我覺得……')}
   <p class="bksub">🍲 我的那碗熱湯：那時候，是誰、或是什麼接住了我？</p>${ta('soup',2,'一句話、一個人、一碗湯、一隻貓都算')}
   <h3>三、我的赤壁 <small>怎麼轉念</small></h3>
   <p class="bkf">雖然這件事讓我感到 ${inp('feel','難過、委屈……','9em')}，<br>但它讓我提早發現了 ${inp('ability','分辨真朋友、自己撐住……','13em')} 的能力。</p>
   ${words?`<details><summary>想不出來？看看這一路你對蘇軾說過的話</summary><div class="bkw">${words}</div></details>`:''}
   <h3>四、我的成熟微光 <small>先選一個，再寫</small></h3>
   <div class="bkm">${BK_MAT.map(m=>`<button data-m="${m}" class="${D.mat2===m?'on':''}">${m}</button>`).join('')}${inp('mat2x','或自己寫','6em')}</div>
   <p class="bkf">成熟，是一種 ${inp('mat1','在＿＿的時候，不＿＿','14em')} 的 <b class="bkmv">${esc(D.mat2x||D.mat2||'＿＿')}</b>。</p>
   <details><summary>看看仿寫例句</summary><div class="bkw">成熟是一種不理會背後竊竊私語的微笑。（從容）<br>成熟是一種面對誤解時，不急著大聲辯解的淡漠。（淡漠）<br>成熟是一種考砸了，還能拍拍灰塵繼續訂正的厚實。（厚實）</div></details>
   <h3>我想留給自己的話</h3>${ta('keep',2,'')}
  </div>
  <div class="bkbtns"><button class="bkimg">🖼 轉成照片</button><button class="bkok">完成</button></div>`;
  document.body.appendChild(s);
  const put=()=>{};
  const mv=()=>{s.querySelector('.bkmv').textContent=D.mat2x||D.mat2||'＿＿'};
  s.querySelectorAll('[data-k]').forEach(e=>e.oninput=()=>{D[e.dataset.k]=e.value;if(e.dataset.k==='mat2x')mv();put()});
  s.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{D.quote=+b.dataset.q;s.querySelectorAll('[data-q]').forEach(x=>x.classList.toggle('on',x===b));put()});
  s.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{D.mat2=b.dataset.m;D.mat2x='';s.querySelector('[data-k=mat2x]').value='';s.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===b));mv();put()});
  s.querySelector('.bkimg').onclick=async()=>{const t=JSON.stringify(D)+(BK_WK[D.quote]||'')+'我的突圍卡他的黃州，你的突圍〈蘇軾的千年已讀〉突圍0123456789年月日';try{await Promise.race([Promise.all(['400','700'].map(w=>document.fonts.load(w+' 40px "LXGW WenKai TC"',t))),new Promise(r=>setTimeout(r,3000))])}catch(e){}bkImage(D)};   // 2026-12-13 第三階段：先把霞鶩文楷要用到的字下載好再畫（最多等 3 秒）
  s.querySelector('.bkok').onclick=()=>{if(!s.dataset.saved&&!confirm('還沒有存成照片喔！按「確定」直接離開（寫的字會不見），按「取消」回去存。'))return;s.remove();done()};
  R._bkSaved=()=>{s.dataset.saved=1};
  if(window.AUTO)setTimeout(()=>{s.remove();done()},20)})}
/* 畫成直式宣紙卡片（1080×自動高度），顯示成圖片：iPad 長按 →「加入照片」；電腦按下載 */
function bkImage(D){
  const W=1080,P=90,FT='"LXGW WenKai TC","Kaiti TC","STKaiti","BiauKai","DFKai-SB","標楷體","KaiTi","Noto Serif TC",serif';
  const c=document.createElement('canvas'),x=c.getContext('2d');
  const wrap=(t,size,maxW)=>{x.font=`${size}px ${FT}`;const out=[];String(t||'').split('\n').forEach(par=>{let line='';for(const ch of par){if(x.measureText(line+ch).width>maxW){out.push(line);line=ch}else line+=ch}out.push(line)});return out};
  const blocks=[];const q=BK_WK[D.quote];
  if(q)blocks.push(['quote',q]);
  const mat=D.mat2x||D.mat2||'＿＿';
  blocks.push(['h','一、我的烏臺詩案'],['t',D.wu||'（還沒寫）'],['h','二、我的黃州'],['t',D.huang||'（還沒寫）'],['s','我的那碗熱湯：'+(D.soup||'＿＿')],
    ['h','三、我的赤壁'],['t',`雖然這件事讓我感到「${D.feel||'＿＿'}」，但它讓我提早發現了「${D.ability||'＿＿'}」的能力。`],
    ['h','四、我的成熟微光'],['t',`成熟，是一種${D.mat1||'＿＿'}的${mat}。`]);
  if(D.keep)blocks.push(['h','留給自己的話'],['t',D.keep]);
  // 先量高度
  const lay=[];let y=250;
  for(const [k,v] of blocks){if(k==='quote'){const L=wrap(v[1],50,W-2*P-40);lay.push([k,L,y,v[0]]);y+=L.length*72+80}
    else if(k==='h'){y+=24;lay.push([k,v,y]);y+=62}else{const sz=k==='s'?32:36,L=wrap(v,sz,W-2*P);lay.push([k,L,y,sz]);y+=L.length*sz*1.55+10}}
  const H=Math.max(1350,y+190);c.width=W;c.height=H;
  // 宣紙底
  x.fillStyle='#f2e8d2';x.fillRect(0,0,W,H);
  for(let i=0;i<2600;i++){x.fillStyle=`rgba(${120+Math.random()*60|0},${100+Math.random()*40|0},60,${Math.random()*.05})`;x.fillRect(Math.random()*W,Math.random()*H,1+Math.random()*3,1+Math.random()*3)}
  x.strokeStyle='rgba(140,40,26,.55)';x.lineWidth=3;x.strokeRect(40,40,W-80,H-80);x.lineWidth=1;x.strokeRect(52,52,W-104,H-104);
  x.textBaseline='top';x.fillStyle='#2b2116';x.font=`bold 64px ${FT}`;x.textAlign='center';x.fillText('我的突圍卡',W/2,100);
  x.font=`30px ${FT}`;x.fillStyle='#7a5a3a';x.fillText('他的黃州，你的突圍',W/2,180);x.textAlign='left';
  for(const [k,L,yy,sz] of lay){
    if(k==='quote'){x.fillStyle='rgba(140,40,26,.08)';x.fillRect(P-10,yy-20,W-2*P+20,L.length*72+50);x.fillStyle='#8a2a1a';x.font=`50px ${FT}`;L.forEach((l,i)=>x.fillText(l,P+20,yy+i*72));x.font=`28px ${FT}`;x.fillStyle='#7a5a3a';x.textAlign='right';x.fillText('—— 蘇軾'+sz,W-P,yy+L.length*72);x.textAlign='left'}
    else if(k==='h'){x.fillStyle='#8a2a1a';x.font=`bold 40px ${FT}`;x.fillText(L,P,yy)}
    else{x.fillStyle='#2b2116';x.font=`${sz}px ${FT}`;L.forEach((l,i)=>x.fillText(l,P+(k==='s'?20:0),yy+i*sz*1.55))}}
  // 落款＋印章
  x.font=`28px ${FT}`;x.fillStyle='#7a5a3a';x.textAlign='right';x.fillText('〈蘇軾的千年已讀〉',W-P-110,H-150);
  x.fillStyle='#b23a26';x.fillRect(W-P-90,H-190,80,80);x.fillStyle='#f2e8d2';x.font=`bold 30px ${FT}`;x.textAlign='center';x.fillText('突',W-P-66,H-180);x.fillText('圍',W-P-34,H-146);x.textAlign='left';
  const url=c.toDataURL('image/jpeg',.9);
  const ua=navigator.userAgent,IOS=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),CROS=/CrOS/.test(ua),AND=/Android/.test(ua);
  const how=IOS?'按「確定存」後會跳出選單，請點<b>「儲存影像」</b>，就存到「照片」了。':AND?'按「確定存」，照片會存到手機的「下載」，相簿裡看得到。':CROS?'按「確定存」，照片會存到 Chromebook 的「下載」資料夾（在「檔案」或「圖庫」裡看得到）。':'按「確定存」，會跳出存檔視窗，選<b>「桌面」</b>再按儲存（沒有跳出視窗的話，會存到「下載」資料夾）。';
  const o=R.overlay(`<div class="bkpic"><p>這是你的突圍卡。滿意的話按「✅ 確定存」。</p><img src="${url}" alt="我的突圍卡"><p class="bkhow">${how}</p><div><button class="bkyes">✅ 確定存</button> <button class="bkno">✏️ 回去修改</button></div><p class="bkmsg"></p></div>`,'bkov');
  const msg=o.querySelector('.bkmsg');
  o.querySelector('.bkno').onclick=()=>o.remove();
  o.querySelector('.bkyes').onclick=async()=>{const blob=await (await fetch(url)).blob(),dt=new Date(),z=n=>String(n).padStart(2,'0'),name=`tuwei-card-${dt.getFullYear()}${z(dt.getMonth()+1)}${z(dt.getDate())}-${z(dt.getHours())}${z(dt.getMinutes())}${z(dt.getSeconds())}.jpg`;   // 英數檔名：有些電腦中文檔名會變成 download；加時間，存好幾張不會蓋掉
    let ok=false;
    try{
      if(IOS){const f=new File([blob],name,{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});ok=true}}
      else if(!CROS&&!AND&&window.showSaveFilePicker){const h=await window.showSaveFilePicker({suggestedName:name,startIn:'desktop',types:[{description:'照片',accept:{'image/jpeg':['.jpg']}}]});const w=await h.createWritable();await w.write(blob);await w.close();ok=true}
    }catch(e){if(e&&e.name==='AbortError'){msg.textContent='沒有存。想存的話再按一次「確定存」。';return}}
    if(!ok){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},5000);ok=true}
    R._bkSaved&&R._bkSaved();
    msg.innerHTML='✓ 存好了！'+(IOS?'<br>如果「照片」裡找不到，可以<b>長按上面的圖片 →「加入照片」</b>。':'')+'<br>不滿意可以按「回去修改」再存一張。'};}
/* 2026-12-12 隱藏結局（老師的 Gemini 影片 img/egg_end.mp4）：書桌上的宣紙被風吹起又落下，金色光點飄過，紙上慢慢浮出蘇軾的字 */
R.eggEnding=()=>eggEnding();
function eggEnding(){return new Promise(done=>{if(R.musicDuck)R.musicDuck(.6);
  const o=R.overlay(`<div class="eebox"><video src="img/egg_end.mp4" poster="img/egg_end.jpg" muted playsinline preload="auto"></video><div class="eetxt"><div class="eecol"><span>孩</span><span>子</span><span class="pu">，</span></div><div class="eecol"><span>謝</span><span>謝</span><span>你</span><span>把</span><span>黃</span><span>州</span></div><div class="eecol"><span>走</span><span>得</span><span>這</span><span>麼</span><span>仔</span><span>細</span><span class="pu">。</span></div><div class="eecol eesig"><span>子</span><span>瞻</span></div></div></div><div class="gcap eecap">書桌上，好像多了什麼……</div><div class="gskip eego" style="display:none">點一下畫面繼續</div>`,'gcine eggend');
  const v=o.querySelector('video'),t=o.querySelector('.eetxt'),go=o.querySelector('.eego');let ready=false,fin=false;
  const show=()=>{t.classList.add('on');o.querySelector('.eecap').textContent='';setTimeout(()=>{ready=true;go.style.display=''},R.FAST?20:3500)};
  const p=v.play();if(p&&p.catch)p.catch(()=>{});
  setTimeout(show,R.FAST?30:4300);
  o.onclick=async()=>{if(!ready||fin)return;fin=true;o.style.transition='opacity .8s';o.style.opacity=0;await R.wait(R.FAST?10:800);o.remove();if(R.musicDuck)R.musicDuck(1);
    R.chime&&R.chime();
    await R.card(`<div class="card" style="text-align:center"><p style="font-size:22px;color:#ffe3a3;letter-spacing:3px">✦ 隱藏結局 ✦</p><h1>🏮 東坡知音</h1><p>長江的魚、東坡肉、〈寒食帖〉——<br>黃州藏起來的三個秘密，你都找到了。</p><p>能把一個人的日子看得這麼仔細的，<br>就是他的知音。</p></div>`,'繼續');done()};
  if(window.AUTO)setTimeout(()=>{ready=true;o.onclick()},R.FAST?80:6000)})}
async function moon(){
  const su=R.stage2('huang_moon',[[560,420],[1300,370],[1400,470],[1420,540],[1330,680],[1180,880],[100,880],[60,620],[480,570]],[700,840],[600,780],{night:1,block:[[1350,560,60]],extra:'<video id="moonv" src="img/moon_sway.mp4" poster="img/moon_sway.jpg" muted loop playsinline preload="auto" style="position:absolute;left:0;top:0;width:1600px;height:900px;object-fit:cover"></video><div class="mwater" id="mwater"></div>'});   // 2026-12-11 老師：竹柏影一開始不動，出現「積水」時才晃（img/moon_sway.mp4）
  await R.fade(0,900);
  const hm=R.ent(1180,460,R.wsheet('img/huai_walk.webp',160,210),{w:160,h:210,shadow:false});
  await R.talk([['','承天寺的庭院，靜悄悄的。'],['蘇軾','這麼晚了，懷民應該睡了吧……','su+']]);
  if(R.eggs.hanshi)await R.talk([['蘇軾','……去年寒食，雨下了兩個月。我寫下「死灰吹不起」。那時候，我以為自己再也好不起來了。','su'],['蘇軾','可是你看，今晚的月亮，這麼好。','su+']]);   // 彩蛋：找到〈寒食帖〉才有
  await R.talk([['我','你看，庭院那邊站著一個人！','me']]);
  // 走到張懷民身邊，按「跟張懷民說話」（2026-12-10 老師：原本沒有說話按鈕）
  await new Promise(res=>{let gone=0;R.beam(hm);R.hint('走到張懷民身邊，按右下角「跟張懷民說話」');
    R.spot({x:hm.x,y:hm.y+10,r:190,label:'跟張懷民說話',auto:!!window.AUTO,when:()=>!gone,fn:async()=>{gone=1;R.beam(null);R.hint('');R.hold=true;res()}});
    R.hold=false;R.lock=false;if(window.AUTO)setTimeout(()=>{R.me.x=hm.x-140;R.me.y=hm.y+60},300)});
  R.hold=false;R.lock=true;R.stop();R.face('r');
  await R.walkTo(hm,hm.x-40,hm.y+40,700);
  await R.talk([['張懷民','子瞻？這麼晚了……我也還沒睡。','懷'],['蘇軾','月色這麼好，睡了可惜。走，我們在庭院裡走走。','su+'],['','兩個人相視一笑，並肩慢慢走。']]);
  await stroll(su,hm,[[hm.x-20,hm.y+10],[820,560],[520,640],[330,760]],[['','月光下，兩個人並肩，慢慢地走。'],['張懷民','子瞻，你來黃州幾年了？','懷'],['蘇軾','第四年了。剛來的時候，一個人住在定惠院，夜裡常常睡不著。','su']]);
  await stroll(su,hm,[[330,760],[640,700],[960,720],[1040,760]],[['張懷民','我也是。被貶到這裡，連個說話的人都沒有。','懷'],['蘇軾','今晚不急，慢慢走。','su+']]);
  await stroll(su,hm,[[1040,760],[820,790],[640,790]],[['','走過來，又走過去。誰也沒說要回去睡。']]);
  R.follower=su;
  document.getElementById('mwater').classList.add('on');
  {const v=document.getElementById('moonv');if(v){const p=v.play();if(p&&p.catch)p.catch(()=>{})}}
  await waterGame();
  const M=R.paper('〈記承天寺夜遊〉','節錄');
  await M.write('庭下如積水空明，');await M.note('月光照在地上，像一池清水');
  await M.write('水中藻荇交橫，蓋竹柏影也。');await M.note('藻荇：水草。原來是竹子和柏樹的影子');
  await M.write('何夜無月？何處無竹柏？');await M.note('哪個晚上沒有月亮？哪裡沒有竹柏？');
  await M.write('但少閑人如吾兩人者耳。');await M.note('閑人：清閒的人；也是兩個被貶的人');
  await M.say('蘇軾','孤單的人，找到另一個孤單的人，就不那麼孤單了。','su+');
  await M.end('繼續');
  R.toast('得到詩稿：〈記承天寺夜遊〉');
  await R.flashback(4,[{m:'【那天之後】那個被冤枉的同學，下課也總是一個人。',f:'【那天之後】轉學生下課，總是一個人坐在樓梯間。'},'我一直以為，最孤單的人是我。原來，他也是。']);
  await R.talk([['我','（張懷民睡不著，蘇軾就去找他。）','me?'],['我',{m:'（回去以後，我也可以去找那個同學。）',f:'（回去以後，我也可以去樓梯間找他。）'}[R.gender],'me']]);
  R.word('moon','在承天寺那晚，你跟我說：「我們去找他！」','孤單的時候，可以去找另一個人。');
  await R.card(`<div class="card"><p><span class="lab">課外</span> 〈記承天寺夜遊〉寫於元豐六年十月十二日夜。張懷民也被貶到黃州，寄住在承天寺。</p></div>`,'繼續');
  await R.gain('moon');
}

/* ---------- 赤壁：念奴嬌（全劇高潮）→ 點破自己 → 一尊還酹江月 → 醒來 ---------- */
/* 杯中的倒影（2026-12-11 老師第 23 項）：
   先看到整只青瓷酒盞（一看就知道是酒杯，酒面上只有月亮）→ 鏡頭推進、轉成從正上方看，酒面佔滿畫面 →
   臉浮上來：鬱悶 → 學生說過的話一句一句浮上來時變成迷惘 → 最後月光變亮、變成釋然。每換一次表情，酒面起一圈漣漪。點一下可跳過。 */
function mirror(W){return new Promise(done=>{
  const g=R.gender==='f'?'girl':'boy';const F=[`img/${g}_face.jpg`,`img/${g}_face_lost.jpg`,`img/${g}_face_calm.jpg`];
  const o=R.overlay(`<div class="mir2"><div class="mbg"></div><div class="cupimg"></div>
   <div class="top"><div class="liq"><div class="moon"></div>${F.map((f,i)=>`<div class="me f${i}" style="background-image:url(${f})"></div>`).join('')}<div class="rip"></div><div class="gl"></div></div><div class="hi"></div></div>
   <div class="echo"></div><button class="mskip">跳過 ›</button></div>`,'dark mirov');
  const m=o.querySelector('.mir2'),liq=o.querySelector('.liq'),ec=o.querySelector('.echo');let fin=false;
  const end=()=>{if(fin)return;fin=true;o.style.transition='opacity 1.2s';o.style.opacity=0;setTimeout(()=>{o.remove();done()},R.FAST?10:1200)};
  // 2026-12-11 老師：點畫面會不小心跳過、看不到臉 → 只有右上角「跳過」按鈕能跳過
  o.onpointerdown=e=>e.stopPropagation();o.onclick=e=>e.stopPropagation();
  const sk=o.querySelector('.mskip');sk.onpointerdown=e=>e.stopPropagation();sk.onclick=e=>{e.stopPropagation();end()};
  const face=i=>{liq.querySelectorAll('.me').forEach((e,j)=>e.classList.toggle('on',j===i));
    const r=document.createElement('div');r.className='ring';liq.appendChild(r);setTimeout(()=>r.remove(),2600);R.tone(392+i*130,.9,.025)};
  const line=t=>{ec.querySelectorAll('p').forEach(p=>p.classList.add('old'));const p=document.createElement('p');p.textContent='「'+t+'」';ec.appendChild(p);
    setTimeout(()=>{[...ec.querySelectorAll('p.old')].slice(0,-1).forEach(x=>x.remove())},1500)};
  const w=ms=>R.wait(R.FAST?10:ms);
  (async()=>{await w(1500);if(fin)return;
    m.classList.add('zoom');await w(1500);if(fin)return;          // 鏡頭推進杯口
    face(0);await w(2600);                                        // 鬱悶
    for(let i=0;i<W.length;i++){if(fin)return;if(i===0)face(1);   // 話浮上來 → 迷惘
      line(W[i].self);await w(2300)}
    if(!W.length){face(1);await w(2600)}
    if(fin)return;await w(600);m.classList.add('clear');face(2); // 月光變亮 → 釋然
    await w(3600);end()})();
  if(window.AUTO)setTimeout(end,40)})}
R._mirror=mirror;

R.poemExtra['〈念奴嬌〉']={label:'🌊 再看一次驚濤裂岸',fn:()=>R.clip('img/chibi_wave.mp4',[],8)};
window.CH_CHIBI=async function(){R.calm=true;R.FACES['su+']='img/su_chibi_face.jpg';/* 赤壁：舉杯開闊的蘇軾 */
  if(!document.getElementById('hmap')){R.skipTo('chibi');await R.title('黃州','');R.mapScene([R.P.moon.x,R.P.moon.y+40]);await R.fade(0,1000);
    await R.talk([['蘇軾','孩子，城外江邊有一座紅色的山崖，人們說那就是三國的赤壁。','su+']])}
  await R.talk([['','又過了一段日子。一個秋天的夜晚。'],['蘇軾','走，今晚去赤壁看月亮。','su+']]);
  if(R.eggs.pork)await R.talk([['蘇軾','可惜只帶了酒，沒有肉。下回來我家，我燉一鍋肉給你吃。','su+'],['我','慢著火，少著水？','me'],['蘇軾','哈哈！你連這個也知道！','su+']]);   // 彩蛋：找到東坡肉才有
  await R.visit('chibi',chibi,{sub:'江上明月',noReturn:true});
};
async function chibi(){
  // 可以走的地方只有崖頂的平台（2026-12-10 照圖重畫；原本的起點畫在崖壁上，看起來像站在江面）
  const su=R.stage2('huang_chibi',[[60,560],[180,470],[300,400],[470,365],[640,355],[700,380],[760,415],[935,430],[930,470],[860,520],[790,575],[700,590],[585,590],[560,640],[520,720],[400,760],[250,780],[100,800],[40,760]],[470,700],[610,560],{night:1,block:[[390,520,85]],dir:'u',
    // 2026-12-11 老師用 Gemini 生的赤壁浪影片（構圖和 huang_chibi.jpg 一樣），當背景循環播；頭尾已交疊淡入，接起來不跳
    extra:'<video class="bgv" src="img/chibi_wave.mp4" poster="img/huang_chibi.jpg" muted loop autoplay playsinline preload="auto" style="position:absolute;left:0;top:0;width:1600px;height:900px;object-fit:cover"></video>'});
  {const v=R.stage.querySelector('video.bgv');if(v){const p=v.play();if(p&&p.catch)p.catch(()=>{})}}
  R.ambient('water');await R.fade(0,900);
  // 先閒聊：這裡是赤壁 → 周瑜在這裡大破曹軍 → 才接後面的問答（2026-12-10 老師）
  await R.talk([['','長江在腳下奔流，浪打在石崖上，捲起一堆一堆白色的浪花。'],
    ['我','這裡就是……赤壁？三國那個赤壁？','me'],
    ['蘇軾','人們是這麼說的。「人道是」——聽人家說，這裡就是當年周郎打仗的赤壁。','su+'],
    ['蘇軾','真正的戰場在哪裡，其實誰也說不準。可是站在這裡，看著這片江水，我願意相信。','su+'],
    ['我','周郎……是周瑜嗎？','me'],
    ['蘇軾','是啊。那一年，曹操帶著號稱八十萬的大軍南下，戰船一艘接著一艘，塞滿了江面。','su+'],
    ['蘇軾','周瑜那時才三十出頭。羽扇綸巾，談笑之間，一把火，就把曹軍的戰船燒得乾乾淨淨。','su+'],
    ['我','三十出頭……好厲害。','me'],
    ['','他沒有再說話，一個人走到崖邊，看著江水。']]);
  R.follower=null;await R.walkTo(su,850,470,1500);
  await R.reach(740,500,'走到崖邊，站在他旁邊',140);R.face('r');
  const k=await R.choose('我','','me?',['「如果周瑜看到現在的你，會怎麼想？」','「你在想什麼？」']);
  await R.talk([['我',['如果周瑜看到現在的你，會怎麼想？','你在想什麼？'][k],'me?'],['蘇軾','周瑜三十出頭，就名滿天下。我呢？四十多歲，頭髮白了，在這裡種田。','su'],['蘇軾','他大概會笑我吧。','su']]);
  const k2=await R.choose('我','','me',['「頭髮白了，可是你還站在這裡啊。」','「周瑜打贏了一場仗。你，寫出了好多首詩。」']);
  await R.talk([['我',['頭髮白了，可是你還站在這裡啊。從太湖的船上，一路走到這裡。','周瑜打贏了一場仗。你，寫出了好多首詩。'][k2],'me'],['','他愣了一下，然後笑了。'],['蘇軾','……是啊。','su+']]);
  R.word('chibi',['在赤壁，你跟我說：「頭髮白了，可是你還站在這裡啊。」','在赤壁，你跟我說：「周瑜打贏了一場仗，你寫出了好多首詩。」'][k2],['我還站在這裡。','我也有我自己的路。'][k2]);
  // 2026-12-11 老師：照課本版本（亂石崩雲，驚濤裂岸；強虜灰飛煙滅；人道是：）
  const N=R.paper('〈念奴嬌〉','赤壁懷古');
  await N.write('大江東去，浪淘盡、千古風流人物。');await N.note('浪淘盡：被浪潮沖刷殆盡');
  await N.write('故壘西邊，人道是：三國周郎赤壁。');await N.note('人道是：聽人家說是');
  await N.write('亂石崩雲，驚濤裂岸，捲起千堆雪。');await R.clip('img/chibi_wave.mp4',[],6);await N.note('千堆雪：比喻白色的浪花');   // 2026-12-11 第 20 項①：寫到驚濤裂岸，播浪的過場（不加字幕）
  await N.write('江山如畫，一時多少豪傑。');await N.note('江山美得像畫，當年出了多少英雄');
  await N.write('遙想公瑾當年，小喬初嫁了，雄姿英發，');await N.note('公瑾：周瑜　雄姿英發：姿態雄偉、意氣風發');
  await N.write('羽扇綸巾，談笑間、強虜灰飛煙滅。');await N.note('強虜：強大的敵人，指曹操的大軍');
  await N.blank('故國神遊，多情應笑我，早生','髮。',['華','黑','短'],0,{1:'黑？四十多歲了……頭髮早就不黑了。',2:'不是長短。周瑜那麼年輕，我卻已經……'},'「華」，花白。周瑜年紀輕輕就成功了，我卻已經頭髮花白。','〈念奴嬌・赤壁懷古〉','想到周瑜，再看看自己的頭髮……');
  await N.note('華髮：花白的頭髮。他在自嘲');
  await N.say('我','（他在笑自己……可是，能笑自己，好像就沒那麼痛了。）','me');
  await N.write('人生如夢，');await N.note('功名、得失，回頭看都像一場夢');
  await N.blank('一尊還','江月。',['酹','飲','望'],0,{1:'自己喝？不，這杯酒，我想敬出去。',2:'只是看著嗎？我想把這杯酒……給它。'},'「酹」，把酒灑進江裡，敬江水、敬明月，也敬千古的英雄。','〈念奴嬌・赤壁懷古〉','既然人生如夢……這杯酒，我要拿來做什麼？');
  await N.note('酹：把酒灑在地上或水裡祭拜');
  await N.end('繼續');
  R.toast('得到詩稿：〈念奴嬌・赤壁懷古〉');
  await R.card(`<h2>課文第十三段</h2><div class="poemcard">蘇東坡成熟了，與古往今來許多大家一樣，<br>成熟於一場災難之後，<br>成熟於滅寂後的再生，<br>成熟於窮鄉僻壤，<br>成熟於幾乎沒有人在他身邊的時刻。</div>`,'繼續');
  // 回答開頭的問題：他到底經歷了什麼蛻變？
  await R.talk([['我','（在太湖的船上，我一直想知道：那個在船上絕望得快撐不下去的人，怎麼會變成課本裡那個什麼都看得開的蘇東坡？）','me?'],
    ['我','（原來，他不是天生就看得開。被冤枉、被關、被丟到黃州……他是一站一站，自己走出來的。）','me']]);
  const I=R.ITEM;
  await R.card(`<h2>你把這一路帶著的東西，攤在石桌上</h2><div class="card" style="font-size:26px;line-height:2;text-align:left">
   ${I.ding[0]} ${I.ding[1]}：朋友不回信，他還是寫了回信。<b>說出真正的自己。</b><br>
   ${I.farm[0]} ${I.farm[1]}：滿地碎瓦，他從腳邊一小塊開始清。<b>先做一點點就好。</b><br>
   ${I.rain[0]} ${I.rain[1]}：風雨還在，他選擇慢慢走。<b>怕，也可以往前。</b><br>
   ${I.moon[0]} ${I.moon[1]}：睡不著的夜，他去找另一個睡不著的人。<b>孤單的時候，去找另一個人。</b></div>`,'繼續');
  // 點破自己（2026-12-11 老師：太直白 → 蘇軾只把話還回來、只問一句「現在呢？」；倒影讓學生自己看見，不加旁白）
  await R.talk([['','江風吹過來。崖上，只剩你們兩個人。'],['蘇軾','孩子，這幾年，你一直陪著我。','su+'],['蘇軾','你說過的話，我都記得。','su+']]);
  const W=R.words.length?R.words:[{k:'x',ret:'你一直陪著我。',self:'我不是一個人。'}];
  for(const w of W)await R.talk([['蘇軾',w.ret,'su+']]);
  await R.talk([['蘇軾',R.flags.quiet===1?'那天在牢裡，我問你是不是也很難過。你低著頭，什麼都沒說。':'那天在牢裡，我問你怎麼了。你說：「我沒事。」','su+'],['蘇軾','……現在呢？','su+'],['我','（……）','me?']]);
  await R.talk([['','他倒了一杯酒，遞給你。']]);
  R.music('mirror');await mirror(W);
  // 彩蛋：找到的東坡小祕密，各多一句蘇軾的話可以帶走
  const X=[...W.map(w=>w.self),...R.eggKeep()];
  const pick=await R.quiz('這些話裡，<b>哪一句，你想帶走？</b>（沒有標準答案）',X.map(t=>'「'+t+'」'),-1,'','',false);
  R.keep=X[pick>=0?pick:0];
  await R.talk([['','他也倒了一杯，高高舉起來。'],['蘇軾','謝謝你。那天在湖上，拉住了我。','su+'],['蘇軾','回去吧。……那邊，也有人在等你。','su+'],['蘇軾','人生如夢，一尊還酹江月。','su+'],['','酒灑進江裡。月光碎成一片銀色，一圈一圈，越晃越大……']]);
  await R.gain('chibi');
  R.panel('');await ripHome();R.ambient(null);R.follower=null;
}

/* 2026-12-11 老師：從宋朝回來的轉場——酒滴進江裡，水波一圈一圈散開，赤壁慢慢變淡，透出深夜的房間（不經過黑畫面） */
async function ripHome(){const st=R.stage,cx=800,cy=560;
  const room=document.createElement('img');room.id='ripRoom';room.src='img/room_night.jpg';room.alt='';st.appendChild(room);
  if(window.AUTO||R.FAST){room.style.opacity=1;return}
  const drop=document.createElement('div');drop.className='ripdrop';drop.style.left=cx+'px';drop.style.top=cy+'px';st.appendChild(drop);
  await R.wait(650);drop.remove();R.tone(1200,.25,.05);setTimeout(()=>R.tone(800,.5,.04),120);
  document.body.classList.add('rip2');
  for(let i=0;i<7;i++)setTimeout(()=>{const r=document.createElement('div');r.className='ripring';r.style.left=cx+'px';r.style.top=cy+'px';st.appendChild(r);setTimeout(()=>r.remove(),3200)},i*380);
  setTimeout(()=>room.classList.add('on'),900);
  await R.wait(4300);document.body.classList.remove('rip2')}

R._ripHome=ripHome;
/* ---------- 突圍檢定＋尾聲 ---------- */
window.CH_END=async function(){R.calm=true;R.FACES['su+']='img/su_face.jpg';R.music('home');
  // 2026-12-11：醒來後換成現代的房間（深夜 room_night.jpg → 隔天清晨 room_day.mp4 循環，窗上雨珠、雲在飄），不再露出赤壁
  // 2026-12-11 老師：比例怪 → 房間放進遊戲畫面（1600×900，跟其他場景同比例），不再鋪滿整個視窗
  let rb=document.getElementById('roombg');if(!rb){rb=document.createElement('div');rb.id='roombg';R.stage.appendChild(rb)}
  rb.innerHTML='<video id="rday" src="img/room_day.mp4" poster="img/room_day.jpg" muted loop playsinline preload="auto"></video><div id="rdawn"></div><img id="rnight" src="img/room_night.jpg" alt="">';document.body.classList.add('roomend');R.panel('');R.hint('');
  document.getElementById('ripRoom')?.remove();   // 轉場留下的房間圖，換成真正的房間
  const FR=R.FR,g=R.gender;
  // 尾聲：醒來
  const s=document.createElement('div');s.className='scr';document.body.appendChild(s);document.getElementById('fade').style.opacity=0;
  s.innerHTML=`<p style="font-size:24px;line-height:2">……<br>你睜開眼睛。<br>是自己的房間。天花板。手機的光。</p>`;await R.wait(2600);
  s.innerHTML=`<div class="phone"><div style="font-size:40px;text-align:center;font-weight:300">23:47</div><div class="post" style="margin-top:10px">搜尋「子瞻」<div class="meta">找不到這個用戶</div></div></div><p>好像只過了一瞬間。是夢嗎？</p>`;await R.wait(3200);
  s.innerHTML=`<div class="card"><p>可是，書桌上的筆記本攤開著。<br>最後一頁，是你自己的字${R.eggKeep&&R.eggKeep().includes(R.keep)?'，抄著他的一句話':''}：</p><div class="poemcard">${R.keep||'怕，也可以慢慢往前走。'}</div></div>`;await R.wait(3600);s.remove();
  // 突圍檢定
  await R.card(`<h1>突圍檢定</h1><p>在回到明天之前，看看你讀懂了多少。<br>6 題，答錯會告訴你為什麼。</p>`,'開始');
  // 2026-12-11 老師：課文 4 題（隨機）＋跨篇對比 2 題（隨機）
  const pick=[...QB.slice().sort(()=>Math.random()-.5).slice(0,4),...QX.slice().sort(()=>Math.random()-.5).slice(0,2)];
  for(const q of pick)await R.quiz(q[0],q[1].map(x=>x),q[2],q[3],q[4]);
  // 好朋友正在輸入
  const p=document.createElement('div');p.className='scr';document.body.appendChild(p);
  p.innerHTML=`<div class="phone"><div style="font-weight:bold;margin-bottom:8px">${FR[g]}</div><div class="bub" style="background:#efefef;display:inline-block">（三天前）${g==='m'?'你也覺得我是抓耙仔嗎？':'你也覺得我在罵大家嗎？'}</div><div class="meta">已讀</div><div id="typing" style="margin-top:14px;color:#888;font-size:15px;opacity:0;transition:.4s">${FR[g]} 正在輸入……</div></div><p id="tp"></p>`;
  await R.wait(1500);const ty=document.getElementById('typing');ty.style.opacity=1;await R.wait(2600);ty.style.opacity=0;await R.wait(1200);
  document.getElementById('tp').innerHTML='「正在輸入」……又消失了。';await R.wait(2200);p.remove();
  await R.talk([['我','（打了又刪掉。）','me'],['我','（不是不在乎。是害怕。）','me'],['我','（就像那些不敢回信給蘇軾的朋友。他們都不是壞人。）','me']]);
  const k=await R.choose('我','（這一次，換我先開口。）','me',['「沒關係，我知道你不是故意的。」','「明天，可以一起吃午餐嗎？」','「我沒事了。你想說的時候，再跟我說。」']);
  await R.talk([['','你按下了傳送。'],['我','（傳出去了。不管她回不回，我都沒有後悔。）'.replace('她',g==='m'?'他':'她'),'me']]);
  // 隔天：房間換成清晨（雨停了、薄雲、書包不見了）
  // 2026-12-11 老師：慢慢從黑夜變成白天（黑夜看到光明）
  {const v=document.getElementById('rday');if(v){v.play&&v.play().catch(()=>{})}
   await R.talk([['','你放下手機，看著窗外。']]);
   rb.classList.add('dawn');R.music('dawn');R.chime&&R.chime();
   const cap=document.createElement('div');cap.className='dawncap';cap.textContent='天，慢慢亮了。';rb.appendChild(cap);
   await R.wait(R.FAST?50:9000);cap.remove();document.body.classList.add('roomday')}
  await R.card(`<p style="font-size:24px;line-height:2">隔天。</p><div class="card"><p>${g==='m'?'你主動走到那個被冤枉的同學旁邊坐下。他愣了一下，小聲說：「那天……謝謝你。」':'你走到樓梯間，在轉學生旁邊坐下，遞給他一包餅乾。他愣了一下，小聲說：「謝謝。」'}</p>
   <p>${FR[g]}傳來一句：「對不起，我那時候不敢。」</p>
   <p>${g==='m'?'還是有人在背後叫你「抓耙仔」。':'那個小團體，還是沒有理你。'}有些人回來了，有些人沒有。</p>
   <p>可是你發現，那些聲音，已經不太能影響你了。你知道自己做的事是對的。</p></div>`,'繼續');
  await R.card(`<div class="poemcard">回首向來蕭瑟處，歸去，也無風雨也無晴。</div>`,'看看這一路');
  if(['fish','pork','hanshi'].every(k=>R.eggs&&R.eggs[k]))await eggEnding();   // 隱藏結局：三個彩蛋都找到
  // 結果頁：詩稿冊＋錯題
  const W=R.wrong;
  await R.card(`<h1>這一路，你做到了</h1>
   <div class="card"><p><b>你陪他寫下的詩稿</b></p><p>〈答李端叔書〉：閉塞、害怕<br>〈卜算子〉：孤獨、驚恐<br>〈定風波〉：轉念<br>〈記承天寺夜遊〉：有伴<br>〈念奴嬌・赤壁懷古〉：超越</p><p>連起來，就是他一步一步走出來的路。</p></div>
   <div class="wronglist">${W.length?`<h2>再看一次（${W.length} 題）</h2>`+W.map(w=>`<div class="w">${w.q}<br>你選：${w.mine}<br><b>正確：${w.right}</b><br>${w.why||''}${w.src?`<br><small>出處：${w.src}</small>`:''}</div>`).join(''):'<h2>全部答對！</h2><p>這一路的詩，你都讀懂了。</p>'}</div>`,'我的突圍卡（接作文）');
  await breakCard();   // 突圍卡（接作文），2026-12-12 改版
};
})();
