/* 方言入门 — mobile-first multi-dialect web app (上海话 / 成都话). All progress stays in localStorage. */
(function () {
  "use strict";
  const L = window.SH_LOGIC;
  const app = document.getElementById("app");
  const toastEl = document.getElementById("toast");
  const modalEl = document.getElementById("modal");

  const SH_LESSON_AUDIO = {
    "低": "audio/lessons/di1.mp3",
    "底": "audio/lessons/ti5.mp3",
    "地": "audio/lessons/di6.mp3",
    "跌": "audio/lessons/tiq7.mp3",
    "碟": "audio/lessons/diq8.mp3",
    "百": "audio/lessons/paq7.mp3",
    "拔": "audio/lessons/baq8.mp3",
    "我": "audio/lessons/ngu6.mp3",
    "谢谢": "audio/lessons/zhia.mp3",
    "再会": "audio/lessons/tsewe.mp3",
    "侬好": "audio/lessons/nonhau.mp3",
    "客气": "audio/lessons/khaqchi.mp3",
    "饭": "audio/lessons/ve6.mp3"
  };

  const DIALECTS = {
    sh: Object.assign({}, window.SH_DATA, {
      dialect_id: "sh",
      name: "上海话",
      badge: "沪",
      welcome_greeting: "侬好！开始学上海话",
      welcome_note: "上海话采用吴语学堂拼音，声调数字：1 阴平 · 5 阴去 · 6 阳去 · 7 阴入 · 8 阳入。学习记录只保存在本机。",
      tone_tag: "标注：单字调",
      ask_prompt: "用上海话怎么说？",
      tone_help_lesson: "l2",
      pinyin_help_lesson: "l1",
      lesson_audio: SH_LESSON_AUDIO,
    }),
    cd: Object.assign({}, window.CD_DATA, {
      dialect_id: "cd",
      name: "成都话",
      badge: "川",
      welcome_note: "成都话采用维基词典四川话拼音，声调数字：1 阴平(55) · 2 阳平(21) · 3 上声(53) · 4 去声(213)。学习记录只保存在本机。",
    }),
  };
  const DIALECT_LIST = [DIALECTS.sh, DIALECTS.cd];

  // ---------- storage ----------
  function load() {
    try { return L.normalizeRootState(JSON.parse(localStorage.getItem(L.STORAGE_KEY) || "null")); }
    catch (e) { return L.defaultRootState(); }
  }
  function save() {
    try { localStorage.setItem(L.STORAGE_KEY, JSON.stringify(rootState)); } catch (e) { /* storage unavailable */ }
  }
  let rootState = load();
  let dialectId = rootState.activeDialect;
  let D, PHRASES, byId, LESSONS, THEMES, LESSON_AUDIO, state;

  function syncDialect() {
    D = DIALECTS[dialectId] || DIALECTS.sh;
    PHRASES = D.phrases;
    byId = Object.fromEntries(PHRASES.map((p) => [p.id, p]));
    LESSONS = D.lessons;
    THEMES = D.themes;
    LESSON_AUDIO = D.lesson_audio || {};
    state = rootState.dialects[dialectId];
  }
  syncDialect();
  const today = () => L.dayKey(new Date());

  // ---------- navigation ----------
  // view: { name, ...params }
  let view = rootState.onboarded ? { name: "home" } : { name: "welcome" };
  let stack = [];
  const ui = { search: "", filter: "all", openThemes: { [THEMES[0].id]: true }, drill: null, quiz: null, session: null, summary: null, lessonReturn: null };

  function go(next, opts) {
    if (!(opts && opts.replace)) stack.push(view);
    view = next;
    render();
    window.scrollTo(0, 0);
  }
  function back(fallback) {
    view = stack.pop() || fallback || { name: "home" };
    render();
    window.scrollTo(0, 0);
  }
  function tab(name) {
    stack = [];
    view = { name };
    render();
    window.scrollTo(0, 0);
  }

  // ---------- helpers ----------
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isLearned = (id) => !!state.learned[id];
  const learnedCount = () => PHRASES.filter((p) => isLearned(p.id)).length;
  function themePhrases(tid) { return PHRASES.filter((p) => p.theme_id === tid); }
  function nextUnlearned() { return PHRASES.find((p) => !isLearned(p.id)) || null; }
  function lessonStatus(id) {
    const l = state.lessons[id];
    if (l && l.completed) return "done";
    if (l && l.started) return "doing";
    return "todo";
  }
  const STATUS_TEXT = { done: "已完成", doing: "进行中", todo: "未开始" };

  let toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 1800);
  }
  function dialectSwitcher() {
    return '<div class="seg dialect-bar" role="radiogroup" aria-label="选择方言">' +
      DIALECT_LIST.map((d) => '<button type="button" role="radio" aria-checked="' + (dialectId === d.dialect_id) + '" class="' + (dialectId === d.dialect_id ? "active" : "") + '" data-dialect="' + d.dialect_id + '">' + esc(d.name) + "</button>").join("") +
      "</div>";
  }
  let player = null;
  function playClip(src, slow) {
    if (!src) { toast("这段音频暂时无法播放"); return; }
    if (player) { try { player.pause(); } catch (e) { /* ignore */ } player = null; }
    const a = new Audio(src);
    a.preload = "auto";
    a.preservesPitch = true;
    a.webkitPreservesPitch = true;
    a.mozPreservesPitch = true;
    a.playbackRate = slow ? 0.7 : 1;
    player = a;
    window.SH_LAST_AUDIO = { src: src, slow: !!slow, rate: a.playbackRate };
    const started = a.play();
    if (started && started.catch) started.catch(function () { toast("无法播放音频"); });
  }
  function audioBtn(kind, src) {
    const label = kind === "slow" ? "慢速播放" : "播放发音";
    return '<button type="button" class="audio-btn" data-action="audio" data-src="' + esc(src) + '" data-speed="' + kind + '"><span>🔈 ' + label + '</span><span class="lbl">AI 合成语音</span></button>';
  }
  function audioMini(src, label) {
    return '<button type="button" class="audio-mini" data-action="audio" data-src="' + esc(src) + '" data-speed="normal" aria-label="' + esc(label || "播放发音") + '，AI 合成语音">🔈<br>播放</button>';
  }
  function confirmDialog(text, okLabel, onOk) {
    modalEl.innerHTML = '<div class="dialog" role="dialog" aria-modal="true"><h3>' + esc(text) + '</h3><div class="actions">' +
      '<button type="button" class="btn" data-modal="cancel">取消</button>' +
      '<button type="button" class="btn danger" data-modal="ok">' + esc(okLabel) + "</button></div></div>";
    modalEl.hidden = false;
    modalEl.querySelector('[data-modal="cancel"]').onclick = () => { modalEl.hidden = true; };
    modalEl.querySelector('[data-modal="ok"]').onclick = () => { modalEl.hidden = true; onOk(); };
  }

  function tabs(active) {
    const due = L.dueCards(state, today()).length;
    const items = [["home", "📖", "学习"], ["phrases", "💬", "日常用语"], ["review", "🔁", "复习"], ["me", "👤", "我的"]];
    return '<nav class="tabs" aria-label="主导航"><div class="inner">' + items.map(([n, ico, label]) =>
      '<button type="button" class="tab' + (active === n ? " active" : "") + '" data-tab="' + n + '"' + (active === n ? ' aria-current="page"' : "") + '>' +
      '<span class="ico" aria-hidden="true">' + ico + "</span><span>" + label + "</span>" +
      (n === "review" && due > 0 ? '<span class="badge" aria-label="待复习 ' + due + ' 张">' + due + "</span>" : "") +
      "</button>").join("") + "</div></nav>";
  }
  function topbar(title, backLabel) {
    return '<div class="topbar"><button type="button" class="back" data-action="back">' + esc(backLabel || "‹ 返回") + '</button><div class="title">' + esc(title) + '</div><div class="spacer"></div></div>';
  }
  function bottom(inner, col) {
    return '<div class="bottom-actions' + (col ? " col" : "") + '"><div class="inner">' + inner + "</div></div>";
  }
  function pinyinClass() { return state.settings.showPinyin ? "" : " hide-pinyin"; }

  // ---------- screens ----------
  function welcome() {
    const g = state.settings.dailyGoal;
    return '<main class="screen"><div class="welcome">' +
      '<div class="hero"><div class="logo" aria-hidden="true">' + esc(D.badge) + '</div><h1>' + esc(D.welcome_greeting) + '</h1>' +
      '<p class="muted">方言入门 · 适合会说普通话的学习者</p><p class="muted">每天10分钟，从发音学到日常对话</p></div>' +
      '<div class="card"><h3>选择方言</h3>' + dialectSwitcher() + "</div>" +
      '<div class="card"><h3>每日新学</h3><div class="seg" role="radiogroup" aria-label="每日新学">' +
      [3, 5, 10].map((n) => '<button type="button" role="radio" aria-checked="' + (g === n) + '" class="' + (g === n ? "active" : "") + '" data-goal="' + n + '">' + n + "句</button>").join("") +
      "</div></div>" +
      '<div class="card small muted">' + esc(D.welcome_note) + "</div>" +
      '<div class="spacer-flex"></div>' +
      '<button type="button" class="btn primary" data-action="start">开始学习</button>' +
      '<div class="footer">Judy Builds Apps</div></div></main>';
  }

  function home() {
    const t = today();
    const st = L.stats(state, t);
    const goal = state.settings.dailyGoal;
    const doneLessons = LESSONS.filter((l) => lessonStatus(l.id) === "done").length;
    const next = nextUnlearned();
    const learned = learnedCount();
    return '<main class="screen has-tabs' + pinyinClass() + '">' +
      '<div class="row"><div class="grow"><h1>方言入门</h1><div class="small muted">' + esc(D.name) + '</div></div><span class="pill">今日新学 ' + Math.min(st.newToday, goal) + "/" + goal + (st.newToday > goal ? "+" : "") + "</span></div>" +
      dialectSwitcher() +
      '<div class="card tint row"><div class="grow"><h3>今日待复习 ' + st.due + ' 张</h3><div class="small muted">' +
      (st.due > 0 ? "先复习，再学新内容" : (st.learned ? "今天没有待复习的内容" : "学完短句后，第二天开始复习")) + "</div></div>" +
      (st.due > 0 ? '<button type="button" class="btn primary small-btn" data-action="start-review">开始复习</button>' : '<button type="button" class="btn secondary small-btn" data-tab="review">查看复习</button>') +
      "</div>" +
      '<div class="section-head"><h2>发音入门</h2><span class="muted">' + doneLessons + "/6 课</span></div>" +
      '<div class="progress teal" aria-hidden="true"><span style="width:' + (doneLessons / 6 * 100) + '%"></span></div>' +
      '<div class="list" style="margin-top:10px">' + LESSONS.map((l, i) => {
        const s = lessonStatus(l.id);
        return '<button type="button" class="item" data-lesson="' + l.id + '"><span class="num ' + (s === "done" ? "done" : s === "doing" ? "doing" : "") + '">' + (s === "done" ? "✓" : i + 1) + "</span>" +
          '<span class="grow"><span class="hz" style="font-size:18px">' + esc(l.title) + '</span><br><span class="small muted">' + esc(l.subtitle) + "</span></span>" +
          '<span class="pill ' + (s === "done" ? "done" : s === "doing" ? "doing" : "") + '">' + STATUS_TEXT[s] + '</span><span class="chev">›</span></button>';
      }).join("") + "</div>" +
      '<div class="section-head"><h2>日常用语</h2><span class="muted">已学 ' + learned + "/30</span></div>" +
      '<div class="progress" aria-hidden="true"><span style="width:' + (learned / 30 * 100) + '%"></span></div>' +
      '<div class="card">' + (next
        ? '<div class="row"><div class="grow"><div class="small muted">继续学习：' + esc(next.theme) + '</div><div class="hz">' + esc(next.characters) + '</div><div class="rom">' + esc(next.romanization) + "</div></div>" +
          '<button type="button" class="btn primary small-btn" data-phrase="' + next.id + '">继续学习</button></div>'
        : '<div class="row"><div class="grow"><h3>30 句都学完了 🎉</h3><div class="small muted">继续每天复习，记得更牢。</div></div><button type="button" class="btn secondary small-btn" data-tab="phrases">查看全部</button></div>') +
      "</div>" +
      '<div class="footer">Judy Builds Apps</div></main>' + tabs("home");
  }

  function pitchSvg(pitch, checked) {
    // pitch like 53, 334, 113, 55, 12 on a 1..5 scale (5 at top)
    const digits = String(pitch).split("").map(Number);
    const w = 64, h = 40, pad = 6;
    const pts = digits.map((v, i) => {
      const x = digits.length === 1 ? w / 2 : pad + (w - 2 * pad) * (i / (digits.length - 1));
      const y = pad + (h - 2 * pad) * ((5 - v) / 4);
      return [x, y];
    });
    const line = digits.length === 1
      ? '<line x1="' + (w / 2 - 10) + '" y1="' + pts[0][1] + '" x2="' + (w / 2 + 10) + '" y2="' + pts[0][1] + '" stroke="#b8402f" stroke-width="3" stroke-linecap="round"/>'
      : '<polyline points="' + pts.map((p) => p.join(",")).join(" ") + '" fill="none" stroke="#b8402f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    const stop = checked ? '<circle cx="' + pts[pts.length - 1][0] + '" cy="' + pts[pts.length - 1][1] + '" r="4" fill="#b8402f"/>' : "";
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '" aria-hidden="true">' +
      '<line x1="0" y1="' + pad + '" x2="' + w + '" y2="' + pad + '" stroke="#eee6db"/><line x1="0" y1="' + (h - pad) + '" x2="' + w + '" y2="' + (h - pad) + '" stroke="#eee6db"/>' +
      line + stop + "</svg>";
  }

  function lesson(id) {
    const l = LESSONS.find((x) => x.id === id);
    let body = '<p>' + esc(l.intro) + "</p>";
    if (l.tones) {
      body += '<h2>' + esc(D.name) + '</h2><table class="tbl"><thead><tr><th>声调</th><th>音高</th><th>调形</th><th>例字</th></tr></thead><tbody>' +
        l.tones.map((t) => "<tr><td><span class=\"tone-name\">" + t.name + "</span><br><span class=\"small muted\">" + t.num + "</span></td><td>" + pitchSvg(t.pitch, t.num >= 7) + "<br>" + t.pitch + "</td><td>" + t.shape + "</td><td>" + esc(t.example) + "</td></tr>").join("") +
        "</tbody></table>" +
        '<h2>和普通话对比</h2><table class="tbl"><thead><tr><th>上海话</th><th>和普通话的区别</th></tr></thead><tbody>' +
        l.tones.map((t) => "<tr><td><span class=\"tone-name\">" + t.name + "</span> " + t.pitch + "</td><td>" + esc(t.compare) + "</td></tr>").join("") + "</tbody></table>" +
        '<div class="label">普通话的四个声调</div><table class="tbl"><tbody>' +
        l.mandarin.map((m) => "<tr><td>" + m[0] + "</td><td>" + m[1] + "</td><td>" + esc(m[2]) + "</td></tr>").join("") + "</tbody></table>";
    }
    if (l.table) {
      body += '<table class="tbl"><thead><tr>' + l.table.head.map((h) => "<th>" + esc(h) + "</th>").join("") + "</tr></thead><tbody>" +
        l.table.rows.map((r) => "<tr>" + r.map((c) => "<td>" + esc(c) + "</td>").join("") + "</tr>").join("") + "</tbody></table>";
    }
    if (l.examples) {
      body += '<div class="label">例字</div><div class="list">' + l.examples.map((e) =>
        '<div class="ex-row"><span class="c">' + esc(e[0]) + '</span><span><span class="rom">' + esc(e[1]) + '</span><br><span class="small muted">' + esc(e[2]) + "</span></span>" +
        audioMini(LESSON_AUDIO[e[0]], "播放" + e[0]) + "</div>").join("") + "</div>";
    }
    body += '<div class="tip"><div class="label">和普通话的区别</div><p>' + esc(l.tip) + "</p></div>";
    body += '<p class="small muted">发音为 AI 合成语音，仅供学习参考。练习包含文字题和听力题。</p>';
    return '<main class="screen has-bottom">' + topbar(l.title) + body + "</main>" +
      bottom('<button type="button" class="btn primary" data-action="start-drill" data-lesson="' + l.id + '">开始练习</button>');
  }

  function startDrill(lessonId) {
    const l = LESSONS.find((x) => x.id === lessonId);
    if (!state.lessons[lessonId]) state.lessons[lessonId] = { started: true, completed: false, best: 0, total: l.drill.length };
    state.lessons[lessonId].started = true;
    save();
    ui.drill = { lessonId, index: 0, correct: 0, picked: null, finished: false };
  }

  function drill() {
    const d = ui.drill;
    const l = LESSONS.find((x) => x.id === d.lessonId);
    if (d.finished) {
      return '<main class="screen has-bottom">' + topbar(l.title, "‹ 返回") +
        '<div class="card center"><div class="small muted">本课练习完成</div><div class="result-score">答对 ' + d.correct + "/" + l.drill.length + "</div>" +
        "<p>" + (d.correct === l.drill.length ? "全部答对，很棒！" : "错的题目可以回到课程再看一遍。") + "</p></div></main>" +
        bottom('<button type="button" class="btn secondary" data-action="retry-drill">再练一次</button><button type="button" class="btn primary" data-action="finish-lesson">完成本课</button>');
    }
    const q = l.drill[d.index];
    const answered = d.picked !== null;
    const n = l.drill.length;
    return '<main class="screen' + (answered ? " has-bottom" : "") + '">' +
      '<div class="topbar"><button type="button" class="back" data-action="exit-drill">退出</button><div class="title">第 ' + (d.index + 1) + "/" + n + ' 题</div><div class="spacer"></div></div>' +
      '<div class="progress" aria-hidden="true"><span style="width:' + ((d.index + (answered ? 1 : 0)) / n * 100) + '%"></span></div>' +
      '<div style="margin-top:14px"><span class="q-label">' + (q.listen ? "听力题 · AI 合成语音" : "文字练习") + "</span></div>" +
      '<div class="q-prompt">' + esc(q.prompt) + "</div>" +
      (q.listen ? '<div class="listen-box"><button type="button" class="audio-btn listen-play" data-action="audio" data-src="' + esc(q.listen) + '" data-speed="normal"><span>🔈 播放题目</span><span class="lbl">AI 合成语音</span></button><button type="button" class="audio-btn" data-action="audio" data-src="' + esc(q.listen) + '" data-speed="slow"><span>🔈 慢速播放</span><span class="lbl">AI 合成语音</span></button></div>' : (q.show ? '<div class="q-show">' + esc(q.show) + "</div>" : "")) +
      '<div class="options">' + q.options.map((o, i) => {
        let cls = "";
        if (answered) {
          if (i === q.answer) cls = " correct";
          else if (i === d.picked) cls = " wrong";
        }
        return '<button type="button" class="opt' + cls + '" data-pick="' + i + '"' + (answered ? " disabled" : "") + '><span class="k">' + "ABCD"[i] + "</span><span>" + esc(o) + "</span></button>";
      }).join("") + "</div>" +
      (answered ? '<div class="feedback ' + (d.picked === q.answer ? "ok" : "bad") + '"><strong>' + (d.picked === q.answer ? "回答正确" : "再记一下") + '</strong><div class="ex">' + esc(q.explain) + "</div></div>" : "") +
      "</main>" +
      (answered ? bottom('<button type="button" class="btn primary" data-action="next-drill">' + (d.index + 1 === n ? "查看结果" : "下一题") + "</button>") : "");
  }

  function phrasesScreen() {
    const q = ui.search.trim().toLowerCase();
    const match = (p) => {
      if (ui.filter === "learned" && !isLearned(p.id)) return false;
      if (ui.filter === "new" && isLearned(p.id)) return false;
      if (!q) return true;
      return (p.characters + " " + p.romanization + " " + p.meaning).toLowerCase().includes(q);
    };
    const filtering = !!q || ui.filter !== "all";
    let list = "";
    let shown = 0;
    THEMES.forEach((th, ti) => {
      const all = themePhrases(th.id);
      const items = all.filter(match);
      if (!items.length) return;
      shown += items.length;
      const open = filtering || !!ui.openThemes[th.id];
      const done = all.filter((p) => isLearned(p.id)).length;
      list += '<section class="theme' + (open ? " open" : "") + '"><button type="button" class="theme-head" data-theme="' + th.id + '" aria-expanded="' + open + '">' +
        '<span class="num' + (done === all.length ? " done" : "") + '">' + (ti + 1) + '</span><span class="t-name">' + esc(th.name) + '</span><span class="small muted">' + done + "/" + all.length + '</span><span class="chev">' + (open ? "⌃" : "⌄") + "</span></button>";
      if (open) {
        list += '<div class="list">' + items.map((p) =>
          '<button type="button" class="item" data-phrase="' + p.id + '"><span class="grow"><span class="hz">' + esc(p.characters) + '</span><br><span class="rom">' + esc(p.romanization) + '</span> <span class="small muted">' + esc(p.meaning) + "</span></span>" +
          '<span class="pill' + (isLearned(p.id) ? " done" : "") + '">' + (isLearned(p.id) ? "已学习" : "未学习") + '</span><span class="chev">›</span></button>').join("") +
          (done === all.length ? '<button type="button" class="quiz-link" data-quiz="' + th.id + '">主题小测' + (state.quizzes[th.id] ? "（最好 " + state.quizzes[th.id].best + "/" + state.quizzes[th.id].total + "）" : "") + " ›</button>" : "") +
          "</div>";
      }
      list += "</section>";
    });
    return '<main class="screen has-tabs' + pinyinClass() + '"><h1>' + esc(D.name) + ' · 日常用语</h1><div class="small muted">已学 ' + learnedCount() + "/30</div>" + dialectSwitcher() +
      '<div style="margin-top:12px"><input class="search" id="search" type="search" placeholder="搜索上海话、拼音或意思" value="' + esc(ui.search) + '" aria-label="搜索上海话、拼音或意思"></div>' +
      '<div class="chips" role="group" aria-label="筛选">' + [["all", "全部"], ["new", "未学习"], ["learned", "已学习"]].map(([k, t]) =>
        '<button type="button" class="chip' + (ui.filter === k ? " active" : "") + '" data-filter="' + k + '">' + t + "</button>").join("") + "</div>" +
      (shown ? list : '<div class="empty muted">没有找到相关短句</div>') +
      "</main>" + tabs("phrases");
  }

  function detail(id) {
    const p = byId[id];
    const tp = themePhrases(p.theme_id);
    const pos = tp.findIndex((x) => x.id === id) + 1;
    const learned = isLearned(id);
    const long = [...p.characters].length > 7;
    const syl = p.syllables.map((s) => {
      const ru = s.tone === 7 || s.tone === 8;
      return '<div class="syl' + (ru ? " ru" : "") + '"><div class="c">' + esc(s.character) + '</div><div class="r">' + esc(s.romanization) + '</div><div class="t">' + esc(s.tone_name) + (s.pitch ? " · " + s.pitch : "") + "</div>" + (ru ? '<div class="ru-tag">入声</div>' : "") + "</div>";
    }).join("");
    const sandhi = p.sandhi_pitch
      ? "<p>连读音高：<strong>" + p.sandhi_pitch.join("–") + "</strong></p><p class=\"small muted\">连起来说时，声调会和单字调不同。</p>"
      : '<p class="muted">暂无单独的连读标注</p><p class="small muted">连起来说时声调会变化，这里标注的是单字调。可播放上方的 AI 合成语音听整句。</p>';
    const card = state.cards[id];
    return '<main class="screen has-bottom' + pinyinClass() + '">' + topbar(p.theme + " · " + pos + "/" + tp.length) +
      '<div class="card phrase-hero pinyin-host"><div class="big' + (long ? " long" : "") + '">' + esc(p.characters) + "</div>" +
      '<div class="pinyin-block"><div class="rom">' + esc(p.romanization) + '</div><div><span class="tag">' + esc(D.tone_tag) + '</span></div>' +
      '<div class="syllables">' + syl + "</div></div>" +
      '<details class="fold pinyin-block" style="text-align:left"><summary>连读变调</summary><div class="fold-body">' + sandhi + "</div></details>" +
      '<div class="audio-row">' + audioBtn("normal", p.audio.normal_path) + audioBtn("slow", p.audio.normal_path) + '</div><p class="small muted audio-note">AI 合成语音</p></div>' +
      '<div class="card"><div class="label" style="margin-top:0">普通话意思</div><div class="meaning">' + esc(p.meaning) + "</div>" +
      '<div class="label">使用提示</div><p>' + esc(p.usage_note) + "</p>" +
      '<button type="button" class="link" data-action="tone-help">查看声调说明 ›</button>' +
      (learned && card ? '<div class="small muted">已加入复习 · 第' + card.box + "盒" + (card.box >= 5 ? " · 已掌握" : "") + " · 下次复习 " + esc(card.due_date) + "</div>" : "") +
      "</div></main>" +
      bottom('<button type="button" class="btn ' + (learned ? "secondary" : "primary") + '" data-action="learn" data-phrase="' + id + '"' + (learned ? " disabled" : "") + ">" + (learned ? "已加入复习 ✓" : "学完了，加入复习") + "</button>" +
        '<button type="button" class="btn ' + (learned ? "primary" : "secondary") + '" data-action="next-phrase" data-phrase="' + id + '">' + (pos === tp.length ? "主题小测" : "下一句") + "</button>");
  }

  function startQuiz(tid) {
    const tp = themePhrases(tid);
    const questions = tp.map((p) => {
      const others = PHRASES.filter((x) => x.id !== p.id);
      // deterministic-ish shuffle
      const pool = others.slice().sort(() => Math.random() - 0.5).slice(0, 3).map((x) => x.id);
      const options = pool.concat([p.id]).sort(() => Math.random() - 0.5);
      return { id: p.id, options };
    }).sort(() => Math.random() - 0.5);
    ui.quiz = { themeId: tid, questions, index: 0, correct: 0, picked: null, finished: false };
  }

  function quiz() {
    const z = ui.quiz;
    const th = THEMES.find((t) => t.id === z.themeId);
    const ti = THEMES.findIndex((t) => t.id === z.themeId);
    if (z.finished) {
      const nextTheme = THEMES[ti + 1];
      return '<main class="screen has-bottom">' + topbar("主题小测", "退出") +
        '<div class="card center"><div class="small muted">' + esc(th.name) + '</div><h2 style="margin-top:4px">本主题完成</h2><div class="result-score">答对 ' + z.correct + "/" + z.questions.length + "</div></div></main>" +
        bottom((nextTheme ? '<button type="button" class="btn primary" data-action="next-theme" data-theme="' + nextTheme.id + '">进入下一主题</button>' : '<button type="button" class="btn primary" data-tab="phrases">返回日常用语</button>') +
          '<button type="button" class="btn secondary" data-tab="review">查看复习</button>');
    }
    const q = z.questions[z.index];
    const p = byId[q.id];
    const answered = z.picked !== null;
    const n = z.questions.length;
    return '<main class="screen' + (answered ? " has-bottom" : "") + pinyinClass() + '">' +
      '<div class="topbar"><button type="button" class="back" data-action="exit-quiz">退出</button><div class="title">主题小测 · ' + (z.index + 1) + "/" + n + '</div><div class="spacer"></div></div>' +
      '<div class="progress" aria-hidden="true"><span style="width:' + ((z.index + (answered ? 1 : 0)) / n * 100) + '%"></span></div>' +
      '<div class="q-prompt">选出对应的上海话</div><div class="q-show">' + esc(p.meaning) + "</div>" +
      '<div class="options">' + q.options.map((oid, i) => {
        const o = byId[oid];
        let cls = "";
        if (answered) {
          if (oid === q.id) cls = " correct";
          else if (oid === z.picked) cls = " wrong";
        }
        return '<button type="button" class="opt' + cls + '" data-qpick="' + oid + '"' + (answered ? " disabled" : "") + '><span class="k">' + "ABCD"[i] + '</span><span><span class="hz" style="font-size:20px">' + esc(o.characters) + '</span><br><span class="rom small">' + esc(o.romanization) + "</span></span></button>";
      }).join("") + "</div>" +
      (answered ? '<div class="feedback ' + (z.picked === q.id ? "ok" : "bad") + '"><strong>' + (z.picked === q.id ? "回答正确" : "再记一下") + '</strong><div class="ex">' + esc(p.characters) + " · " + esc(p.romanization) + " · " + esc(p.meaning) + "</div></div>" : "") +
      "</main>" +
      (answered ? bottom('<button type="button" class="btn primary" data-action="next-quiz">' + (z.index + 1 === n ? "查看结果" : "下一题") + "</button>") : "");
  }

  function reviewHome() {
    const t = today();
    const st = L.stats(state, t);
    const maxBox = Math.max(1, ...Object.values(st.boxes));
    let body = '<h1>复习</h1><div class="stats3">' +
      '<div class="stat' + (st.due ? " hot" : "") + '"><div class="n">' + st.due + '</div><div class="l">待复习</div></div>' +
      '<div class="stat"><div class="n">' + st.learned + '</div><div class="l">已学习</div></div>' +
      '<div class="stat"><div class="n">' + st.mastered + '</div><div class="l">已掌握</div></div></div>';
    if (st.learned === 0) {
      body += '<div class="card empty"><div class="ico">🌱</div><h3>还没有学习的短句</h3><p class="muted">学完一句后，它会在第二天进入复习。</p><button type="button" class="btn primary" data-tab="phrases" style="margin-top:10px">去学新短句</button></div>';
    } else if (st.due === 0) {
      body += '<div class="card empty"><div class="ico">✅</div><h3>今天没有待复习的内容</h3><p class="muted">明天待复习：' + L.dueTomorrow(state, t) + ' 张</p>' +
        (st.learned < 30 ? '<button type="button" class="btn primary" data-tab="phrases" style="margin-top:10px">去学新短句</button>' : "") + "</div>" +
        '<button type="button" class="btn secondary" data-action="practice">自由练习</button>';
    } else {
      body += '<div class="stack"><button type="button" class="btn primary" data-action="start-review">开始复习（' + Math.min(st.due, L.BATCH_SIZE) + '张）</button>' +
        '<button type="button" class="btn secondary" data-action="practice">自由练习</button></div>';
    }
    body += '<h2>各复习盒数量</h2><div class="boxes">' + [1, 2, 3, 4, 5].map((b) =>
      '<div class="box-row"><span style="min-width:118px">第' + b + "盒 · " + L.INTERVALS[b] + '天</span><span class="bar"><span style="width:' + (st.boxes[b] / maxBox * 100) + '%"></span></span><span class="cnt">' + st.boxes[b] + "</span></div>").join("") + "</div>" +
      '<p class="small muted" style="margin-top:10px">第5盒的短句标记为“已掌握”，之后仍会每 30 天复习一次。自由练习不会改变复习计划。</p>';
    return '<main class="screen has-tabs">' + body + "</main>" + tabs("review");
  }

  function startReview() {
    ui.session = L.buildSession(state, today());
    ui.session.directions = {};
  }
  function startPractice() {
    ui.session = L.buildPractice(state);
    ui.session.directions = {};
    // shuffle practice
    ui.session.queue.sort(() => Math.random() - 0.5);
  }

  function reviewCard() {
    const s = ui.session;
    if (L.sessionDone(s)) return reviewDone();
    const item = s.queue[s.index];
    const p = byId[item.id];
    const card = state.cards[item.id];
    const practice = s.mode === "practice" || item.practice;
    if (!s.directions[s.index]) {
      s.directions[s.index] = s.mode === "practice" ? (s.index % 2 === 0 ? "sh-to-zh" : "zh-to-sh") : L.directionFor(card || { reviews: 0 });
    }
    const dir = s.directions[s.index];
    const total = s.queue.length;
    const front = dir === "sh-to-zh"
      ? '<div class="dir">回忆普通话意思</div><div class="front">' + esc(p.characters) + "</div>" + (state.settings.showPinyin && s.revealed ? "" : "")
      : '<div class="dir">' + esc(D.ask_prompt) + '</div><div class="front zh">' + esc(p.meaning) + "</div>";
    let backHtml = "";
    if (s.revealed) {
      backHtml = "<hr>" +
        (dir === "zh-to-sh" ? '<div class="front">' + esc(p.characters) + "</div>" : "") +
        (state.settings.showPinyin ? '<div class="rom" style="font-size:20px">' + esc(p.romanization) + "</div>" : "") +
        (dir === "sh-to-zh" ? '<div class="meaning" style="margin-top:6px">' + esc(p.meaning) + "</div>" : "") +
        '<p class="small muted" style="margin-top:8px">' + esc(p.usage_note) + "</p>" +
        '<div class="audio-row" style="width:100%">' + audioBtn("normal", p.audio.normal_path) + audioBtn("slow", p.audio.normal_path) + '</div><p class="small muted">AI 合成语音</p>' +
        (card ? '<div class="small muted">第' + card.box + "盒" + (card.box >= 5 ? " · 已掌握" : "") + "</div>" : "");
    }
    let actions;
    if (!s.revealed) {
      actions = bottom('<button type="button" class="btn primary" data-action="reveal">显示答案</button>');
    } else if (practice) {
      actions = bottom('<button type="button" class="btn secondary" data-action="practice-next" data-grade="forgot">还不熟</button><button type="button" class="btn primary" data-action="practice-next" data-grade="good">记住了</button>');
    } else {
      actions = bottom('<div class="grades" style="width:100%">' + L.GRADES.map((g) => {
        const pv = L.previewGrade(card, g, today());
        return '<button type="button" class="grade ' + g + '" data-grade="' + g + '">' + L.GRADE_LABELS[g] + "<small>" + pv.days + "天后</small></button>";
      }).join("") + "</div>", true);
    }
    return '<main class="screen has-bottom">' +
      '<div class="topbar"><button type="button" class="back" data-action="exit-review">退出</button><div class="title">' + (s.mode === "practice" ? "自由练习 · " : "") + "第 " + (s.index + 1) + "/" + total + ' 张</div><div class="spacer"></div></div>' +
      '<div class="progress teal" aria-hidden="true"><span style="width:' + (s.index / total * 100) + '%"></span></div>' +
      (item.practice && s.mode === "review" ? '<p class="practice-note" style="margin-top:10px">再练一次（不计入评分）</p>' : "") +
      '<div class="review-card">' + front + backHtml + "</div>" +
      (s.revealed && practice ? '<p class="practice-note">练习模式，不会改变复习计划</p>' : "") +
      "</main>" + actions;
  }

  function reviewDone() {
    const s = ui.session;
    const t = today();
    if (s.mode === "practice") {
      return '<main class="screen has-bottom"><div class="card center" style="margin-top:30px"><div class="empty ico">🔁</div><h2 style="margin-top:0">本次练习完成</h2><p>本次练习 ' + s.reviewed + ' 张</p><p class="small muted">自由练习不会改变复习计划。</p></div></main>' +
        bottom('<button type="button" class="btn secondary" data-tab="review">返回复习</button><button type="button" class="btn primary" data-tab="home">继续学习</button>');
    }
    const more = L.dueCards(state, t).length;
    return '<main class="screen has-bottom"><div class="card center" style="margin-top:30px"><div style="font-size:44px">🎉</div><h2 style="margin-top:0">本次复习完成</h2><p>本次复习 ' + s.reviewed + " 张</p>" +
      '<div class="stats3" style="grid-template-columns:repeat(4,1fr)">' + L.GRADES.map((g) => '<div class="stat"><div class="n" style="font-size:22px">' + s.counts[g] + '</div><div class="l">' + L.GRADE_LABELS[g] + "</div></div>").join("") + "</div>" +
      '<p class="muted">明天待复习：' + L.dueTomorrow(state, t) + " 张</p>" +
      (more > 0 ? '<p class="muted">还有 ' + more + " 张待复习</p>" : "") + "</div></main>" +
      bottom((more > 0 ? '<button type="button" class="btn teal" data-action="start-review">继续复习</button>' : "") +
        '<button type="button" class="btn secondary" data-tab="review">返回复习</button><button type="button" class="btn primary" data-tab="home">继续学习</button>');
  }

  function me() {
    const st = L.stats(state, today());
    const g = state.settings.dailyGoal;
    const doneLessons = LESSONS.filter((l) => lessonStatus(l.id) === "done").length;
    return '<main class="screen has-tabs"><h1>我的</h1>' +
      '<h2>学习进度</h2><div class="stats3">' +
      '<div class="stat"><div class="n">' + st.learned + '</div><div class="l">已学短句</div></div>' +
      '<div class="stat"><div class="n">' + st.mastered + '</div><div class="l">已掌握短句</div></div>' +
      '<div class="stat"><div class="n">' + st.streak + '</div><div class="l">连续学习天数</div></div></div>' +
      '<p class="small muted">发音课程已完成 ' + doneLessons + "/6 课</p>" +
      '<h2>每日新学</h2><div class="seg" role="radiogroup" aria-label="每日新学">' +
      [3, 5, 10].map((n) => '<button type="button" role="radio" aria-checked="' + (g === n) + '" class="' + (g === n ? "active" : "") + '" data-goal="' + n + '">' + n + "句</button>").join("") + "</div>" +
      '<h2>设置</h2><div class="list">' +
      '<button type="button" class="switch" role="switch" aria-checked="' + state.settings.showPinyin + '" data-action="toggle-pinyin"><span>显示拼音</span><span class="track" aria-hidden="true"></span></button>' +
      '<button type="button" class="setting-row" data-action="pinyin-help"><span>拼音说明</span><span class="chev">›</span></button>' +
      '<button type="button" class="setting-row" data-action="reset" style="color:var(--bad)"><span>重置学习进度</span><span class="chev">›</span></button>' +
      "</div>" +
      '<h2>当前方言</h2>' + dialectSwitcher() +
      '<h2>音频说明</h2><p class="small muted">本应用的发音均为 AI 合成语音，不是真人录音。合成读音可能和课程标注不完全一致，请以可靠的方言录音或母语者发音为准。</p>' +
      '<p class="small muted">· 上海话：由 <a href="https://huggingface.co/spaces/CjangCjengh/Shanghainese-TTS" rel="noopener">CjangCjengh Shanghainese TTS</a> 生成，仅限非商业使用（<a href="https://github.com/CjangCjengh/TTSModels" rel="noopener">许可说明</a>）。</p>' +
      '<p class="small muted">· 成都话：由 <a href="https://huggingface.co/ASLP-lab/M5-TTS" rel="noopener">ASLP-lab M5-TTS</a>（<code>chuan</code>）生成，采用 <a href="https://www.apache.org/licenses/LICENSE-2.0" rel="noopener">Apache-2.0</a> 许可。</p>' +
      '<p class="small muted" style="margin-top:14px">学习进度只保存在本机浏览器中，不需要账号，也不会上传。</p>' +
      '<div class="footer">Judy Builds Apps</div></main>' + tabs("me");
  }

  function ds_hideToast() { clearTimeout(toastTimer); toastEl.hidden = true; return true; }

  function render() {
    let html = "";
    switch (view.name) {
      case "welcome": html = welcome(); break;
      case "home": html = home(); break;
      case "lesson": html = lesson(view.id); break;
      case "drill": html = drill(); break;
      case "phrases": html = phrasesScreen(); break;
      case "detail": html = detail(view.id); break;
      case "quiz": html = quiz(); break;
      case "review": html = reviewHome(); break;
      case "card": html = reviewCard(); break;
      case "me": html = me(); break;
      default: html = home();
    }
    app.innerHTML = html;
    if (ds_hideToast()) {}
    const search = document.getElementById("search");
    if (search) {
      search.addEventListener("input", () => {
        ui.search = search.value;
        const pos = search.selectionStart;
        render();
        const s2 = document.getElementById("search");
        if (s2) { s2.focus(); try { s2.setSelectionRange(pos, pos); } catch (e) {} }
      });
    }
  }

  // ---------- events ----------
  app.addEventListener("click", (ev) => {
    const el = ev.target.closest("button");
    if (!el) return;
    const ds = el.dataset;

    if (ds.tab) { tab(ds.tab); return; }
    if (ds.dialect && DIALECTS[ds.dialect]) {
      if (ds.dialect !== dialectId) {
        if (player) { try { player.pause(); } catch (e) { /* ignore */ } player = null; }
        dialectId = ds.dialect;
        rootState.activeDialect = dialectId;
        syncDialect();
        save();
        ui.search = ""; ui.filter = "all"; ui.openThemes = { [THEMES[0].id]: true };
        ui.drill = null; ui.quiz = null; ui.session = null;
        if (!["welcome", "home", "phrases", "review", "me"].includes(view.name)) {
          stack = [];
          view = { name: "home" };
        }
        render();
        window.scrollTo(0, 0);
      }
      return;
    }
    if (ds.goal) { state.settings.dailyGoal = Number(ds.goal); save(); render(); return; }
    if (ds.lesson && !ds.action) {
      go({ name: "lesson", id: ds.lesson });
      return;
    }
    if (ds.phrase && !ds.action) { go({ name: "detail", id: ds.phrase }); return; }
    if (ds.theme && !ds.action) {
      ui.openThemes[ds.theme] = !ui.openThemes[ds.theme];
      render();
      return;
    }
    if (ds.quiz) { startQuiz(ds.quiz); go({ name: "quiz" }); return; }
    if (ds.filter) { ui.filter = ds.filter; render(); return; }
    if (ds.pick != null && view.name === "drill") {
      const d = ui.drill;
      if (d.picked !== null) return;
      d.picked = Number(ds.pick);
      const q = LESSONS.find((x) => x.id === d.lessonId).drill[d.index];
      if (d.picked === q.answer) d.correct++;
      render();
      return;
    }
    if (ds.qpick && view.name === "quiz") {
      const z = ui.quiz;
      if (z.picked !== null) return;
      z.picked = ds.qpick;
      if (z.picked === z.questions[z.index].id) z.correct++;
      render();
      return;
    }
    if (ds.grade && view.name === "card") {
      const s = ui.session;
      if (!s.revealed) return;
      const item = s.queue[s.index];
      const practice = s.mode === "practice" || item.practice;
      L.answerSession(state, s, ds.grade, today());
      save();
      if (practice && ds.action === "practice-next") { /* counts as practice only */ }
      render();
      window.scrollTo(0, 0);
      return;
    }

    switch (ds.action) {
      case "audio": {
        const btn = ev.target.closest("[data-src]");
        playClip(btn && btn.getAttribute("data-src"), btn && btn.getAttribute("data-speed") === "slow");
        break;
      }
      case "start":
        rootState.onboarded = true; state.onboarded = true; save(); stack = []; view = { name: "home" }; render(); break;
      case "back":
        if (view.name === "drill") { back({ name: "lesson", id: ui.drill.lessonId }); break; }
        back(view.name === "detail" ? { name: "phrases" } : { name: "home" });
        break;
      case "start-drill": startDrill(ds.lesson); go({ name: "drill" }); break;
      case "next-drill": {
        const d = ui.drill;
        const l = LESSONS.find((x) => x.id === d.lessonId);
        if (d.index + 1 >= l.drill.length) {
          d.finished = true;
          const rec = state.lessons[d.lessonId] || { started: true };
          rec.completed = true; rec.best = Math.max(rec.best || 0, d.correct); rec.total = l.drill.length;
          state.lessons[d.lessonId] = rec;
          L.markActivity(state, today());
          save();
        } else { d.index++; d.picked = null; }
        render(); window.scrollTo(0, 0); break;
      }
      case "retry-drill": startDrill(ui.drill.lessonId); render(); break;
      case "finish-lesson": stack = []; view = { name: "home" }; render(); window.scrollTo(0, 0); break;
      case "exit-drill": back({ name: "lesson", id: ui.drill.lessonId }); break;
      case "learn": {
        if (L.learnPhrase(state, ds.phrase, today())) { save(); toast("已加入复习，明天开始复习"); }
        render(); break;
      }
      case "next-phrase": {
        const p = byId[ds.phrase];
        const tp = themePhrases(p.theme_id);
        const i = tp.findIndex((x) => x.id === p.id);
        if (i + 1 < tp.length) { view = { name: "detail", id: tp[i + 1].id }; render(); window.scrollTo(0, 0); }
        else { startQuiz(p.theme_id); go({ name: "quiz" }); }
        break;
      }
      case "tone-help": go({ name: "lesson", id: D.tone_help_lesson }); break;
      case "next-quiz": {
        const z = ui.quiz;
        if (z.index + 1 >= z.questions.length) {
          z.finished = true;
          const prev = state.quizzes[z.themeId] || { best: 0, attempts: 0 };
          state.quizzes[z.themeId] = { best: Math.max(prev.best || 0, z.correct), total: z.questions.length, attempts: (prev.attempts || 0) + 1 };
          L.markActivity(state, today());
          save();
        } else { z.index++; z.picked = null; }
        render(); window.scrollTo(0, 0); break;
      }
      case "exit-quiz": back({ name: "phrases" }); break;
      case "next-theme": {
        ui.openThemes[ds.theme] = true;
        stack = []; view = { name: "phrases" }; render(); window.scrollTo(0, 0); break;
      }
      case "start-review": {
        if (L.dueCards(state, today()).length === 0) { tab("review"); break; }
        startReview();
        if (view.name !== "card") go({ name: "card" }); else render();
        break;
      }
      case "practice":
        if (!learnedCount()) { toast("先学一句短句吧"); break; }
        startPractice(); go({ name: "card" }); break;
      case "reveal": ui.session.revealed = true; render(); break;
      case "exit-review": ui.session = null; stack = []; view = { name: "review" }; render(); window.scrollTo(0, 0); break;
      case "toggle-pinyin": state.settings.showPinyin = !state.settings.showPinyin; save(); render(); break;
      case "pinyin-help": go({ name: "lesson", id: D.pinyin_help_lesson }); break;
      case "reset":
        confirmDialog("确定要清除所有学习记录吗？", "重置", () => {
          rootState = L.defaultRootState();
          dialectId = rootState.activeDialect;
          syncDialect();
          save();
          stack = [];
          view = { name: "welcome" };
          ui.search = ""; ui.filter = "all"; ui.openThemes = { [THEMES[0].id]: true };
          render();
        });
        break;
    }
  });

  modalEl.addEventListener("click", (ev) => { if (ev.target === modalEl) modalEl.hidden = true; });

  render();
  window.SH_APP = { getState: () => state, getRootState: () => rootState, getDialect: () => dialectId, reload: () => { rootState = load(); dialectId = rootState.activeDialect; syncDialect(); render(); }, getView: () => view };
})();
