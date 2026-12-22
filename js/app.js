/**
 * Siborong-borong Information Center - Frontend Application
 * Mengelola routing hash SPA, pemuatan database JSON/offline, peta interaktif,
 * kalender kegiatan, galeri lightbox, pencarian, favorit, dan notifikasi toast.
 */

let CAT_LIST = [];
let CATS = {};
let ITEMS = [];
let EVENTS = [];
let ABOUT = { title: "Tentang Kecamatan Siborongborong", overview: "", facts: [], sources: [], region: {} };

const PRIMARY_NAV = [
  ["", "Home"],
  ["tentang", "Tentang"],
  ["wisata", "Wisata"],
  ["kuliner", "Kuliner"],
  ["umkm", "UMKM"],
  ["fasilitas", "Fasilitas"],
  ["kalender", "Kalender"],
  ["galeri", "Galeri"],
  ["peta", "Peta"]
];

const FACILITY_CATS = ["transportasi", "kesehatan", "pendidikan", "layanan", "penginapan"];

const PAGE_TITLES = {
  "": "Beranda",
  tentang: "Tentang Siborongborong",
  fasilitas: "Fasilitas Umum & Layanan",
  kalender: "Kalender Kegiatan Daerah",
  galeri: "Galeri Dokumentasi",
  peta: "Peta Interaktif Siborongborong",
  cari: "Pencarian & Favorit"
};

const $ = s => document.querySelector(s);
const app = $("#app");

let fav = [];
try { fav = JSON.parse(localStorage.getItem("sb-fav") || "[]"); } catch (e) {}

let activeMap = null;
let lightboxItems = [];
let lightboxIndex = 0;

/** Escape karakter HTML untuk keamanan rendering teks dinamis */
function esc(val) {
  return String(val ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

/** Simpan daftar favorit ke localStorage dan perbarui badge di navbar */
function saveFav() {
  try { localStorage.setItem("sb-fav", JSON.stringify(fav)); } catch (e) {}
  syncFavPill();
}

function syncFavPill() {
  const pill = $("#fav-count-pill");
  if (!pill) return;
  if (fav.length > 0) {
    pill.textContent = fav.length;
    pill.classList.remove("hidden");
  } else {
    pill.classList.add("hidden");
  }
}

/** Tampilkan notifikasi toast untuk umpan balik tindakan pengguna */
function showToast(message, type = "success") {
  const root = $("#toast-root");
  if (!root) return;
  const styles = {
    success: "bg-emerald-800 text-white border-emerald-700",
    info: "bg-slate-800 text-white border-slate-700",
    warning: "bg-amber-600 text-white border-amber-500",
    error: "bg-rose-700 text-white border-rose-600"
  };
  const icons = { success: "✓", info: "ℹ", warning: "!", error: "✕" };

  const el = document.createElement("div");
  el.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-xl text-sm font-medium transition-all duration-200 translate-y-2 opacity-0 ${styles[type] || styles.info}`;
  el.innerHTML = `<span class="w-5 h-5 rounded-full bg-white/20 grid place-items-center text-xs font-bold shrink-0">${icons[type] || "ℹ"}</span><span class="flex-1">${esc(message)}</span>`;
  root.appendChild(el);

  requestAnimationFrame(() => {
    el.classList.remove("translate-y-2", "opacity-0");
  });
  setTimeout(() => {
    el.classList.add("translate-y-2", "opacity-0");
    setTimeout(() => el.remove(), 220);
  }, 2600);
}

/** Salin teks ke clipboard dengan notifikasi toast */
async function copyText(text, label = "Teks") {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} berhasil disalin.`, "success");
  } catch (e) {
    showToast(`Gagal menyalin ${label.toLowerCase()}.`, "error");
  }
}

/** Bagikan tautan halaman via Web Share API atau salin URL */
async function shareCurrentPage(title) {
  const url = location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title, url });
      return;
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
  }
  copyText(url, "Tautan halaman");
}

const gm = q => "https://www.google.com/maps/search/" + encodeURIComponent(q);
const isEx = i => Boolean(i.isExample || i.status === "example");
const needsVerify = i => i.status === "needs_verification";
const primaryImg = i => (i.images && (i.images.find(img => img.isPrimary) || i.images[0])) || null;

function statusBadge(i) {
  if (isEx(i)) {
    return '<span class="self-start inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">Contoh</span>';
  }
  if (needsVerify(i)) {
    return '<span class="self-start inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-orange-100 dark:bg-orange-900/50 text-orange-800 dark:text-orange-200">Perlu verifikasi lanjutan</span>';
  }
  return '<span class="self-start inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200">✓ Terverifikasi</span>';
}

const btnSecondary = "inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500";
const btnPrimary = "inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500";
const inputCls = "w-full sm:flex-1 min-w-[200px] px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500";
const noteCls = "rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 px-4 py-3 text-sm leading-relaxed";

/** Muat database JSON (atau cadangan offline db.js saat mode file://) */
async function loadDatabase() {
  let db = window.SBB_DB || null;
  if (location.protocol !== "file:") {
    try {
      const [cRes, iRes, aRes, eRes] = await Promise.all([
        fetch("data/categories.json"),
        fetch("data/items.json"),
        fetch("data/about.json"),
        fetch("data/events.json")
      ]);
      if (cRes.ok && iRes.ok && aRes.ok) {
        db = {
          categories: await cRes.json(),
          items: await iRes.json(),
          about: await aRes.json(),
          events: eRes.ok ? await eRes.json() : (db?.events || [])
        };
      }
    } catch (e) {}
  }
  if (!db) throw new Error("Database portal tidak dapat dimuat.");

  CAT_LIST = [...(db.categories || [])].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
  CATS = Object.fromEntries(CAT_LIST.map(c => [c.id, c]));
  ITEMS = db.items || [];
  ABOUT = db.about || ABOUT;
  EVENTS = db.events || [];
}

/** Komponen kartu informasi standar */
function card(i) {
  const k = CATS[i.categoryId] || { name: i.categoryId, icon: "📌", colorFrom: "#0f5c46", colorTo: "#0e7490" };
  const img = primaryImg(i);
  const isFav = fav.includes(i.id);
  const favBtnCls = isFav
    ? "inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
    : btnSecondary;

  return `
  <article class="group flex flex-col rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-200">
    <a href="#/detail/${i.id}" class="relative h-40 grid place-items-center text-4xl select-none overflow-hidden" style="background:linear-gradient(135deg,${k.colorFrom},${k.colorTo})">
      <span class="drop-shadow-sm transition-transform duration-200 group-hover:scale-110" aria-hidden="true">${k.icon}</span>
      ${img ? `<img src="${esc(img.url)}" alt="${esc(img.alt || i.title)}" loading="lazy" onerror="this.remove()" class="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105">` : ""}
      ${img ? '<div class="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15 pointer-events-none"></div>' : ""}
      <span class="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/95 text-slate-800 shadow-sm backdrop-blur-sm">${k.icon} ${esc(k.name)}</span>
    </a>
    <div class="p-5 flex-1 flex flex-col gap-2.5">
      <div class="flex items-start justify-between gap-2">
        <h3 class="text-base font-bold text-slate-900 dark:text-white leading-snug">
          <a href="#/detail/${i.id}" class="hover:text-emerald-700 dark:hover:text-emerald-400 transition">${esc(i.title)}</a>
        </h3>
      </div>
      ${statusBadge(i)}
      <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">${esc(i.summary)}</p>
      ${i.location?.address ? `<p class="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-1.5"><span aria-hidden="true">📍</span><span class="line-clamp-1">${esc(i.location.address)}</span></p>` : ""}
      <div class="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
        <a class="${btnSecondary} flex-1" href="#/detail/${i.id}">Lihat Detail</a>
        <button type="button" class="${favBtnCls}" data-fav="${i.id}" aria-pressed="${isFav}" title="${isFav ? "Hapus dari favorit" : "Simpan ke favorit"}">${isFav ? "★ Favorit" : "☆ Simpan"}</button>
      </div>
    </div>
  </article>`;
}

function grid(a, cols = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3") {
  return a.length
    ? `<div class="grid ${cols} gap-5">${a.map(card).join("")}</div>`
    : `<div class="${noteCls}">Data tidak ditemukan. Coba kata kunci lain atau pilih kategori berbeda.</div>`;
}

const bc = (...p) => `
  <nav class="flex flex-wrap items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mb-5" aria-label="Breadcrumb">
    <a class="hover:text-emerald-700 dark:hover:text-emerald-400 font-medium inline-flex items-center gap-1" href="#/">🏠 Home</a>
    ${p.map(x => `<span aria-hidden="true" class="text-slate-300 dark:text-slate-600">/</span><span>${x}</span>`).join("")}
  </nav>`;

const catBtns = () => CAT_LIST.map(k => {
  const count = ITEMS.filter(x => x.categoryId === k.id).length;
  return `
  <a class="group flex flex-col items-center justify-center text-center p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 dark:hover:border-emerald-600 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition" href="#/${k.id}">
    <span class="w-12 h-12 mb-2.5 rounded-2xl grid place-items-center text-2xl shadow-sm transition-transform group-hover:scale-110" style="background:linear-gradient(135deg,${k.colorFrom}22,${k.colorTo}33)" aria-hidden="true">${k.icon}</span>
    <span class="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 leading-snug">${esc(k.name)}</span>
    <span class="mt-1 text-xs text-slate-500 dark:text-slate-400">${count} data</span>
  </a>`;
}).join("");

function sectionHeader(title, subtitle, href, linkLabel = "Lihat semua →") {
  return `
  <div class="flex flex-wrap items-end justify-between gap-2 mb-5">
    <div>
      <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">${esc(title)}</h2>
      ${subtitle ? `<p class="text-sm text-slate-500 dark:text-slate-400 mt-0.5">${esc(subtitle)}</p>` : ""}
    </div>
    ${href ? `<a href="${href}" class="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">${esc(linkLabel)}</a>` : ""}
  </div>`;
}

/** Halaman Utama (#/) */
function home() {
  const pop = ITEMS.filter(i => i.categoryId === "wisata").slice(0, 3);
  const ku = ITEMS.filter(i => i.categoryId === "kuliner").slice(0, 3);
  const umkmItems = ITEMS.filter(i => i.categoryId === "umkm");
  const upcomingEvents = EVENTS.slice(0, 3);
  const galleryPreview = ITEMS.flatMap(i => (i.images || []).map(img => ({ ...img, itemId: i.id, title: i.title }))).slice(0, 4);

  $("#hero").innerHTML = `
  <section class="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-teal-800 to-sky-900 text-white">
    <div class="absolute inset-0 opacity-25 pointer-events-none" style="background-image:radial-gradient(circle at 18% 22%, rgba(255,255,255,.32) 0, transparent 42%), radial-gradient(circle at 85% 75%, rgba(245,158,11,.25) 0, transparent 42%)"></div>
    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-8">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-xs sm:text-sm font-medium mb-4">
            <span aria-hidden="true">📍</span>
            <span>${esc(ABOUT.region?.level || "Kecamatan")} ${esc(ABOUT.region?.name || "Siborongborong")} · ${esc(ABOUT.region?.regency || "Kabupaten Tapanuli Utara")}</span>
          </div>
          <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">Portal Informasi Daerah Siborongborong</h1>
          <p class="mt-3 text-base sm:text-lg text-emerald-50/90 max-w-2xl leading-relaxed">Pusat informasi terkurasi mengenai wisata sejarah &amp; religi, kuliner legendaris Ombus-ombus, direktori UMKM, fasilitas umum, kalender kegiatan, hingga peta lokasi Siborongborong.</p>

          <form class="mt-6 p-2 rounded-2xl bg-white/95 dark:bg-slate-900/95 shadow-xl flex flex-col sm:flex-row gap-2 max-w-2xl" role="search" id="hs">
            <div class="relative flex-1 flex items-center">
              <span class="pl-3.5 text-slate-400" aria-hidden="true">🔍</span>
              <input id="hq" type="search" placeholder="Cari wisata, ombus-ombus, Silangit, Puskesmas, SMAN 1…" aria-label="Cari informasi Siborongborong" class="w-full px-3 py-2.5 bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none text-sm sm:text-base">
            </div>
            <div class="flex gap-2">
              <button type="submit" class="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm transition cursor-pointer">Cari</button>
              <a class="flex-1 sm:flex-initial text-center px-5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-emerald-800 dark:text-emerald-300 font-semibold text-sm transition" href="#/peta">Buka Peta</a>
            </div>
          </form>

          <div class="mt-5 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <span class="text-emerald-100/80 font-medium">Akses cepat:</span>
            <a href="#/detail/t1" class="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 transition">✈ Bandara Silangit</a>
            <a href="#/detail/k1" class="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 transition">🥟 Ombus-ombus</a>
            <a href="#/fasilitas" class="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 transition">🏥 Fasilitas Umum</a>
            <a href="#/kalender" class="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 transition">📅 Kalender Event</a>
            <a href="#/galeri" class="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 transition">🖼 Galeri Foto</a>
          </div>
        </div>

        <div class="lg:col-span-4 grid grid-cols-2 gap-3">
          <div class="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
            <p class="text-xs text-emerald-100/80">Wilayah Administratif</p>
            <p class="text-2xl font-extrabold mt-1">21</p>
            <p class="text-xs text-emerald-50/90 mt-0.5">20 Desa &amp; 1 Kelurahan</p>
          </div>
          <div class="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
            <p class="text-xs text-emerald-100/80">Jumlah Penduduk</p>
            <p class="text-2xl font-extrabold mt-1">53.943</p>
            <p class="text-xs text-emerald-50/90 mt-0.5">Jiwa (Data 2024)</p>
          </div>
          <div class="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
            <p class="text-xs text-emerald-100/80">Dataran Tinggi</p>
            <p class="text-2xl font-extrabold mt-1">±1.300m</p>
            <p class="text-xs text-emerald-50/90 mt-0.5">1.233–1.333 mdpl</p>
          </div>
          <div class="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
            <p class="text-xs text-emerald-100/80">Gerbang Udara</p>
            <p class="text-2xl font-extrabold mt-1">DTB</p>
            <p class="text-xs text-emerald-50/90 mt-0.5">Bandara Silangit</p>
          </div>
        </div>
      </div>
    </div>
  </section>`;

  app.innerHTML = `
  <div class="space-y-12">
    <!-- Layanan Darurat & Akses Publik Cepat -->
    <section class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <span class="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 grid place-items-center text-xl shrink-0" aria-hidden="true">🚨</span>
        <div>
          <h2 class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">Layanan Darurat &amp; Fasilitas Umum</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400">Nomor darurat nasional &amp; layanan publik Kecamatan Siborongborong</p>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <a href="tel:110" class="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-xs font-bold border border-rose-200 dark:border-rose-900 hover:bg-rose-100 transition">📞 Polisi 110</a>
        <a href="tel:112" class="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 text-xs font-bold border border-amber-200 dark:border-amber-900 hover:bg-amber-100 transition">📞 Darurat 112</a>
        <a href="tel:119" class="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-900 hover:bg-emerald-100 transition">📞 Medis 119</a>
        <a href="#/fasilitas" class="${btnPrimary} !py-1.5 !px-3.5 !text-xs">Semua Fasilitas →</a>
      </div>
    </section>

    <section>
      ${sectionHeader("Kategori Informasi", "Jelajahi seluruh sektor informasi daerah Siborongborong")}
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">${catBtns()}</div>
    </section>

    <section>
      ${sectionHeader("Destinasi & Landmark Daerah", "Ikon sejarah, religi, dan tradisi berkuda di Siborongborong", "#/wisata")}
      ${grid(pop)}
    </section>

    <section>
      ${sectionHeader("Kuliner & Oleh-oleh Khas", "Ombus-ombus, Mi Gomak, Kopi Arabika Siborongborong, dan masakan Batak", "#/kuliner")}
      ${grid(ku)}
    </section>

    <section>
      ${sectionHeader("Direktori UMKM & Perdagangan Lokal", "Sentra Pasar Onan Selasa serta pengrajin Ulos dan olahan khas", "#/umkm")}
      ${grid(umkmItems, "grid-cols-1 md:grid-cols-2")}
    </section>

    <!-- Kalender Kegiatan & Galeri Ringkas -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm flex flex-col">
        ${sectionHeader("Kalender Kegiatan Daerah", "Agenda pekanan Onan, budaya, dan perayaan daerah", "#/kalender", "Lihat kalender →")}
        <div class="space-y-3 flex-1">
          ${upcomingEvents.map(ev => `
            <div class="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div class="space-y-0.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200">${esc(ev.category)}</span>
                  <span class="text-xs font-semibold text-amber-700 dark:text-amber-300">${esc(ev.recurrence)}</span>
                </div>
                <h3 class="font-bold text-sm text-slate-900 dark:text-white">${esc(ev.title)}</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400">📍 ${esc(ev.location)}</p>
              </div>
              ${ev.relatedItemId ? `<a href="#/detail/${ev.relatedItemId}" class="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline shrink-0">Detail →</a>` : ""}
            </div>`).join("")}
        </div>
      </div>

      <div class="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm flex flex-col">
        ${sectionHeader("Galeri Dokumentasi", "Cuplikan foto wilayah, kuliner, dan budaya", "#/galeri", "Buka galeri →")}
        <div class="grid grid-cols-2 gap-3 flex-1">
          ${galleryPreview.map(g => `
            <a href="#/galeri" class="group relative overflow-hidden rounded-xl aspect-[4/3] bg-slate-200 dark:bg-slate-800">
              <img src="${esc(g.url)}" alt="${esc(g.alt || g.title)}" loading="lazy" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105">
              <div class="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/75 to-transparent text-white text-[11px] font-semibold line-clamp-1">${esc(g.title)}</div>
            </a>`).join("")}
        </div>
      </div>
    </section>

    <section class="rounded-2xl border border-emerald-200/80 dark:border-emerald-900 bg-gradient-to-r from-emerald-50 to-sky-50 dark:from-emerald-950/50 dark:to-sky-950/50 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div class="space-y-1">
        <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">Jelajahi Peta Interaktif atau Daftar Favorit</h2>
        <p class="text-sm text-slate-600 dark:text-slate-300">Lihat sebaran lokasi penting di Siborongborong &amp; Silangit atau buka tempat yang sudah Anda simpan.</p>
      </div>
      <div class="flex flex-wrap gap-2.5 shrink-0">
        <a href="#/peta" class="${btnPrimary}">🗺 Buka Peta Interaktif</a>
        <a href="#/cari" class="${btnSecondary}">★ Favorit Saya (${fav.length})</a>
      </div>
    </section>
  </div>`;

  const f = $("#hs");
  f.onsubmit = e => {
    e.preventDefault();
    const val = $("#hq").value.trim();
    if (!val) {
      showToast("Masukkan kata kunci pencarian terlebih dahulu.", "warning");
      $("#hq").focus();
      return;
    }
    location.hash = "#/cari?q=" + encodeURIComponent(val);
  };
}

/** Halaman Daftar Kategori (#/:kategori) */
function list(k) {
  const v = CATS[k];
  const catItems = ITEMS.filter(i => i.categoryId === k);
  app.innerHTML = `
    ${bc(esc(v.name))}
    <div class="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div class="space-y-1">
        <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
          <span aria-hidden="true">${v.icon}</span>
          <span>${esc(v.name)}</span>
          <span class="text-sm font-semibold px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${catItems.length}</span>
        </h1>
        ${v.description ? `<p class="text-sm text-slate-600 dark:text-slate-400">${esc(v.description)}</p>` : ""}
      </div>
      <div class="w-full sm:w-64">
        <input id="cat-q" type="search" placeholder="Filter di ${esc(v.name)}…" aria-label="Filter di kategori ${esc(v.name)}" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
      </div>
    </div>
    <div id="cat-grid">${grid(catItems)}</div>`;

  $("#cat-q").oninput = e => {
    const q = e.target.value.toLowerCase();
    const filtered = catItems.filter(i =>
      [i.title, i.summary, i.location?.address || "", ...(i.tags || [])].join(" ").toLowerCase().includes(q)
    );
    $("#cat-grid").innerHTML = grid(filtered);
  };
}

/** Halaman Fasilitas Umum (#/fasilitas) */
function facilitiesPage() {
  const facItems = ITEMS.filter(i => FACILITY_CATS.includes(i.categoryId));
  let activeTab = "";

  app.innerHTML = `
    ${bc("Fasilitas Umum")}
    <div class="space-y-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="space-y-1">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">🏛 Fasilitas Umum &amp; Layanan Publik</h1>
          <p class="text-sm text-slate-600 dark:text-slate-400">Direktori layanan kesehatan, pendidikan, pemerintahan, transportasi, dan penginapan di Kecamatan Siborongborong.</p>
        </div>
        <div class="flex flex-wrap gap-2 text-xs">
          <a href="tel:110" class="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-bold border border-rose-200 dark:border-rose-900">📞 Polisi 110</a>
          <a href="tel:112" class="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-bold border border-amber-200 dark:border-amber-900">📞 Darurat 112</a>
          <a href="tel:119" class="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-900">📞 Medis 119</a>
        </div>
      </div>

      <div id="fac-tabs" class="flex flex-wrap gap-2"></div>
      <div id="fac-grid"></div>
    </div>`;

  const render = () => {
    const tabs = [["", "Semua Fasilitas"], ...FACILITY_CATS.map(id => [id, `${CATS[id].icon} ${CATS[id].name}`])];
    $("#fac-tabs").innerHTML = tabs.map(([id, label]) => {
      const on = activeTab === id;
      return `<button type="button" data-fac-tab="${id}" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${on ? "bg-emerald-700 text-white shadow-sm" : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}">${esc(label)}</button>`;
    }).join("");
    const listItems = activeTab ? facItems.filter(i => i.categoryId === activeTab) : facItems;
    $("#fac-grid").innerHTML = grid(listItems);
  };

  $("#fac-tabs").onclick = e => {
    const btn = e.target.closest("[data-fac-tab]");
    if (!btn) return;
    activeTab = btn.dataset.facTab;
    render();
  };
  render();
}

/** Halaman Kalender Kegiatan Daerah (#/kalender) */
function calendarPage() {
  let activeCat = "";

  app.innerHTML = `
    ${bc("Kalender Kegiatan")}
    <div class="space-y-6">
      <div class="space-y-1">
        <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">📅 Kalender Kegiatan Daerah</h1>
        <p class="text-sm text-slate-600 dark:text-slate-400">Jadwal pasar pekanan (Onan), kegiatan tahunan, serta agenda budaya di Kecamatan Siborongborong &amp; Tapanuli Utara.</p>
      </div>

      <div class="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div id="ev-tabs" class="flex flex-wrap gap-2"></div>
        <input id="ev-q" type="search" placeholder="Cari kegiatan…" aria-label="Cari kegiatan" class="sm:w-64 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
      </div>

      <div id="ev-list" class="grid grid-cols-1 md:grid-cols-2 gap-5"></div>
    </div>`;

  const cats = ["", ...new Set(EVENTS.map(e => e.category))];
  const render = () => {
    const q = ($("#ev-q")?.value || "").toLowerCase();
    $("#ev-tabs").innerHTML = cats.map(c => {
      const on = activeCat === c;
      return `<button type="button" data-ev-cat="${esc(c)}" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${on ? "bg-emerald-700 text-white shadow-sm" : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}">${esc(c || "Semua Jadwal")}</button>`;
    }).join("");

    const filtered = EVENTS.filter(ev =>
      (!activeCat || ev.category === activeCat) &&
      [ev.title, ev.description, ev.location, ev.recurrence, ev.month].join(" ").toLowerCase().includes(q)
    );

    $("#ev-list").innerHTML = filtered.length
      ? filtered.map(ev => `
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm flex flex-col gap-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200">${esc(ev.category)}</span>
            <span class="text-xs font-semibold text-amber-700 dark:text-amber-300">🗓 ${esc(ev.recurrence)}</span>
          </div>
          <h2 class="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">${esc(ev.title)}</h2>
          <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${esc(ev.description)}</p>
          <dl class="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
            <div class="flex gap-2"><dt class="font-semibold text-slate-500 dark:text-slate-400 w-16 shrink-0">Waktu</dt><dd>${esc(ev.time)} (${esc(ev.month)})</dd></div>
            <div class="flex gap-2"><dt class="font-semibold text-slate-500 dark:text-slate-400 w-16 shrink-0">Lokasi</dt><dd>${esc(ev.location)}</dd></div>
          </dl>
          <div class="pt-2 flex flex-wrap gap-2">
            ${ev.relatedItemId ? `<a href="#/detail/${ev.relatedItemId}" class="${btnSecondary} !text-xs">Lihat Lokasi Terkait →</a>` : ""}
            <a href="${gm(ev.location)}" target="_blank" rel="noopener" class="${btnPrimary} !text-xs">📍 Google Maps ↗</a>
          </div>
        </article>`).join("")
      : `<div class="md:col-span-2 ${noteCls}">Kegiatan tidak ditemukan untuk filter ini.</div>`;
  };

  $("#ev-tabs").onclick = e => {
    const btn = e.target.closest("[data-ev-cat]");
    if (!btn) return;
    activeCat = btn.dataset.evCat;
    render();
  };
  $("#ev-q").oninput = render;
  render();
}

/** Halaman Galeri Dokumentasi (#/galeri) */
function galleryPage() {
  const allPhotos = ITEMS.flatMap(item =>
    (item.images || []).map(img => ({
      url: img.url,
      alt: img.alt || item.title,
      caption: img.caption || item.title,
      credit: img.credit || "",
      itemId: item.id,
      title: item.title,
      categoryId: item.categoryId
    }))
  );
  let activeCat = "";

  app.innerHTML = `
    ${bc("Galeri Dokumentasi")}
    <div class="space-y-6">
      <div class="space-y-1">
        <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">🖼 Galeri Dokumentasi Siborongborong</h1>
        <p class="text-sm text-slate-600 dark:text-slate-400">Kumpulan foto wisata, kuliner, fasilitas umum, pasar tradisional, dan budaya lokal. Klik foto untuk memperbesar.</p>
      </div>

      <div class="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div id="gal-tabs" class="flex flex-wrap gap-2"></div>
        <input id="gal-q" type="search" placeholder="Cari foto…" aria-label="Cari foto galeri" class="sm:w-64 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
      </div>

      <div id="gal-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"></div>
    </div>`;

  const usedCats = CAT_LIST.filter(c => allPhotos.some(p => p.categoryId === c.id));
  const render = () => {
    const q = ($("#gal-q")?.value || "").toLowerCase();
    $("#gal-tabs").innerHTML = [["", `Semua (${allPhotos.length})`], ...usedCats.map(c => [c.id, `${c.icon} ${c.name}`])].map(([id, label]) => {
      const on = activeCat === id;
      return `<button type="button" data-gal-cat="${id}" class="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition ${on ? "bg-emerald-700 text-white shadow-sm" : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}">${esc(label)}</button>`;
    }).join("");

    const filtered = allPhotos.filter(p =>
      (!activeCat || p.categoryId === activeCat) &&
      [p.title, p.caption, p.credit, CATS[p.categoryId]?.name || ""].join(" ").toLowerCase().includes(q)
    );
    lightboxItems = filtered;

    $("#gal-grid").innerHTML = filtered.length
      ? filtered.map((p, idx) => `
        <figure class="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col">
          <button type="button" data-lightbox-idx="${idx}" class="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
            <img src="${esc(p.url)}" alt="${esc(p.alt)}" loading="lazy" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105">
            <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/95 text-slate-800 shadow-sm">${CATS[p.categoryId]?.icon || ""} ${esc(CATS[p.categoryId]?.name || "")}</span>
            <span class="absolute bottom-2.5 right-2.5 px-2 py-1 rounded-lg bg-slate-950/65 text-white text-[11px] font-medium opacity-0 group-hover:opacity-100 transition">🔍 Perbesar</span>
          </button>
          <figcaption class="p-4 flex-1 flex flex-col gap-1">
            <h2 class="font-bold text-sm text-slate-900 dark:text-white"><a href="#/detail/${p.itemId}" class="hover:text-emerald-700 dark:hover:text-emerald-400">${esc(p.title)}</a></h2>
            <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">${esc(p.caption)}</p>
            ${p.credit ? `<p class="mt-auto pt-2 text-[11px] text-slate-400 dark:text-slate-500">Sumber: ${esc(p.credit)}</p>` : ""}
          </figcaption>
        </figure>`).join("")
      : `<div class="sm:col-span-2 lg:col-span-3 ${noteCls}">Foto tidak ditemukan.</div>`;
  };

  $("#gal-tabs").onclick = e => {
    const btn = e.target.closest("[data-gal-cat]");
    if (!btn) return;
    activeCat = btn.dataset.galCat;
    render();
  };
  $("#gal-q").oninput = render;
  render();
}

/** Halaman Detail Item (#/detail/:id) */
function detail(id) {
  const i = ITEMS.find(x => x.id === id);
  if (!i) return nf();
  const v = CATS[i.categoryId];
  const img = primaryImg(i);
  const imgs = i.images || [];
  const primaryIdx = Math.max(0, imgs.findIndex(g => g === img));
  const isFav = fav.includes(i.id);
  const locAddr = i.location?.address || "Informasi belum tersedia";
  const infoText = i.details?.info || "Informasi belum tersedia";
  const hoursText = i.details?.hours || "Informasi belum tersedia";
  const facText = i.details?.facilities || "-";
  const contactText = i.details?.contact;
  const mapQuery = i.location?.mapQuery || `${i.title} Siborong-borong Tapanuli Utara`;
  const hasMap = Boolean(i.location?.geo || i.location?.schematic);
  const related = ITEMS.filter(x => x.categoryId === i.categoryId && x.id !== i.id).slice(0, 3);

  lightboxItems = imgs.map(g => ({
    url: g.url,
    alt: g.alt || i.title,
    caption: g.caption || i.title,
    credit: g.credit || "",
    itemId: i.id,
    title: i.title
  }));

  app.innerHTML = `
    ${bc(`<a class="hover:text-emerald-700 dark:hover:text-emerald-400 font-medium" href="#/${i.categoryId}">${esc(v.name)}</a>`, esc(i.title))}
    <div class="space-y-8">
      <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 shadow-sm space-y-6">
        <div class="space-y-3">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white" style="background:linear-gradient(135deg,${v.colorFrom},${v.colorTo})">${v.icon} ${esc(v.name)}</span>
            ${statusBadge(i)}
          </div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">${esc(i.title)}</h1>
          ${img ? `
            <button type="button" data-lightbox-idx="${primaryIdx}" class="group relative block w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 aspect-video max-h-96 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
              <img src="${esc(img.url)}" alt="${esc(img.alt || i.title)}" onerror="this.parentElement.remove()" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]">
              <span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-slate-950/70 text-white text-xs font-medium">🔍 Perbesar foto</span>
            </button>` : ""}
          <p class="text-slate-600 dark:text-slate-300 leading-relaxed text-base">${esc(i.summary)}</p>
        </div>

        <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 sm:p-5 border border-slate-100 dark:border-slate-800 text-sm">
          <div><dt class="font-semibold text-slate-500 dark:text-slate-400">Lokasi / Alamat</dt><dd class="mt-0.5 font-medium text-slate-900 dark:text-white">${esc(locAddr)}</dd></div>
          <div><dt class="font-semibold text-slate-500 dark:text-slate-400">Ringkasan Info</dt><dd class="mt-0.5 font-medium text-slate-900 dark:text-white">${esc(infoText)}</dd></div>
          <div><dt class="font-semibold text-slate-500 dark:text-slate-400">Jam / Jadwal</dt><dd class="mt-0.5 font-medium text-slate-900 dark:text-white">${esc(hoursText)}</dd></div>
          <div><dt class="font-semibold text-slate-500 dark:text-slate-400">Fasilitas</dt><dd class="mt-0.5 font-medium text-slate-900 dark:text-white">${esc(facText)}</dd></div>
          ${contactText ? `<div><dt class="font-semibold text-slate-500 dark:text-slate-400">Kontak / Darurat</dt><dd class="mt-0.5 font-medium text-slate-900 dark:text-white">${esc(contactText)}</dd></div>` : ""}
          ${i.updatedAt ? `<div><dt class="font-semibold text-slate-500 dark:text-slate-400">Pembaruan Data</dt><dd class="mt-0.5 font-medium text-slate-900 dark:text-white">${esc(i.updatedAt)}</dd></div>` : ""}
        </dl>

        ${imgs.length ? `
          <div>
            <h2 class="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">Galeri Dokumentasi (${imgs.length})</h2>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              ${imgs.map((g, idx) => `
                <figure class="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 flex flex-col">
                  <button type="button" data-lightbox-idx="${idx}" class="block w-full h-36 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
                    <img src="${esc(g.url)}" alt="${esc(g.alt || i.title)}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" onerror="this.remove()">
                  </button>
                  ${g.caption || g.credit ? `<figcaption class="px-3 py-2 text-xs text-slate-600 dark:text-slate-300 space-y-0.5">${g.caption ? `<div>${esc(g.caption)}</div>` : ""}${g.credit ? `<div class="text-[11px] text-slate-400 dark:text-slate-500">Sumber: ${esc(g.credit)}</div>` : ""}</figcaption>` : ""}
                </figure>`).join("")}
            </div>
          </div>` : ""}

        <div class="pt-2 flex flex-wrap gap-2.5">
          <a class="${btnPrimary}" href="${gm(mapQuery)}" target="_blank" rel="noopener">📍 Google Maps ↗</a>
          ${hasMap ? `<a class="${btnSecondary}" href="#/peta?focus=${i.id}">🗺 Lihat di Peta</a>` : ""}
          <button type="button" class="${btnSecondary}" data-fav="${i.id}" aria-pressed="${isFav}">${isFav ? "★ Tersimpan di Favorit" : "☆ Simpan Favorit"}</button>
          <button type="button" class="${btnSecondary}" data-copy="${esc(locAddr)}" data-copy-label="Alamat">📋 Salin Alamat</button>
          <button type="button" class="${btnSecondary}" data-share="${esc(i.title)}">🔗 Bagikan</button>
          <a class="${btnSecondary}" href="#/${i.categoryId}">← Kembali</a>
        </div>
      </article>

      ${related.length ? `
        <section>
          ${sectionHeader(`Lainnya di ${v.name}`, "", `#/${i.categoryId}`)}
          ${grid(related)}
        </section>` : ""}
    </div>`;
}

/** Halaman Tentang Kecamatan Siborongborong (#/tentang) */
function about() {
  const facts = ABOUT.facts || [];
  const desaFact = facts.find(f => f.id === "desa-kelurahan");
  const otherFacts = facts.filter(f => f.id !== "desa-kelurahan");
  const desaList = [
    "Kel. Pasar Siborongborong", "Bahal Batu I", "Bahal Batu II", "Bahal Batu III",
    "Hutabulu", "Lobu Siregar I", "Lobu Siregar II", "Lumban Tongatonga",
    "Paniaran", "Parik Sabungan", "Pohan Jae", "Pohan Julu", "Pohan Tonga",
    "Siaro", "Siborongborong I", "Siborongborong II", "Sigumbang",
    "Silaitlait", "Sitabotabo", "Sitabotabo Toruan", "Sitampurung"
  ];

  app.innerHTML = `
    ${bc("Tentang Siborongborong")}
    <div class="space-y-8">
      <div class="rounded-2xl border border-emerald-200/80 dark:border-emerald-900 bg-gradient-to-br from-emerald-900 via-teal-800 to-sky-900 text-white p-6 sm:p-8 shadow-sm">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-3">📍 Kabupaten Tapanuli Utara · Provinsi Sumatera Utara</span>
        <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight">${esc(ABOUT.title)}</h1>
        <p class="mt-3 text-emerald-50/95 leading-relaxed max-w-3xl text-sm sm:text-base">${esc(ABOUT.overview)}</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${otherFacts.map(a => `
          <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
            <h2 class="font-bold text-slate-900 dark:text-white mb-2">${esc(a.label)}</h2>
            <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${esc(a.value)}</p>
          </article>`).join("")}
      </div>

      <section class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-extrabold text-slate-900 dark:text-white">${esc(desaFact?.label || "Daftar 21 Desa & Kelurahan")}</h2>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200">1 Kelurahan · 20 Desa</span>
        </div>
        <div class="flex flex-wrap gap-2">
          ${desaList.map((d, idx) => `<span class="px-3 py-1.5 rounded-xl text-xs font-medium ${idx === 0 ? "bg-emerald-700 text-white font-semibold" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"}">${esc(d)}</span>`).join("")}
        </div>
      </section>

      <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-sm">
        <div class="text-slate-600 dark:text-slate-400">
          Sumber rujukan:
          ${(ABOUT.sources || []).map(s => `<a class="text-emerald-700 dark:text-emerald-400 hover:underline font-medium ml-2" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join(" ·")}
        </div>
        <a href="#/fasilitas" class="${btnPrimary} !text-xs">Lihat Fasilitas Umum →</a>
      </div>
    </div>`;
}

/** Halaman Pencarian & Favorit (#/cari) */
function search(q) {
  const quickTags = ["Ombus-ombus", "Silangit", "Onan", "Ulos", "Arsik", "Puskesmas", "SMAN 1"];

  app.innerHTML = `
    ${bc("Pencarian & Favorit")}
    <div class="space-y-6">
      <div class="space-y-1">
        <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">🔍 Cari Informasi Siborongborong</h1>
        <p class="text-sm text-slate-600 dark:text-slate-400">Telusuri seluruh data wisata, kuliner, UMKM, fasilitas umum, dan budaya daerah.</p>
      </div>

      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3">
        <div class="flex flex-col sm:flex-row gap-3">
          <input id="sq" type="search" aria-label="Kata kunci" placeholder="Ketik kata kunci (misal: Silangit, Ombus-ombus, SMAN 1)…" class="${inputCls}">
          <select id="sc" aria-label="Kategori" class="sm:w-52 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500">
            <option value="">Semua kategori</option>
            ${CAT_LIST.map(v => `<option value="${v.id}">${v.icon} ${esc(v.name)}</option>`).join("")}
          </select>
          <select id="ss" aria-label="Urutkan" class="sm:w-40 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500">
            <option value="default">Urutan Bawaan</option>
            <option value="az">Judul A–Z</option>
            <option value="za">Judul Z–A</option>
          </select>
          <button id="sr-reset" type="button" class="${btnSecondary}">Reset</button>
        </div>

        <div class="flex flex-wrap items-center gap-1.5 text-xs">
          <span class="text-slate-500 dark:text-slate-400 font-medium mr-1">Populer:</span>
          ${quickTags.map(t => `<button type="button" data-qtag="${esc(t)}" class="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-slate-700 dark:text-slate-300 transition">${esc(t)}</button>`).join("")}
        </div>
      </div>

      <div id="sr-count" class="text-xs font-semibold text-slate-500 dark:text-slate-400"></div>
      <div id="sr"></div>

      ${fav.length ? `
        <section class="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-xl font-extrabold text-slate-900 dark:text-white">★ Daftar Favorit Anda (${fav.length})</h2>
            <button id="clear-fav" type="button" class="px-3 py-1.5 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/50 transition">🗑 Kosongkan Favorit</button>
          </div>
          ${grid(ITEMS.filter(i => fav.includes(i.id)))}
        </section>` : ""}
    </div>`;

  $("#sq").value = q;
  const run = () => {
    const a = $("#sq").value.trim().toLowerCase();
    const b = $("#sc").value;
    const s = $("#ss").value;
    let res = ITEMS.filter(i => {
      if (b && i.categoryId !== b) return false;
      const haystack = [i.title, i.summary, CATS[i.categoryId]?.name || "", i.location?.address || "", ...(i.tags || [])].join(" ").toLowerCase();
      return haystack.includes(a);
    });
    if (s === "az") res = [...res].sort((x, y) => x.title.localeCompare(y.title, "id"));
    else if (s === "za") res = [...res].sort((x, y) => y.title.localeCompare(x.title, "id"));
    $("#sr-count").textContent = `Menampilkan ${res.length} dari ${ITEMS.length} informasi`;
    $("#sr").innerHTML = grid(res);
  };

  $("#sq").oninput = run;
  $("#sc").onchange = run;
  $("#ss").onchange = run;
  $("#sr-reset").onclick = () => {
    $("#sq").value = "";
    $("#sc").value = "";
    $("#ss").value = "default";
    run();
    showToast("Filter pencarian direset.", "info");
  };
  document.querySelectorAll("[data-qtag]").forEach(btn => {
    btn.onclick = () => {
      $("#sq").value = btn.dataset.qtag;
      run();
    };
  });
  const clearBtn = $("#clear-fav");
  if (clearBtn) {
    clearBtn.onclick = () => {
      fav = [];
      saveFav();
      showToast("Seluruh daftar favorit telah dikosongkan.", "info");
      route(true);
    };
  }
  run();
}

/** Halaman Peta Interaktif Siborongborong (#/peta) */
function mapPage(focusId = "") {
  const pts = ITEMS.filter(i => i.location && (i.location.geo || i.location.schematic));
  const useLeaflet = typeof window.L !== "undefined";

  app.innerHTML = `
    ${bc("Peta Interaktif")}
    <div class="space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div class="space-y-1">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">🗺 Peta Lokasi Siborongborong</h1>
          <p class="text-sm text-slate-600 dark:text-slate-400">Sebaran lokasi penting di Kecamatan Siborongborong &amp; Bandara Silangit. Klik penanda pada peta untuk info lengkap dan arah Google Maps.</p>
        </div>
        <a class="${btnPrimary} whitespace-nowrap self-start" href="https://www.openstreetmap.org/search?query=Siborong-borong" target="_blank" rel="noopener">Buka OpenStreetMap ↗</a>
      </div>

      <div class="flex flex-col sm:flex-row gap-3">
        <input id="mq" type="search" placeholder="Cari lokasi di peta…" aria-label="Cari lokasi di peta" class="${inputCls}">
        <select id="mc" aria-label="Filter kategori peta" class="sm:w-56 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500">
          <option value="">Semua kategori</option>
          ${CAT_LIST.filter(k => pts.some(p => p.categoryId === k.id)).map(v => `<option value="${v.id}">${v.icon} ${esc(v.name)}</option>`).join("")}
        </select>
        <button id="mp-reset" type="button" class="${btnSecondary} whitespace-nowrap">🎯 Pusatkan Peta</button>
      </div>

      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 sm:p-3 shadow-sm">
        ${useLeaflet
          ? `<div id="leaflet-map" class="w-full h-[380px] sm:h-[460px] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800"></div>`
          : `<svg class="map-svg w-full rounded-xl" viewBox="0 0 600 420" role="img" aria-label="Peta skematis" id="mp"></svg>`}
      </div>

      <div class="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-3">
        <span>Keterangan pin:</span>
        <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block"></span> Koordinat titik terverifikasi</span>
        <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-sky-600 inline-block"></span> Perkiraan titik kawasan kelurahan/desa</span>
      </div>

      <div id="ml"></div>
    </div>`;

  let markerLayer = null;
  const markerMap = {};

  if (useLeaflet) {
    if (activeMap) {
      activeMap.remove();
      activeMap = null;
    }
    activeMap = L.map("leaflet-map", { scrollWheelZoom: false }).setView([2.222, 98.972], 12);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
      maxZoom: 18
    }).addTo(activeMap);
    markerLayer = L.layerGroup().addTo(activeMap);
    setTimeout(() => activeMap && activeMap.invalidateSize(), 120);
  }

  const run = () => {
    const a = $("#mq").value.trim().toLowerCase();
    const b = $("#mc").value;
    const r = pts.filter(i =>
      (!b || i.categoryId === b) &&
      [i.title, i.location?.address || "", CATS[i.categoryId]?.name || ""].join(" ").toLowerCase().includes(a)
    );

    if (useLeaflet && markerLayer) {
      markerLayer.clearLayers();
      r.forEach(i => {
        if (!i.location?.geo) return;
        const k = CATS[i.categoryId];
        const img = primaryImg(i);
        const isExact = i.location.geo.accuracy === "verified";
        const marker = L.circleMarker([i.location.geo.lat, i.location.geo.lng], {
          radius: i.id === focusId ? 11 : 8,
          fillColor: k.colorFrom,
          color: "#ffffff",
          weight: 2.5,
          opacity: 1,
          fillOpacity: 0.95
        });

        const popupHtml = `
          <div style="min-width:210px;max-width:250px;font-family:'Plus Jakarta Sans',sans-serif">
            ${img ? `<img src="${esc(img.url)}" alt="${esc(i.title)}" style="width:100%;height:105px;object-fit:cover;border-radius:8px;margin-bottom:8px">` : ""}
            <div style="font-size:11px;font-weight:700;color:${k.colorFrom};margin-bottom:2px">${k.icon} ${esc(k.name)}</div>
            <div style="font-size:14px;font-weight:800;color:#0f172a;line-height:1.3;margin-bottom:4px">${esc(i.title)}</div>
            <div style="font-size:11px;color:#475569;margin-bottom:6px">${esc(i.location.address)}</div>
            <div style="font-size:10px;color:${isExact ? "#047857" : "#0369a1"};margin-bottom:8px">${isExact ? "✓ Koordinat titik terverifikasi" : "ℹ Perkiraan titik kawasan"}</div>
            <div style="display:flex;gap:6px">
              <a href="#/detail/${i.id}" style="flex:1;text-align:center;padding:5px 8px;border-radius:8px;background:#0f5c46;color:#fff;font-size:11px;font-weight:700;text-decoration:none">Detail</a>
              <a href="${gm(i.location.mapQuery || i.title)}" target="_blank" rel="noopener" style="flex:1;text-align:center;padding:5px 8px;border-radius:8px;border:1px solid #cbd5e1;color:#0f172a;font-size:11px;font-weight:600;text-decoration:none">Rute ↗</a>
            </div>
          </div>`;

        marker.bindPopup(popupHtml);
        marker.addTo(markerLayer);
        markerMap[i.id] = marker;
      });

      if (focusId && markerMap[focusId]) {
        const target = pts.find(p => p.id === focusId);
        if (target?.location?.geo) {
          activeMap.setView([target.location.geo.lat, target.location.geo.lng], 14);
          markerMap[focusId].openPopup();
        }
      }
    } else if ($("#mp")) {
      $("#mp").innerHTML =
        `<rect width="600" height="420" fill="#cfe8dc" opacity=".45"/><path d="M0 330 Q150 250 300 230 T600 130" stroke="#64748b" stroke-width="5" fill="none" stroke-dasharray="10 6"/><text x="16" y="28" fill="currentColor" font-size="13" font-weight="600">Utara ↑ · Peta skematis Siborongborong (mode offline)</text>` +
        r.filter(i => i.location?.schematic).map(i => `<a href="#/detail/${i.id}"><title>${esc(i.title)}</title><circle cx="${i.location.schematic.x}" cy="${i.location.schematic.y}" r="9" fill="${CATS[i.categoryId].colorFrom}" stroke="#fff" stroke-width="2.5"/></a>`).join("");
    }

    $("#ml").innerHTML = r.length
      ? `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">${r.map(i => {
          const k = CATS[i.categoryId];
          return `
          <div class="flex items-center justify-between gap-2 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 transition shadow-sm">
            <a href="#/detail/${i.id}" class="flex items-start gap-2.5 min-w-0 flex-1">
              <span class="text-xl shrink-0">${k.icon}</span>
              <span class="min-w-0">
                <span class="block text-sm font-bold text-slate-800 dark:text-slate-100 truncate">${esc(i.title)}</span>
                <span class="block text-xs text-slate-500 dark:text-slate-400 truncate">${esc(i.location?.address || "")}</span>
              </span>
            </a>
            ${useLeaflet && i.location?.geo ? `<button type="button" data-pan-id="${i.id}" class="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-100 shrink-0">Fokus</button>` : ""}
          </div>`;
        }).join("")}</div>`
      : `<div class="${noteCls}">Lokasi tidak ditemukan untuk kata kunci tersebut.</div>`;
  };

  $("#ml").onclick = e => {
    const btn = e.target.closest("[data-pan-id]");
    if (!btn || !activeMap) return;
    const target = pts.find(p => p.id === btn.dataset.panId);
    if (target?.location?.geo) {
      activeMap.setView([target.location.geo.lat, target.location.geo.lng], 15, { animate: true });
      if (markerMap[target.id]) markerMap[target.id].openPopup();
      window.scrollTo({ top: 120, behavior: "smooth" });
    }
  };

  $("#mp-reset").onclick = () => {
    $("#mq").value = "";
    $("#mc").value = "";
    focusId = "";
    run();
    if (activeMap) activeMap.setView([2.222, 98.972], 12, { animate: true });
    showToast("Tampilan peta dipusatkan ke Siborongborong.", "info");
  };

  $("#mq").oninput = run;
  $("#mc").onchange = run;
  run();
}

function nf() {
  app.innerHTML = `
  <div class="text-center py-16 space-y-4">
    <h1 class="text-6xl sm:text-7xl font-extrabold text-emerald-700 dark:text-emerald-400">404</h1>
    <p class="text-slate-600 dark:text-slate-400 max-w-md mx-auto">Halaman tidak ditemukan. Alamat mungkin salah atau sudah dipindahkan.</p>
    <div class="flex justify-center gap-2.5">
      <a class="${btnPrimary}" href="#/">Kembali ke Beranda</a>
      <a class="${btnSecondary}" href="#/cari">Cari Informasi</a>
    </div>
  </div>`;
}

/** Lightbox Modal Galeri */
function openLightbox(idx) {
  if (!lightboxItems.length) return;
  lightboxIndex = (idx + lightboxItems.length) % lightboxItems.length;
  const item = lightboxItems[lightboxIndex];
  $("#lb-img").src = item.url;
  $("#lb-img").alt = item.alt || item.title;
  $("#lb-title").textContent = item.title || "";
  $("#lb-caption").textContent = item.caption || "";
  $("#lb-credit").textContent = item.credit ? `Sumber: ${item.credit}` : "";
  $("#lb-link").href = `#/detail/${item.itemId}`;
  $("#lightbox").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  $("#lightbox").classList.add("hidden");
  document.body.style.overflow = "";
}

/** Render Navbar Desktop & Menu Mobile */
function buildNavigation() {
  const desktopItems = PRIMARY_NAV.map(([slug, label]) =>
    `<a href="#/${slug}" data-nav-slug="${slug}" class="px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition">${esc(label)}</a>`
  ).join("");

  const dropdown = `
    <div class="relative" id="cat-dropdown">
      <button id="cat-drop-btn" type="button" aria-expanded="false" class="px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition inline-flex items-center gap-1">
        <span>Lainnya</span><span class="text-xs">▾</span>
      </button>
      <div id="cat-drop-panel" class="hidden absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl p-2 z-40 grid grid-cols-1 gap-0.5">
        ${CAT_LIST.map(c => `<a href="#/${c.id}" class="flex items-center justify-between px-3 py-2 rounded-xl text-sm text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-800 dark:hover:text-emerald-300 transition"><span>${c.icon} ${esc(c.name)}</span><span class="text-xs text-slate-400">${ITEMS.filter(x => x.categoryId === c.id).length}</span></a>`).join("")}
      </div>
    </div>`;

  $("#nav").innerHTML = desktopItems + dropdown;

  $("#mob-menu").innerHTML = `
    <div class="grid grid-cols-2 gap-1.5">
      ${PRIMARY_NAV.map(([slug, label]) => `<a href="#/${slug}" data-mob-link class="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50">${esc(label)}</a>`).join("")}
    </div>
    <div class="pt-3 border-t border-slate-100 dark:border-slate-800">
      <p class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Semua Kategori</p>
      <div class="grid grid-cols-2 gap-1.5">
        ${CAT_LIST.map(c => `<a href="#/${c.id}" data-mob-link class="px-3 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/40">${c.icon} ${esc(c.name)}</a>`).join("")}
      </div>
    </div>`;

  $("#fl-main").innerHTML = PRIMARY_NAV.map(([slug, label]) =>
    `<li><a class="hover:text-emerald-700 dark:hover:text-emerald-400 hover:underline" href="#/${slug}">${esc(label)}</a></li>`
  ).join("") + `<li><a class="hover:text-emerald-700 dark:hover:text-emerald-400 hover:underline" href="#/cari">Cari &amp; Favorit</a></li>`;
}

/** Router Hash SPA */
function route(keepScroll = false) {
  const l = $("#ld");
  l.style.width = "70%";
  if (activeMap) {
    activeMap.remove();
    activeMap = null;
  }

  const h = location.hash.slice(2);
  const [p, q = ""] = h.split("?");
  const [a = "", b = ""] = p.split("/");
  $("#hero").innerHTML = "";

  let activeNavSlug = a;
  let pageTitle = PAGE_TITLES[a];

  try {
    if (!a) {
      home();
    } else if (a === "tentang") {
      about();
    } else if (a === "fasilitas") {
      facilitiesPage();
    } else if (a === "kalender") {
      calendarPage();
    } else if (a === "galeri") {
      galleryPage();
    } else if (a === "peta") {
      const focus = decodeURIComponent((q.match(/focus=([^&]*)/) || [, ""])[1]);
      mapPage(focus);
    } else if (a === "cari") {
      const query = decodeURIComponent((q.match(/q=([^&]*)/) || [, ""])[1]);
      search(query);
    } else if (a === "detail") {
      const item = ITEMS.find(x => x.id === b);
      if (item) {
        activeNavSlug = FACILITY_CATS.includes(item.categoryId) ? "fasilitas" : item.categoryId;
        pageTitle = item.title;
      }
      detail(b);
    } else if (CATS[a]) {
      pageTitle = CATS[a].name;
      activeNavSlug = FACILITY_CATS.includes(a) ? "fasilitas" : a;
      list(a);
    } else {
      pageTitle = "Halaman Tidak Ditemukan";
      nf();
    }
  } catch (e) {
    pageTitle = "Terjadi Kesalahan";
    nf();
  }

  document.querySelectorAll("nav#nav a[data-nav-slug]").forEach(x => {
    const isActive = x.dataset.navSlug === activeNavSlug;
    x.className = isActive
      ? "px-3 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap bg-emerald-700 text-white shadow-sm transition"
      : "px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition";
  });

  // Tutup dropdown & mobile menu saat berpindah halaman
  $("#cat-drop-panel")?.classList.add("hidden");
  $("#mob-menu")?.classList.add("hidden");
  $("#mob-btn")?.setAttribute("aria-expanded", "false");
  if ($("#mob-icon")) $("#mob-icon").textContent = "☰";

  document.title = (pageTitle && a ? `${pageTitle} – ` : "") + "Siborong-borong Information Center";
  if (!keepScroll) scrollTo(0, 0);
  setTimeout(() => {
    l.style.width = "100%";
    setTimeout(() => { l.style.width = "0"; }, 250);
  }, 80);
}

/** Sinkronisasi ikon tema */
function syncThemeIcon() {
  const isDark = document.documentElement.classList.contains("dark");
  $("#th-icon").textContent = isDark ? "☀️" : "🌙";
}
syncThemeIcon();
syncFavPill();

$("#th").onclick = () => {
  const r = document.documentElement;
  const nextDark = !r.classList.contains("dark");
  r.classList.toggle("dark", nextDark);
  r.dataset.theme = nextDark ? "dark" : "light";
  try { localStorage.setItem("sb-theme", nextDark ? "dark" : "light"); } catch (e) {}
  syncThemeIcon();
  showToast(nextDark ? "Mode gelap diaktifkan." : "Mode terang diaktifkan.", "info");
};

const tp = $("#top");
tp.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
addEventListener("scroll", () => {
  tp.classList.toggle("hidden", scrollY <= 400);
});

/* Lightbox Controls */
$("#lb-close").onclick = closeLightbox;
$("#lb-prev").onclick = () => openLightbox(lightboxIndex - 1);
$("#lb-next").onclick = () => openLightbox(lightboxIndex + 1);
$("#lb-prev-sm").onclick = () => openLightbox(lightboxIndex - 1);
$("#lb-next-sm").onclick = () => openLightbox(lightboxIndex + 1);
$("#lightbox").onclick = e => {
  if (e.target.id === "lightbox") closeLightbox();
};
$("#lb-link").onclick = () => closeLightbox();

addEventListener("keydown", e => {
  if (!$("#lightbox").classList.contains("hidden")) {
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
    else if (e.key === "ArrowRight") openLightbox(lightboxIndex + 1);
  } else if (e.key === "Escape") {
    $("#cat-drop-panel")?.classList.add("hidden");
    $("#mob-menu")?.classList.add("hidden");
  }
});

/* Global Delegated Clicks (Favorit, Salin, Bagikan, Lightbox, Dropdown, Mobile Drawer) */
document.addEventListener("click", e => {
  const favBtn = e.target.closest("[data-fav]");
  if (favBtn) {
    const id = favBtn.dataset.fav;
    const item = ITEMS.find(x => x.id === id);
    const removing = fav.includes(id);
    fav = removing ? fav.filter(x => x !== id) : [...fav, id];
    saveFav();
    showToast(removing ? `"${item?.title || "Item"}" dihapus dari favorit.` : `"${item?.title || "Item"}" disimpan ke favorit.`, removing ? "info" : "success");
    const isDetail = location.hash.startsWith("#/detail/");
    const isSearch = location.hash.startsWith("#/cari");
    if (isSearch) {
      const savedQ = $("#sq")?.value || "";
      const savedC = $("#sc")?.value || "";
      const savedS = $("#ss")?.value || "default";
      search(savedQ);
      if ($("#sc")) $("#sc").value = savedC;
      if ($("#ss")) $("#ss").value = savedS;
      $("#sc")?.dispatchEvent(new Event("change"));
    } else {
      document.querySelectorAll(`[data-fav="${id}"]`).forEach(btn => {
        const nextFav = !removing;
        btn.setAttribute("aria-pressed", String(nextFav));
        btn.textContent = isDetail
          ? (nextFav ? "★ Tersimpan di Favorit" : "☆ Simpan Favorit")
          : (nextFav ? "★ Favorit" : "☆ Simpan");
        if (!isDetail) {
          btn.className = nextFav
            ? "inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            : btnSecondary;
        }
      });
    }
    return;
  }

  const copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) {
    copyText(copyBtn.dataset.copy, copyBtn.dataset.copyLabel || "Teks");
    return;
  }

  const shareBtn = e.target.closest("[data-share]");
  if (shareBtn) {
    shareCurrentPage(shareBtn.dataset.share);
    return;
  }

  const lbBtn = e.target.closest("[data-lightbox-idx]");
  if (lbBtn) {
    openLightbox(Number(lbBtn.dataset.lightboxIdx) || 0);
    return;
  }

  if (e.target.closest("#cat-drop-btn")) {
    const panel = $("#cat-drop-panel");
    const isHidden = panel.classList.toggle("hidden");
    $("#cat-drop-btn").setAttribute("aria-expanded", String(!isHidden));
    return;
  }
  if (!e.target.closest("#cat-dropdown")) {
    $("#cat-drop-panel")?.classList.add("hidden");
    $("#cat-drop-btn")?.setAttribute("aria-expanded", "false");
  }

  if (e.target.closest("#mob-btn")) {
    const menu = $("#mob-menu");
    const hidden = menu.classList.toggle("hidden");
    $("#mob-btn").setAttribute("aria-expanded", String(!hidden));
    $("#mob-icon").textContent = hidden ? "☰" : "✕";
    return;
  }
});

loadDatabase().then(() => {
  buildNavigation();
  addEventListener("hashchange", () => route(false));
  route(false);
}).catch(err => {
  app.innerHTML = `<div class="${noteCls}">Gagal memuat database portal: ${esc(err.message)}</div>`;
});
