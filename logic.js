// Spaced-repetition (five-box Leitner) and progress helpers for 上海话入门.
// Pure functions: no DOM, no storage access. Usable from the browser and from Node tests.
(function (root) {
  "use strict";

  const INTERVALS = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };
  const GRADES = ["forgot", "hard", "good", "easy"];
  const GRADE_LABELS = { forgot: "忘记了", hard: "有点难", good: "记得", easy: "很熟" };
  const BATCH_SIZE = 20;
  const STORAGE_KEY = "shanghainese-learn-v1";
  const DIALECT_IDS = ["sh", "cd", "cs", "xa"];

  function pad(n) { return String(n).padStart(2, "0"); }

  // Local calendar date as YYYY-MM-DD.
  function dayKey(date) {
    const d = date instanceof Date ? date : new Date(date);
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function parseDay(key) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key || "");
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  // Add days on the local calendar (safe across daylight-saving changes).
  function addDays(key, n) {
    const d = parseDay(key);
    if (!d) throw new Error("bad day key: " + key);
    d.setDate(d.getDate() + n);
    return dayKey(d);
  }

  function daysBetween(a, b) {
    const da = parseDay(a), db = parseDay(b);
    return Math.round((Date.UTC(db.getFullYear(), db.getMonth(), db.getDate()) - Date.UTC(da.getFullYear(), da.getMonth(), da.getDate())) / 86400000);
  }

  function defaultState() {
    return {
      version: 1,
      onboarded: false,
      settings: { dailyGoal: 5, showPinyin: false },
      lessons: {},        // lessonId -> { started: bool, completed: bool, best: number, total: number }
      learned: {},        // phraseId -> { learnedDay, learnedAt }
      cards: {},          // phraseId -> { phrase_id, box, due_date, last_reviewed_at, reviews, lapses }
      quizzes: {},        // themeId -> { best, total, attempts }
      activityDays: [],   // days with any learning activity
    };
  }

  function normalizeState(raw) {
    const s = defaultState();
    if (!raw || typeof raw !== "object") return s;
    s.onboarded = !!raw.onboarded;
    if (raw.settings && typeof raw.settings === "object") {
      if ([3, 5, 10].includes(raw.settings.dailyGoal)) s.settings.dailyGoal = raw.settings.dailyGoal;
      if (typeof raw.settings.showPinyin === "boolean") s.settings.showPinyin = raw.settings.showPinyin;
    }
    for (const k of ["lessons", "learned", "cards", "quizzes"]) {
      if (raw[k] && typeof raw[k] === "object") s[k] = raw[k];
    }
    if (Array.isArray(raw.activityDays)) s.activityDays = raw.activityDays.filter((d) => parseDay(d));
    return s;
  }

  function defaultRootState() {
    return {
      version: 2,
      activeDialect: "sh",
      onboarded: false,
      pinyinDefaultMigrated: true,
      dialects: {
        sh: defaultState(),
        cd: defaultState(),
        cs: defaultState(),
        xa: defaultState(),
      },
    };
  }

  function normalizeRootState(raw) {
    const r = defaultRootState();
    if (!raw || typeof raw !== "object") return r;
    if (raw.version === 2 && raw.dialects && typeof raw.dialects === "object") {
      if (DIALECT_IDS.includes(raw.activeDialect)) r.activeDialect = raw.activeDialect;
      for (const id of DIALECT_IDS) r.dialects[id] = normalizeState(raw.dialects[id]);
      if (!raw.pinyinDefaultMigrated) {
        // One-time migration: turn 显示拼音 off once; user turning it back on sticks.
        for (const id of DIALECT_IDS) r.dialects[id].settings.showPinyin = false;
      }
      r.pinyinDefaultMigrated = true;
      r.onboarded = !!(raw.onboarded || r.dialects.sh.onboarded || r.dialects.cd.onboarded);
      return r;
    }
    // Migrate legacy v1 single-dialect Shanghainese state without losing any progress.
    const sh = normalizeState(raw);
    sh.settings.showPinyin = false;
    const cd = defaultState();
    cd.settings = { dailyGoal: sh.settings.dailyGoal, showPinyin: false };
    r.activeDialect = "sh";
    r.onboarded = sh.onboarded;
    r.pinyinDefaultMigrated = true;
    r.dialects.sh = sh;
    r.dialects.cd = cd;
    r.dialects.cs = defaultState();
    r.dialects.xa = defaultState();
    return r;
  }

  function markActivity(state, today) {
    if (!state.activityDays.includes(today)) state.activityDays.push(today);
    return state;
  }

  // A newly learned phrase enters box 1 and is due the next day.
  function learnPhrase(state, phraseId, today, now) {
    if (state.learned[phraseId]) return false;
    state.learned[phraseId] = { learnedDay: today, learnedAt: now || new Date().toISOString() };
    state.cards[phraseId] = {
      phrase_id: phraseId, box: 1, due_date: addDays(today, INTERVALS[1]),
      last_reviewed_at: null, reviews: 0, lapses: 0,
    };
    markActivity(state, today);
    return true;
  }

  function nextBox(box, grade) {
    switch (grade) {
      case "forgot": return 1;
      case "hard": return box;
      case "good": return Math.min(5, box + 1);
      case "easy": return Math.min(5, box + 2);
      default: throw new Error("unknown grade: " + grade);
    }
  }

  // Preview what grading would do, for the labels under the buttons.
  function previewGrade(card, grade, today) {
    const box = nextBox(card.box, grade);
    const days = INTERVALS[box];
    return { box, days, due_date: addDays(today, days) };
  }

  // Apply a grade. Returns the updated card (a new object).
  function gradeCard(card, grade, today, now) {
    const p = previewGrade(card, grade, today);
    return {
      phrase_id: card.phrase_id,
      box: p.box,
      due_date: p.due_date,
      last_reviewed_at: now || new Date().toISOString(),
      reviews: (card.reviews || 0) + 1,
      lapses: (card.lapses || 0) + (grade === "forgot" ? 1 : 0),
    };
  }

  function isDue(card, today) {
    return !!card && card.due_date <= today;
  }

  // Due cards, oldest due date first, then by phrase id.
  function dueCards(state, today) {
    return Object.values(state.cards)
      .filter((c) => isDue(c, today))
      .sort((a, b) => (a.due_date < b.due_date ? -1 : a.due_date > b.due_date ? 1 : a.phrase_id < b.phrase_id ? -1 : 1));
  }

  function dueTomorrow(state, today) {
    const t = addDays(today, 1);
    return Object.values(state.cards).filter((c) => c.due_date <= t).length;
  }

  // Odd-numbered reviews show Shanghainese and ask for the meaning; even-numbered ones the reverse.
  function directionFor(card) {
    return ((card.reviews || 0) % 2 === 0) ? "sh-to-zh" : "zh-to-sh";
  }

  function isMastered(card) { return !!card && card.box >= 5; }

  function boxCounts(state) {
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const c of Object.values(state.cards)) counts[c.box] = (counts[c.box] || 0) + 1;
    return counts;
  }

  function stats(state, today) {
    const cards = Object.values(state.cards);
    return {
      due: dueCards(state, today).length,
      learned: Object.keys(state.learned).length,
      mastered: cards.filter(isMastered).length,
      boxes: boxCounts(state),
      streak: streak(state, today),
      newToday: newLearnedOn(state, today),
    };
  }

  function newLearnedOn(state, today) {
    return Object.values(state.learned).filter((l) => l.learnedDay === today).length;
  }

  // Consecutive days of activity ending today, or ending yesterday if nothing done yet today.
  function streak(state, today) {
    const set = new Set(state.activityDays);
    let cursor = set.has(today) ? today : addDays(today, -1);
    let n = 0;
    while (set.has(cursor)) { n++; cursor = addDays(cursor, -1); }
    return n;
  }

  // Build a review session: due cards in batches of up to 20.
  function buildSession(state, today, limit) {
    const due = dueCards(state, today);
    const n = limit || BATCH_SIZE;
    return {
      mode: "review",
      queue: due.slice(0, n).map((c) => ({ id: c.phrase_id, practice: false })),
      remaining: Math.max(0, due.length - n),
      total: Math.min(due.length, n),
      index: 0,
      revealed: false,
      counts: { forgot: 0, hard: 0, good: 0, easy: 0 },
      reviewed: 0,
    };
  }

  function buildPractice(state, ids) {
    const list = (ids || Object.keys(state.learned)).filter((id) => state.learned[id]);
    return {
      mode: "practice",
      queue: list.map((id) => ({ id, practice: true })),
      remaining: 0,
      total: list.length,
      index: 0,
      revealed: false,
      counts: { forgot: 0, hard: 0, good: 0, easy: 0 },
      reviewed: 0,
    };
  }

  // Grade the current card in a session. Practice mode and requeued practice cards never change the schedule.
  function answerSession(state, session, grade, today, now) {
    const item = session.queue[session.index];
    if (!item) return session;
    if (!GRADES.includes(grade)) throw new Error("unknown grade: " + grade);
    const scored = session.mode === "review" && !item.practice;
    if (scored) {
      const card = state.cards[item.id];
      if (card) state.cards[item.id] = gradeCard(card, grade, today, now);
      session.counts[grade]++;
      session.reviewed++;
      markActivity(state, today);
      if (grade === "forgot") session.queue.push({ id: item.id, practice: true });
    } else {
      if (session.mode === "practice") session.reviewed++;
      markActivity(state, today);
    }
    session.index++;
    session.revealed = false;
    return session;
  }

  function sessionDone(session) { return session.index >= session.queue.length; }

  // Feed a wrong practice answer back into Leitner as "forgot", ONLY if the phrase is already learned.
  function recordPracticeWrong(state, phraseId, today, now) {
    if (!state.learned[phraseId] || !state.cards[phraseId]) return false;
    state.cards[phraseId] = gradeCard(state.cards[phraseId], "forgot", today, now);
    markActivity(state, today);
    return true;
  }

  const api = {
    INTERVALS, GRADES, GRADE_LABELS, BATCH_SIZE, STORAGE_KEY, DIALECT_IDS,
    dayKey, parseDay, addDays, daysBetween,
    defaultState, normalizeState, defaultRootState, normalizeRootState, markActivity, learnPhrase,
    nextBox, previewGrade, gradeCard, isDue, dueCards, dueTomorrow, directionFor,
    isMastered, boxCounts, stats, newLearnedOn, streak,
    buildSession, buildPractice, answerSession, sessionDone, recordPracticeWrong,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SH_LOGIC = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
