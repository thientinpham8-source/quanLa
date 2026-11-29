// ===== Khởi động ứng dụng + điều hướng =====
import { initDB, db } from './db.js?v=1.0.84';
import { store, startSync, onChange, seedIfNeeded } from './store.js?v=1.0.84';
import { restore, logout, ROLE_NAME } from './auth.js?v=1.0.84';
import { icon, logo, toast, modal } from './ui.js';
import { esc, initials } from './utils.js';
import { unlockAudio, watchBills } from './notify.js?v=1.0.84';
import { APP_VERSION } from './config.js?v=1.0.84';

import login from './pages/login.js?v=1.0.84';
import tables from './pages/tables.js?v=1.0.84';
import order from './pages/order.js?v=1.0.106';
import orders from './pages/orders.js?v=1.0.104';
import bill from './pages/cashier.js?v=1.0.104';
import history from './pages/history.js?v=1.0.102';
import reports from './pages/reports.js?v=1.0.84';
import admin from './pages/admin.js?v=1.0.84';
import soldout from './pages/soldout.js?v=1.0.84';
import printer from './pages/printer.js?v=1.0.84';
import inventory from './pages/inventory.js?v=1.0.84';
import kitchen from './pages/kitchen.js?v=1.0.99';

const ROUTES = { login, tables, order, orders, bill, history, reports, admin, soldout, printer, inventory, kitchen };
const NAV = {
  order: [['tables', 'Sơ đồ bàn', 'table'], ['orders', 'Đơn', 'list']],
  cashier: [
    ['tables', 'Sơ đồ bàn', 'table'],
    ['orders', 'Thu ngân', 'cash'],
    ['soldout', 'Hết món', 'ban'],
    ['inventory', 'Tồn kho', 'box'],
    ['history', 'Lịch sử', 'receipt'],
    ['reports', 'Báo cáo', 'chart'],
    ['printer', 'Máy in', 'print'],
    ['admin', 'Quản lý', 'settings'],
  ],
  kitchen: [['kitchen', 'Phiếu bếp', 'chef']],
};
const MOBILE_PRIMARY = new Set(['tables', 'orders', 'inventory', 'reports']);
const navLink = ([key, label, glyph]) => `<a href="#/${key}" data-nav="${key}">${icon(glyph)}<span>${label}</span>${key === 'orders' || key === 'kitchen' ? `<b class="nav-badge" data-badge="${key}"></b>` : ''}</a>`;
const ALLOWED = {
  order: ['tables', 'order', 'orders'],
  cashier: Object.keys(ROUTES).filter(route => route !== 'kitchen'),
  kitchen: ['kitchen'],
};

const app = document.getElementById('app');
let current = null;
let shellRole = null;

export const go = path => { location.hash = '#/' + path; };

function parse() {
  const [name, ...rest] = location.hash.replace(/^#\/?/, '').split('/');
  return { name: name || 'tables', params: rest.map(decodeURIComponent) };
}

let clockTimer = null;
function startClock() {
  if (clockTimer) clearInterval(clockTimer);
  const tick = () => {
    const now = new Date();
    const DAYS = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const timeStr = `${hh}:${mm}:${ss}`;
    const dateStr = `${DAYS[now.getDay()]}, ${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;

    const tEl = document.getElementById('clockTime');
    const dEl = document.getElementById('clockDate');
    const topEl = document.getElementById('topClock');
    if (tEl) tEl.textContent = timeStr;
    if (dEl) dEl.textContent = dateStr;
    if (topEl) topEl.textContent = `${hh}:${mm}`;
  };
  tick();
  clockTimer = setInterval(tick, 1000);
}

function renderShell(role) {
  const nav = NAV[role];
  const mobileNav = nav.length > 5 ? nav.filter(([key]) => MOBILE_PRIMARY.has(key)) : nav;
  const hasMore = mobileNav.length < nav.length;
  const u = store.user;
  app.innerHTML = `<div class="shell" id="shell">
    <aside class="sidenav">
      <div class="brand">${logo()}<div><span class="shop-name">${esc(store.settings.shopName)}</span><small>${ROLE_NAME[role]}</small></div></div>
      <nav aria-label="Điều hướng chính">${nav.map(navLink).join('')}</nav>
      <div class="side-foot">
        <div class="side-clock">
          <div class="clock-time">${icon('clock')} <span id="clockTime">--:--:--</span></div>
          <div class="clock-date" id="clockDate">--/--/----</div>
        </div>
        <button class="btn btn-ghost btn-block btn-start" data-act="logout">${icon('logout')} Đăng xuất</button>
        <div class="xs muted side-version">v${APP_VERSION} · ${db.mode === 'local' ? 'Chế độ demo' : 'Firebase'}</div>
      </div>
    </aside>
    <header class="topbar">
      <div class="brand">${logo()}<span class="shop-name">${esc(store.settings.shopName)}</span></div>
      <div class="topbar-title" id="pageTitle"></div>
      <div class="top-actions">
        <span class="net-badge">${icon('wifiOff')} Offline</span>
        <span class="top-clock" id="topClock">--:--</span>
        <button class="user-chip" data-act="user"><span class="avatar ${role}">${esc(initials(u.name))}</span><span>${esc(u.name)}</span></button>
      </div>
    </header>
    <main class="main" id="main"></main>
    <nav class="bottomnav" aria-label="Điều hướng chính">${mobileNav.map(navLink).join('')}${hasMore ? `<button type="button" data-act="more-nav" aria-label="Mở các chức năng khác" aria-haspopup="dialog" aria-expanded="false">${icon('more')}<span>Thêm</span></button>` : ''}</nav>
  </div>`;
  shellRole = role;
  startClock();
  app.querySelector('#shell').addEventListener('click', e => {
    const a = e.target.closest('[data-act]')?.dataset.act;
    if (a === 'logout') logout();
    if (a === 'user') userMenu();
    if (a === 'more-nav') moreNavigation();
  });
}

function moreNavigation() {
  const trigger = document.querySelector('[data-act="more-nav"]');
  const nav = NAV[store.user.role].filter(([key]) => !MOBILE_PRIMARY.has(key));
  const { name } = parse();
  trigger?.setAttribute('aria-expanded', 'true');
  const menu = modal({
    title: 'Chức năng khác',
    body: `<nav class="mobile-menu" aria-label="Chức năng khác">${nav.map(navLink).join('')}</nav>`,
    onMount: api => {
      api.el.setAttribute('aria-label', 'Chức năng khác');
      api.$$('[data-nav]').forEach(a => {
        a.classList.toggle('active', a.dataset.nav === name);
        if (a.dataset.nav === name) a.setAttribute('aria-current', 'page');
        a.onclick = () => api.close();
      });
      const controls = api.$$('button, a[href]');
      api.el.addEventListener('keydown', e => {
        if (e.key !== 'Tab') return;
        const first = controls[0], last = controls.at(-1);
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
      api.$('.mobile-menu a')?.focus();
    },
  });
  menu.result.then(() => {
    trigger?.setAttribute('aria-expanded', 'false');
    if (trigger?.isConnected) trigger.focus({ preventScroll: true });
  });
}

function userMenu() {
  const u = store.user;
  modal({
    title: 'Tài khoản',
    body: `<div class="row user-summary"><span class="avatar avatar-lg ${u.role}">${esc(initials(u.name))}</span>
      <div><b class="user-name">${esc(u.name)}</b><div class="muted small">Vai trò: ${ROLE_NAME[u.role]}</div></div></div>
      <div class="notice mt">${icon('info')}<div>Dữ liệu: <b>${db.mode === 'local' ? 'Chế độ demo (lưu trên trình duyệt này)' : 'Firebase – đồng bộ mọi thiết bị'}</b></div></div>`,
    foot: `<button class="btn btn-danger-soft" data-lo>${icon('logout')} Đăng xuất</button>`,
    onMount: api => {
      api.$('[data-lo]').onclick = () => { api.close(); logout(); };
    },
  });
}

async function route() {
  const { name, params } = parse();
  const user = store.user;
  const home = user?.role === 'kitchen' ? 'kitchen' : 'tables';
  if (!user?.role && name !== 'login') return go('login');
  if (user?.role && name === 'login') return go(home);
  if (user?.role && !ALLOWED[user.role].includes(name)) return go(home);

  try { current?.cleanup?.(); } catch {}
  const page = ROUTES[name] || tables;

  if (name === 'login') { shellRole = null; current = { page, cleanup: await page.mount(app, params) }; return; }
  if (shellRole !== user.role || !document.getElementById('main')) renderShell(user.role);

  const shell = document.getElementById('shell');
  shell.classList.toggle('focus', !!page.focus);
  const main = document.getElementById('main');
  main.className = 'main' + (page.flush ? ' flush' : '');
  main.scrollTop = 0; window.scrollTo(0, 0);
  const activeNav = name === 'bill' ? 'orders' : name === 'order' ? 'tables' : name;
  shell.querySelectorAll('[data-nav]').forEach(a => {
    const active = a.dataset.nav === activeNav;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  shell.querySelector('[data-act="more-nav"]')?.classList.toggle('active', !MOBILE_PRIMARY.has(activeNav));
  current = { page, cleanup: await page.mount(main, params) };
  const waiting = Object.values(store.bills).filter(b => b.status === 'waiting').length;
  shell.querySelectorAll('[data-badge="orders"]').forEach(el => (el.textContent = waiting || ''));
}

async function boot() {
  app.innerHTML = `<div class="splash"><div class="center">${logo()}<p class="muted small mt">Đang tải…</p></div></div>`;
  try { await initDB(); }
  catch (e) {
    console.error(e);
    app.innerHTML = `<div class="splash"><div class="center startup-message">${logo()}<h2 class="mt">Chưa sẵn sàng chạy thật</h2><p class="muted small mt">${esc(e.message || 'Không kết nối được Firebase. Kiểm tra cấu hình và Internet.')}</p><p class="muted small mt">Cần cấu hình Firebase Web App, bật Email/Password Authentication, tạo tài khoản Order/Thu Ngân/Bếp và triển khai Firestore Rules.</p><button class="btn btn-primary mt" onclick="location.reload()">Thử lại</button></div></div>`;
    return;
  }
  if (db.mode === 'local') await seedIfNeeded();
  const s = restore();
  if (s?.name) startSync();

  onChange(keys => {
    if (keys.has('settings')) document.querySelectorAll('.shop-name').forEach(el => (el.textContent = store.settings.shopName));
    current?.page?.update?.(keys);
  });
  watchBills();
  addEventListener('hashchange', route);
  addEventListener('pointerdown', unlockAudio, { once: true });
  addEventListener('db-error', e => {
    const err = e.detail;
    console.error(err);
    toast(/permission/i.test(err?.code || '') ? 'Không có quyền thực hiện thao tác này' : 'Lỗi đồng bộ dữ liệu', 'err');
  });
  const net = () => document.body.classList.toggle('offline', !navigator.onLine);
  addEventListener('online', () => { net(); toast('Đã có mạng – đang đồng bộ', 'ok'); });
  addEventListener('offline', () => { net(); toast('Mất mạng – vẫn gọi món được, sẽ tự đồng bộ', 'warn', 4000); });
  net();
  route();

  if ('serviceWorker' in navigator) {
    if (location.protocol !== 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost') {
      navigator.serviceWorker.getRegistrations().then(regs => { for (const r of regs) r.unregister(); });
      if (window.caches) caches.keys().then(keys => keys.forEach(k => caches.delete(k)));
    } else {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }
}
boot();
