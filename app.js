/* 模擬考檢討系統：學生頁（index.html）與老師檢查頁（review.html）共用。
   考卷資料放在 exams/<id>.json，用班級代碼加密；exams/index.json 只有考試名稱。 */
const $ = id => document.getElementById(id);
const CODE_KEY = "exam-review-code";
const ls = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};
const params = new URLSearchParams(location.search);

/* ---------- 解密 ---------- */
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function decrypt(env, code){
  const km = await crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey({name:"PBKDF2", salt:b64(env.salt), iterations:env.iter, hash:"SHA-256"},
    km, {name:"AES-GCM", length:256}, false, ["decrypt"]);
  const pt = await crypto.subtle.decrypt({name:"AES-GCM", iv:b64(env.iv)}, key, b64(env.data));
  return JSON.parse(new TextDecoder().decode(pt));
}
async function getJSON(url){
  // 加上時間，避免 GitHub Pages 的暫存（最多 10 分鐘）讓老師按完開放後還看到舊狀態
  const r = await fetch(url + (url.includes("?") ? "&" : "?") + "t=" + Date.now(), {cache:"no-store"});
  if(!r.ok) throw new Error(url + " " + r.status);
  return r.json();
}

/* 班級代碼畫面；通過後呼叫 onOK(index, code) */
async function gate(onOK){
  let index;
  try{ index = await getJSON("exams/index.json"); }
  catch(e){ $("gate").hidden = false; $("gerr").textContent = "讀不到考試資料，請確認網路後重新整理。"; return; }
  const tryCode = async code => {
    try{ await decrypt(index.check, code); return true; }catch(e){ return false; }
  };
  const saved = ls.get(CODE_KEY, "");
  if(saved && await tryCode(saved)) return onOK(index, saved);
  $("gate").hidden = false;
  $("gform").onsubmit = async e => {
    e.preventDefault();
    const code = $("gcode").value.trim();
    if(!code) return;
    $("gerr").textContent = "檢查中…";
    if(await tryCode(code)){ ls.set(CODE_KEY, code); $("gate").hidden = true; $("gerr").textContent = ""; onOK(index, code); }
    else $("gerr").textContent = "代碼不對，請再確認一次（問老師）。";
  };
  $("gcode").focus();
}

/* ---------- 題目渲染 ---------- */
// {key:文字} → 可標螢光筆的片段；文字裡可以放 <span class="blank">□□</span> 這類標籤
const mark = s => (s || "").replace(/\{(\w+):((?:<[^>]*>|[^}])*)\}/g, (m, k, t) => `<span class="m" data-k="${k}">${t}</span>`);
// 照老師批改閱讀題的習慣：句號、驚嘆號後面畫斜線，冒號圈起來（只用在題目和文章，不用在選項）
const annotate = h => h.replace(/([。！])/g, '$1<span class="sl" aria-hidden="true"></span>')
                       .replace(/：/g, '<span class="cl">:</span>');  // 用半形冒號，圓圈才不會被全形字撐寬
const paras = s => (s || "").split(/\n+/).map(p => `<p>${annotate(mark(p))}</p>`).join("");

function paperHTML(exam, n){
  const q = exam.questions[n], g = q.group ? exam.groups[q.group] : null;
  let h = "";
  if(g){
    if(g.title) h += `<div class="gtitle">${g.title}</div>`;
    if(g.passage) h += `<div class="passage">${paras(g.passage)}</div>`;
    if(g.img) h += `<div class="figure"><img src="${g.img}" alt="題組附圖"></div>`;
    if(g.gloss) h += `<div class="gloss">📖 ${g.gloss}</div>`;
  }
  if(q.passage){
    h += `<div><span class="qno">${n}.</span></div><div class="passage">${paras(q.passage)}</div>`;
  }
  if(q.img) h += `<div class="figure"><img src="${q.img}" alt="第 ${n} 題附圖"></div>`;
  if(q.gloss) h += `<div class="gloss">📖 ${q.gloss}</div>`;
  h += `<div>${q.passage ? "" : `<span class="qno">${n}.</span>`}${annotate(mark(q.stem))}</div><ol class="opts">`;
  for(const L of ["A","B","C","D"]) if(q.opts && q.opts[L] !== undefined)
    h += `<li class="opt" data-o="${L}"><span class="L">(${L})</span>${mark(q.opts[L])}</li>`;
  return h + "</ol>";
}

// 題本詳解：每一行一段，【語譯】【測驗內容】這類標題加粗
function detailHTML(t){
  return t.split("\n").map(l => {
    l = l.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
    return `<p>${l.replace(/^【([^】]+)】/, "<b>【$1】</b>")}</p>`;
  }).join("");
}
function videoEmbed(url){
  if(!url) return null;
  let m = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  if(m) return `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0&playsinline=1`;
  m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if(m) return `https://drive.google.com/file/d/${m[1]}/preview`;
  return null;
}
// 講解步驟開頭的選項代號，例如「選項 A：」「選項 C、D：」「圖 B：」，念完要停頓一下
const OPTION_LABEL = /^((?:選項|圖)\s*[A-D](?:\s*[、，]\s*[A-D])*)\s*[：:]\s*/;
const hasSteps = q => !!(q && q.steps && q.steps.length);
const isReady = q => hasSteps(q) || !!(q && q.video);

/* ---------- 學生頁 ---------- */
function studentApp(){
  let exam = null, cur = null, idx = -1, playing = false, token = 0, rate = 1, examCode = "";
  const stKey = () => "exam-review-st-" + exam.id;

  gate((index, code) => {
    const list = index.exams.filter(e => !e.hidden || params.get("all") === "1");
    const want = params.get("exam");
    if(want && index.exams.some(e => e.id === want)) return openExam(want, code, params.get("q"));
    $("list").hidden = false;
    $("exams").innerHTML = "";
    if(!list.length) $("exams").innerHTML = `<div class="box">還沒有可以檢討的考試。</div>`;
    for(const e of list){
      const b = document.createElement("button");
      b.className = "exam";
      b.innerHTML = `<div><b>${e.title}</b><span>${e.subject || ""}　${e.date || ""}　有講解 ${e.ready}／${e.total} 題</span></div><span class="go">進入 →</span>`;
      b.onclick = () => openExam(e.id, code);
      $("exams").append(b);
    }
  });

  async function openExam(id, code, q){
    $("list").hidden = true;
    try{ exam = await decrypt(await getJSON(`exams/${id}.json`), code); exam.id = id; examCode = code; resetAudio(); }
    catch(e){ $("list").hidden = false; $("exams").insertAdjacentHTML("afterbegin", `<div class="box err">這份考試打不開，請重新整理再試一次。</div>`); return; }
    document.title = exam.title + "　檢討";
    $("etitle").textContent = exam.title + "　檢討";
    const ready = Object.values(exam.questions).filter(isReady).length;
    $("esub").textContent = `${exam.subject || ""}．共 ${exam.total} 題．有講解 ${ready} 題`;
    $("toList").hidden = !!params.get("exam") && !document.referrer;
    drawAnswers();
    drawGrid();
    $("home").hidden = false;
    if(q && isReady(exam.questions[q])) openQ(q);
  }
  $("toList").onclick = () => { stop(); $("home").hidden = true; $("list").hidden = false; };

  // 對答案：列出每一題的正確答案（每份考試都自動有）
  function drawAnswers(){
    const box = $("ansList"); box.innerHTML = "";
    const sections = exam.sections && exam.sections.length ? exam.sections : [{name:"", from:1, to:exam.total}];
    for(const s of sections){
      if(s.name){ const h = document.createElement("div"); h.className = "sec"; h.textContent = s.name; box.append(h); }
      const grid = document.createElement("div"); grid.className = "agrid";
      for(let n = s.from; n <= s.to; n++){
        const q = exam.questions[n], c = document.createElement("div");
        c.className = "acell";
        c.innerHTML = `<span>${n}</span><b>${q && q.answer ? q.answer : "—"}</b>`;
        grid.append(c);
      }
      box.append(grid);
    }
    $("ans").hidden = !Object.values(exam.questions).some(q => q.answer);
  }

  function drawGrid(){
    const st = ls.get(stKey(), {});
    const g = $("grids"); g.innerHTML = "";
    const sections = exam.sections && exam.sections.length ? exam.sections : [{name:"", from:1, to:exam.total}];
    for(const s of sections){
      if(s.name){ const h = document.createElement("div"); h.className = "sec"; h.textContent = s.name; g.append(h); }
      const grid = document.createElement("div"); grid.className = "grid";
      for(let n = s.from; n <= s.to; n++){
        const btn = document.createElement("button"), q = exam.questions[n];
        btn.className = "num"; btn.textContent = n;
        if(isReady(q)){
          btn.classList.add("ready");
          if(st[n] === "ok") btn.classList.add("st-ok");
          if(st[n] === "no") btn.classList.add("st-no");
          const sm = document.createElement("small");
          sm.textContent = st[n] === "ok" ? "懂了" : st[n] === "no" ? "不懂" : q.video ? "有影片" : "有講解";
          btn.append(sm);
          btn.onclick = () => openQ(String(n));
        } else { btn.disabled = true; btn.title = "這題還沒有講解"; }
        grid.append(btn);
      }
      g.append(grid);
    }
  }

  function openQ(n){
    cur = String(n); idx = -1; stop();
    const q = exam.questions[cur];
    $("tag").textContent = `第 ${cur} 題` + (q.type ? `．${q.type}` : "");
    const v = videoEmbed(q.video);
    $("vbox").hidden = !v;
    $("vbox").innerHTML = v ? `<div class="video"><iframe src="${v}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="老師講解影片"></iframe></div>
      <p class="vnote">這題有老師錄的影片。${hasSteps(q) ? "下面也可以聽語音講解。" : ""}</p>` : "";
    $("paper").innerHTML = paperHTML(exam, cur);
    $("dots").innerHTML = "";
    (q.steps || []).forEach((_, i) => {
      const d = document.createElement("button");
      d.className = "dot"; d.setAttribute("aria-label", `第 ${i+1} 步`); d.onclick = () => go(i, true);
      $("dots").append(d);
    });
    // 文字詳解：所有步驟一次列出來，點一步就從那一步開始講
    // 有題本詳解（detail）就顯示詳解原文；沒有才列出講解步驟
    $("expl").hidden = !hasSteps(q) && !q.detail;
    $("dtxt").hidden = !q.detail; $("explList").hidden = !!q.detail;
    $("dtxt").innerHTML = q.detail ? detailHTML(q.detail) : "";
    $("explHint").textContent = q.detail ? "（題本詳解）" : "（可以邊聽邊看，點任一步就從那裡講）";
    $("explList").innerHTML = "";
    (q.steps || []).forEach((s, i) => {
      const li = document.createElement("li"), b = document.createElement("button");
      b.innerHTML = s.cap; b.onclick = () => go(i, true);
      li.append(b); $("explList").append(li);
    });
    $("ansv").textContent = q.answer || "";
    $("endnote").textContent = "記錄只存在這台平板上。";
    $("ctlWrap").hidden = $("again").hidden = !hasSteps(q);
    $("home").hidden = true; $("view").hidden = false; scrollTo(0, 0);
    apply();
  }
  function closeQ(){ stop(); $("vbox").innerHTML = ""; $("view").hidden = true; $("home").hidden = false; drawGrid(); scrollTo(0, 0); }

  function apply(){
    const q = exam.questions[cur], paper = $("paper"), steps = q.steps || [];
    paper.querySelectorAll(".m").forEach(e => {
      e.classList.remove("hl", "rv");
      if(e.dataset.was !== undefined){ e.textContent = e.dataset.was; delete e.dataset.was; }
    });
    paper.querySelectorAll(".opt").forEach(e => e.classList.remove("out", "ok"));
    for(let i = 0; i <= idx; i++){
      const s = steps[i];
      for(const [k, v] of Object.entries(s.rv || {})){
        const e = paper.querySelector(`[data-k="${k}"]`);
        if(e){ e.dataset.was = e.textContent; e.textContent = v; e.classList.add("rv"); }
      }
      (s.x || []).forEach(L => paper.querySelector(`[data-o="${L}"]`)?.classList.add("out"));
      (s.ok || []).forEach(L => paper.querySelector(`[data-o="${L}"]`)?.classList.add("ok"));
    }
    let target = null;
    if(idx >= 0){
      const s = steps[idx];
      (s.hl || []).forEach(k => paper.querySelectorAll(`[data-k="${k}"]`).forEach(e => { e.classList.add("hl"); target = target || e; }));
      const L = (s.ok || s.x || [])[0];
      if(!target && L) target = paper.querySelector(`[data-o="${L}"]`);
    }
    if(target){
      // 播放區在下方時，題目只看得到它上面那一塊；在右邊（寬螢幕）時整個高度都看得到
      const pr = document.querySelector(".player").getBoundingClientRect();
      const r = target.getBoundingClientRect(), bottom = pr.top > innerHeight / 3 ? pr.top : innerHeight;
      if(r.top < 60 || r.bottom > bottom - 10) scrollBy({top: r.top - bottom / 2 + r.height / 2, behavior: "smooth"});
    }
    $("cap").innerHTML = !steps.length
      ? `<span class="who">答案</span>這題請看上面老師的影片。`
      : idx < 0
        ? `<span class="who">準備好了嗎？</span>按「播放講解」開始，也可以按下面的小格子跳到任何一步。`
        : `<span class="who">第 ${idx+1} 步／共 ${steps.length} 步</span>${steps[idx].cap}`;
    [...$("dots").children].forEach((d, i) => { d.classList.toggle("on", i === idx); d.classList.toggle("past", i < idx); });
    [...$("explList").children].forEach((li, i) => li.classList.toggle("on", i === idx));
    $("prev").disabled = idx <= 0;
    $("next").disabled = idx >= steps.length - 1;
    $("play").textContent = playing ? "❚❚ 暫停" : (idx < 0 ? "▶ 播放講解" : "▶ 繼續");
    $("end").hidden = !(steps.length ? idx === steps.length - 1 : true);
    $("voiceSel").hidden = !(exam.audio && steps.some(s => s.au));  // 這一題有老師錄音才顯示聲音切換
  }

  /* 語音：用平板內建的中文語音 */
  const synth = window.speechSynthesis;
  let voice = null;
  const pickVoice = () => {
    const vs = synth.getVoices();
    voice = vs.find(v => /zh[-_]TW/i.test(v.lang)) || vs.find(v => /zh[-_](HK|Hant)/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)) || null;
  };
  if(synth){ pickVoice(); synth.onvoiceschanged = pickVoice; }

  /* 老師聲音：exams/<id>/<檔名>.bin，前 12 bytes 是 iv，其餘是加密的 m4a */
  const audioEl = new Audio();
  audioEl.preload = "auto";
  let audioKey = null, clips = new Map();
  const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";
  function resetAudio(){ audioKey = null; clips.forEach(p => p.then(u => URL.revokeObjectURL(u)).catch(() => {})); clips = new Map(); }
  // iPad 只允許「按下按鈕當下」開始播放，所以點擊時先用無聲檔解鎖播放器
  function unlockAudio(){ if(!audioEl.src){ audioEl.src = SILENT; audioEl.play().catch(() => {}); } }
  async function getAudioKey(){
    if(!audioKey){
      const km = await crypto.subtle.importKey("raw", new TextEncoder().encode(examCode), "PBKDF2", false, ["deriveKey"]);
      audioKey = crypto.subtle.deriveKey({name:"PBKDF2", salt:b64(exam.audio.salt), iterations:exam.audio.iter, hash:"SHA-256"},
        km, {name:"AES-GCM", length:256}, false, ["decrypt"]);
    }
    return audioKey;
  }
  function clipURL(name){
    if(!clips.has(name)){
      const p = (async () => {
        // 網路一時不穩（例如 503）時等一下再試一次，不要馬上改成電腦語音
        let r = await fetch(`exams/${exam.id}/${name}`).catch(() => null);
        if(!r || !r.ok){ await new Promise(ok => setTimeout(ok, 800)); r = await fetch(`exams/${exam.id}/${name}`); }
        if(!r.ok) throw new Error(name);
        const buf = new Uint8Array(await r.arrayBuffer());
        const pt = await crypto.subtle.decrypt({name:"AES-GCM", iv:buf.slice(0, 12)}, await getAudioKey(), buf.slice(12));
        return URL.createObjectURL(new Blob([pt], {type:"audio/mp4"}));
      })();
      p.catch(() => clips.delete(name));
      clips.set(name, p);
    }
    return clips.get(name);
  }
  const useTeacher = () => !!exam.audio && ls.get("exam-review-voice", "teacher") === "teacher";

  function speakStep(){
    const my = ++token, steps = exam.questions[cur].steps, s = steps[idx], text = s.say || s.cap;
    const after = () => {
      if(my !== token) return;
      if(playing && idx < steps.length - 1)
        setTimeout(() => { if(my === token && playing){ idx++; apply(); speakStep(); } }, 450);
      else { playing = false; apply(); }
    };
    if(s.au && useTeacher()){
      const next = steps[idx + 1];
      clipURL(s.au).then(url => {
        if(my !== token) return;
        audioEl.src = url;
        audioEl.playbackRate = rate;
        audioEl.onended = after;
        audioEl.play().catch(() => { if(my === token) speakTTS(text, after); });
        if(next && next.au) clipURL(next.au).catch(() => {});  // 先準備下一步
      }).catch(() => { if(my === token) speakTTS(text, after); });
      return;
    }
    speakTTS(text, after);
  }
  function speakTTS(text, after){
    if(!synth){ setTimeout(after, Math.max(2500, text.length * 230 / rate)); return; } // 沒有語音時照字幕長度自動換步
    synth.cancel();
    const my = token;
    const say = (t, done) => {
      const u = new SpeechSynthesisUtterance(t);
      u.lang = "zh-TW"; if(voice) u.voice = voice; u.rate = rate;
      u.onend = done;
      u.onerror = e => { if(e.error !== "interrupted" && e.error !== "canceled") done(); };
      synth.speak(u);
    };
    // 老師的習慣：先念「選項 A」，停一下，再講解析
    const m = text.match(OPTION_LABEL);
    if(m) say(m[1], () => setTimeout(() => { if(my === token) say(text.slice(m[0].length), after); }, 600));
    else say(text, after);
  }
  function stop(){ playing = false; token++; if(synth) synth.cancel(); audioEl.pause(); }
  function go(i, speak){
    stop(); idx = i; apply();
    if(speak){ unlockAudio(); playing = true; apply(); speakStep(); }
  }

  // 播放區在下方時，題目底下留出和播放區一樣高的空白，最後幾行才不會被蓋住
  if(window.ResizeObserver) new ResizeObserver(() => {
    document.querySelector(".spacer").style.height = document.querySelector(".player").offsetHeight + 16 + "px";
  }).observe(document.querySelector(".player"));

  // 文字詳解打開或收起，記在這台平板上，下一題維持一樣
  $("expl").open = ls.get("exam-review-expl", false);
  $("expl").ontoggle = () => ls.set("exam-review-expl", $("expl").open);

  $("back").onclick = closeQ;
  $("play").onclick = () => { if(playing){ stop(); apply(); } else go(idx < 0 ? 0 : idx, true); };
  $("prev").onclick = () => go(Math.max(0, idx - 1), true);
  $("next").onclick = () => go(Math.min(exam.questions[cur].steps.length - 1, idx + 1), true);
  $("again").onclick = () => { scrollTo({top:0, behavior:"smooth"}); go(0, true); };
  const mark2 = (v, msg) => { const st = ls.get(stKey(), {}); st[cur] = v; ls.set(stKey(), st); $("endnote").textContent = msg; };
  $("iok").onclick = () => mark2("ok", "已記下「懂了」。按「回題號」看下一題。");
  $("ino").onclick = () => mark2("no", "已記下「還是不懂」，記得找老師問，也可以再聽一次。");
  document.querySelectorAll(".speed button[data-r]").forEach(b => b.onclick = () => {
    rate = +b.dataset.r;
    document.querySelectorAll(".speed button[data-r]").forEach(x => x.setAttribute("aria-pressed", x === b));
    if(playing) go(idx, true);
  });
  const drawVoice = () => document.querySelectorAll("#voiceSel button").forEach(x =>
    x.setAttribute("aria-pressed", x.dataset.v === ls.get("exam-review-voice", "teacher")));
  document.querySelectorAll("#voiceSel button").forEach(b => b.onclick = () => {
    ls.set("exam-review-voice", b.dataset.v); drawVoice();
    if(playing) go(idx, true);
  });
  drawVoice();
}

/* ---------- 老師檢查頁：一次列出所有題目和講解稿 ---------- */
function reviewApp(){
  gate(async (index, code) => {
    const want = params.get("exam");
    if(!want){
      $("list").hidden = false;
      for(const e of index.exams){
        const b = document.createElement("button");
        b.className = "exam";
        b.innerHTML = `<div><b>${e.title}</b><span>${e.date || ""}　有講解 ${e.ready}／${e.total} 題${e.hidden ? "　（學生看不到）" : ""}</span></div><span class="go">檢查 →</span>`;
        b.onclick = () => { location.search = "?exam=" + encodeURIComponent(e.id); };
        $("exams").append(b);
      }
      return;
    }
    const exam = await decrypt(await getJSON(`exams/${want}.json`), code);
    document.title = exam.title + "　講解稿";
    $("etitle").textContent = exam.title + "　講解稿檢查";
    const out = $("all");
    for(let n = 1; n <= exam.total; n++){
      const q = exam.questions[n], sec = document.createElement("section");
      sec.className = "rq"; sec.id = "q" + n;
      if(!q){ sec.innerHTML = `<div class="rhead"><b>第 ${n} 題</b><span class="miss">還沒有資料</span></div>`; out.append(sec); continue; }
      let h = `<div class="rhead"><b>第 ${n} 題</b>${q.type ? `<span class="tag">${q.type}</span>` : ""}<span class="tag">答案 ${q.answer || "？"}</span>`;
      if(q.video) h += `<span class="tag">有影片</span>`;
      if(isReady(q)) h += `<a class="tag" href="index.html?exam=${encodeURIComponent(want)}&q=${n}" target="_blank">在學生畫面試聽 →</a>`;
      h += `</div><div class="paper">${paperHTML(exam, n)}</div>`;
      if(q.detail) h += `<div class="dtxt"><b>📄 文字詳解</b>${detailHTML(q.detail)}</div>`;
      if(hasSteps(q)){
        h += `<ol class="steps">` + q.steps.map(s => `<li>${s.au ? "🎙 " : ""}${s.cap}${s.say && s.say !== s.cap ? `<span class="say">念法：${s.say}</span>` : ""}</li>`).join("") + `</ol>`;
      } else if(!q.video) h += `<p class="miss">這題還沒有講解。</p>`;
      sec.innerHTML = h;
      out.append(sec);
    }
    $("rv").hidden = false;
  });
}

/* ---------- 老師管理頁：所有考試的狀態＋按鈕 ----------
   exams/admin.json 用老師密碼加密（source/teacher_code.txt），內容由 build.py 產生。
   開放／藏起來／刪除：用老師自己的 GitHub 鑰匙（只存在這台平板的瀏覽器裡）直接啟動私人倉庫的
   「更新學生網站」流程（deploy.yml 的 op、exam），不經過 Claude。
   上傳新考卷：還是打開預先填好的 Google 表單，由 Claude 處理（見 CLAUDE.md）。 */
function teacherApp(){
  const KEY = "exam-review-teacher";
  const GH = "exam-review-gh-key";
  const site = new URL("./", location.href).href;
  const start = async () => {
    let env;
    try{ env = await getJSON("exams/admin.json"); }
    catch(e){ $("gate").hidden = false; $("gerr").textContent = "讀不到管理資料，請確認網路後重新整理。"; return; }
    const open = async code => { try{ return await decrypt(env, code); }catch(e){ return null; } };
    const saved = ls.get(KEY, "");
    const data = saved && await open(saved);
    if(data) return draw(data);
    $("gate").hidden = false;
    $("gform").onsubmit = async e => {
      e.preventDefault();
      const code = $("gcode").value.trim();
      if(!code) return;
      $("gerr").textContent = "檢查中…";
      const d = await open(code);
      if(d){ ls.set(KEY, code); $("gate").hidden = true; draw(d); }
      else $("gerr").textContent = "密碼不對，請再確認一次。";
    };
    $("gcode").focus();
  };

  function draw(data){
    $("admin").hidden = false;
    $("siteUrl").href = site; $("siteUrl").textContent = site;
    $("ccode").textContent = data.classCode;
    $("updated").textContent = data.updated ? `最近一次自動處理：${data.updated}` : "";
    const form = data.form;
    // 預先填好「要做什麼」和「哪一份考試」，老師只要按提交
    const formURL = (action, exam) => {
      const u = new URL(form.url);
      u.searchParams.set("usp", "pp_url");
      u.searchParams.set(form.entries.action, form.actions[action]);
      if(exam) u.searchParams.set(form.entries.exam, exam);
      return u.href;
    };
    const go = (action, exam, ask) => {
      if(!form){ alert("Google 表單還沒設定好，請先在 Claude 對話裡處理。"); return; }
      if(ask && !confirm(ask)) return;
      window.open(formURL(action, exam), "_blank");
    };
    $("upload").onclick = () => go("upload");

    // 設定 GitHub 鑰匙（Fine-grained token，只給 exam-review-source 的 Actions 讀寫權限）
    const setKey = () => {
      const k = prompt("請貼上 GitHub 鑰匙（github_pat_ 開頭）。\n只會存在這台裝置的瀏覽器裡，不會上傳到網站。\n要清除鑰匙，留空白按確定。", "");
      if(k === null) return false;
      const t = k.trim();
      if(!t){ ls.set(GH, ""); drawKey(); return false; }
      if(!/^(github_pat_|ghp_)[A-Za-z0-9_]{20,}$/.test(t)){ alert("看起來不是 GitHub 鑰匙，應該是 github_pat_ 開頭的一長串。"); return false; }
      ls.set(GH, t); drawKey(); return true;
    };
    const drawKey = () => {
      const has = !!ls.get(GH, "");
      $("ghkey").textContent = has ? "🔑 GitHub 鑰匙：已設定（按這裡更換）" : "🔑 設定 GitHub 鑰匙（設定後按鈕可直接開放）";
      $("ghkey").className = "btn " + (has ? "" : "main");
    };
    $("ghkey").onclick = setKey;
    drawKey();

    // 直接啟動「更新學生網站」流程，帶入要做的事和考試代號
    const NAMES = {show: "開放給學生", hide: "藏起來", delete: "刪除"};
    const act = async (op, exam, title, ask, b) => {
      if(ask && !confirm(ask)) return;
      if(!ls.get(GH, "") && !setKey()) return;
      if(!data.repo){ alert("管理資料還是舊版，請重新整理這一頁。"); return; }
      const old = b.textContent; b.disabled = true; b.textContent = "送出中…";
      try{
        const r = await fetch(`https://api.github.com/repos/${data.repo}/actions/workflows/${data.workflow}/dispatches`, {
          method: "POST",
          headers: {"Accept": "application/vnd.github+json", "Authorization": "Bearer " + ls.get(GH, ""), "X-GitHub-Api-Version": "2022-11-28"},
          body: JSON.stringify({ref: "main", inputs: {op, exam}})
        });
        if(r.status === 204){
          b.textContent = "✔ 已送出";
          alert(`已送出：「${title}」${NAMES[op]}。\n大約 2～5 分鐘後學生網站會更新，這頁重新整理就會看到新狀態。`);
          return;
        }
        b.disabled = false; b.textContent = old;
        if(r.status === 401) alert("GitHub 鑰匙無效或過期了，請按「🔑 GitHub 鑰匙」重新設定。");
        else if(r.status === 403 || r.status === 404) alert("這把 GitHub 鑰匙沒有權限。請確認產生鑰匙時，有選 exam-review-source 倉庫，而且 Actions 是 Read and write。");
        else alert(`送出失敗（代碼 ${r.status}），請稍後再試，或直接在 Claude 對話裡說。`);
      }catch(err){
        b.disabled = false; b.textContent = old;
        alert("連不上 GitHub，請確認網路後再試。");
      }
    };

    const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
    const btn = (label, cls, fn) => { const b = document.createElement("button"); b.className = "btn " + (cls || ""); b.textContent = label; b.onclick = fn; return b; };
    const card = (title, badge, badgeCls, note) => {
      const c = document.createElement("section");
      c.className = "acard";
      c.innerHTML = `<div class="atop"><b>${esc(title)}</b><span class="badge ${badgeCls}">${badge}</span></div>${note ? `<p class="note">${esc(note)}</p>` : ""}<div class="abtns"></div>`;
      $("cards").append(c);
      return c.querySelector(".abtns");
    };
    $("cards").innerHTML = "";
    // 還在處理（或處理失敗）的上傳
    for(const j of data.jobs || []){
      const fail = j.state === "失敗";
      card(j.title || "新考卷", fail ? "需要處理" : "Claude 製作中", fail ? "bad" : "busy", j.note || (fail ? "" : "已收到檔案，做好會出現在下面。"));
    }
    for(const e of data.exams){
      const box = card(e.title, e.hidden ? "待您檢查（學生看不到）" : "學生看得到", e.hidden ? "wait" : "live",
        `${e.date || ""}　有講解 ${e.ready}／${e.total} 題`);
      box.append(btn("👀 檢查講解", "", () => window.open(`review.html?exam=${encodeURIComponent(e.id)}`, "_blank")));
      box.append(btn("▶ 學生畫面", "", () => window.open(`index.html?exam=${encodeURIComponent(e.id)}`, "_blank")));
      if(e.hidden) box.append(btn("✅ 開放給學生", "ok", ev => act("show", e.id, e.title, "", ev.target)));
      else {
        box.append(btn("🔗 複製學生網址", "", async ev => {
          const t = `${site}?exam=${encodeURIComponent(e.id)}　班級代碼 ${data.classCode}`;
          try{ await navigator.clipboard.writeText(t); ev.target.textContent = "已複製"; }catch(err){ prompt("請複製這段文字：", t); }
        }));
        box.append(btn("🙈 先藏起來", "", ev => act("hide", e.id, e.title, "", ev.target)));
      }
      box.append(btn("🗑 刪除", "no", ev => act("delete", e.id, e.title, `確定要刪除「${e.title}」嗎？\n學生網站上會完全消失，講解稿和老師聲音也會一起刪掉。`, ev.target)));
    }
    if(!data.exams.length && !(data.jobs || []).length)
      $("cards").innerHTML = `<p class="note">還沒有考試。按右上角「上傳新考卷」開始。</p>`;
  }
  start();
}
