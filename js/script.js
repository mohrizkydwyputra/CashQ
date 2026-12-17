/* ==========================================================
   CashQ - script.js
   Logika program, manipulasi DOM, validasi form, dan localStorage.
   Satu berkas dipakai semua halaman; fungsi inisialisasi dipilih
   berdasarkan atribut <body data-page="...">.

   Daftar isi:
   1. Konstanta & data      6. Data contoh
   2. Fungsi bantu          7. Navigasi     
   3. localStorage          8. Halaman Beranda
   4. Perhitungan data      9. Halaman Transaksi
   5. Komponen UI umum     10. Halaman Laporan
                           11. Halaman Tentang Kami
   ========================================================== */
'use strict';

/* ---------- 1. Konstanta & data ---------- */
const KEYS = {
  tx: 'cashq_transactions',
  feedback: 'cashq_feedback'
};

/* Kategori + nama ikon (lihat ICONS di bawah) */
const CATEGORIES = {
  expense: [
    { name: 'Makanan & Minuman', icon: 'bowl' },
    { name: 'Transportasi', icon: 'bus' },
    { name: 'Belanja', icon: 'bag' },
    { name: 'Tagihan', icon: 'receipt' },
    { name: 'Hiburan', icon: 'game' },
    { name: 'Kesehatan', icon: 'heart' },
    { name: 'Pendidikan', icon: 'book' },
    { name: 'Lainnya', icon: 'box' }
  ],
  income: [
    { name: 'Gaji', icon: 'briefcase' },
    { name: 'Uang Saku', icon: 'wallet' },
    { name: 'Bonus', icon: 'gift' },
    { name: 'Investasi', icon: 'trend' },
    { name: 'Lainnya', icon: 'box' }
  ]
};

/* Warna diagram donat: biru, oranye, ungu, lalu cadangan */
const PALETTE = ['#4169dd', '#e8a62a', '#a99af0', '#2bb5a0', '#ec6aa0', '#8a94b8', '#5b84f0', '#d6794a'];

/* Ikon bergaya garis (24x24). Dimasukkan sekali sebagai sprite SVG
   sehingga HTML cukup memakai <svg><use href="#i-nama"></use></svg>. */
const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  up: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
  down: '<path d="M12 5v14"/><path d="m5 12 7 7 7-7"/>',
  right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.3 1 2.3h6c0-1 .3-1.7 1-2.3A7 7 0 0 0 12 2Z"/>',
  pie: '<path d="M21 12A9 9 0 1 1 12 3v9Z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15Z"/>',
  trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.8 0 4.5 1.9 4.5 5"/>',
  chart: '<path d="M6 20v-8M12 20V6M18 20v-5"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  coins: '<circle cx="9" cy="9" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.4 18.1"/><path d="M7 9h4"/>',
  piggy: '<path d="M5 11a7 6 0 0 1 14 0v3a4 4 0 0 1-3 3.8V20h-3v-2h-4v2H6v-2.2A4 4 0 0 1 5 14Z"/><circle cx="15" cy="10" r=".8" fill="currentColor"/>',
  percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2Z"/><circle cx="16.5" cy="14.5" r="1" fill="currentColor"/>',
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M8 7c0-1.2 1-1.5 1-3M12 7c0-1.2 1-1.5 1-3M16 7c0-1.2 1-1.5 1-3"/>',
  bus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 21v-3M16 21v-3"/><circle cx="8" cy="14.5" r=".8" fill="currentColor"/><circle cx="16" cy="14.5" r=".8" fill="currentColor"/>',
  bag: '<path d="M5 8h14l1 13H4Z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2Z"/><path d="M9 8h6M9 12h6"/>',
  game: '<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4"/><circle cx="15.5" cy="11.5" r=".9" fill="currentColor"/><circle cx="18" cy="14" r=".9" fill="currentColor"/>',
  heart: '<path d="M12 20s-8-4.6-8-10.3A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 8 2.7C20 15.4 12 20 12 20Z"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z"/><path d="M4 19V5"/><path d="M9 7h6"/>',
  box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5Z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13"/><path d="M12 8C9 8 8 5.5 9.5 4.5S12 6 12 8Zm0 0c3 0 4-2.5 2.5-3.5S12 6 12 8Z"/>'
};

/* ---------- 2. Fungsi bantu ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const pad = n => String(n).padStart(2, '0');
const toISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayISO = () => toISO(new Date());
const currentMonth = () => todayISO().slice(0, 7);

const num = n => Math.round(n).toLocaleString('id-ID');
const rupiah = n => 'Rp ' + num(n);
const rupiahSigned = n => (n < 0 ? '-' : '') + rupiah(Math.abs(n));
const rupiahCompact = n =>
  'Rp ' + new Intl.NumberFormat('id-ID', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
const parseAmount = str => Number(String(str).replace(/\D/g, '')) || 0;

function formatDate(iso) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}
function monthLabel(ym) {
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
}
function shortMonth(ym) {
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('id-ID', { month: 'short' });
}
function shiftMonth(ym, offset) {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(y, m - 1 + offset, 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
function iconNameFor(type, name) {
  const found = (CATEGORIES[type] || []).find(c => c.name === name);
  return found ? found.icon : 'box';
}

/* Membuat elemen SVG yang memakai sprite ikon */
function icon(name) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(NS, 'use');
  use.setAttribute('href', '#i-' + name);
  svg.appendChild(use);
  return svg;
}

/* Sprite dimasukkan sekali di awal <body> */
function injectSprite() {
  const symbols = Object.entries(ICONS)
    .map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`)
    .join('');
  const holder = document.createElement('div');
  holder.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">${symbols}</svg>`;
  document.body.insertBefore(holder.firstChild, document.body.firstChild);
}

/* Pembuat elemen DOM: h('div', {class, text, attrs, style}, [anak]) */
function h(tag, opts = {}, children = []) {
  const el = document.createElement(tag);
  if (opts.class) el.className = opts.class;
  if (opts.text != null) el.textContent = opts.text;
  if (opts.attrs) Object.entries(opts.attrs).forEach(([k, v]) => el.setAttribute(k, v));
  if (opts.style) Object.entries(opts.style).forEach(([k, v]) => { el.style[k] = v; });
  children.forEach(c => c && el.appendChild(c));
  return el;
}

function fillSelect(select, items, { placeholder, all } = {}) {
  select.textContent = '';
  if (placeholder) select.appendChild(new Option(placeholder, ''));
  if (all) select.appendChild(new Option(all, 'all'));
  items.forEach(name => select.appendChild(new Option(name, name)));
}

/* ---------- 3. localStorage ---------- */
function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    toast('Gagal menyimpan data. Penyimpanan browser mungkin penuh atau dinonaktifkan.', 'error');
    return false;
  }
}

function loadTransactions() {
  const data = load(KEYS.tx, []);
  return Array.isArray(data) ? data.filter(t => t && t.date && t.amount > 0) : [];
}

let transactions = loadTransactions();
const saveTransactions = () => save(KEYS.tx, transactions);

/* ---------- 4. Perhitungan data ---------- */
function totals(list) {
  return list.reduce((acc, t) => { acc[t.type] += t.amount; return acc; }, { income: 0, expense: 0 });
}
const byMonth = (list, ym) => list.filter(t => t.date.startsWith(ym));

function groupByCategory(list, type) {
  const map = {};
  list.filter(t => t.type === type).forEach(t => { map[t.category] = (map[t.category] || 0) + t.amount; });
  return Object.entries(map).map(([name, total]) => ({ name, total })).sort((a, b) => b.total - a.total);
}

function sortTransactions(list, mode) {
  const cmp = {
    newest: (a, b) => b.date.localeCompare(a.date) || (b.createdAt || 0) - (a.createdAt || 0),
    oldest: (a, b) => a.date.localeCompare(b.date) || (a.createdAt || 0) - (b.createdAt || 0),
    high: (a, b) => b.amount - a.amount,
    low: (a, b) => a.amount - b.amount
  };
  return [...list].sort(cmp[mode] || cmp.newest);
}

/* Ringkasan satu bulan: pemasukan, pengeluaran, selisih, rasio tabungan */
function monthStats(ym) {
  const t = totals(byMonth(transactions, ym));
  const net = t.income - t.expense;
  const rate = t.income > 0 ? Math.round((net / t.income) * 100) : 0;
  return { income: t.income, expense: t.expense, net, rate, hasData: byMonth(transactions, ym).length > 0 };
}

/* ---------- 5. Komponen UI umum ---------- */
function toast(message, kind = 'ok') {
  let wrap = $('.toast-wrap');
  if (!wrap) {
    wrap = h('div', { class: 'toast-wrap', attrs: { 'aria-live': 'polite' } });
    document.body.appendChild(wrap);
  }
  const t = h('div', { class: 'toast' + (kind === 'error' ? ' error' : ''), text: message });
  wrap.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

/* Dialog konfirmasi berbasis <dialog>; mengembalikan Promise<boolean> */
function confirmDialog(title, message, okLabel = 'Ya, lanjutkan') {
  return new Promise(resolve => {
    if (typeof HTMLDialogElement === 'undefined') {
      resolve(window.confirm(message));
      return;
    }
    const dlg = h('dialog', { class: 'modal' });
    dlg.appendChild(h('form', { attrs: { method: 'dialog' } }, [
      h('h2', { text: title }),
      h('p', { text: message }),
      h('div', { class: 'btn-row' }, [
        h('button', { class: 'btn btn-outline', text: 'Batal', attrs: { value: 'cancel' } }),
        h('button', { class: 'btn btn-danger', text: okLabel, attrs: { value: 'ok' } })
      ])
    ]));
    dlg.addEventListener('close', () => {
      const ok = dlg.returnValue === 'ok';
      dlg.remove();
      resolve(ok);
    });
    document.body.appendChild(dlg);
    dlg.showModal();
  });
}

/* Menampilkan/menghapus pesan error di bawah sebuah kolom */
function setError(input, message) {
  const field = input.closest('.field');
  const box = field && $('.error', field);
  if (box) box.textContent = message || '';
  input.classList.toggle('invalid', Boolean(message));
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  return !message;
}

function clearErrorOnInput(form) {
  $$('input, select, textarea', form).forEach(el => {
    el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => setError(el, ''));
  });
}

/* Kolom nominal otomatis diberi pemisah ribuan saat mengetik */
function bindMoneyInput(input) {
  input.addEventListener('input', () => {
    const n = parseAmount(input.value);
    input.value = n ? n.toLocaleString('id-ID') : '';
  });
}

function downloadFile(filename, content, mime) {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const a = h('a', { attrs: { href: url, download: filename } });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

function exportCSV(list = transactions, name = 'transaksi') {
  if (!list.length) {
    toast('Belum ada transaksi untuk diekspor.', 'error');
    return;
  }
  const q = v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
  const rows = [['Tanggal', 'Jenis', 'Kategori', 'Keterangan', 'Nominal', 'Catatan']];
  sortTransactions(list, 'oldest').forEach(t =>
    rows.push([t.date, t.type === 'income' ? 'Pemasukan' : 'Pengeluaran', t.category, t.title, t.amount, t.note || ''])
  );
  const csv = '﻿' + rows.map(r => r.map(q).join(',')).join('\r\n');
  downloadFile(`cashq-${name}.csv`, csv, 'text/csv;charset=utf-8');
  toast('File CSV berhasil diunduh.');
}

/* Baris transaksi (dipakai di Beranda dan Transaksi) */
function buildTxItem(t, withActions) {
  const sign = t.type === 'income' ? '+' : '-';
  const li = h('li', { class: 'tx-item', attrs: { 'data-id': t.id } }, [
    h('span', { class: 'tx-icon' }, [icon(iconNameFor(t.type, t.category))]),
    h('div', { class: 'tx-info' }, [
      h('strong', { text: t.title }),
      h('small', { text: `${t.category} • ${formatDate(t.date)}` })
    ]),
    h('div', { class: `tx-amount ${t.type}`, text: `${sign} ${rupiah(t.amount)}` })
  ]);
  if (withActions) {
    const edit = h('button', { class: 'mini-btn', attrs: { type: 'button', 'data-action': 'edit', 'aria-label': `Ubah ${t.title}`, title: 'Ubah' } }, [icon('pencil')]);
    const del = h('button', { class: 'mini-btn del', attrs: { type: 'button', 'data-action': 'delete', 'aria-label': `Hapus ${t.title}`, title: 'Hapus' } }, [icon('trash')]);
    li.appendChild(h('div', { class: 'tx-actions' }, [edit, del]));
  }
  return li;
}

/* ---------- 6. Data contoh ---------- */
function seedSample() {
  const now = new Date();
  const tpl = [
    ['income', 'Uang saku bulanan', 2500000, 'Uang Saku', 1],
    ['expense', 'Bayar kos', 800000, 'Tagihan', 2],
    ['expense', 'Belanja kebutuhan dapur', 210000, 'Makanan & Minuman', 3],
    ['expense', 'Isi saldo e-money', 100000, 'Transportasi', 4],
    ['expense', 'Paket data internet', 75000, 'Tagihan', 5],
    ['expense', 'Makan siang bersama teman', 45000, 'Makanan & Minuman', 8],
    ['expense', 'Fotokopi & alat tulis', 60000, 'Pendidikan', 9],
    ['expense', 'Langganan streaming', 54000, 'Hiburan', 10],
    ['income', 'Honor proyek freelance', 650000, 'Bonus', 12],
    ['expense', 'Beli kaos', 135000, 'Belanja', 14],
    ['expense', 'Nonton bioskop', 50000, 'Hiburan', 16],
    ['expense', 'Obat & vitamin', 70000, 'Kesehatan', 18],
    ['expense', 'Bensin motor', 90000, 'Transportasi', 20],
    ['expense', 'Makan malam', 38000, 'Makanan & Minuman', 22],
    ['expense', 'Buku referensi', 120000, 'Pendidikan', 25]
  ];
  let added = 0;
  for (let m = 0; m < 6; m++) {
    const base = new Date(now.getFullYear(), now.getMonth() - m, 1);
    const maxDay = m === 0 ? now.getDate() : 28;
    tpl.forEach(([type, title, amount, category, day], i) => {
      if (day > maxDay) return;
      const vary = type === 'expense' ? ((m * 7 + i * 3) % 5) * 5000 : 0;
      transactions.push({
        id: uid(), type, title, amount: amount + vary, category,
        date: toISO(new Date(base.getFullYear(), base.getMonth(), day)),
        note: '', createdAt: Date.now() + added
      });
      added++;
    });
  }
  saveTransactions();
  return added;
}

/* ---------- 7. Navigasi (semua halaman) ---------- */
function setIcon(button, name) {
  const use = $('use', button);
  if (use) use.setAttribute('href', '#i-' + name);
}

function initNav() {
  const toggle = $('#navToggle');
  const nav = $('#mainNav');
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
  if (!toggle || !nav) return;
  const setOpen = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    setIcon(toggle, open ? 'close' : 'menu');
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 860) setOpen(false); });
}

/* ---------- 8. Halaman: Beranda ---------- */
function renderBarRows(container, items) {
  container.textContent = '';
  items.forEach(it => {
    const pct = it.max > 0 ? Math.min(100, (it.value / it.max) * 100) : 0;
    const fill = h('div', { class: 'fill', style: { width: '0%' } });
    container.appendChild(h('li', {}, [
      h('div', { class: 'bar-row-head' }, [h('span', { text: it.label }), h('span', { text: rupiah(it.value) })]),
      h('div', { class: 'track' }, [fill])
    ]));
    requestAnimationFrame(() => { fill.style.width = pct + '%'; });
  });
}

function initTipsCarousel() {
  const track = $('#tipsTrack');
  const dotsBox = $('#tipsDots');
  if (!track || !dotsBox) return;
  const cards = $$('.tip', track);
  const dots = cards.map((card, i) => {
    const b = h('button', { class: 'dot-btn', attrs: { type: 'button', 'aria-label': `Tips ${i + 1}` } });
    b.addEventListener('click', () => card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }));
    dotsBox.appendChild(b);
    return b;
  });
  const update = () => {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    cards.forEach((c, i) => {
      if (Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) < Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - mid)) best = i;
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === best));
  };
  track.addEventListener('scroll', update, { passive: true });
  update();
}

function initDashboard() {
  initTipsCarousel();
  const seedBtn = $('#seedBtn');

  function render() {
    const all = totals(transactions);
    $('#balanceTotal').textContent = rupiahSigned(all.income - all.expense);
    $('#txCount').textContent = transactions.length;

    const empty = !transactions.length;
    $('#emptyState').hidden = !empty;
    $('#dashContent').hidden = empty;
    if (empty) return;

    const ym = currentMonth();
    const m = monthStats(ym);
    $('#monthName').textContent = monthLabel(ym);
    $('#incomeMonth').textContent = rupiah(m.income);
    $('#expenseMonth').textContent = rupiah(m.expense);
    $('#netMonth').textContent = rupiahSigned(m.net);

    const list = $('#recentList');
    list.textContent = '';
    sortTransactions(transactions, 'newest').slice(0, 5).forEach(t => list.appendChild(buildTxItem(t, false)));

    const top = groupByCategory(byMonth(transactions, ym), 'expense').slice(0, 6);
    $('#topEmpty').hidden = top.length > 0;
    renderBarRows($('#topCategories'), top.map(c => ({ label: c.name, value: c.total, max: top[0].total })));
  }

  seedBtn.addEventListener('click', () => {
    toast(`${seedSample()} data contoh ditambahkan.`);
    render();
  });
  render();
}

/* ---------- 9. Halaman: Transaksi ---------- */
function initTransactions() {
  const form = $('#txForm');
  const els = {
    id: $('#txId'), title: $('#txTitle'), amount: $('#txAmount'),
    category: $('#txCategory'), date: $('#txDate'), note: $('#txNote'),
    submit: $('#txSubmit'), cancel: $('#txCancel')
  };
  const getType = () => $('input[name="type"]:checked', form).value;

  function refreshCategoryOptions(selected) {
    fillSelect(els.category, CATEGORIES[getType()].map(c => c.name), { placeholder: 'Pilih kategori' });
    if (selected) els.category.value = selected;
  }

  function resetForm() {
    form.reset();
    els.id.value = '';
    els.date.value = todayISO();
    els.date.max = todayISO();
    refreshCategoryOptions();
    $$('input, select, textarea', form).forEach(el => setError(el, ''));
    els.submit.textContent = 'Simpan Transaksi';
    els.cancel.hidden = true;
    $('#formJudul').textContent = 'Tambah Transaksi';
  }

  /* Validasi: keterangan >= 3 karakter, nominal > 0, kategori dipilih, tanggal tidak di masa depan */
  function validate() {
    let ok = true;
    const title = els.title.value.trim();
    if (!title) ok = setError(els.title, 'Keterangan wajib diisi.') && ok;
    else if (title.length < 3) ok = setError(els.title, 'Keterangan minimal 3 karakter.') && ok;
    else setError(els.title, '');

    const amount = parseAmount(els.amount.value);
    if (!els.amount.value.trim()) ok = setError(els.amount, 'Nominal wajib diisi.') && ok;
    else if (amount <= 0) ok = setError(els.amount, 'Nominal harus lebih dari Rp 0.') && ok;
    else if (amount > 1e12) ok = setError(els.amount, 'Nominal terlalu besar.') && ok;
    else setError(els.amount, '');

    if (!els.category.value) ok = setError(els.category, 'Pilih salah satu kategori.') && ok;
    else setError(els.category, '');

    const date = els.date.value;
    if (!date) ok = setError(els.date, 'Tanggal wajib diisi.') && ok;
    else if (date > todayISO()) ok = setError(els.date, 'Tanggal tidak boleh di masa depan.') && ok;
    else if (date < '2000-01-01') ok = setError(els.date, 'Tanggal tidak valid.') && ok;
    else setError(els.date, '');

    if (!ok) {
      const firstBad = $('.invalid', form);
      if (firstBad) firstBad.focus();
    }
    return ok;
  }

  function startEdit(t) {
    $('#formJudul').textContent = 'Ubah Transaksi';
    els.id.value = t.id;
    $(`input[name="type"][value="${t.type}"]`, form).checked = true;
    refreshCategoryOptions(t.category);
    els.title.value = t.title;
    els.amount.value = t.amount.toLocaleString('id-ID');
    els.date.value = t.date;
    els.note.value = t.note || '';
    els.submit.textContent = 'Simpan Perubahan';
    els.cancel.hidden = false;
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    els.title.focus();
  }

  function getFiltered() {
    const q = $('#searchInput').value.trim().toLowerCase();
    const type = $('#filterType').value;
    const cat = $('#filterCategory').value;
    const month = $('#filterMonth').value;
    const list = transactions.filter(t =>
      (type === 'all' || t.type === type) &&
      (cat === 'all' || t.category === cat) &&
      (!month || t.date.startsWith(month)) &&
      (!q || `${t.title} ${t.category} ${t.note || ''}`.toLowerCase().includes(q))
    );
    return sortTransactions(list, $('#sortBy').value);
  }

  function render() {
    const list = getFiltered();
    const ul = $('#txList');
    ul.textContent = '';
    list.forEach(t => ul.appendChild(buildTxItem(t, true)));
    $('#txEmpty').hidden = list.length > 0;
    const sum = totals(list);
    $('#txSummary').textContent = list.length
      ? `${list.length} transaksi • Masuk ${rupiah(sum.income)} • Keluar ${rupiah(sum.expense)}`
      : '';
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) return;
    const data = {
      type: getType(),
      title: els.title.value.trim(),
      amount: parseAmount(els.amount.value),
      category: els.category.value,
      date: els.date.value,
      note: els.note.value.trim()
    };
    const editId = els.id.value;
    if (editId) {
      const idx = transactions.findIndex(t => t.id === editId);
      if (idx > -1) transactions[idx] = { ...transactions[idx], ...data };
    } else {
      transactions.push({ id: uid(), createdAt: Date.now(), ...data });
    }
    if (saveTransactions()) {
      toast(editId ? 'Transaksi diperbarui.' : 'Transaksi disimpan.');
      resetForm();
      render();
    }
  });

  clearErrorOnInput(form);
  bindMoneyInput(els.amount);
  els.cancel.addEventListener('click', resetForm);
  $$('input[name="type"]', form).forEach(r => r.addEventListener('change', () => refreshCategoryOptions()));

  /* Filter real-time. Kolom cari memakai 'input'; lainnya 'change'. */
  const allCategories = [...new Set([...CATEGORIES.expense, ...CATEGORIES.income].map(c => c.name))];
  fillSelect($('#filterCategory'), allCategories, { all: 'Semua kategori' });
  $('#searchInput').addEventListener('input', render);
  ['filterType', 'filterCategory', 'filterMonth', 'sortBy'].forEach(id => $('#' + id).addEventListener('change', render));
  $('#resetFilter').addEventListener('click', () => {
    $('#searchInput').value = '';
    $('#filterType').value = 'all';
    $('#filterCategory').value = 'all';
    $('#filterMonth').value = '';
    $('#sortBy').value = 'newest';
    render();
  });

  /* Ubah & hapus lewat event delegation */
  $('#txList').addEventListener('click', async e => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const id = btn.closest('.tx-item').dataset.id;
    const tx = transactions.find(t => t.id === id);
    if (!tx) return;
    if (btn.dataset.action === 'edit') {
      startEdit(tx);
      return;
    }
    const ok = await confirmDialog('Hapus transaksi?', `"${tx.title}" sebesar ${rupiah(tx.amount)} akan dihapus permanen.`, 'Hapus');
    if (!ok) return;
    transactions = transactions.filter(t => t.id !== id);
    if (els.id.value === id) resetForm();
    if (saveTransactions()) {
      toast('Transaksi dihapus.');
      render();
    }
  });

  $('#exportBtn').addEventListener('click', () => exportCSV(transactions, 'transaksi-' + todayISO()));

  resetForm();
  render();
}

/* ---------- 10. Halaman: Laporan ---------- */
function initReport() {
  const monthSel = $('#reportMonth');

  /* Pilihan bulan: 12 bulan terakhir, bulan ini dipilih */
  const months = [];
  for (let i = 0; i < 12; i++) months.push(shiftMonth(currentMonth(), -i));
  months.forEach(ym => monthSel.appendChild(new Option(monthLabel(ym), ym)));

  /* Tulis angka tren: "12% dari bulan lalu" dengan panah naik/turun */
  function setTrend(el, now, prev, hasPrev, unit = '%') {
    el.className = 'trend';
    if (!hasPrev) { el.textContent = 'Belum ada data bulan lalu'; el.classList.add('flat'); return; }
    let diff;
    if (unit === 'pt') diff = now - prev;
    else diff = prev === 0 ? (now === 0 ? 0 : 100) : Math.round(((now - prev) / Math.abs(prev)) * 100);
    if (diff === 0) { el.textContent = 'Sama seperti bulan lalu'; el.classList.add('flat'); return; }
    el.classList.add(diff > 0 ? 'up' : 'down');
    el.textContent = `${Math.abs(diff)}${unit === 'pt' ? '%' : '%'} dari bulan lalu`;
  }

  function renderDonut(items, total) {
    const donut = $('#donut');
    const legend = $('#donutLegend');
    legend.textContent = '';
    $('#donutEmpty').hidden = items.length > 0;
    $('#donutTotal').textContent = rupiahCompact(total);
    if (!items.length) { donut.style.background = ''; return; }

    let acc = 0;
    const stops = items.map((it, i) => {
      const start = (acc / total) * 100;
      acc += it.total;
      return `${PALETTE[i % PALETTE.length]} ${start}% ${(acc / total) * 100}%`;
    });
    donut.style.background = `conic-gradient(${stops.join(', ')})`;
    items.forEach((it, i) => {
      legend.appendChild(h('li', {}, [
        h('span', { class: 'swatch', style: { background: PALETTE[i % PALETTE.length] } }),
        h('span', { class: 'name', text: it.name }),
        h('span', { class: 'val', text: `${Math.round((it.total / total) * 100)}% · ${rupiahCompact(it.total)}` })
      ]));
    });
  }

  /* ----- Grafik garis interaktif (SVG) -----
     - Arahkan kursor / sentuh / fokus keyboard (Tab) pada kolom bulan: tooltip menampilkan nilai.
     - Klik nama pada legenda untuk menyembunyikan atau menampilkan satu garis.
     - Digambar ulang otomatis saat ukuran layar berubah. */
  const SERIES = [
    { key: 'income', label: 'Pemasukan', color: '#4169dd' },
    { key: 'expense', label: 'Pengeluaran', color: '#e8a62a' }
  ];
  const visible = { income: true, expense: true };
  const SVGNS = 'http://www.w3.org/2000/svg';
  const compactNum = new Intl.NumberFormat('id-ID', { notation: 'compact', maximumFractionDigits: 1 });
  let lineMonth = null;
  let lineWidth = 0;

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVGNS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  /* Skala sumbu Y yang "bulat": mengembalikan nilai maksimum dan langkah antar garis bantu */
  function niceScale(peak) {
    if (peak <= 0) return { max: 400000, step: 100000 };
    const rough = peak / 4;
    const pow = Math.pow(10, Math.floor(Math.log10(rough)));
    const n = rough / pow;
    const step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * pow;
    return { max: Math.ceil(peak / step) * step, step };
  }

  function renderLine(ym, animate = false) {
    lineMonth = ym;
    const box = $('#lineChart');
    const tip = $('#chartTip');
    $$('svg', box).forEach(s => s.remove());
    tip.hidden = true;

    const W = lineWidth = Math.max(box.clientWidth, 280);
    const H = box.clientHeight || 270;
    const m = { top: 16, right: 16, bottom: 32, left: 48 };
    const pw = W - m.left - m.right;
    const ph = H - m.top - m.bottom;

    const keys = [];
    for (let i = 5; i >= 0; i--) keys.push(shiftMonth(ym, -i));
    const data = keys.map(k => ({ key: k, ...totals(byMonth(transactions, k)) }));
    const shown = SERIES.filter(s => visible[s.key]);
    const peak = Math.max(0, ...data.flatMap(d => shown.map(s => d[s.key])));
    const { max, step } = niceScale(peak);
    const x = i => m.left + (pw / 6) * (i + 0.5);
    const y = v => m.top + ph - (v / max) * ph;

    const svg = svgEl('svg', {
      viewBox: `0 0 ${W} ${H}`, role: 'group',
      'aria-label': 'Grafik garis pemasukan dan pengeluaran enam bulan terakhir'
    });

    /* Gradien area di bawah garis */
    const defs = svgEl('defs');
    SERIES.forEach(s => {
      const g = svgEl('linearGradient', { id: `grad-${s.key}`, x1: 0, y1: 0, x2: 0, y2: 1 });
      g.appendChild(svgEl('stop', { offset: '0%', 'stop-color': s.color, 'stop-opacity': 0.22 }));
      g.appendChild(svgEl('stop', { offset: '100%', 'stop-color': s.color, 'stop-opacity': 0 }));
      defs.appendChild(g);
    });
    svg.appendChild(defs);

    /* Garis bantu horizontal + label sumbu Y */
    const ticks = Math.round(max / step);
    for (let t = 0; t <= ticks; t++) {
      const v = t * step;
      svg.appendChild(svgEl('line', { class: 'grid-line', x1: m.left, x2: W - m.right, y1: y(v), y2: y(v) }));
      const label = svgEl('text', { class: 'axis-label', x: m.left - 8, y: y(v) + 4, 'text-anchor': 'end' });
      label.textContent = v === 0 ? '0' : compactNum.format(v);
      svg.appendChild(label);
    }
    /* Label sumbu X (nama bulan) */
    data.forEach((d, i) => {
      const label = svgEl('text', { class: 'axis-label', x: x(i), y: H - 10, 'text-anchor': 'middle' });
      label.textContent = shortMonth(d.key);
      svg.appendChild(label);
    });

    const guide = svgEl('line', { class: 'guide', y1: m.top, y2: m.top + ph });
    svg.appendChild(guide);

    /* Garis, area, dan titik tiap seri */
    const dots = {};
    shown.forEach(s => {
      const pts = data.map((d, i) => [x(i), y(d[s.key])]);
      const line = 'M' + pts.map(p => p.join(',')).join(' L');
      const cls = animate ? ' draw' : '';
      svg.appendChild(svgEl('path', {
        class: 'area' + cls, fill: `url(#grad-${s.key})`,
        d: `${line} L${x(5)},${m.top + ph} L${x(0)},${m.top + ph} Z`
      }));
      svg.appendChild(svgEl('path', {
        class: 'line' + cls, d: line, fill: 'none', stroke: s.color, pathLength: 1,
        'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
      }));
      dots[s.key] = pts.map(([cx, cy]) => {
        const c = svgEl('circle', { class: 'pt', cx, cy, r: 4.5, stroke: s.color });
        svg.appendChild(c);
        return c;
      });
    });

    function show(i) {
      const d = data[i];
      guide.setAttribute('x1', x(i));
      guide.setAttribute('x2', x(i));
      guide.classList.add('on');
      shown.forEach(s => dots[s.key].forEach((c, j) => c.setAttribute('r', j === i ? 7 : 4.5)));

      tip.textContent = '';
      tip.appendChild(h('strong', { text: monthLabel(d.key) }));
      shown.forEach(s => tip.appendChild(h('div', { class: 'tip-row' }, [
        h('i', { class: `dot ${s.key}` }), h('span', { text: s.label }), h('b', { text: rupiah(d[s.key]) })
      ])));
      if (shown.length === 2) {
        tip.appendChild(h('div', { class: 'tip-row net' }, [
          h('span', { text: 'Selisih' }), h('b', { text: rupiahSigned(d.income - d.expense) })
        ]));
      }
      tip.hidden = false;
      const tw = tip.offsetWidth;
      const th = tip.offsetHeight;
      const top = Math.min(...shown.map(s => y(d[s.key]))) - 12;
      tip.style.left = Math.min(Math.max(x(i), tw / 2 + 4), W - tw / 2 - 4) + 'px';
      tip.style.top = Math.max(top, th + 4) + 'px';
    }

    function hide() {
      guide.classList.remove('on');
      shown.forEach(s => dots[s.key].forEach(c => c.setAttribute('r', 4.5)));
      tip.hidden = true;
    }

    /* Satu area sentuh per bulan (bisa difokuskan dengan keyboard) */
    data.forEach((d, i) => {
      const summary = `${monthLabel(d.key)}: pemasukan ${rupiah(d.income)}, pengeluaran ${rupiah(d.expense)}`;
      const hit = svgEl('rect', {
        class: 'hit', x: m.left + (pw / 6) * i, y: m.top, width: pw / 6, height: ph,
        tabindex: 0, role: 'img', 'aria-label': summary
      });
      hit.addEventListener('pointerenter', () => show(i));
      hit.addEventListener('pointerdown', () => show(i));
      hit.addEventListener('focus', () => show(i));
      hit.addEventListener('blur', hide);
      svg.appendChild(hit);
    });
    svg.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
    box.insertBefore(svg, tip);
  }

  /* Legenda: tampilkan/sembunyikan garis (minimal satu garis tetap tampil) */
  $$('.legend-btn').forEach(btn => btn.addEventListener('click', () => {
    const key = btn.dataset.series;
    const othersOn = SERIES.some(s => s.key !== key && visible[s.key]);
    if (visible[key] && !othersOn) {
      toast('Minimal satu garis harus ditampilkan.', 'error');
      return;
    }
    visible[key] = !visible[key];
    btn.classList.toggle('active', visible[key]);
    btn.setAttribute('aria-pressed', String(visible[key]));
    renderLine(lineMonth);
  }));

  /* Sentuhan di luar grafik menutup tooltip (layar sentuh) */
  document.addEventListener('pointerdown', e => {
    if (!e.target.closest('#lineChart')) $('#chartTip').hidden = true;
  });

  /* Gambar ulang saat lebar kontainer berubah (rotasi layar, resize jendela) */
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      const w = Math.max($('#lineChart').clientWidth, 280);
      if (lineMonth && Math.abs(w - lineWidth) > 1) renderLine(lineMonth);
    }).observe($('#lineChart'));
  }

  function render() {
    const ym = monthSel.value;
    const cur = monthStats(ym);
    const prev = monthStats(shiftMonth(ym, -1));

    $('#rIncome').textContent = num(cur.income);
    $('#rExpense').textContent = num(cur.expense);
    $('#rNet').textContent = (cur.net < 0 ? '-' : '') + num(Math.abs(cur.net));
    $('#rRate').textContent = cur.income > 0 ? `${cur.rate}%` : '-';
    setTrend($('#tIncome'), cur.income, prev.income, prev.hasData);
    setTrend($('#tExpense'), cur.expense, prev.expense, prev.hasData);
    setTrend($('#tNet'), cur.net, prev.net, prev.hasData);
    setTrend($('#tRate'), cur.rate, prev.rate, prev.hasData && prev.income > 0 && cur.income > 0, 'pt');

    const list = byMonth(transactions, ym);
    renderDonut(groupByCategory(list, 'expense'), cur.expense);
    renderLine(ym, true);

    /* Kalimat tips otomatis dari data bulan terpilih */
    const parts = [];
    if (!list.length) {
      parts.push(`Belum ada transaksi pada ${monthLabel(ym)}. Catat transaksi pertamamu di halaman Transaksi.`);
    } else {
      const top = groupByCategory(list, 'expense')[0];
      if (top) parts.push(`Pengeluaran terbesar ada di kategori ${top.name} (${rupiah(top.total)}).`);
      if (prev.expense > 0 && cur.expense !== prev.expense) {
        parts.push(cur.expense < prev.expense
          ? 'Pengeluaranmu bulan ini lebih rendah dari bulan lalu. Bagus! Tetap konsisten ya!'
          : 'Pengeluaranmu bulan ini lebih tinggi dari bulan lalu. Coba tinjau kategori terbesarmu.');
      }
      if (cur.income > 0 && cur.rate < 0) parts.push('Pengeluaran melebihi pemasukan bulan ini.');
      else if (cur.income > 0 && cur.rate < 20) parts.push('Coba tingkatkan rasio tabungan hingga 20% dari pemasukan.');
      else if (cur.income > 0) parts.push('Rasio tabunganmu sudah di atas 20%, pertahankan!');
    }
    $('#insight').textContent = parts.join(' ');
  }

  monthSel.addEventListener('change', render);
  $('#downloadBtn').addEventListener('click', () => exportCSV(byMonth(transactions, monthSel.value), 'laporan-' + monthSel.value));
  render();
}

/* ---------- 11. Halaman: Tentang Kami ---------- */
function initAbout() {
  const form = $('#feedbackForm');
  const name = $('#fbName');
  const email = $('#fbEmail');
  const msg = $('#fbMessage');
  const success = $('#fbSuccess');

  clearErrorOnInput(form);
  msg.addEventListener('input', () => { $('#fbCount').textContent = msg.value.length; });

  /* Validasi: nama >= 3 karakter, email berformat benar, pesan >= 10 karakter */
  form.addEventListener('submit', e => {
    e.preventDefault();
    success.hidden = true;
    let ok = true;

    const n = name.value.trim();
    if (!n) ok = setError(name, 'Nama wajib diisi.') && ok;
    else if (n.length < 3) ok = setError(name, 'Nama minimal 3 karakter.') && ok;

    const em = email.value.trim();
    if (!em) ok = setError(email, 'Email wajib diisi.') && ok;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) ok = setError(email, 'Format email tidak valid. Contoh: nama@email.com') && ok;

    const m = msg.value.trim();
    if (!m) ok = setError(msg, 'Pesan wajib diisi.') && ok;
    else if (m.length < 10) ok = setError(msg, `Pesan terlalu pendek (${m.length}/10 karakter minimal).`) && ok;

    if (!ok) {
      const bad = $('.invalid', form);
      if (bad) bad.focus();
      return;
    }
    const list = load(KEYS.feedback, []);
    list.push({ id: uid(), name: n, email: em, message: m, at: new Date().toISOString() });
    if (save(KEYS.feedback, list)) {
      success.textContent = `Terima kasih, ${n}! Saranmu sudah tersimpan.`;
      success.hidden = false;
      form.reset();
      $('#fbCount').textContent = '0';
    }
  });

  /* Kelola data */
  const refreshInfo = () => { $('#dataInfo').textContent = `${transactions.length} transaksi`; };
  refreshInfo();

  $('#seedBtn2').addEventListener('click', async () => {
    if (transactions.length) {
      const ok = await confirmDialog('Tambah data contoh?', 'Data contoh akan ditambahkan ke data yang sudah ada.', 'Tambahkan');
      if (!ok) return;
    }
    toast(`${seedSample()} data contoh ditambahkan.`);
    refreshInfo();
  });
  $('#exportBtn2').addEventListener('click', () => exportCSV(transactions, 'transaksi-' + todayISO()));
  $('#resetBtn').addEventListener('click', async () => {
    const ok = await confirmDialog('Hapus semua data?', 'Seluruh transaksi akan dihapus permanen dan tidak dapat dikembalikan.', 'Hapus Semua');
    if (!ok) return;
    transactions = [];
    try { localStorage.removeItem(KEYS.tx); } catch (err) { /* abaikan */ }
    toast('Semua data telah dihapus.');
    refreshInfo();
  });
}

/* ---------- Titik masuk ---------- */
const PAGES = { beranda: initDashboard, transaksi: initTransactions, laporan: initReport, tentang: initAbout };

function boot() {
  injectSprite();
  initNav();
  const init = PAGES[document.body.dataset.page];
  if (init) init();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
