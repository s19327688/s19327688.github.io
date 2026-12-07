// ===== 亮／暗模式切換與跨頁記憶 =====
function updateThemeIcons(isDark) {
  const sun = document.getElementById('icon-sun');
  const moon = document.getElementById('icon-moon');
  if (!sun || !moon) return;
  sun.classList.toggle('hidden', !isDark);
  moon.classList.toggle('hidden', isDark);
}

function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeIcons(isDark);
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  updateThemeIcons(document.documentElement.classList.contains('dark'));
});

// ===== 數字格式化 =====
const fmtInt = (n) => Math.round(n).toLocaleString('zh-TW');

// ===== 台股升降單位（跳動檔位）=====
function getTaiwanTick(price, dir) {
  if (dir > 0) {
    if (price < 10) return 0.01;
    if (price < 50) return 0.05;
    if (price < 100) return 0.1;
    if (price < 500) return 0.5;
    if (price < 1000) return 1;
    return 5;
  } else {
    if (price <= 10) return 0.01;
    if (price <= 50) return 0.05;
    if (price <= 100) return 0.1;
    if (price <= 500) return 0.5;
    if (price <= 1000) return 1;
    return 5;
  }
}

function nextTaiwanPrice(price, dir) {
  const tick = getTaiwanTick(price, dir);
  const next = Math.round((price + dir * tick) * 100) / 100;
  return Math.max(0.01, next);
}

function stepStockPrice(inputId, dir, callback) {
  const el = document.getElementById(inputId);
  const current = parseFloat(el.value) || 0;
  const next = current <= 0 ? (dir > 0 ? 10 : 0) : nextTaiwanPrice(current, dir);
  el.value = Number(next.toFixed(2));
  if (callback) callback();
}

function stepNumber(inputId, delta, min, max, decimals, callback) {
  const el = document.getElementById(inputId);
  let val = (parseFloat(el.value) || 0) + delta;
  if (min !== null && val < min) val = min;
  if (max !== null && val > max) val = max;
  el.value = decimals > 0 ? Number(val.toFixed(decimals)) : Math.round(val);
  if (callback) callback();
}

// 產生上下檔位陣列（高價在上、低價在下）
function generateTickLadder(entryPrice, range) {
  if (!entryPrice || entryPrice <= 0) return [];
  const up = [];
  let p = entryPrice;
  for (let i = 1; i <= range; i++) {
    p = nextTaiwanPrice(p, 1);
    up.push({ ticks: i, price: p });
  }
  const down = [];
  p = entryPrice;
  for (let i = 1; i <= range; i++) {
    p = nextTaiwanPrice(p, -1);
    down.push({ ticks: -i, price: p });
    if (p <= 0.01) break;
  }
  return [...up.reverse(), { ticks: 0, price: entryPrice }, ...down];
}

// 捲動檔位表至進場價置中
function scrollToEntry(containerId, smooth = false) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const entryRow = container.querySelector('[data-entry="true"]');
  if (!entryRow) return;
  const targetTop = entryRow.offsetTop - (container.clientHeight / 2) + (entryRow.clientHeight / 2);
  container.scrollTo({ top: Math.max(0, targetTop), behavior: smooth ? 'smooth' : 'auto' });
}