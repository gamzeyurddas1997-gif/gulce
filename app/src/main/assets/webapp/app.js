/* Gülce — Ücretsiz, gizlilik odaklı, sade gül tonlarında döngü takvimi */

const STORAGE_KEY = 'gulce_takvim_v1';

/* ---------- Reklam Yapılandırması (Google AdMob) ---------- */
const AD_CONFIG = {
  appId: 'ca-app-pub-7014091731996245~9658613456',
  bannerUnitId: 'ca-app-pub-7014091731996245/1919724239',       // gulce_banner (üst küçük banner)
  interstitialUnitId: 'ca-app-pub-7014091731996245/8289691464', // gulce_gecis (geçiş reklamı)
  interstitialMinMs: 3 * 60 * 1000,                             // En az 3 dakika aktif kullanım sonrası göster
  nonPersonalizedOnly: true                                     // Sağlık verisi gizliliği için npa=1 (kişiselleştirilmemiş)
};

const MONTHS_TR = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
];
const MONTHS_SHORT_TR = [
  'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz',
  'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'
];
const DAYS_TR = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

const AVAILABLE_TAGS = [
  'Stres', 'Seyahat', 'Hastalık', 'İlaç',
  'Kramp', 'Baş ağrısı', 'Şişkinlik', 'Yorgun', 'İyi'
];

const PHASE_TIPS = {
  period: {
    label: 'Regl Haftası',
    badge: '🌸 Regl Fazı',
    badgeClass: '',
    intro: 'Bu hafta bedenine biraz daha yumuşak davran. Dinlenme, sıcaklık ve nazik bakım en iyi dostun.',
    tips: [
      { icon: '🍵', title: 'Sıcaklık ve bitki çayı', text: 'Papatya, rezene veya zencefil çayı ile karın bölgesine ılık su torbası gevşemeye yardımcı olur.' },
      { icon: '🥬', title: 'Demir ve su desteği', text: 'Ispanak, mercimek, hurma ve bol su enerji düşüşünü hafifletir; kafeini biraz azaltmak iyi gelebilir.' },
      { icon: '🧘‍♀️', title: 'Hafif esneme', text: 'Ağır antrenman yerine kısa yürüyüş veya bel-kalça açıcı yumuşak esnemeler krampı yatıştırır.' },
      { icon: '😴', title: 'Erken uyku', text: 'Bu birkaç gün uyku sürene 30–60 dakika eklemek ruh halini belirgin şekilde dengeler.' }
    ]
  },
  follicular: {
    label: 'Enerji Haftası',
    badge: '🌿 Foliküler Faz',
    badgeClass: 'leaf',
    intro: 'Enerjinin ve odaklanmanın yavaşça yükseldiği taze bir dönem. Yeni alışkanlıklar için harika bir zaman!',
    tips: [
      { icon: '🥗', title: 'Taze ve renkli öğünler', text: 'Mevsim yeşillikleri, protein ve probiyotik gıdalar (yoğurt, kefir) hafiflik hissini destekler.' },
      { icon: '🚶‍♀️', title: 'Aktif hareket', text: 'Tempolu yürüyüş, dans, pilates veya bisiklet bu dönemde çok daha keyifli geçer.' },
      { icon: '✨', title: 'Plan ve üretim', text: 'Ertelediğin işleri ve yaratıcı projeleri planlamak için en verimli günlerindesin.' }
    ]
  },
  ovulation: {
    label: 'Yumurtlama',
    badge: '🦋 Yumurtlama Dönemi',
    badgeClass: 'leaf',
    intro: 'Döngünün orta noktası. Çoğu kişi bu günlerde kendini daha canlı, sosyal ve dengeli hisseder.',
    tips: [
      { icon: '💧', title: 'Bol su ve lif', text: 'Su tüketimini yüksek tutmak ve lifli sebze-meyve eklemek hafif şişkinliği önler.' },
      { icon: '🌸', title: 'Sosyal ve dışa dönük', text: 'Önemli görüşmeler, buluşmalar veya tempolu aktiviteler için enerjin zirveye yakın olabilir.' },
      { icon: '📝', title: 'Beden sinyallerini not et', text: 'Hafif tek taraflı hassasiyet veya değişimler yaşarsan takvime küçük bir not bırakmak faydalıdır.' }
    ]
  },
  luteal: {
    label: 'PMS & Hazırlık',
    badge: '🌷 Hazırlık Haftası',
    badgeClass: 'peach',
    intro: 'Yeni döngü yaklaşırken tempo biraz yavaşlayabilir. Küçük hazırlıklar önümüzdeki haftayı çok rahatlatır.',
    tips: [
      { icon: '🍫', title: 'Magnezyum ve dengeli atıştırmalık', text: 'Kabak çekirdeği, badem, muz ve bitter çikolata tatlı isteğini daha dengeli karşılar.' },
      { icon: '🧂', title: 'Tuzu biraz azalt', text: 'Şişkinlik ve gerginliği azaltmak için akşam saatlerinde tuzlu yiyecekleri ve fazla kafeini sınırla.' },
      { icon: '👜', title: '1 gün öncesi küçük hazırlık', text: 'Çantana yedek ped, ağrı kesici ve su koymak ertesi güne sakin başlamanı sağlar.' },
      { icon: '🕯️', title: 'Stres ve sınırlar', text: 'Kendine akşamları ekransız 20 dakika sessiz zaman ayırmak PMS gerginliğini yumuşatır.' }
    ]
  }
};

/* ---------- Date Helpers (local timezone safe) ---------- */
function pad2(n) {
  return String(n).padStart(2, '0');
}
function toISO(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}
function parseISO(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}
function addDays(iso, days) {
  const d = parseISO(iso);
  d.setDate(d.getDate() + days);
  return toISO(d);
}
function diffDays(isoA, isoB) {
  // isoB - isoA in calendar days
  const a = parseISO(isoA);
  const b = parseISO(isoB);
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcB - utcA) / 86400000);
}
function todayISO() {
  return toISO(new Date());
}
function formatShortDate(iso) {
  const d = parseISO(iso);
  return `${d.getDate()} ${MONTHS_TR[d.getMonth()]}`;
}
function formatLongDate(iso) {
  const d = parseISO(iso);
  return `${d.getDate()} ${MONTHS_TR[d.getMonth()]} ${DAYS_TR[d.getDay()]}`;
}
function formatFullDate(iso) {
  const d = parseISO(iso);
  return `${d.getDate()} ${MONTHS_TR[d.getMonth()]} ${d.getFullYear()}`;
}

/* ---------- Realistic 12-Month Sample Dataset ---------- */
function buildSampleState() {
  const today = todayISO();
  // Anchor last period start 28 days ago so with a 29-day average the next predicted start is tomorrow (1 day reminder!)
  const latestStart = addDays(today, -28);
  // Cycle lengths going backwards from latestStart (12 gaps across the past year)
  const intervalsBack = [29, 28, 33, 28, 29, 23, 28, 29, 32, 28, 29];
  const durations = [5, 5, 6, 5, 4, 5, 5, 5, 6, 5, 5, 5];

  const starts = [latestStart];
  let cursor = latestStart;
  for (const gap of intervalsBack) {
    cursor = addDays(cursor, -gap);
    starts.unshift(cursor);
  }

  const periods = starts.map((s, idx) => ({
    start: s,
    end: addDays(s, durations[idx] - 1)
  }));

  // Attach thoughtful realistic notes/tags to the deviation cycles
  const dayLogs = {};
  // Cycle with 33-day gap (index starts.length - 3) -> Stres
  const stressIdx = starts.length - 3;
  if (starts[stressIdx]) {
    dayLogs[starts[stressIdx]] = {
      tags: ['Stres', 'Yorgun'],
      note: 'İş ve sorumluluklar bu ay yoğundu, birkaç gün gecikmeli geldi.'
    };
  }
  // Cycle with 23-day gap (index starts.length - 6) -> Seyahat
  const travelIdx = starts.length - 6;
  if (starts[travelIdx]) {
    dayLogs[starts[travelIdx]] = {
      tags: ['Seyahat', 'Kramp'],
      note: 'Uzun yolculuk sonrası normalden erken başladı.'
    };
  }
  // Cycle with 32-day gap (index starts.length - 9) -> Hastalık & İlaç
  const sickIdx = starts.length - 9;
  if (starts[sickIdx]) {
    dayLogs[starts[sickIdx]] = {
      tags: ['Hastalık', 'İlaç', 'Baş ağrısı'],
      note: 'Soğuk algınlığı ve antibiyotik sonrası 4 gün kaydı.'
    };
  }
  // Recent cozy note
  dayLogs[addDays(today, -1)] = {
    tags: ['Şişkinlik'],
    note: 'Akşam papatya çayı iyi geldi.'
  };

  return {
    isDemo: true,
    periods,
    dayLogs,
    settings: {
      reminderEnabled: true,
      daysBefore: 1,
      reminderTime: '09:00',
      discreetMode: true,
      autoAverage: true,
      defaultCycleLength: 28,
      defaultPeriodDuration: 5,
      showAds: true
    }
  };
}

function buildEmptyState() {
  return {
    isDemo: false,
    periods: [],
    dayLogs: {},
    settings: {
      reminderEnabled: true,
      daysBefore: 1,
      reminderTime: '09:00',
      discreetMode: true,
      autoAverage: true,
      defaultCycleLength: 28,
      defaultPeriodDuration: 5,
      showAds: true
    }
  };
}

function normalizePeriods(periods) {
  const sorted = [...periods]
    .filter((p) => p && p.start)
    .map((p) => ({
      start: p.start,
      end: p.end && p.end >= p.start ? p.end : p.start
    }))
    .sort((a, b) => a.start.localeCompare(b.start));

  // Merge overlapping or adjacent (1-day gap or contiguous)
  const merged = [];
  for (const p of sorted) {
    if (!merged.length) {
      merged.push({ ...p });
      continue;
    }
    const last = merged[merged.length - 1];
    if (diffDays(last.end, p.start) <= 1) {
      if (p.end > last.end) last.end = p.end;
    } else {
      merged.push({ ...p });
    }
  }
  return merged;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const sample = buildSampleState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));
      return sample;
    }
    const parsed = JSON.parse(raw);
    const defaults = buildEmptyState().settings;
    return {
      isDemo: Boolean(parsed.isDemo),
      periods: normalizePeriods(parsed.periods || []),
      dayLogs: parsed.dayLogs || {},
      settings: { ...defaults, ...(parsed.settings || {}) }
    };
  } catch {
    return buildSampleState();
  }
}

const isAndroidNative = Boolean(window.GulceAndroid && typeof window.GulceAndroid.postMessage === 'function');
const isIOSNative = Boolean(
  window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.gulceNative
);
const isNativeApp = isAndroidNative || isIOSNative;

if (isNativeApp) {
  document.documentElement.classList.add('native-app');
}

function postToNative(payload) {
  try {
    if (isAndroidNative) {
      window.GulceAndroid.postMessage(JSON.stringify(payload));
      return true;
    }
    if (isIOSNative) {
      window.webkit.messageHandlers.gulceNative.postMessage(payload);
      return true;
    }
  } catch {}
  return false;
}

function syncNativeState() {
  if (!isNativeApp) return;
  const stats = computeStats();
  postToNative({
    type: 'sync',
    showAds: Boolean(state.settings.showAds),
    reminderEnabled: Boolean(state.settings.reminderEnabled),
    daysBefore: Number(state.settings.daysBefore || 1),
    reminderTime: String(state.settings.reminderTime || '09:00'),
    discreetMode: Boolean(state.settings.discreetMode),
    nextPredictedStart: stats.nextPredictedStart || null
  });
}

function saveState() {
  state.periods = normalizePeriods(state.periods);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  syncNativeState();
}

/* ---------- App State ---------- */
let state = loadState();
let activeView = 'today';
let selectedCalDate = todayISO();
const nowDate = new Date();
let calYear = nowDate.getFullYear();
let calMonth = nowDate.getMonth();
let analyticsYear = nowDate.getFullYear();
let selectedMonthIdx = nowDate.getMonth();
let selectedTipsPhase = null; // null => auto follow current phase
let toastTimer = null;

/* Active usage timer for interstitial ad (≥3 min rule) */
let adActiveMs = 0;
let adLastTick = Date.now();
let adTimerHandle = null;

function formatTimerMMSS(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function updateAdTimerUI() {
  const el = document.getElementById('ad-timer-status');
  if (!el) return;
  const target = formatTimerMMSS(AD_CONFIG.interstitialMinMs);
  if (adActiveMs >= AD_CONFIG.interstitialMinMs) {
    el.textContent = `Hazır (${formatTimerMMSS(adActiveMs)} / ${target})`;
  } else {
    el.textContent = `${formatTimerMMSS(adActiveMs)} / ${target}`;
  }
}

function tickAdTimer() {
  const now = Date.now();
  if (document.visibilityState === 'visible') {
    adActiveMs += Math.min(5000, Math.max(0, now - adLastTick));
  }
  adLastTick = now;
  updateAdTimerUI();
}

function startAdUsageTimer() {
  adLastTick = Date.now();
  updateAdTimerUI();
  clearInterval(adTimerHandle);
  adTimerHandle = setInterval(tickAdTimer, 1000);
  document.addEventListener('visibilitychange', () => {
    adLastTick = Date.now();
  });
}

function showInterstitialAd(resetTimer = true) {
  if (!state.settings.showAds) return;
  const modal = document.getElementById('interstitial-modal');
  if (!modal) return;
  modal.classList.add('open');
  if (resetTimer) {
    adActiveMs = 0;
    adLastTick = Date.now();
    updateAdTimerUI();
  }
}

function maybeTriggerInterstitialOnTabSwitch() {
  if (!state.settings.showAds) return;
  if (adActiveMs < AD_CONFIG.interstitialMinMs) return;
  if (isNativeApp) {
    postToNative({ type: 'showInterstitial' });
    adActiveMs = 0;
    adLastTick = Date.now();
    updateAdTimerUI();
    return;
  }
  showInterstitialAd(true);
}

/* ---------- Cycle Calculation Engine ---------- */
function getPeriodDuration(p) {
  return Math.max(1, diffDays(p.start, p.end) + 1);
}

function getAllCycleRecords() {
  const periods = normalizePeriods(state.periods);
  const cycles = [];
  for (let i = 0; i < periods.length; i++) {
    const p = periods[i];
    const prev = i > 0 ? periods[i - 1] : null;
    const cycleLength = prev ? diffDays(prev.start, p.start) : null;
    const duration = getPeriodDuration(p);
    // Collect tags within this period or 5 days before it
    const tags = new Set();
    const notes = [];
    const windowStart = addDays(p.start, -4);
    for (const [iso, log] of Object.entries(state.dayLogs)) {
      if (iso >= windowStart && iso <= p.end) {
        (log.tags || []).forEach((t) => tags.add(t));
        if (log.note && log.note.trim()) notes.push(`${formatShortDate(iso)}: ${log.note.trim()}`);
      }
    }
    cycles.push({
      start: p.start,
      end: p.end,
      duration,
      cycleLength,
      tags: Array.from(tags),
      notes
    });
  }
  return cycles;
}

function computeStats() {
  const cycles = getAllCycleRecords();
  const validGaps = cycles
    .map((c) => c.cycleLength)
    .filter((len) => typeof len === 'number' && len >= 15 && len <= 60);

  const avgCycleComputed = validGaps.length
    ? Math.round(validGaps.reduce((a, b) => a + b, 0) / validGaps.length)
    : state.settings.defaultCycleLength;

  const avgCycle = state.settings.autoAverage && validGaps.length
    ? avgCycleComputed
    : state.settings.defaultCycleLength;

  const durations = cycles.map((c) => c.duration).filter((d) => d >= 1 && d <= 14);
  const avgDuration = durations.length
    ? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length)
    : state.settings.defaultPeriodDuration;

  const latestPeriod = state.periods.length ? state.periods[state.periods.length - 1] : null;
  const today = todayISO();

  let currentDay = null;
  let isOnPeriod = false;
  let nextPredictedStart = null;
  let daysUntilNext = null;
  let phaseKey = 'follicular';

  if (latestPeriod) {
    currentDay = diffDays(latestPeriod.start, today) + 1;
    // Check if today falls inside any recorded period
    isOnPeriod = state.periods.some((p) => today >= p.start && today <= p.end);

    nextPredictedStart = addDays(latestPeriod.start, avgCycle);
    // If overdue by a lot, keep showing negative or 0 clearly
    daysUntilNext = diffDays(today, nextPredictedStart);

    const ovulationDay = Math.max(8, avgCycle - 14);
    if (isOnPeriod || (currentDay >= 1 && currentDay <= avgDuration)) {
      phaseKey = 'period';
    } else if (currentDay < ovulationDay - 1) {
      phaseKey = 'follicular';
    } else if (currentDay >= ovulationDay - 1 && currentDay <= ovulationDay + 2) {
      phaseKey = 'ovulation';
    } else {
      phaseKey = 'luteal';
    }
  }

  // Classify every cycle against personal average
  const classified = cycles.map((c) => {
    if (c.cycleLength == null) {
      return { ...c, diff: null, status: 'first', statusLabel: 'İlk kayıt' };
    }
    const diff = c.cycleLength - avgCycle;
    const abs = Math.abs(diff);
    let status = 'regular';
    let statusLabel = 'Düzenli';
    if (abs >= 6) {
      status = 'marked';
      statusLabel = 'Belirgin sapma';
    } else if (abs >= 3) {
      status = 'mild';
      statusLabel = 'Hafif sapma';
    }
    return { ...c, diff, status, statusLabel };
  });

  // Check if recent 3 completed cycles have >= 2 marked deviations
  const recent3 = classified.filter((c) => c.status !== 'first').slice(-3);
  const repeatedDeviation = recent3.filter((c) => c.status === 'marked').length >= 2;

  // Build sets for fast calendar rendering
  const periodDaysSet = new Set();
  for (const p of state.periods) {
    let d = p.start;
    while (d <= p.end) {
      periodDaysSet.add(d);
      d = addDays(d, 1);
    }
  }

  // Predicted next 3 upcoming periods & ovulation windows
  const predictedSet = new Set();
  const ovulationSet = new Set();
  if (nextPredictedStart) {
    for (let k = 0; k < 3; k++) {
      const pStart = addDays(nextPredictedStart, k * avgCycle);
      for (let i = 0; i < avgDuration; i++) {
        const day = addDays(pStart, i);
        if (!periodDaysSet.has(day)) predictedSet.add(day);
      }
      const ovuCenter = addDays(pStart, -14);
      for (let j = -1; j <= 1; j++) {
        const day = addDays(ovuCenter, j);
        if (!periodDaysSet.has(day) && !predictedSet.has(day)) ovulationSet.add(day);
      }
    }
  }

  // Current year regularity count
  const yearCycles = classified.filter(
    (c) => parseISO(c.start).getFullYear() === analyticsYear && c.cycleLength != null
  );
  const yearRegularCount = yearCycles.filter((c) => c.status === 'regular').length;

  return {
    cycles: classified,
    avgCycle,
    avgDuration,
    latestPeriod,
    currentDay,
    isOnPeriod,
    nextPredictedStart,
    daysUntilNext,
    phaseKey,
    repeatedDeviation,
    periodDaysSet,
    predictedSet,
    ovulationSet,
    yearCycles,
    yearRegularCount
  };
}

/* ---------- Period Editing Helpers ---------- */
function toggleDayPeriod(iso, shouldBePeriod) {
  state.isDemo = false;
  const periods = normalizePeriods(state.periods);

  if (shouldBePeriod) {
    periods.push({ start: iso, end: iso });
    state.periods = normalizePeriods(periods);
  } else {
    const updated = [];
    for (const p of periods) {
      if (iso < p.start || iso > p.end) {
        updated.push(p);
      } else if (p.start === p.end) {
        // drop single day
      } else if (iso === p.start) {
        updated.push({ start: addDays(iso, 1), end: p.end });
      } else if (iso === p.end) {
        updated.push({ start: p.start, end: addDays(iso, -1) });
      } else {
        updated.push({ start: p.start, end: addDays(iso, -1) });
        updated.push({ start: addDays(iso, 1), end: p.end });
      }
    }
    state.periods = normalizePeriods(updated);
  }
  saveState();
}

function logQuickStart(iso) {
  state.isDemo = false;
  const periods = normalizePeriods(state.periods);
  // Create a period starting on iso with default duration (capped at today if iso is in past)
  const desiredEnd = addDays(iso, state.settings.defaultPeriodDuration - 1);
  const today = todayISO();
  const end = iso <= today && desiredEnd > today ? today : desiredEnd;
  periods.push({ start: iso, end });
  state.periods = normalizePeriods(periods);
  saveState();
}

function logQuickEnd(iso) {
  state.isDemo = false;
  const periods = normalizePeriods(state.periods);
  const latest = periods.find((p) => iso >= p.start && iso <= p.end) || periods[periods.length - 1];
  if (latest && iso >= latest.start) {
    latest.end = iso;
  }
  state.periods = normalizePeriods(periods);
  saveState();
}

/* ---------- Toast & Modals ---------- */
function showToast(message, title = 'Gülce', timeLabel = 'şimdi') {
  const el = document.getElementById('toast');
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-time').textContent = timeLabel;
  document.getElementById('toast-msg').textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3800);
}

function openInfoModal({ title, body, buttons }) {
  const modal = document.getElementById('info-modal');
  document.getElementById('info-modal-title').textContent = title;
  document.getElementById('info-modal-body').textContent = body;
  const actions = document.getElementById('info-modal-actions');
  actions.innerHTML = '';
  buttons.forEach((b) => {
    const btn = document.createElement('button');
    btn.className = b.className || 'btn-secondary';
    btn.textContent = b.label;
    if (b.style) btn.style.cssText = b.style;
    btn.addEventListener('click', () => {
      modal.classList.remove('open');
      if (b.onClick) b.onClick();
    });
    actions.appendChild(btn);
  });
  modal.classList.add('open');
}

function openDateModal(isEnding) {
  const modal = document.getElementById('date-modal');
  const input = document.getElementById('date-modal-input');
  const desc = document.getElementById('date-modal-desc');
  input.value = todayISO();
  input.max = todayISO();
  desc.textContent = isEnding
    ? 'Reglin hangi gün bitti?'
    : 'Reglin hangi gün başladı?';
  modal.classList.add('open');

  document.getElementById('date-modal-save').onclick = () => {
    if (!input.value) return;
    if (isEnding) {
      logQuickEnd(input.value);
      showToast(`${formatShortDate(input.value)} bitiş olarak kaydedildi.`);
    } else {
      logQuickStart(input.value);
      showToast(`${formatShortDate(input.value)} başlangıç olarak kaydedildi.`);
    }
    modal.classList.remove('open');
    renderAll();
  };
}

/* ---------- Rendering ---------- */
function renderHeaderAndChrome() {
  document.getElementById('header-date').textContent = formatLongDate(todayISO());
  document.getElementById('demo-strip').hidden = !state.isDemo;

  const topBanner = document.getElementById('top-ad-banner');
  if (topBanner) {
    topBanner.classList.toggle('hidden', !state.settings.showAds);
  }
  updateAdTimerUI();
}

function renderToday(stats) {
  const ribbonSlot = document.getElementById('reminder-ribbon-slot');
  ribbonSlot.innerHTML = '';

  if (
    state.settings.reminderEnabled &&
    stats.daysUntilNext !== null &&
    !stats.isOnPeriod &&
    stats.daysUntilNext >= 0 &&
    stats.daysUntilNext <= state.settings.daysBefore
  ) {
    const titleText = state.settings.discreetMode
      ? (stats.daysUntilNext === 0 ? 'Bugün bir hatırlatman var' : 'Yarın bir hatırlatman var')
      : (stats.daysUntilNext === 0 ? 'Bugün regl başlangıcı bekleniyor' : `Yaklaşıyor: ${stats.daysUntilNext} gün kaldı`);

    const subText = state.settings.discreetMode
      ? `Gizli alarm açık • ${state.settings.reminderTime}`
      : `Tahmini tarih: ${formatShortDate(stats.nextPredictedStart)} • ${state.settings.reminderTime}`;

    ribbonSlot.innerHTML = `
      <div class="reminder-ribbon">
        <div class="reminder-icon" aria-hidden="true">🔔</div>
        <div class="reminder-text">
          <div class="reminder-title">${titleText}</div>
          <div class="reminder-sub">${subText}</div>
        </div>
      </div>
    `;
  }

  // Phase badge
  const phaseData = PHASE_TIPS[stats.phaseKey] || PHASE_TIPS.follicular;
  const badgeEl = document.getElementById('phase-badge');
  badgeEl.className = `hero-floral-badge ${phaseData.badgeClass}`;
  badgeEl.textContent = stats.latestPeriod ? phaseData.badge : '🌸 Hoş geldin';

  // Ring progress
  const circumference = 2 * Math.PI * 84; // ~527.79
  const ringEl = document.getElementById('ring-progress');
  const eyebrow = document.getElementById('ring-eyebrow');
  const big = document.getElementById('ring-big');
  const sub = document.getElementById('ring-sub');
  const dateEl = document.getElementById('ring-date');

  if (!stats.latestPeriod) {
    eyebrow.textContent = 'Hazırsan başla';
    big.textContent = 'Gülce';
    sub.textContent = 'İlk regl gününü kaydet';
    dateEl.textContent = 'Kişisel tahmin ve analizler açılır';
    ringEl.style.strokeDashoffset = circumference * 0.72;
  } else {
    const progress = Math.min(1, Math.max(0.05, stats.currentDay / stats.avgCycle));
    ringEl.style.strokeDashoffset = circumference * (1 - progress);

    if (stats.isOnPeriod) {
      const pDay = diffDays(stats.latestPeriod.start, todayISO()) + 1;
      eyebrow.textContent = 'Reglin';
      big.textContent = `${pDay}. gün`;
      sub.textContent = 'Kendine nazik davran';
      dateEl.textContent = `Başlangıç: ${formatShortDate(stats.latestPeriod.start)}`;
    } else if (stats.daysUntilNext > 1) {
      eyebrow.textContent = 'Döngünün';
      big.textContent = `${stats.currentDay}. günü`;
      sub.textContent = `Sonraki regl ${stats.daysUntilNext} gün sonra`;
      dateEl.textContent = `Tahmini: ${formatShortDate(stats.nextPredictedStart)}`;
    } else if (stats.daysUntilNext === 1) {
      eyebrow.textContent = 'Döngünün';
      big.textContent = `${stats.currentDay}. günü`;
      sub.textContent = 'Tahmini yarın başlıyor';
      dateEl.textContent = `${formatShortDate(stats.nextPredictedStart)}`;
    } else if (stats.daysUntilNext === 0) {
      eyebrow.textContent = 'Beklenen gün';
      big.textContent = 'Bugün';
      sub.textContent = 'Tahmini başlangıç bugün';
      dateEl.textContent = formatShortDate(stats.nextPredictedStart);
    } else {
      const late = Math.abs(stats.daysUntilNext);
      eyebrow.textContent = 'Döngünün';
      big.textContent = `${stats.currentDay}. günü`;
      sub.textContent = `Tahminden ${late} gün geçti`;
      dateEl.textContent = `Ort. döngü: ${stats.avgCycle} gün`;
    }
  }

  // Primary button
  const primaryBtn = document.getElementById('primary-action-btn');
  const primaryLbl = document.getElementById('primary-action-label');
  if (stats.isOnPeriod) {
    primaryBtn.classList.add('ending');
    primaryLbl.textContent = 'Regl Bitti (Bugün)';
  } else {
    primaryBtn.classList.remove('ending');
    primaryLbl.textContent = 'Regl Başladı (Bugün)';
  }

  // Mini stats
  document.getElementById('stat-avg-cycle').textContent = `${stats.avgCycle} gün`;
  document.getElementById('stat-avg-dur').textContent = `${stats.avgDuration} gün`;
  document.getElementById('stat-regular-count').textContent = stats.yearCycles.length
    ? `${stats.yearRegularCount}/${stats.yearCycles.length}`
    : '—';

  // Gentle alert
  const alertEl = document.getElementById('today-gentle-alert');
  alertEl.innerHTML = stats.repeatedDeviation
    ? `<div class="gentle-alert">
        <span aria-hidden="true">🌼</span>
        <div><strong>Nazik bir hatırlatma:</strong> Son döngülerinde belirgin değişkenlik görülüyor. Stres veya seyahat kaynaklı olabilir; ancak devam ederse bir kadın doğum uzmanına danışmak iyi gelebilir.</div>
      </div>`
    : '';

  // Health tips tabs
  const activeTipKey = selectedTipsPhase || stats.phaseKey;
  document.querySelectorAll('#phase-tabs .phase-chip').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.phase === activeTipKey);
  });
  const tipSet = PHASE_TIPS[activeTipKey] || PHASE_TIPS.period;
  document.getElementById('tips-phase-label').textContent =
    activeTipKey === stats.phaseKey
      ? `Şu an bulunduğun dönem: ${tipSet.label}`
      : `${tipSet.label} için öneriler`;
  document.getElementById('tips-intro').textContent = tipSet.intro;
  document.getElementById('tips-grid').innerHTML = tipSet.tips
    .map(
      (t) => `
      <div class="tip-item">
        <div class="tip-badge" aria-hidden="true">${t.icon}</div>
        <div>
          <h4>${t.title}</h4>
          <p>${t.text}</p>
        </div>
      </div>`
    )
    .join('');
}

function renderCalendar(stats) {
  document.getElementById('cal-month-title').textContent = `${MONTHS_TR[calMonth]} ${calYear}`;
  const grid = document.getElementById('cal-grid');
  grid.innerHTML = '';

  const firstDay = new Date(calYear, calMonth, 1);
  // Monday-first index (0=Pt ... 6=Pz)
  const startOffset = (firstDay.getDay() + 6) % 7;
  const startDate = new Date(calYear, calMonth, 1 - startOffset);
  const today = todayISO();

  for (let i = 0; i < 42; i++) {
    const d = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
    const iso = toISO(d);
    const isOtherMonth = d.getMonth() !== calMonth;
    const isPeriod = stats.periodDaysSet.has(iso);
    const isPredicted = !isPeriod && stats.predictedSet.has(iso);
    const isOvu = !isPeriod && !isPredicted && stats.ovulationSet.has(iso);
    const log = state.dayLogs[iso];
    const hasLog = Boolean(log && ((log.tags && log.tags.length) || (log.note && log.note.trim())));

    const btn = document.createElement('button');
    btn.className = 'cal-day';
    if (isOtherMonth) btn.classList.add('other-month');
    if (isPeriod) btn.classList.add('period');
    else if (isPredicted) btn.classList.add('predicted');
    else if (isOvu) btn.classList.add('ovulation');
    if (iso === today) btn.classList.add('today');
    if (iso === selectedCalDate) btn.classList.add('selected');
    btn.textContent = String(d.getDate());
    btn.setAttribute('aria-label', formatFullDate(iso));

    if (hasLog) {
      const dot = document.createElement('span');
      dot.className = 'cal-dot';
      btn.appendChild(dot);
    }

    btn.addEventListener('click', () => {
      selectedCalDate = iso;
      if (isOtherMonth) {
        calYear = d.getFullYear();
        calMonth = d.getMonth();
      }
      renderCalendar(stats);
    });

    grid.appendChild(btn);
  }

  renderDayInspector(stats);
}

function renderDayInspector(stats) {
  const iso = selectedCalDate;
  document.getElementById('inspector-date').textContent = formatLongDate(iso);

  const isPeriod = stats.periodDaysSet.has(iso);
  const isPredicted = !isPeriod && stats.predictedSet.has(iso);
  const isOvu = !isPeriod && !isPredicted && stats.ovulationSet.has(iso);

  const pill = document.getElementById('inspector-status');
  if (isPeriod) pill.textContent = '🌸 Regl günü';
  else if (isPredicted) pill.textContent = 'Tahmini regl';
  else if (isOvu) pill.textContent = '🌿 Yumurtlama';
  else pill.textContent = 'Normal gün';

  const matchingCycle = stats.cycles.find((c) => iso >= c.start && iso <= c.end);
  document.getElementById('inspector-sub').textContent = matchingCycle && matchingCycle.cycleLength != null
    ? `${matchingCycle.cycleLength} günlük döngü (${matchingCycle.statusLabel})`
    : 'Bu gün için kayıt ve not ekleyebilirsin';

  const toggle = document.getElementById('inspector-period-toggle');
  toggle.checked = isPeriod;

  const log = state.dayLogs[iso] || { tags: [], note: '' };
  const activeTags = new Set(log.tags || []);
  const tagsEl = document.getElementById('inspector-tags');
  tagsEl.innerHTML = '';
  AVAILABLE_TAGS.forEach((tag) => {
    const btn = document.createElement('button');
    btn.className = `tag-btn ${activeTags.has(tag) ? 'active' : ''}`;
    btn.textContent = tag;
    btn.addEventListener('click', () => {
      if (!state.dayLogs[iso]) state.dayLogs[iso] = { tags: [], note: '' };
      const set = new Set(state.dayLogs[iso].tags || []);
      if (set.has(tag)) set.delete(tag);
      else set.add(tag);
      state.dayLogs[iso].tags = Array.from(set);
      state.isDemo = false;
      saveState();
      renderAll();
    });
    tagsEl.appendChild(btn);
  });

  document.getElementById('inspector-note').value = log.note || '';
}

function renderAnalytics(stats) {
  document.getElementById('year-title').textContent = `${analyticsYear} Yıllık Özet`;

  // Map cycles by month (0..11) for selected year
  const monthsData = Array.from({ length: 12 }, (_, m) => ({
    month: m,
    cycles: []
  }));

  stats.cycles.forEach((c) => {
    const d = parseISO(c.start);
    if (d.getFullYear() === analyticsYear) {
      monthsData[d.getMonth()].cycles.push(c);
    }
  });

  const completed = stats.cycles.filter(
    (c) => parseISO(c.start).getFullYear() === analyticsYear && c.cycleLength != null
  );
  const regularCount = completed.filter((c) => c.status === 'regular').length;
  const deviationCount = completed.filter((c) => c.status === 'mild' || c.status === 'marked').length;
  const avgLen = completed.length
    ? Math.round(completed.reduce((a, b) => a + b.cycleLength, 0) / completed.length)
    : stats.avgCycle;

  document.getElementById('yr-avg-cycle').textContent = completed.length ? `${avgLen} gün` : '—';
  document.getElementById('yr-regular').textContent = completed.length ? `${regularCount} ay` : '—';
  document.getElementById('yr-deviations').textContent = completed.length ? `${deviationCount} ay` : '—';

  // Ensure selectedMonthIdx points to a month with data if current has none
  if (!monthsData[selectedMonthIdx].cycles.length) {
    const firstWithData = monthsData.findIndex((m) => m.cycles.length > 0);
    if (firstWithData !== -1) selectedMonthIdx = firstWithData;
  }

  // Draw clean 12-month SVG bar chart
  const W = 380;
  const H = 176;
  const padL = 28;
  const padR = 10;
  const padT = 18;
  const padB = 28;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const maxVal = Math.max(38, avgLen + 9, ...completed.map((c) => c.cycleLength || 0));
  const minVal = 15;
  const span = maxVal - minVal;

  const yFor = (val) => padT + innerH - ((Math.max(minVal, Math.min(maxVal, val)) - minVal) / span) * innerH;
  const avgY = yFor(stats.avgCycle);

  const slotW = innerW / 12;
  const barW = Math.min(20, slotW - 7);

  let barsSVG = '';
  monthsData.forEach((md, idx) => {
    const cx = padL + idx * slotW + slotW / 2;
    const x = cx - barW / 2;
    const isSelected = idx === selectedMonthIdx;
    const rec = md.cycles[md.cycles.length - 1];

    if (rec && rec.cycleLength != null) {
      const y = yFor(rec.cycleLength);
      const h = Math.max(8, padT + innerH - y);
      let fill = '#6B9A74';
      if (rec.status === 'mild') fill = '#D99156';
      if (rec.status === 'marked') fill = '#A4325C';

      barsSVG += `
        <g class="month-bar-group" data-month="${idx}" role="button" tabindex="0" aria-label="${MONTHS_TR[idx]} ${analyticsYear}: ${rec.cycleLength} gün, ${rec.statusLabel}">
          <rect x="${cx - slotW / 2 + 1}" y="${padT - 6}" width="${slotW - 2}" height="${innerH + 28}" rx="8"
            fill="${isSelected ? 'rgba(250,219,229,0.55)' : 'transparent'}" />
          <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="7" fill="${fill}" opacity="${isSelected ? 1 : 0.86}"/>
          <text x="${cx}" y="${y - 5}" text-anchor="middle" font-size="8.5" font-weight="800" fill="${fill}" style="paint-order:stroke; stroke:#ffffff; stroke-width:3.5px; stroke-linejoin:round;">${rec.cycleLength}</text>
          <text x="${cx}" y="${H - 9}" text-anchor="middle" font-size="9" font-weight="${isSelected ? '800' : '700'}" fill="${isSelected ? '#9E3258' : '#8A6472'}">${MONTHS_SHORT_TR[idx]}</text>
        </g>
      `;
    } else if (rec) {
      // First recorded cycle without previous interval
      barsSVG += `
        <g class="month-bar-group" data-month="${idx}">
          <rect x="${cx - slotW / 2 + 1}" y="${padT - 6}" width="${slotW - 2}" height="${innerH + 28}" rx="8"
            fill="${isSelected ? 'rgba(250,219,229,0.55)' : 'transparent'}" />
          <rect x="${x}" y="${padT + innerH - 18}" width="${barW}" height="18" rx="6" fill="#F0CFD9" />
          <text x="${cx}" y="${H - 9}" text-anchor="middle" font-size="9" font-weight="${isSelected ? '800' : '700'}" fill="${isSelected ? '#9E3258' : '#8A6472'}">${MONTHS_SHORT_TR[idx]}</text>
        </g>
      `;
    } else {
      barsSVG += `
        <g class="month-bar-group" data-month="${idx}">
          <rect x="${cx - slotW / 2 + 1}" y="${padT - 6}" width="${slotW - 2}" height="${innerH + 28}" rx="8"
            fill="${isSelected ? 'rgba(250,219,229,0.45)' : 'transparent'}" />
          <rect x="${x}" y="${padT + innerH - 6}" width="${barW}" height="6" rx="3" fill="#F0E2E7" />
          <text x="${cx}" y="${H - 9}" text-anchor="middle" font-size="9" font-weight="600" fill="#BFA3AD">${MONTHS_SHORT_TR[idx]}</text>
        </g>
      `;
    }
  });

  const chartContainer = document.getElementById('yearly-chart-container');
  chartContainer.innerHTML = `
    <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${analyticsYear} yıllık döngü düzenlilik grafiği">
      <line x1="${padL}" y1="${padT + innerH}" x2="${W - padR}" y2="${padT + innerH}" stroke="#EED6DF" stroke-width="1.2"/>
      <line x1="${padL}" y1="${avgY}" x2="${W - padR}" y2="${avgY}" stroke="#D4708A" stroke-width="1.3" stroke-dasharray="4 4"/>
      <text x="${padL - 4}" y="${avgY + 3}" text-anchor="end" font-size="8.5" font-weight="800" fill="#D4708A">${stats.avgCycle}</text>
      <text x="${padL - 4}" y="${padT + 5}" text-anchor="end" font-size="8" fill="#B596A1">${maxVal}</text>
      <text x="${padL - 4}" y="${padT + innerH}" text-anchor="end" font-size="8" fill="#B596A1">${minVal}</text>
      ${barsSVG}
    </svg>
  `;

  chartContainer.querySelectorAll('.month-bar-group').forEach((g) => {
    const selectMonth = () => {
      selectedMonthIdx = Number(g.dataset.month);
      renderAnalytics(stats);
    };
    g.addEventListener('click', selectMonth);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectMonth();
      }
    });
  });

  // Month detail box
  const detailBox = document.getElementById('month-detail-box');
  const md = monthsData[selectedMonthIdx];
  const mRec = md.cycles[md.cycles.length - 1];
  if (!mRec) {
    detailBox.innerHTML = `
      <div class="month-detail-head">
        <div class="month-detail-title">${MONTHS_TR[selectedMonthIdx]} ${analyticsYear}</div>
        <span class="status-badge empty">Kayıt yok</span>
      </div>
      <p style="font-size:0.79rem; color:var(--ink-muted);">Bu ay için henüz regl kaydı bulunmuyor.</p>
    `;
  } else {
    const diffText = mRec.diff == null
      ? 'İlk kayıt'
      : (mRec.diff === 0 ? 'Tam ortalama' : (mRec.diff > 0 ? `+${mRec.diff}g geç` : `${mRec.diff}g erken`));
    const badgeClass = mRec.status === 'first' ? 'empty' : mRec.status;
    const tagsHtml = mRec.tags.length
      ? `<div class="reason-chips">${mRec.tags.map((t) => `<span class="reason-chip">${t}</span>`).join('')}</div>`
      : '';
    const notesHtml = mRec.notes.length
      ? `<p style="font-size:0.76rem; color:var(--ink-muted); margin-top:7px;">${mRec.notes.join(' • ')}</p>`
      : '';

    detailBox.innerHTML = `
      <div class="month-detail-head">
        <div class="month-detail-title">${MONTHS_TR[selectedMonthIdx]} ${analyticsYear}</div>
        <span class="status-badge ${badgeClass}">${mRec.statusLabel}</span>
      </div>
      <div class="month-detail-grid">
        <div class="md-cell"><span>Başlangıç</span><strong>${formatShortDate(mRec.start)}</strong></div>
        <div class="md-cell"><span>Döngü / Fark</span><strong>${mRec.cycleLength ? `${mRec.cycleLength}g` : '—'} (${diffText})</strong></div>
        <div class="md-cell"><span>Süre</span><strong>${mRec.duration} gün</strong></div>
      </div>
      ${tagsHtml}
      ${notesHtml}
    `;
  }

  // Gentle medical hint on analytics screen
  document.getElementById('analytics-gentle-alert').innerHTML = stats.repeatedDeviation
    ? `<div class="gentle-alert">
        <span aria-hidden="true">🌼</span>
        <div>Son döngülerde belirgin sapmalar görünüyor. Bu çıktıyı doktor görüşmende kolayca paylaşmak için aşağıdaki <strong>Doktor Özeti / PDF</strong> butonunu kullanabilirsin.</div>
      </div>`
    : '';

  // Deviation reason tag counts
  const tagCounts = {};
  completed
    .filter((c) => c.status === 'mild' || c.status === 'marked')
    .forEach((c) => {
      c.tags.forEach((t) => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      });
    });
  const sortedReasons = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]);
  const reasonBody = document.getElementById('reason-summary-body');
  if (!sortedReasons.length) {
    reasonBody.innerHTML = `<p style="font-size:0.8rem; color:var(--ink-muted);">Bu yıl sapma olan aylarda etiket kaydı yok. Takvimde günlere <em>Stres, Seyahat, Hastalık</em> gibi etiketler ekleyerek ilişkileri burada görebilirsin.</p>`;
  } else {
    reasonBody.innerHTML = `<div class="reason-chips">${sortedReasons
      .map(([tag, count]) => `<span class="reason-chip">${tag}: ${count} kez</span>`)
      .join('')}</div>`;
  }
}

function renderSettings() {
  const s = state.settings;
  document.getElementById('set-reminder-enabled').checked = s.reminderEnabled;
  document.getElementById('set-reminder-time').value = s.reminderTime;
  document.getElementById('set-discreet-mode').checked = s.discreetMode;
  document.getElementById('set-auto-avg').checked = s.autoAverage;
  document.getElementById('set-default-cycle').textContent = `${s.defaultCycleLength} gün`;
  document.getElementById('set-default-dur').textContent = `${s.defaultPeriodDuration} gün`;
  document.getElementById('set-show-ads').checked = s.showAds;

  document.querySelectorAll('#set-days-before-group .seg-btn').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.days) === s.daysBefore);
  });

  document.getElementById('preview-time').textContent = s.reminderTime;
  const previewMsg = s.discreetMode
    ? (s.daysBefore === 1 ? 'Yarın bir hatırlatman var' : `${s.daysBefore} gün sonra bir hatırlatman var`)
    : (s.daysBefore === 1 ? 'Yarın regl döngünün başlaması bekleniyor' : `Regl döngünün başlamasına yaklaşık ${s.daysBefore} gün kaldı`);
  document.getElementById('preview-msg').textContent = previewMsg;
}

function renderAll() {
  const stats = computeStats();
  renderHeaderAndChrome();
  renderToday(stats);
  renderCalendar(stats);
  renderAnalytics(stats);
  renderSettings();
}

function switchView(name) {
  const prev = activeView;
  activeView = name;
  document.querySelectorAll('.view').forEach((v) => {
    v.classList.toggle('active', v.id === `view-${name}`);
  });
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === name);
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (prev !== name) {
    maybeTriggerInterstitialOnTabSwitch();
  }
}

/* ---------- Export Helpers ---------- */
function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

function exportCSV() {
  const stats = computeStats();
  const rows = [['Başlangıç', 'Bitiş', 'Süre (gün)', 'Döngü Uzunluğu (gün)', 'Durum', 'Etiketler', 'Notlar']];
  stats.cycles.forEach((c) => {
    rows.push([
      c.start,
      c.end,
      c.duration,
      c.cycleLength ?? '',
      c.statusLabel,
      c.tags.join(' | '),
      c.notes.join(' | ').replace(/[\n\r]+/g, ' ')
    ]);
  });
  const csv = '\uFEFF' + rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  downloadFile(`gulce-ozet-${analyticsYear}.csv`, csv, 'text/csv;charset=utf-8;');
  showToast('CSV dosyası indirildi.');
}

/* ---------- Event Wiring ---------- */
function bindEvents() {
  // Bottom nav
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // Demo strip clear button
  document.getElementById('demo-clear-btn').addEventListener('click', () => {
    openInfoModal({
      title: 'Örnek veriyi sıfırla',
      body: 'Kendi gerçek kayıtlarına başlamak için örnek 1 yıllık veriyi temizleyelim mi?',
      buttons: [
        { label: 'Vazgeç' },
        {
          label: 'Temizle',
          className: 'btn-primary',
          style: 'padding:11px 16px;',
          onClick: () => {
            state = buildEmptyState();
            saveState();
            selectedTipsPhase = null;
            renderAll();
            showToast('Temiz sayfa hazır! İlk kaydını ekleyebilirsin.');
          }
        }
      ]
    });
  });

  // Primary action button (Regl Başladı / Bitti)
  document.getElementById('primary-action-btn').addEventListener('click', () => {
    const stats = computeStats();
    const today = todayISO();
    if (stats.isOnPeriod) {
      logQuickEnd(today);
      showToast('Bugün bitiş olarak kaydedildi. İyi bir hafta dileriz! 🌿');
    } else {
      logQuickStart(today);
      showToast('Bugün başlangıç olarak kaydedildi. Kendine nazik davran! 🌸');
    }
    selectedTipsPhase = null;
    renderAll();
  });

  // Pick custom date
  document.getElementById('pick-date-btn').addEventListener('click', () => {
    const stats = computeStats();
    openDateModal(stats.isOnPeriod);
  });
  document.getElementById('date-modal-cancel').addEventListener('click', () => {
    document.getElementById('date-modal').classList.remove('open');
  });

  // Phase tips tabs
  document.querySelectorAll('#phase-tabs .phase-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedTipsPhase = chip.dataset.phase;
      renderToday(computeStats());
    });
  });

  // Top banner ad info dialog
  const topBanner = document.getElementById('top-ad-banner');
  if (topBanner) {
    topBanner.addEventListener('click', () => {
      openInfoModal({
        title: 'Üst Küçük Banner Alanı',
        body: 'Reklam kodunu paylaştığında tek küçük banner bu üst şeritte görünecek. Hiçbir döngü veya sağlık verisi reklam ağlarıyla paylaşılmaz.',
        buttons: [
          { label: 'Anladım', className: 'btn-primary', style: 'padding:11px 16px;' }
        ]
      });
    });
  }

  // Interstitial preview & close handlers
  const previewIntBtn = document.getElementById('preview-interstitial-btn');
  if (previewIntBtn) {
    previewIntBtn.addEventListener('click', () => {
      if (isNativeApp) {
        postToNative({ type: 'previewInterstitial' });
      } else {
        showInterstitialAd(false);
      }
    });
  }
  const closeInterstitial = () => {
    document.getElementById('interstitial-modal')?.classList.remove('open');
  };
  document.getElementById('interstitial-close-btn')?.addEventListener('click', closeInterstitial);
  document.getElementById('interstitial-dismiss-btn')?.addEventListener('click', closeInterstitial);

  // Calendar navigation
  document.getElementById('cal-prev-btn').addEventListener('click', () => {
    calMonth -= 1;
    if (calMonth < 0) {
      calMonth = 11;
      calYear -= 1;
    }
    renderCalendar(computeStats());
  });
  document.getElementById('cal-next-btn').addEventListener('click', () => {
    calMonth += 1;
    if (calMonth > 11) {
      calMonth = 0;
      calYear += 1;
    }
    renderCalendar(computeStats());
  });
  document.getElementById('cal-today-btn').addEventListener('click', () => {
    const n = new Date();
    calYear = n.getFullYear();
    calMonth = n.getMonth();
    selectedCalDate = todayISO();
    renderCalendar(computeStats());
  });

  // Day inspector controls
  document.getElementById('inspector-period-toggle').addEventListener('change', (e) => {
    toggleDayPeriod(selectedCalDate, e.target.checked);
    renderAll();
    showToast(e.target.checked ? 'Regl günü işaretlendi.' : 'İşaret kaldırıldı.');
  });

  document.getElementById('inspector-save-btn').addEventListener('click', () => {
    const note = document.getElementById('inspector-note').value;
    if (!state.dayLogs[selectedCalDate]) state.dayLogs[selectedCalDate] = { tags: [], note: '' };
    state.dayLogs[selectedCalDate].note = note;
    state.isDemo = false;
    saveState();
    renderAll();
    showToast('Not kaydedildi. 🌸');
  });

  // Analytics year nav
  document.getElementById('year-prev-btn').addEventListener('click', () => {
    analyticsYear -= 1;
    renderAnalytics(computeStats());
  });
  document.getElementById('year-next-btn').addEventListener('click', () => {
    analyticsYear += 1;
    renderAnalytics(computeStats());
  });

  // Export & print
  document.getElementById('print-summary-btn').addEventListener('click', () => {
    window.print();
  });
  document.getElementById('export-csv-btn').addEventListener('click', exportCSV);

  // Settings
  document.getElementById('set-reminder-enabled').addEventListener('change', (e) => {
    state.settings.reminderEnabled = e.target.checked;
    saveState();
    renderAll();
  });
  document.querySelectorAll('#set-days-before-group .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.settings.daysBefore = Number(btn.dataset.days);
      saveState();
      renderAll();
    });
  });
  document.getElementById('set-reminder-time').addEventListener('change', (e) => {
    state.settings.reminderTime = e.target.value || '09:00';
    saveState();
    renderAll();
  });
  document.getElementById('set-discreet-mode').addEventListener('change', (e) => {
    state.settings.discreetMode = e.target.checked;
    saveState();
    renderAll();
  });
  document.getElementById('set-auto-avg').addEventListener('change', (e) => {
    state.settings.autoAverage = e.target.checked;
    saveState();
    renderAll();
  });
  document.getElementById('set-show-ads').addEventListener('change', (e) => {
    state.settings.showAds = e.target.checked;
    saveState();
    renderHeaderAndChrome();
  });

  document.getElementById('cycle-dec').addEventListener('click', () => {
    state.settings.defaultCycleLength = Math.max(21, state.settings.defaultCycleLength - 1);
    saveState();
    renderAll();
  });
  document.getElementById('cycle-inc').addEventListener('click', () => {
    state.settings.defaultCycleLength = Math.min(40, state.settings.defaultCycleLength + 1);
    saveState();
    renderAll();
  });
  document.getElementById('dur-dec').addEventListener('click', () => {
    state.settings.defaultPeriodDuration = Math.max(2, state.settings.defaultPeriodDuration - 1);
    saveState();
    renderAll();
  });
  document.getElementById('dur-inc').addEventListener('click', () => {
    state.settings.defaultPeriodDuration = Math.min(10, state.settings.defaultPeriodDuration + 1);
    saveState();
    renderAll();
  });

  // Simulated discreet notification preview + optional Notification API
  document.getElementById('test-notif-btn').addEventListener('click', () => {
    const s = state.settings;
    const msg = s.discreetMode
      ? (s.daysBefore === 1 ? 'Yarın bir hatırlatman var' : `${s.daysBefore} gün sonra bir hatırlatman var`)
      : (s.daysBefore === 1 ? 'Yarın regl döngünün başlaması bekleniyor' : `Regl döngünün başlamasına yaklaşık ${s.daysBefore} gün kaldı`);

    showToast(msg, 'Gülce', s.reminderTime);

    if (isNativeApp) {
      postToNative({ type: 'testNotification', message: msg });
    } else if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Gülce', { body: msg, icon: './icons/icon-192.png' });
    } else if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().then((perm) => {
        if (perm === 'granted') {
          new Notification('Gülce', { body: msg, icon: './icons/icon-192.png' });
        }
      }).catch(() => {});
    }
  });

  // Backup export / import / demo / clear
  document.getElementById('backup-export-btn').addEventListener('click', () => {
    downloadFile('gulce-yedek.json', JSON.stringify(state, null, 2), 'application/json');
    showToast('Yedek dosyası (JSON) indirildi.');
  });

  const fileInput = document.getElementById('backup-file-input');
  document.getElementById('backup-import-btn').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed.periods)) throw new Error('Geçersiz yedek');
        state = {
          isDemo: Boolean(parsed.isDemo),
          periods: normalizePeriods(parsed.periods),
          dayLogs: parsed.dayLogs || {},
          settings: { ...buildEmptyState().settings, ...(parsed.settings || {}) }
        };
        saveState();
        renderAll();
        showToast('Yedek başarıyla yüklendi. 🌸');
      } catch {
        showToast('Yedek dosyası okunamadı.', 'Gülce');
      }
      fileInput.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('load-demo-btn').addEventListener('click', () => {
    state = buildSampleState();
    saveState();
    selectedTipsPhase = null;
    analyticsYear = new Date().getFullYear();
    renderAll();
    showToast('Örnek 1 yıllık veri yüklendi. 🌷');
  });

  document.getElementById('clear-data-btn').addEventListener('click', () => {
    openInfoModal({
      title: 'Tüm verileri temizle',
      body: 'Bu cihazdaki tüm kayıtlar, etiketler ve notlar silinecek. Önce JSON yedeği almanı öneririz. Devam edilsin mi?',
      buttons: [
        { label: 'Vazgeç' },
        {
          label: 'Evet, temizle',
          className: 'btn-primary',
          style: 'padding:11px 16px; background:#b03551;',
          onClick: () => {
            state = buildEmptyState();
            saveState();
            selectedTipsPhase = null;
            renderAll();
            showToast('Tüm veriler temizlendi.');
          }
        }
      ]
    });
  });

  // Close modals on backdrop tap
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.remove('open');
    });
  });
}

/* ---------- Boot ---------- */
bindEvents();
renderAll();
startAdUsageTimer();
syncNativeState();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
