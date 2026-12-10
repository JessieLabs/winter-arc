'use strict';
/* Workout tracker. All data lives in this phone's browser storage (localStorage). */

const STORE_KEY = 'workout-app-v1';
const PLAYER_KEY = 'workout-app-player-v1';
const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAY_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY_LETTER = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];

/* ---------- icons ---------- */
const I = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
  prev: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
  skip: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
  dumbbell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9v6M18 9v6M3 11v2M21 11v2M6 12h12"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  ext: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
};

/* ---------- starting data ---------- */
let idCounter = 0;
function uid() { idCounter += 1; return Date.now().toString(36) + Math.random().toString(36).slice(2, 7) + idCounter; }

function ex(name, o) {
  return Object.assign({
    id: uid(), name, type: 'reps', sets: 2, repsMin: 10, repsMax: 12, perSide: false,
    duration: 30, rest: 60, weight: 0, note: '', video: '', onlyBefore: '',
  }, o);
}

function defaultData() {
  const warm = { id: 'warmup', name: 'Warm-up', short: 'W', days: [], warmup: false, isWarmup: true, exercises: [
    ex('March in place or brisk walk', { type: 'time', sets: 1, duration: 120, rest: 0 }),
    ex('Bodyweight squats', { sets: 1, repsMin: 10, repsMax: 10, rest: 0, note: 'To a comfortable depth.' }),
    ex('Hip hinges', { sets: 1, repsMin: 10, repsMax: 10, rest: 0, note: 'Hands on hips.' }),
    ex('Glute bridges', { sets: 1, repsMin: 10, repsMax: 10, rest: 0 }),
    ex('Arm circles', { type: 'time', sets: 1, duration: 30, rest: 0, onlyBefore: 'b' }),
    ex('Shoulder rolls', { type: 'time', sets: 1, duration: 30, rest: 0, onlyBefore: 'b' }),
  ] };
  const a = { id: 'a', name: 'Glutes and legs', short: 'A', days: [1], warmup: true, exercises: [
    ex('Dumbbell hip thrust', { repsMin: 10, repsMax: 12, weight: 5, rest: 120, note: 'One 5 kg dumbbell across hips if comfortable; otherwise bodyweight + band.' }),
    ex('Goblet squat', { repsMin: 8, repsMax: 12, weight: 5, rest: 120, note: 'Dumbbell at chest if controlled; otherwise bodyweight.' }),
    ex('Romanian deadlift (RDL)', { repsMin: 10, repsMax: 12, weight: 5, rest: 120, note: 'One 5 kg dumbbell held with both hands. Go to 2 × 5 kg only if form is solid.' }),
    ex('Standing band hip abduction', { repsMin: 12, repsMax: 15, perSide: true, rest: 60, note: 'Light/medium band; slow movement.' }),
  ] };
  const b = { id: 'b', name: 'Upper body and core', short: 'B', days: [3], warmup: true, exercises: [
    ex('One-arm dumbbell row', { repsMin: 10, repsMax: 12, perSide: true, weight: 5, rest: 90, note: 'Use 1 kg or a band if 5 kg makes you twist or jerk.' }),
    ex('Dumbbell shoulder press', { repsMin: 10, repsMax: 12, weight: 1, rest: 75, note: 'Weight is per hand.' }),
    ex('Dumbbell floor press', { repsMin: 10, repsMax: 12, weight: 1, rest: 90, note: 'Per hand. Try 5 kg only if it feels comfortable and controlled.' }),
    ex('Biceps curl', { repsMin: 10, repsMax: 15, weight: 1, rest: 60, note: 'Per hand; slow lowering.' }),
    ex('Plank', { type: 'time', duration: 30, rest: 60, note: 'Stop before hips sag.' }),
    ex('Dead bug', { repsMin: 8, repsMax: 8, perSide: true, rest: 60, note: 'Slow and controlled.' }),
  ] };
  const c = { id: 'c', name: 'Glutes and legs', short: 'C', days: [5], warmup: true, exercises: [
    ex('Bulgarian split squat', { repsMin: 8, repsMax: 8, perSide: true, rest: 120, note: 'Add 1 kg per hand only when balance and form are steady.' }),
    ex('Dumbbell sumo squat', { repsMin: 10, repsMax: 12, weight: 5, rest: 120, note: 'Dumbbell held with both hands if controlled; otherwise bodyweight.' }),
    ex('Reverse lunge', { repsMin: 8, repsMax: 8, perSide: true, rest: 90, note: 'Later try 1 kg per hand if stable.' }),
    ex('Single-leg glute bridge', { repsMin: 8, repsMax: 10, perSide: true, rest: 75, note: 'Bodyweight first.' }),
    ex('Seated band abduction', { repsMin: 15, repsMax: 15, rest: 60, note: 'Light/medium band; keep torso still.' }),
  ] };
  return { version: 1, workouts: [warm, a, b, c], logs: [], settings: { sound: true } };
}

/* ---------- storage ---------- */
let data;
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    data = raw ? JSON.parse(raw) : defaultData();
  } catch (e) { data = defaultData(); }
  if (!data.settings) data.settings = { sound: true };
  if (!Array.isArray(data.logs)) data.logs = [];
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); }
  catch (e) { toast('Could not save. Storage may be full.'); }
}
function savePlayer() {
  try {
    if (player) localStorage.setItem(PLAYER_KEY, JSON.stringify(player));
    else localStorage.removeItem(PLAYER_KEY);
  } catch (e) { /* ignore */ }
}

/* ---------- helpers ---------- */
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => (n < 10 ? '0' : '') + n;
function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function parseYmd(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function mondayOf(d) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); const dow = x.getDay(); return addDays(x, dow === 0 ? -6 : 1 - dow); }
function todayYmd() { return ymd(new Date()); }
function fmtTime(sec) { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ':' + pad(sec % 60); }
function fmtKg(w) { return String(Math.round(w * 10) / 10); }
function fmtDate(d) { return MONTHS[d.getMonth()] + ' ' + d.getDate(); }
function wById(id) { return data.workouts.find((w) => w.id === id); }
function warmupW() { return data.workouts.find((w) => w.isWarmup); }
function mainWorkouts() { return data.workouts.filter((w) => !w.isWarmup); }
function plannedFor(dow) { return mainWorkouts().find((w) => (w.days || []).includes(dow)); }
function plannedCount() { return mainWorkouts().reduce((n, w) => n + (w.days || []).length, 0); }
function logsOn(dateStr) { return data.logs.filter((l) => l.date === dateStr); }
function repsText(e) {
  if (e.type === 'time') return fmtTime(e.duration);
  const r = e.repsMin === e.repsMax ? e.repsMin : e.repsMin + '–' + e.repsMax;
  return r + (e.perSide ? ' / side' : '') ;
}
function exSummary(e) {
  const parts = [(e.sets > 1 ? e.sets + ' × ' : '') + repsText(e)];
  if (e.weight > 0) parts.push(fmtKg(e.weight) + ' kg');
  if (e.rest > 0) parts.push('rest ' + fmtTime(e.rest));
  return parts.join(' · ');
}
function warmupFor(w) {
  const wu = warmupW();
  if (!wu || !w || w.isWarmup || !w.warmup) return [];
  return wu.exercises.filter((e) => !e.onlyBefore || e.onlyBefore === w.id);
}
function estMinutes(w) {
  let s = 0;
  const all = warmupFor(w).concat(w.exercises);
  all.forEach((e) => { s += e.sets * ((e.type === 'time' ? e.duration : (e.repsMax * (e.perSide ? 2 : 1) * 3.5)) + e.rest); });
  return Math.max(1, Math.round(s / 60));
}
function wLabel(w) { return w.isWarmup ? w.name : (w.short ? w.short + ' · ' : '') + w.name; }

function youtubeId(url) {
  if (!url) return '';
  const s = String(url).trim();
  const m = s.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (m) return m[1];
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  return '';
}
function lastFor(exId) {
  for (let i = data.logs.length - 1; i >= 0; i--) {
    const en = (data.logs[i].entries || []).find((x) => x.exId === exId);
    if (en && en.sets && en.sets.length) return en.sets[en.sets.length - 1];
  }
  return null;
}

let toastTimer;
function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.remove(), 2400);
}

/* ---------- routing ---------- */
let view = { name: 'week', week: ymd(mondayOf(new Date())) };
function go(v) { view = v; render(); window.scrollTo(0, 0); }

function render() {
  const app = document.getElementById('app');
  document.body.classList.toggle('player', view.name === 'player' || view.name === 'done');
  const fn = { week: vWeek, day: vDay, programs: vPrograms, edit: vEdit, exercise: vExercise, history: vHistory, settings: vSettings, player: vPlayer, done: vDone }[view.name] || vWeek;
  app.innerHTML = fn();
  renderTabs();
}
function renderTabs() {
  const on = { week: 'week', day: 'week', programs: 'programs', edit: 'programs', exercise: 'programs', settings: 'programs', history: 'history' }[view.name];
  document.getElementById('tabs').innerHTML =
    `<button class="tab ${on === 'week' ? 'on' : ''}" data-a="tab" data-v="week">${I.cal}Week</button>` +
    `<button class="tab ${on === 'programs' ? 'on' : ''}" data-a="tab" data-v="programs">${I.dumbbell}Workouts</button>` +
    `<button class="tab ${on === 'history' ? 'on' : ''}" data-a="tab" data-v="history">${I.chart}History</button>`;
}

/* ---------- week ---------- */
function dayStatus(dateStr) {
  const d = parseYmd(dateStr);
  const planned = plannedFor(d.getDay());
  const logs = logsOn(dateStr);
  const today = todayYmd();
  let status;
  if (logs.length) status = planned ? 'done' : 'extra';
  else if (planned) status = dateStr < today ? 'missed' : 'todo';
  else status = 'rest';
  return { d, planned, logs, status, isToday: dateStr === today };
}

function weekStats(mondayStr) {
  const mon = parseYmd(mondayStr);
  let done = 0, extra = 0;
  for (let i = 0; i < 7; i++) {
    const s = dayStatus(ymd(addDays(mon, i)));
    if (s.logs.length) { if (s.status === 'done') done++; else extra++; }
  }
  return { done, extra, total: done + extra };
}

function streak() {
  const goal = plannedCount();
  if (!goal) return 0;
  let mon = mondayOf(new Date());
  let n = 0;
  if (weekStats(ymd(mon)).total >= goal) n++;
  for (let i = 0; i < 520; i++) {
    mon = addDays(mon, -7);
    if (weekStats(ymd(mon)).total >= goal) n++; else break;
  }
  return n;
}

function vWeek() {
  const mon = parseYmd(view.week);
  const sun = addDays(mon, 6);
  const isThis = view.week === ymd(mondayOf(new Date()));
  const st = weekStats(view.week);
  const goal = plannedCount();
  const hit = goal > 0 && st.total >= goal;
  const bars = [];
  for (let i = 0; i < Math.max(goal, st.total); i++) bars.push(i < st.done ? 'done' : (i < st.total ? 'extra' : ''));
  const sk = streak();
  let rows = '';
  for (let i = 0; i < 7; i++) {
    const dateStr = ymd(addDays(mon, i));
    const s = dayStatus(dateStr);
    const dow = s.d.getDay();
    let t1, t2, dot;
    const logW = s.logs[0] ? (wById(s.logs[0].workoutId) || { name: s.logs[0].name, short: '' }) : null;
    if (s.status === 'done') { t1 = wLabel(logW); t2 = s.logs[0].manual ? 'Logged' : (s.logs[0].dur ? Math.round(s.logs[0].dur / 60) + ' min' : 'Done'); dot = `<span class="dot done">${I.check}</span>`; }
    else if (s.status === 'extra') { t1 = wLabel(logW); t2 = 'Extra day'; dot = `<span class="dot extra">${I.check}</span>`; }
    else if (s.status === 'missed') { t1 = 'Missed · ' + (s.planned.short || s.planned.name); t2 = s.planned.name; dot = `<span class="dot miss">${I.x}</span>`; }
    else if (s.status === 'todo') { t1 = wLabel(s.planned); t2 = (s.planned.warmup ? 'Warm-up + ' : '') + s.planned.exercises.length + ' exercises · ~' + estMinutes(s.planned) + ' min'; dot = `<span class="dot todo"></span>`; }
    else { t1 = 'Rest day'; t2 = ''; dot = ''; }
    const cls = 'day ' + (s.status === 'rest' ? 'rest' : s.status === 'missed' ? 'missed' : s.status === 'extra' ? 'extra' : '') + (s.isToday ? ' today' : '');
    rows += `<button class="${cls}" data-a="openDay" data-d="${dateStr}">
      <span class="dn">${DAY_SHORT[dow]}</span>
      <span class="grow"><div class="t1">${esc(t1)}</div>${t2 ? `<div class="t2">${esc(t2)}${s.isToday ? ' · today' : ''}</div>` : (s.isToday ? '<div class="t2">today</div>' : '')}</span>
      ${dot}</button>`;
  }
  return `
  <div class="between">
    <button class="icon-btn" data-a="weekNav" data-n="-1" aria-label="Previous week">${I.left}</button>
    <div style="text-align:center">
      <div class="caps">${isThis ? 'This week' : 'Week'}</div>
      <div style="font-size:18px;font-weight:700">${fmtDate(mon)} – ${fmtDate(sun)}</div>
    </div>
    <button class="icon-btn" data-a="weekNav" data-n="1" aria-label="Next week">${I.right}</button>
  </div>
  <div class="score">
    <div class="between" style="align-items:flex-end">
      <div><div class="big">${st.total}<span>/${goal}</span></div><div class="muted" style="font-size:14px;margin-top:6px">workouts this week</div></div>
      <div style="text-align:right">
        ${hit ? '<div style="font-size:13px;color:var(--accent);font-weight:700">Goal hit</div>' : ''}
        ${sk > 1 ? `<div class="small muted" style="margin-top:4px">${sk} weeks in a row</div>` : ''}
      </div>
    </div>
    <div class="bars">${bars.map((b) => `<div class="${b}"></div>`).join('')}</div>
  </div>
  <div class="stack mt">${rows}</div>
  ${isThis ? '' : '<button class="btn ghost small mt" data-a="weekToday">Back to this week</button>'}`;
}

/* ---------- day ---------- */
function vDay() {
  const s = dayStatus(view.date);
  const dow = s.d.getDay();
  const isToday = s.isToday;
  const isFuture = view.date > todayYmd();
  let w = view.pick ? wById(view.pick) : s.planned;
  let body = '';
  const logged = s.logs.map((l) => {
    const lw = wById(l.workoutId);
    return `<div class="item"><span class="thumb">${esc(lw ? lw.short || 'W' : '?')}</span><span class="grow"><div style="font-weight:600;font-size:14px">${esc(lw ? wLabel(lw) : l.name)}</div><div class="small muted">${l.manual ? 'Logged manually' : 'Done' + (l.dur ? ' · ' + Math.round(l.dur / 60) + ' min' : '')}</div></span><button class="link-btn muted" data-a="delLog" data-id="${l.id}">Remove</button></div>`;
  }).join('');
  if (logged) body += `<div class="card mt"><div class="caps">Done</div>${logged}</div>`;

  const options = mainWorkouts().map((x) => `<option value="${x.id}" ${w && x.id === w.id ? 'selected' : ''}>${esc(wLabel(x))}</option>`).join('');
  body += `<label class="f mt">Workout for this day<select class="input" data-a="pickWorkout">${s.planned ? '' : '<option value="">Choose a workout</option>'}${options}</select></label>`;

  if (w) {
    const wu = warmupFor(w);
    if (wu.length) {
      body += `<div class="card mt"><div class="between"><h2>Warm-up</h2><span class="small muted">${wu.length} moves</span></div>
      <div class="mt-s">${wu.map((e) => exRow(e, true)).join('')}</div></div>`;
    }
    body += `<div class="card mt"><div class="between"><h2>${esc(w.short ? 'Workout ' + w.short : w.name)}</h2><span class="small muted">${w.exercises.length} exercises</span></div>
      <div class="mt-s">${w.exercises.map((e) => exRow(e, false)).join('') || '<div class="empty">No exercises yet.</div>'}</div></div>`;
    if (!isFuture) {
      if (isToday) body += `<button class="btn mt" data-a="start" data-w="${w.id}">${I.play}Start ${wu.length ? 'warm-up + workout' : 'workout'}</button>`;
      body += `<button class="btn ghost small mt-s" data-a="manualLog" data-w="${w.id}">${isToday ? 'Already did it? Log as done' : 'Log as done'}</button>`;
    } else {
      body += `<p class="small muted mt">You can start this workout on the day itself.</p>`;
    }
  }
  return `
  <div class="between">
    <button class="icon-btn" data-a="back" aria-label="Back">${I.left}</button>
    <div class="muted" style="font-size:14px">${DAY_LONG[dow]} · ${fmtDate(s.d)}</div>
    ${w ? `<button class="icon-btn" data-a="editW" data-w="${w.id}" aria-label="Edit workout">${I.edit}</button>` : '<span style="width:44px"></span>'}
  </div>
  <h1 class="mt">${w ? esc(w.name) : (s.status === 'rest' ? 'Rest day' : '')}</h1>
  ${w ? `<div class="small muted mt-s">${s.planned && (!view.pick || view.pick === s.planned.id) ? 'Planned' : 'Extra workout'} · about ${estMinutes(w)} min</div>` : ''}
  ${body}`;
}

function exRow(e, compact) {
  const id = youtubeId(e.video);
  const thumb = id
    ? `<a class="thumb vid" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" aria-label="Watch ${esc(e.name)} on YouTube"><img src="https://i.ytimg.com/vi/${id}/default.jpg" alt=""></a>`
    : (compact ? '' : `<span class="thumb" aria-hidden="true">${I.dumbbell.replace('<svg', '<svg width="18" height="18"')}</span>`);
  return `<div class="item">${thumb}<span class="grow"><div style="font-size:14px;font-weight:600">${esc(e.name)}</div>${compact ? '' : `<div class="small muted">${esc(exSummary(e))}</div>`}</span>${compact ? `<span class="small muted">${esc(repsText(e))}</span>` : ''}</div>`;
}

/* ---------- programs ---------- */
function nextPlanned() {
  const now = new Date();
  for (let i = 0; i < 8; i++) {
    const d = addDays(now, i);
    const ds = ymd(d);
    const w = plannedFor(d.getDay());
    if (w && !logsOn(ds).length) return { w, d, i };
  }
  return null;
}
function vPrograms() {
  const n = nextPlanned();
  let hero = '';
  if (n) {
    const when = n.i === 0 ? 'Today' : n.i === 1 ? 'Tomorrow' : DAY_LONG[n.d.getDay()];
    const names = n.w.exercises.slice(0, 3).map((e) => `<span class="chip">${esc(e.name)}</span>`).join('') + (n.w.exercises.length > 3 ? `<span class="chip">+${n.w.exercises.length - 3} more</span>` : '');
    hero = `<div class="hero"><div class="caps">Up next · ${when}</div>
      <h2>${n.w.warmup ? 'Warm-up + ' : ''}${esc(n.w.short || n.w.name)}</h2>
      <div class="sub">${esc(n.w.name)} · ${n.w.exercises.length} exercises · about ${estMinutes(n.w)} min</div>
      <div class="chips">${names}</div>
      ${n.i === 0 ? `<button class="btn" data-a="start" data-w="${n.w.id}">${I.play}Start workout</button>` : `<button class="btn" data-a="openDay" data-d="${ymd(n.d)}">See the plan</button>`}</div>`;
  }
  const list = data.workouts.map((w) => {
    const days = w.isWarmup ? 'Before every workout' : ((w.days || []).length ? WEEK_ORDER.filter((d) => w.days.includes(d)).map((d) => DAY_LONG[d]).join(', ') : 'No day set');
    return `<div class="wk"><span class="thumb">${esc(w.short || w.name.charAt(0))}</span>
      <span class="grow"><div style="font-size:15px;font-weight:600">${esc(w.name)}</div><div class="small muted" style="margin-top:2px">${w.exercises.length} ${w.isWarmup ? 'moves' : 'exercises'} · ${esc(days)}</div></span>
      ${w.isWarmup ? '' : `<button class="icon-btn" style="background:var(--bg)" data-a="startAny" data-w="${w.id}" aria-label="Start ${esc(w.name)}">${I.play}</button>`}
      <button class="icon-btn" style="background:var(--bg)" data-a="editW" data-w="${w.id}" aria-label="Edit ${esc(w.name)}">${I.edit}</button></div>`;
  }).join('');
  return `
  <div class="between"><h1>Workouts</h1>
    <div class="row" style="gap:8px"><button class="icon-btn" data-a="settings" aria-label="Settings and backup">${I.gear}</button>
    <button class="icon-btn" style="background:var(--accent);color:var(--on-accent)" data-a="newW" aria-label="New workout">${I.plus}</button></div></div>
  ${hero}
  <div class="caps mt-l" style="margin-bottom:10px">Your workouts</div>
  <div class="stack">${list}</div>
  <button class="btn ghost mt" data-a="newW">${I.plus}New workout</button>`;
}

/* ---------- workout editor ---------- */
function vEdit() {
  const w = wById(view.w);
  if (!w) return vPrograms();
  const days = w.isWarmup ? '' : `<div class="mt"><div class="small muted" style="margin-bottom:6px">Days</div><div class="daychips">${WEEK_ORDER.map((d) => `<button class="${(w.days || []).includes(d) ? 'on' : ''}" data-a="toggleDay" data-d="${d}" aria-label="${DAY_LONG[d]}">${DAY_LETTER[d]}</button>`).join('')}</div></div>
    <label class="toggle mt"><span>Start with warm-up</span><input type="checkbox" data-a="toggleWarm" ${w.warmup ? 'checked' : ''}></label>`;
  const rows = w.exercises.map((e, i) => `<div class="item">
      <span class="grow"><div style="font-size:14px;font-weight:600">${i + 1} · ${esc(e.name)}</div><div class="small muted">${esc(exSummary(e))}${e.onlyBefore && wById(e.onlyBefore) ? ' · only before ' + esc(wById(e.onlyBefore).short || wById(e.onlyBefore).name) : ''}${youtubeId(e.video) ? ' · video' : ''}</div></span>
      <button class="mini" data-a="moveEx" data-i="${i}" data-n="-1" aria-label="Move up">${I.up}</button>
      <button class="mini" data-a="moveEx" data-i="${i}" data-n="1" aria-label="Move down">${I.down}</button>
      <button class="mini" data-a="editEx" data-e="${e.id}" aria-label="Edit ${esc(e.name)}">${I.edit}</button></div>`).join('');
  return `
  <div class="between">
    <button class="icon-btn" data-a="tab" data-v="programs" aria-label="Back">${I.left}</button>
    <div style="font-weight:700">Edit workout</div>
    <span style="width:44px"></span>
  </div>
  <div class="grid2 mt" style="grid-template-columns: 1fr 88px">
    <label class="f">Name<input class="input" data-a="wField" data-k="name" value="${esc(w.name)}"></label>
    <label class="f">Letter<input class="input" data-a="wField" data-k="short" maxlength="3" value="${esc(w.short || '')}"></label>
  </div>
  ${days}
  <div class="card mt"><div class="between"><h2>${w.isWarmup ? 'Moves' : 'Exercises'}</h2><span class="small muted">changes save automatically</span></div>
  <div class="mt-s">${rows || '<div class="empty">No exercises yet. Add the first one.</div>'}</div></div>
  <button class="btn mt" data-a="addEx">${I.plus}Add exercise</button>
  ${w.isWarmup ? '' : `<button class="btn ghost small mt-s" data-a="dupW">Duplicate this workout</button>
  <button class="btn danger small mt-s" data-a="delW">Delete workout</button>`}`;
}

function vExercise() {
  const w = wById(view.w);
  const e = w && w.exercises.find((x) => x.id === view.e);
  if (!e) return vEdit();
  const isTime = e.type === 'time';
  const vid = youtubeId(e.video);
  const others = mainWorkouts().map((x) => `<option value="${x.id}" ${e.onlyBefore === x.id ? 'selected' : ''}>Only before ${esc(wLabel(x))}</option>`).join('');
  return `
  <div class="between">
    <button class="icon-btn" data-a="backToW" aria-label="Back">${I.left}</button>
    <div style="font-weight:700">Exercise</div>
    <button class="link-btn" data-a="backToW">Done</button>
  </div>
  <label class="f mt">Name<input class="input" data-a="eField" data-k="name" value="${esc(e.name)}"></label>
  <div class="seg mt"><button class="${!isTime ? 'on' : ''}" data-a="eType" data-v="reps">Reps</button><button class="${isTime ? 'on' : ''}" data-a="eType" data-v="time">Time</button></div>
  <div class="grid3 mt">
    <label class="f">Sets<input class="input" type="number" inputmode="numeric" min="1" data-a="eField" data-k="sets" data-num="1" value="${e.sets}"></label>
    ${isTime
      ? `<label class="f" style="grid-column: span 2">Seconds per set<input class="input" type="number" inputmode="numeric" min="5" step="5" data-a="eField" data-k="duration" data-num="1" value="${e.duration}"></label>`
      : `<label class="f">Reps from<input class="input" type="number" inputmode="numeric" min="1" data-a="eField" data-k="repsMin" data-num="1" value="${e.repsMin}"></label>
         <label class="f">Reps to<input class="input" type="number" inputmode="numeric" min="1" data-a="eField" data-k="repsMax" data-num="1" value="${e.repsMax}"></label>`}
  </div>
  ${isTime ? '' : `<label class="toggle mt"><span>Per side / per leg</span><input type="checkbox" data-a="eCheck" data-k="perSide" ${e.perSide ? 'checked' : ''}></label>`}
  <div class="grid2 mt">
    <label class="f">Weight (kg, 0 = none)<input class="input" type="number" inputmode="decimal" min="0" step="0.5" data-a="eField" data-k="weight" data-num="1" value="${e.weight}"></label>
    <label class="f">Rest after each set (sec)<input class="input" type="number" inputmode="numeric" min="0" step="5" data-a="eField" data-k="rest" data-num="1" value="${e.rest}"></label>
  </div>
  <label class="f mt">Note<textarea class="input" data-a="eField" data-k="note" placeholder="Form cues, which band, per hand…">${esc(e.note)}</textarea></label>
  <label class="f mt">YouTube link<input class="input" data-a="eField" data-k="video" inputmode="url" placeholder="Paste a YouTube or Shorts link" value="${esc(e.video)}"></label>
  ${e.video && !vid ? '<div class="small" style="color:var(--miss);margin-top:6px">That doesn\'t look like a YouTube link.</div>' : ''}
  ${vid ? `<div class="mt-s">${videoBox(vid, e.name)}</div>` : ''}
  ${w.isWarmup ? `<label class="f mt">When<select class="input" data-a="eField" data-k="onlyBefore"><option value="">Before every workout</option>${others}</select></label>` : ''}
  <button class="btn danger small mt-l" data-a="delEx">Delete exercise</button>`;
}

function videoBox(id, name, tall) {
  return `<button class="video${tall ? ' tall' : ''}" data-a="playVid" data-vid="${id}" aria-label="Play ${esc(name)} video">
      <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt=""><span class="lbl">YouTube</span><span class="play">${I.play.replace('<svg', '<svg width="22" height="22"')}</span></button>
    <a class="yt-link" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">${I.ext}Open in YouTube</a>`;
}

/* ---------- history ---------- */
function vHistory() {
  const logs = data.logs.slice().sort((a, b) => (b.date + (b.at || '')).localeCompare(a.date + (a.at || '')));
  if (!logs.length) return `<h1>History</h1><div class="empty">Finished workouts show up here.</div>`;
  const items = logs.slice(0, 200).map((l) => {
    const d = parseYmd(l.date);
    const w = wById(l.workoutId);
    const details = (l.entries || []).filter((en) => en.sets && en.sets.length && !en.warmup).map((en) =>
      `<div class="small muted">${esc(en.name)}: ${en.sets.map((s) => en.type === 'time' ? fmtTime(s.secs) : (s.reps + (s.weight ? ' × ' + fmtKg(s.weight) + ' kg' : ''))).join(', ')}</div>`).join('');
    return `<div class="card"><div class="between"><div><div style="font-weight:700">${esc(w ? wLabel(w) : l.name)}</div>
      <div class="small muted">${DAY_SHORT[d.getDay()]} ${fmtDate(d)} ${d.getFullYear()}${l.manual ? ' · logged manually' : (l.dur ? ' · ' + Math.round(l.dur / 60) + ' min' : '')}</div></div>
      <button class="link-btn muted" data-a="delLog" data-id="${l.id}">Remove</button></div>
      ${details ? `<div class="mt-s">${details}</div>` : ''}</div>`;
  }).join('');
  return `<h1>History</h1><div class="stack mt">${items}</div>`;
}

/* ---------- settings ---------- */
function vSettings() {
  return `
  <div class="between">
    <button class="icon-btn" data-a="tab" data-v="programs" aria-label="Back">${I.left}</button>
    <div style="font-weight:700">Settings and backup</div>
    <span style="width:44px"></span>
  </div>
  <label class="toggle mt"><span>Sounds during workouts</span><input type="checkbox" data-a="toggleSound" ${data.settings.sound ? 'checked' : ''}></label>
  <div class="card mt">
    <h2>Backup</h2>
    <p class="small muted">Everything is stored only on this phone. Save a backup file now and then, for example to iCloud Drive, so you can restore it on a new phone.</p>
    <button class="btn small" data-a="export">Save backup file</button>
    <label class="btn ghost small mt-s" style="cursor:pointer">Restore from backup file<input type="file" accept="application/json,.json" data-a="import" style="display:none"></label>
  </div>
  <div class="card mt">
    <h2>Start over</h2>
    <p class="small muted">Deletes your history and puts back the original warm-up and workouts A, B and C.</p>
    <button class="btn danger small" data-a="reset">Reset everything</button>
  </div>
  <p class="small muted mt" style="text-align:center">${data.logs.length} workouts logged</p>`;
}

/* ---------- player ---------- */
let player = null;
let tickTimer = null;
let audioCtx = null;
let wakeLock = null;

function buildSteps(w) {
  const list = warmupFor(w).map((e) => ({ e, warm: true })).concat(w.exercises.map((e) => ({ e, warm: false })));
  const steps = [];
  list.forEach((item, idx) => {
    for (let s = 1; s <= Math.max(1, item.e.sets); s++) {
      steps.push({ k: 'ex', exId: item.e.id, warm: item.warm, set: s, sets: Math.max(1, item.e.sets), n: idx });
      const lastOverall = idx === list.length - 1 && s === Math.max(1, item.e.sets);
      if (lastOverall) continue;
      const nextIsMainStart = item.warm && list[idx + 1] && !list[idx + 1].warm && s === Math.max(1, item.e.sets);
      const rest = nextIsMainStart ? Math.max(item.e.rest, 30) : item.e.rest;
      if (rest > 0) steps.push({ k: 'rest', secs: rest, warmDone: nextIsMainStart });
    }
  });
  return { steps, count: list.length };
}
function findEx(id) {
  for (const w of data.workouts) { const e = w.exercises.find((x) => x.id === id); if (e) return e; }
  return null;
}

function startWorkout(wId) {
  const w = wById(wId);
  if (!w) return;
  if (!w.exercises.length && !warmupFor(w).length) { toast('Add exercises to this workout first.'); return; }
  unlockAudio();
  const b = buildSteps(w);
  player = { wId, date: todayYmd(), startedAt: Date.now(), steps: b.steps, total: b.count, i: 0, endAt: null, remain: null, val: {}, res: {} };
  enterStep();
  requestWake();
  go({ name: 'player' });
}

function cur() { return player.steps[player.i]; }
function stepVals(exId) {
  if (!player.val[exId]) {
    const e = findEx(exId) || {};
    const last = lastFor(exId);
    player.val[exId] = {
      reps: e.type === 'time' ? 0 : (last && last.reps ? last.reps : e.repsMax || 10),
      weight: e.weight || 0,
      secs: e.duration || 30,
    };
  }
  return player.val[exId];
}
function enterStep(startAt) {
  const s = cur();
  if (!s) return;
  player.remain = null;
  if (s.k === 'rest') { player.endAt = (startAt || Date.now()) + s.secs * 1000; player.beeped = {}; }
  else { player.endAt = null; player.beeped = {}; stepVals(s.exId); }
  savePlayer();
}
function record(s, secs) {
  const e = findEx(s.exId);
  if (!e) return;
  const v = stepVals(s.exId);
  if (!player.res[s.exId]) player.res[s.exId] = { exId: e.id, name: e.name, type: e.type, warm: s.warm, sets: [] };
  const set = e.type === 'time' ? { secs: Math.round(secs != null ? secs : v.secs) } : { reps: v.reps, weight: v.weight };
  player.res[s.exId].sets[s.set - 1] = set;
}
function advance(atTime) {
  player.i += 1;
  if (player.i >= player.steps.length) { finishWorkout(); return; }
  enterStep(atTime);
  render();
}
function finishWorkout() {
  const w = wById(player.wId);
  const entries = Object.values(player.res).map((r) => ({ exId: r.exId, name: r.name, type: r.type, warmup: r.warm, sets: r.sets.filter(Boolean) }));
  entries.forEach((en) => {
    const e = findEx(en.exId);
    const last = en.sets[en.sets.length - 1];
    if (e && last && e.type !== 'time' && last.weight != null) e.weight = last.weight;
  });
  const log = { id: uid(), date: player.date, workoutId: player.wId, name: w ? w.name : '', at: new Date().toISOString(), dur: Math.round((Date.now() - player.startedAt) / 1000), entries };
  data.logs.push(log);
  save();
  const summary = { name: w ? wLabel(w) : 'Workout', dur: log.dur, sets: entries.filter((x) => !x.warmup).reduce((n, x) => n + x.sets.length, 0) };
  player = null; savePlayer(); stopTick(); releaseWake();
  beep(880, 0.15); setTimeout(() => beep(1175, 0.25), 180);
  go({ name: 'done', summary });
}
function quitWorkout() {
  if (!confirm('End this workout? Sets so far won\'t be saved.')) return;
  player = null; savePlayer(); stopTick(); releaseWake();
  go({ name: 'week', week: ymd(mondayOf(new Date())) });
}
function finishEarly() {
  if (!confirm('Finish now and save what you\'ve done?')) return;
  finishWorkout();
}

function remainingMs() {
  if (player.endAt) return Math.max(0, player.endAt - Date.now());
  if (player.remain != null) return player.remain;
  return null;
}
function tick() {
  if (!player || view.name !== 'player') return;
  let changed = false;
  // Catch up by the clock, e.g. after coming back from YouTube.
  for (let guard = 0; guard < 50; guard++) {
    const s = cur();
    if (!s || !player.endAt || Date.now() < player.endAt) break;
    const endedAt = player.endAt;
    if (s.k === 'ex') record(s, stepVals(s.exId).secs);
    beep(1046, 0.35);
    player.i += 1;
    changed = true;
    if (player.i >= player.steps.length) { finishWorkout(); return; }
    enterStep(endedAt);
  }
  if (changed) { savePlayer(); render(); return; }
  const ms = remainingMs();
  if (player.endAt && ms != null) {
    const sec = Math.ceil(ms / 1000);
    if (sec <= 3 && sec >= 1 && !player.beeped[sec]) { player.beeped[sec] = 1; beep(660, 0.12); }
    updateTimerDom(ms);
  }
}
function startTick() { if (!tickTimer) tickTimer = setInterval(tick, 200); }
function stopTick() { clearInterval(tickTimer); tickTimer = null; }

function totalFor(s) { if (s.k === 'rest') return s.secs; return stepVals(s.exId).secs; }
function updateTimerDom(ms) {
  const t = document.getElementById('tleft');
  if (!t) return;
  t.textContent = fmtTime(Math.ceil(ms / 1000));
  const arc = document.getElementById('tarc');
  if (arc) {
    const total = (arc.dataset.total || 1) * 1000;
    const circ = Number(arc.dataset.c);
    arc.setAttribute('stroke-dashoffset', String(circ * (1 - Math.min(1, ms / total))));
  }
}
function ring(ms, total, color, label, sub) {
  const r = 88, c = 2 * Math.PI * r;
  const off = c * (1 - Math.min(1, ms / (total * 1000)));
  return `<div class="ring"><svg width="200" height="200" viewBox="0 0 200 200" aria-hidden="true">
    <circle cx="100" cy="100" r="${r}" fill="none" stroke="#E6DCCF" stroke-width="12"/>
    <circle id="tarc" data-total="${total}" data-c="${c}" cx="100" cy="100" r="${r}" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 100 100)"/></svg>
    <div class="c">${label ? `<div class="ex-label">${label}</div>` : ''}<div class="t" id="tleft">${fmtTime(Math.ceil(ms / 1000))}</div>${sub ? `<div class="small muted" style="margin-top:6px">${sub}</div>` : ''}</div></div>`;
}

function nextExStep(from) {
  for (let j = from; j < player.steps.length; j++) if (player.steps[j].k === 'ex') return player.steps[j];
  return null;
}

function vPlayer() {
  if (!player) return vWeek();
  startTick();
  const w = wById(player.wId);
  const s = cur();
  const exSteps = player.steps.map((x, j) => ({ x, j })).filter((o) => o.x.k === 'ex');
  const curN = s.k === 'ex' ? s.n : (nextExStep(player.i) || {}).n;
  const prog = Array.from({ length: player.total }, (_, k) => `<div class="${k < curN ? 'd' : k === curN ? 'c' : ''}"></div>`).join('');
  const elapsed = Math.floor((Date.now() - player.startedAt) / 60000);
  const top = `<div class="between">
      <button class="icon-btn" data-a="quit" aria-label="End workout">${I.x}</button>
      <div style="text-align:center"><div class="small muted">${esc(w ? (w.warmup ? 'Warm-up + ' : '') + (w.short || w.name) : '')}</div>
      <div style="font-size:14px;font-weight:600">${s.k === 'rest' ? 'Rest' : (s.warm ? 'Warm-up' : 'Exercise')} · ${(curN || 0) + 1} of ${player.total}</div></div>
      <button class="link-btn" data-a="finishEarly" style="font-size:14px">Finish</button></div>
    <div class="progress">${prog}</div>`;

  if (s.k === 'rest') {
    const nx = nextExStep(player.i + 1);
    const ne = nx && findEx(nx.exId);
    const ms = remainingMs();
    const vid = ne && youtubeId(ne.video);
    const nv = nx && stepVals(nx.exId);
    return `${top}
    <div class="ring-wrap mt">
      <button class="adj" data-a="adj" data-n="-15" aria-label="15 seconds less">−15s</button>
      ${ring(ms, Math.max(s.secs, Math.ceil(ms / 1000)), '#C98E9B', s.warmDone ? 'Warm-up done' : 'Rest', player.endAt ? '' : 'paused')}
      <button class="adj" data-a="adj" data-n="15" aria-label="15 seconds more">+15s</button>
    </div>
    ${ne ? `<div class="card mt"><div class="caps">Up next</div>
      ${vid ? `<div class="mt-s">${videoBox(vid, ne.name)}</div>` : ''}
      <div class="ex-name" style="font-size:24px;margin-top:8px">${esc(ne.name)}</div>
      <div class="muted" style="font-size:14px;margin-top:2px">Set ${nx.set} of ${nx.sets} · ${esc(ne.type === 'time' ? fmtTime(nv.secs) : repsText(ne))}${ne.type !== 'time' && nv.weight ? ' · ' + fmtKg(nv.weight) + ' kg' : ''}</div>
      ${ne.note ? `<div class="small muted mt-s">${esc(ne.note)}</div>` : ''}</div>` : ''}
    <div class="row mt" style="gap:10px">
      <button class="btn ghost" data-a="pause">${player.endAt ? 'Pause' : 'Resume'}</button>
      <button class="btn" data-a="skip">Skip rest</button>
    </div>`;
  }

  const e = findEx(s.exId);
  if (!e) { return `${top}<div class="empty">This exercise was deleted.</div><button class="btn" data-a="skip">Next</button>`; }
  const v = stepVals(s.exId);
  const vid = youtubeId(e.video);
  const nx = nextExStep(player.i + 1);
  const ne = nx && findEx(nx.exId);
  const restAfter = player.steps[player.i + 1] && player.steps[player.i + 1].k === 'rest' ? player.steps[player.i + 1].secs : 0;
  const nextLine = ne ? `<div class="next"><span class="small muted">Next</span><span class="grow">${restAfter ? 'Rest ' + fmtTime(restAfter) + ', then ' : ''}<b>${nx.exId === s.exId ? 'set ' + nx.set : esc(ne.name)}</b></span></div>` : `<div class="next"><span class="small muted">Next</span><span class="grow"><b>Finish</b></span></div>`;
  const head = `<div class="mt">${vid ? videoBox(vid, e.name) : ''}</div>
    <div class="mt">
      <div class="ex-label">${s.warm ? 'Warm-up' : 'Set ' + s.set + ' of ' + s.sets} · ${e.type === 'time' ? 'Hold' : 'Reps'}</div>
      <div class="ex-name">${esc(e.name)}</div>
      <div class="muted" style="font-size:14px;margin-top:4px">${e.type === 'time' ? 'Target ' + fmtTime(e.duration) : 'Target ' + esc(repsText(e))}${e.note ? ' · ' + esc(e.note) : ''}</div>
    </div>`;

  if (e.type === 'time') {
    const running = !!player.endAt;
    const started = running || player.remain != null;
    const ms = started ? remainingMs() : v.secs * 1000;
    return `${top}${head}
    <div class="ring-wrap">
      <button class="adj" data-a="adj" data-n="-5" aria-label="5 seconds less">−5s</button>
      ${ring(ms, Math.max(v.secs, Math.ceil(ms / 1000)), '#7A1F35', '', started ? (running ? '' : 'paused') : 'tap start when ready')}
      <button class="adj" data-a="adj" data-n="5" aria-label="5 seconds more">+5s</button>
    </div>
    ${nextLine}
    <div class="controls">
      <button class="round" data-a="prev" aria-label="Previous">${I.prev}</button>
      <button class="round main" data-a="${started ? 'pause' : 'go'}" aria-label="${running ? 'Pause' : 'Start'}">${running ? I.pause : I.play}</button>
      <button class="round" data-a="skip" aria-label="Skip">${I.skip}</button>
    </div>`;
  }

  const last = lastFor(e.id);
  const showW = v.weight > 0 || v.showW;
  return `${top}${head}
    <div class="grid2 mt">
      <div class="stepper"><div class="small muted">Reps done</div>
        <div class="between mt-s"><button data-a="val" data-k="reps" data-n="-1" aria-label="One rep less">−</button><span class="val">${v.reps}</span><button data-a="val" data-k="reps" data-n="1" aria-label="One rep more">+</button></div></div>
      ${showW ? `<div class="stepper"><div class="small muted">Weight</div>
        <div class="between mt-s"><button data-a="val" data-k="weight" data-n="-1" aria-label="Less weight">−</button><span class="val">${fmtKg(v.weight)}<small>kg</small></span><button data-a="val" data-k="weight" data-n="1" aria-label="More weight">+</button></div></div>`
      : `<button class="stepper" style="border:1px dashed var(--line);text-align:left" data-a="addW"><div class="small muted">Weight</div><div style="font-weight:600;margin-top:14px;color:var(--accent)">Bodyweight · add</div></button>`}
    </div>
    <div class="between small muted mt-s"><span>${last ? 'Last time: ' + last.reps + (last.weight ? ' × ' + fmtKg(last.weight) + ' kg' : '') : 'First time doing this one'}</span>
      <span class="row" style="gap:6px">${!showW ? '' : [1, 2, 5].map((k) => `<button class="mini" style="width:auto;padding:0 10px;font-size:12px" data-a="setW" data-v="${k}">${k} kg</button>`).join('')}</span></div>
    ${nextLine}
    <div class="row mt" style="gap:10px">
      <button class="round" data-a="prev" aria-label="Previous">${I.prev}</button>
      <button class="btn grow" style="height:60px;border-radius:30px;font-size:17px" data-a="doneSet">${I.check.replace('<svg', '<svg width="20" height="20"')}${restAfter ? 'Done, start rest' : 'Done'}</button>
    </div>`;
}

function vDone() {
  const s = view.summary || {};
  return `<div style="text-align:center;padding-top:12vh">
    <div style="width:88px;height:88px;border-radius:44px;background:var(--accent);color:var(--on-accent);display:flex;align-items:center;justify-content:center;margin:0 auto">${I.check.replace('<svg', '<svg width="40" height="40"')}</div>
    <h1 class="mt-l">Workout done</h1>
    <p class="muted">${esc(s.name)} · ${Math.max(1, Math.round((s.dur || 0) / 60))} min · ${s.sets || 0} sets</p>
    <p class="small muted">Today is ticked off in your week.</p>
    <button class="btn mt-l" data-a="tab" data-v="week">See my week</button></div>`;
}

/* ---------- sound and screen ---------- */
function unlockAudio() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const b = audioCtx.createBuffer(1, 1, 22050);
    const src = audioCtx.createBufferSource(); src.buffer = b; src.connect(audioCtx.destination); src.start(0);
  } catch (e) { /* no audio */ }
}
function beep(freq, dur) {
  if (!data.settings.sound || !audioCtx) return;
  try {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.35, audioCtx.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + dur + 0.05);
  } catch (e) { /* ignore */ }
  try { if (navigator.vibrate) navigator.vibrate(60); } catch (e) { /* ignore */ }
}
async function requestWake() {
  try { if ('wakeLock' in navigator && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); } } catch (e) { wakeLock = null; }
}
function releaseWake() { try { if (wakeLock) wakeLock.release(); } catch (e) { /* ignore */ } wakeLock = null; }

/* ---------- actions ---------- */
function editingW() { return wById(view.w); }
function editingE() { const w = editingW(); return w && w.exercises.find((x) => x.id === view.e); }

const actions = {
  tab(el) { const v = el.dataset.v; go(v === 'week' ? { name: 'week', week: ymd(mondayOf(new Date())) } : { name: v }); },
  back() { go({ name: 'week', week: view.fromWeek || ymd(mondayOf(new Date())) }); },
  weekNav(el) { go({ name: 'week', week: ymd(addDays(parseYmd(view.week), 7 * Number(el.dataset.n))) }); },
  weekToday() { go({ name: 'week', week: ymd(mondayOf(new Date())) }); },
  openDay(el) { go({ name: 'day', date: el.dataset.d, fromWeek: view.name === 'week' ? view.week : ymd(mondayOf(parseYmd(el.dataset.d))) }); },
  start(el) { startWorkout(el.dataset.w); },
  startAny(el) { startWorkout(el.dataset.w); },
  manualLog(el) {
    data.logs.push({ id: uid(), date: view.date, workoutId: el.dataset.w, name: (wById(el.dataset.w) || {}).name || '', at: new Date().toISOString(), manual: true, entries: [] });
    save(); toast('Logged'); render();
  },
  delLog(el) {
    if (!confirm('Remove this workout from your log?')) return;
    data.logs = data.logs.filter((l) => l.id !== el.dataset.id); save(); render();
  },
  editW(el) { go({ name: 'edit', w: el.dataset.w }); },
  newW() {
    const used = data.workouts.map((w) => w.short);
    let letter = 'D'; for (const L of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') { if (!used.includes(L)) { letter = L; break; } }
    const w = { id: uid(), name: 'New workout', short: letter, days: [], warmup: true, exercises: [] };
    data.workouts.push(w); save(); go({ name: 'edit', w: w.id });
  },
  dupW() {
    const w = editingW(); if (!w) return;
    const used = data.workouts.map((x) => x.short);
    let letter = ''; for (const L of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') { if (!used.includes(L)) { letter = L; break; } }
    const copy = JSON.parse(JSON.stringify(w));
    copy.id = uid(); copy.short = letter; copy.name = w.name + ' (copy)'; copy.days = [];
    copy.exercises.forEach((e) => { e.id = uid(); });
    data.workouts.push(copy); save(); toast('Copy made. Give it a day and a name.'); go({ name: 'edit', w: copy.id });
  },
  delW() {
    const w = editingW(); if (!w) return;
    if (!confirm('Delete "' + w.name + '"? Your history stays.')) return;
    data.workouts = data.workouts.filter((x) => x.id !== w.id);
    const wu = warmupW(); if (wu) wu.exercises.forEach((e) => { if (e.onlyBefore === w.id) e.onlyBefore = ''; });
    save(); go({ name: 'programs' });
  },
  toggleDay(el) {
    const w = editingW(); const d = Number(el.dataset.d);
    w.days = w.days || [];
    if (w.days.includes(d)) w.days = w.days.filter((x) => x !== d);
    else {
      const other = plannedFor(d);
      if (other && other.id !== w.id) { other.days = other.days.filter((x) => x !== d); toast(DAY_LONG[d] + ' moved from ' + (other.short || other.name)); }
      w.days.push(d);
    }
    save(); render();
  },
  addEx() {
    const w = editingW();
    const e = ex('New exercise', { sets: w.isWarmup ? 1 : 2, rest: w.isWarmup ? 0 : 60 });
    w.exercises.push(e); save(); go({ name: 'exercise', w: w.id, e: e.id });
  },
  editEx(el) { go({ name: 'exercise', w: view.w, e: el.dataset.e }); },
  moveEx(el) {
    const w = editingW(); const i = Number(el.dataset.i); const j = i + Number(el.dataset.n);
    if (j < 0 || j >= w.exercises.length) return;
    const t = w.exercises[i]; w.exercises[i] = w.exercises[j]; w.exercises[j] = t; save(); render();
  },
  backToW() { const e = editingE(); if (e && !e.name.trim()) e.name = 'Exercise'; save(); go({ name: 'edit', w: view.w }); },
  eType(el) { const e = editingE(); e.type = el.dataset.v; save(); render(); },
  delEx() {
    const w = editingW(); const e = editingE();
    if (!confirm('Delete "' + e.name + '"?')) return;
    w.exercises = w.exercises.filter((x) => x.id !== e.id); save(); go({ name: 'edit', w: w.id });
  },
  playVid(el) {
    const id = el.dataset.vid;
    const box = document.createElement('div');
    box.className = el.className;
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?playsinline=1&autoplay=1&rel=0&modestbranding=1" title="Exercise video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    el.replaceWith(box);
  },
  settings() { go({ name: 'settings' }); },
  export() { exportBackup(); },
  reset() {
    if (!confirm('Reset everything? Your history and changes will be deleted.')) return;
    if (!confirm('Really? This cannot be undone. Save a backup first if unsure.')) return;
    data = defaultData(); save(); toast('Reset done'); go({ name: 'week', week: ymd(mondayOf(new Date())) });
  },
  /* player */
  quit() { quitWorkout(); },
  finishEarly() { finishEarly(); },
  go() { unlockAudio(); const v = stepVals(cur().exId); player.endAt = Date.now() + v.secs * 1000; player.beeped = {}; savePlayer(); requestWake(); render(); },
  pause() {
    if (player.endAt) { player.remain = Math.max(0, player.endAt - Date.now()); player.endAt = null; }
    else if (player.remain != null) { player.endAt = Date.now() + player.remain; player.remain = null; }
    savePlayer(); render();
  },
  adj(el) {
    const n = Number(el.dataset.n);
    const s = cur();
    if (s.k === 'ex') { const v = stepVals(s.exId); v.secs = Math.max(5, v.secs + n); }
    else s.secs = Math.max(5, s.secs + n);
    if (player.endAt) player.endAt = Math.max(Date.now() + 1000, player.endAt + n * 1000);
    else if (player.remain != null) player.remain = Math.max(1000, player.remain + n * 1000);
    savePlayer(); render();
  },
  val(el) {
    const s = cur(); const v = stepVals(s.exId); const k = el.dataset.k; const n = Number(el.dataset.n);
    v[k] = Math.max(0, Math.round((v[k] + n) * 10) / 10); savePlayer(); render();
  },
  addW() { const v = stepVals(cur().exId); v.showW = true; savePlayer(); render(); },
  setW(el) { const v = stepVals(cur().exId); v.weight = Number(el.dataset.v); savePlayer(); render(); },
  doneSet() { unlockAudio(); record(cur()); advance(); },
  skip() {
    const s = cur();
    if (s.k === 'ex') {
      const e = findEx(s.exId);
      if (e && e.type === 'time' && (player.endAt || player.remain != null)) record(s, stepVals(s.exId).secs - remainingMs() / 1000);
    }
    advance();
  },
  prev() {
    let j = player.i - 1;
    while (j >= 0 && player.steps[j].k !== 'ex') j--;
    if (j < 0) return;
    player.i = j; enterStep(); render();
  },
};

function exportBackup() {
  const json = JSON.stringify(data, null, 1);
  const name = 'winter-arc-backup-' + todayYmd() + '.json';
  const file = new File([json], name, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    navigator.share({ files: [file], title: 'Winter Arc backup' }).catch(() => {});
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function importBackup(file) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!d || !Array.isArray(d.workouts) || !Array.isArray(d.logs)) throw new Error('bad');
      if (!confirm('Replace everything on this phone with this backup?')) return;
      data = d; if (!data.settings) data.settings = { sound: true }; save(); toast('Backup restored'); go({ name: 'week', week: ymd(mondayOf(new Date())) });
    } catch (e) { toast('That file is not a workout backup.'); }
  };
  r.readAsText(file);
}

/* ---------- events ---------- */
document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-a]');
  if (!el || el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') return;
  const fn = actions[el.dataset.a];
  if (fn) { ev.preventDefault(); fn(el); }
});
document.addEventListener('input', (ev) => {
  const el = ev.target;
  const a = el.dataset && el.dataset.a;
  if (a === 'wField') { const w = editingW(); w[el.dataset.k] = el.value; save(); }
  if (a === 'eField' && el.tagName !== 'SELECT') {
    const e = editingE(); const k = el.dataset.k;
    if (el.dataset.num) { const n = parseFloat(String(el.value).replace(',', '.')); if (!isNaN(n)) e[k] = Math.max(0, n); }
    else e[k] = el.value;
    if (k === 'repsMin' && e.repsMax < e.repsMin) e.repsMax = e.repsMin;
    if (k === 'sets' && e.sets < 1) e.sets = 1;
    save();
  }
});
document.addEventListener('change', (ev) => {
  const el = ev.target;
  const a = el.dataset && el.dataset.a;
  if (a === 'eField' && el.tagName === 'SELECT') { editingE()[el.dataset.k] = el.value; save(); }
  if (a === 'eField' && el.dataset.k === 'video') render();
  if (a === 'eField' && el.dataset.num) render();
  if (a === 'eCheck') { editingE()[el.dataset.k] = el.checked; save(); }
  if (a === 'toggleWarm') { editingW().warmup = el.checked; save(); }
  if (a === 'toggleSound') { data.settings.sound = el.checked; save(); }
  if (a === 'pickWorkout') { view.pick = el.value || null; render(); }
  if (a === 'import' && el.files && el.files[0]) importBackup(el.files[0]);
});
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    if (player) { requestWake(); tick(); if (view.name === 'player') render(); }
    else if (view.name === 'week') render();
  }
});

/* ---------- start ---------- */
load();
try {
  const p = localStorage.getItem(PLAYER_KEY);
  if (p) { player = JSON.parse(p); if (player && player.steps && player.steps[player.i]) view = { name: 'player' }; else player = null; }
} catch (e) { player = null; }
save();
render();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
