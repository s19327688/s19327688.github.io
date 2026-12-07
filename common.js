// ===== 全站導覽列清單（日後新增頁面只需在此加一行） =====
const NAV_ITEMS = [
  { href: 'index.html', desktop: '買賣損益', mobile: '買賣損益與手續費' },
  { href: 'day-trade.html', desktop: '現股當沖', mobile: '現股當沖（做多／做空）' },
  { href: 'dividend.html', desktop: '除權息試算', mobile: '除權息參考價試算' },
  { href: 'fee-guide.html', desktop: '交易規則教學', mobile: '交易規則與費率教學' },
  { href: 'dividend-guide.html', desktop: '除權息教學', mobile: '除權息與股利稅教學' },
  { href: 'about.html', desktop: '關於本站', mobile: '關於本站與聯絡方式' },
  { href: 'privacy.html', desktop: '隱私權政策', mobile: '隱私權政策' }
];

const DEFAULT_DISCLAIMER =
  '免責聲明：本網站計算結果與教學內容僅供參考，實際手續費折讓、稅率與交割金額請以各券商及臺灣證券交易所公告為準，本工具不構成任何投資建議。';

// 取得目前頁面的檔名（自動相容根目錄 / 與無副檔名網址）
function getCurrentPage() {
  const seg = window.location.pathname.split('/').pop() || 'index.html';
  return seg.includes('.') ? seg : `${seg}.html`;
}

// ===== 自動渲染共用導覽列 =====
function renderNavbar() {
  const host = document.getElementById('site-navbar');
  if (!host) return;

  const current = getCurrentPage();

  const desktopLinks = NAV_ITEMS.map((item) => {
    const active = item.href === current;
    const cls = active
      ? 'px-2.5 py-1.5 rounded-lg bg-slate-700 text-white font-semibold'
      : 'px-2.5 py-1.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition';
    return `<a href="./${item.href}" class="${cls}">${item.desktop}</a>`;
  }).join('');

  const mobileLinks = NAV_ITEMS.map((item) => {
    const active = item.href === current;
    const cls = active
      ? 'block px-3 py-2 rounded-lg bg-slate-800 text-white font-semibold'
      : 'block px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800';
    return `<a href="./${item.href}" class="${cls}">${item.mobile}</a>`;
  }).join('');

  host.innerHTML = `
    <nav class="bg-slate-900 text-white shadow-sm border-b border-slate-800">
      <div class="max-w-5xl mx-auto px-4">
        <div class="flex items-center justify-between h-14">
          <a href="./index.html" class="text-base sm:text-lg font-bold tracking-wide whitespace-nowrap">台股計算工具箱</a>
          <div class="hidden lg:flex items-center gap-1 text-sm whitespace-nowrap">
            ${desktopLinks}
          </div>
          <div class="flex items-center gap-2">
            <button type="button" onclick="toggleTheme()" aria-label="切換亮暗模式"
              class="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition">
              <svg id="icon-sun" class="w-4 h-4 hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
              <svg id="icon-moon" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
            </button>
            <button type="button" onclick="toggleMobileMenu()" aria-label="展開選單"
              class="lg:hidden p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
          </div>
        </div>
        <div id="mobile-menu" class="hidden lg:hidden pb-3 pt-1 space-y-1 text-sm border-t border-slate-800">
          ${mobileLinks}
        </div>
      </div>
    </nav>
  `;
}

// ===== 自動渲染共用頁尾 =====
function renderFooter() {
  const host = document.getElementById('site-footer');
  if (!host) return;

  const customDisclaimer = host.getAttribute('data-disclaimer');
  const disclaimerText = customDisclaimer !== null ? customDisclaimer : DEFAULT_DISCLAIMER;
  const year = new Date().getFullYear();

  host.innerHTML = `
    <footer class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-8 py-6">
      <div class="max-w-5xl mx-auto px-4 text-center text-xs text-slate-500 dark:text-slate-400 space-y-2">
        ${disclaimerText ? `<p>${disclaimerText}</p>` : ''}
        <p>
          <a href="./about.html" class="hover:underline">關於本站</a> ・
          <a href="./privacy.html" class="hover:underline">隱私權政策</a> ・
          &copy; ${year} 台股計算工具箱
        </p>
      </div>
    </footer>
  `;
}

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

function initLayout() {
  renderNavbar();
  renderFooter();
  updateThemeIcons(document.documentElement.classList.contains('dark'));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLayout);
} else {
  initLayout();
}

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