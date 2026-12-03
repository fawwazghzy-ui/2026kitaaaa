/* ===== 2026 NYA KITAA ♡ — script.js =====
   Edit DATA FOTO di bawah untuk menambah foto, judul, tanggal, dan cerita.
   Foto diletakkan di: assets/photos/<nama-bulan>/foto-1.jpg, dst.
*/

/* ---------------------------------------------------------
   DATA FOTO — tambah objek { src, title, date, story } ke
   dalam array photos milik bulan yang diinginkan (maks. 5
   disarankan, tapi tidak dibatasi oleh kode).
   --------------------------------------------------------- */
const memories = [
  {
    month: "Januari",
    subtitle: "Awal dari banyak cerita yang ingin kita simpan.",
    photos: [
      {
        src: "./assets/photos/januari/foto-1.jpg",
        title: "Judul kenangan (contoh)",
        date: "12 Januari 2026",
        story: "Ini hanya contoh. Ganti dengan cerita aslimu di js/script.js, lalu taruh fotonya di assets/photos/januari/foto-1.jpg."
      }
    ]
  },
  { month: "Februari",  subtitle: "Hari-hari kecil yang terasa hangat.", photos: [] },
  { month: "Maret",     subtitle: "Cerita baru, tawa baru.", photos: [] },
  { month: "April",     subtitle: "Pelan-pelan, tapi selalu bersama.", photos: [] },
  { month: "Mei",       subtitle: "Langkah kecil yang jadi kenangan besar.", photos: [] },
  { month: "Juni",      subtitle: "Separuh tahun, sejuta momen.", photos: [] },
  { month: "Juli",      subtitle: "Matahari, tawa, dan kita.", photos: [] },
  { month: "Agustus",   subtitle: "Hari-hari yang ingin diulang.", photos: [] },
  { month: "September", subtitle: "Cerita yang terus bertumbuh.", photos: [] },
  { month: "Oktober",   subtitle: "Semakin dekat, semakin hangat.", photos: [] },
  { month: "November",  subtitle: "Banyak syukur di bulan ini.", photos: [] },
  { month: "Desember",  subtitle: "Penutup tahun yang manis.", photos: [] }
];
/* ---------------------------------------------------------
   Contoh menambah foto ke Februari:
   memories[1].photos.push({
     src: "./assets/photos/februari/foto-1.jpg",
     title: "Judul", date: "14 Februari 2026", story: "Ceritamu."
   });
   --------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const el = { months: $("months"), gallery: $("gallery"), title: $("monthTitle"), sub: $("monthSub"),
  count: $("monthCount"), head: $("monthHead"), modal: $("modal"), frame: $("mFrame") };
let current = 0, openIdx = -1, lastFocus = null, busy = false;

/* Placeholder bila foto belum ada (bukan foto palsu, hanya penanda) */
const PLACEHOLDER = "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000"><rect width="800" height="1000" fill="#CFE6FF"/>
   <g stroke="#fff" stroke-width="4"><path d="M0 200H800M0 400H800M0 600H800M0 800H800M200 0V1000M400 0V1000M600 0V1000"/></g>
   <circle cx="400" cy="440" r="90" fill="#FFE69A"/><circle cx="370" cy="425" r="9" fill="#7a4a35"/><circle cx="430" cy="425" r="9" fill="#7a4a35"/>
   <path d="M375 465q25 25 50 0" fill="none" stroke="#7a4a35" stroke-width="7" stroke-linecap="round"/>
   <text x="400" y="640" text-anchor="middle" font-family="sans-serif" font-size="40" fill="#2F5871">Foto belum ditambahkan</text>
   <text x="400" y="700" text-anchor="middle" font-family="sans-serif" font-size="30" fill="#5c7f95">taruh file di assets/photos ♡</text></svg>`);

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const orns = '<svg class="o a" aria-hidden="true"><use href="#sun"/></svg><svg class="o b" aria-hidden="true"><use href="#star"/></svg><svg class="o c" aria-hidden="true"><use href="#swirl"/></svg>';

function imgHTML(p, lazy) {
  return `<img src="${esc(p.src)}" alt="${esc(p.alt || p.title || "Foto kenangan")}" ${lazy ? 'loading="lazy"' : ""} decoding="async" data-ph="1">`;
}
function fixBroken(root) {
  root.querySelectorAll("img[data-ph]").forEach((img) => {
    img.addEventListener("error", () => { img.onerror = null; img.src = PLACEHOLDER; }, { once: true });
  });
}

/* ---------- Navigasi bulan ---------- */
function buildNav() {
  el.months.innerHTML = memories.map((m, i) =>
    `<button type="button" data-i="${i}" aria-current="${i === current}">${esc(m.month)}</button>`).join("");
  el.months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (b) selectMonth(+b.dataset.i);
  });
}
function markActive() {
  el.months.querySelectorAll("button").forEach((b) => {
    const on = +b.dataset.i === current;
    b.setAttribute("aria-current", on);
    if (on) b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  });
}

/* ---------- Galeri ---------- */
function renderMonth() {
  const m = memories[current], list = m.photos || [];
  el.title.textContent = m.month;
  el.sub.textContent = m.subtitle || "";
  el.count.textContent = list.length ? `${list.length} kenangan` : "";
  if (!list.length) {
    el.gallery.innerHTML = `<div class="empty"><svg aria-hidden="true" class="float"><use href="#sun"/></svg>
      <h3>Belum ada foto di bulan ${esc(m.month)}</h3>
      <p>Kenangan bulan ini masih dalam perjalanan ♡</p>
      <p>Tambahkan foto di <code>assets/photos/${esc(m.month.toLowerCase())}/</code> lalu isi datanya di <code>js/script.js</code>.</p></div>`;
    return;
  }
  el.gallery.innerHTML = list.map((p, i) => `
    <button type="button" class="frame" style="--i:${i}" data-i="${i}" aria-label="Buka cerita: ${esc(p.title)}">
      ${orns}${imgHTML(p, true)}
      <span class="hint">Klik untuk baca cerita ♡</span>
    </button>`).join("");
  fixBroken(el.gallery);
}
function selectMonth(i) {
  if (i === current || busy) return;
  busy = true; current = i; markActive();
  el.gallery.classList.add("swap"); el.head.classList.add("swap");
  setTimeout(() => {
    renderMonth();
    el.gallery.classList.remove("swap"); el.head.classList.remove("swap");
    busy = false;
  }, 320);
}
el.gallery.addEventListener("click", (e) => {
  const b = e.target.closest("button.frame");
  if (b) { lastFocus = b; openPhoto(+b.dataset.i); }
});

/* ---------- Modal cerita ---------- */
function fillModal() {
  const m = memories[current], p = m.photos[openIdx];
  el.frame.innerHTML = orns + imgHTML(p, false);
  fixBroken(el.frame);
  $("mMonth").textContent = m.month;
  $("mDate").textContent = p.date || `${m.month} 2026`;
  $("mTitle").textContent = p.title || "Momen kita";
  $("mStory").textContent = p.story || "Belum ada cerita untuk foto ini. Tulis di js/script.js ♡";
  $("mCount").textContent = `${openIdx + 1} / ${m.photos.length}`;
  $("mPrev").disabled = openIdx === 0;
  $("mNext").disabled = openIdx === m.photos.length - 1;
}
function openPhoto(i) {
  openIdx = i; fillModal();
  el.modal.hidden = false;
  document.body.classList.add("lock");
  requestAnimationFrame(() => el.modal.classList.add("show"));
  $("mClose").focus({ preventScroll: true });
}
function closeModal() {
  if (el.modal.hidden) return;
  el.modal.classList.remove("show");
  document.body.classList.remove("lock");
  setTimeout(() => { el.modal.hidden = true; }, 350);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
function step(d) {
  const n = openIdx + d, len = memories[current].photos.length;
  if (n < 0 || n >= len) return;
  openIdx = n; fillModal();
  const g = el.gallery.querySelector(`[data-i="${n}"]`); if (g) lastFocus = g;
}
$("mClose").addEventListener("click", closeModal);
$("mPrev").addEventListener("click", () => step(-1));
$("mNext").addEventListener("click", () => step(1));
el.modal.addEventListener("click", (e) => { if (e.target === el.modal) closeModal(); });
document.addEventListener("keydown", (e) => {
  if (el.modal.hidden) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
  if (e.key === "Tab") { // kunci fokus di dalam modal
    const f = [...el.modal.querySelectorAll("button:not(:disabled)")];
    if (!f.length) return;
    const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});

/* ---------- Tombol pembuka ---------- */
$("openBtn").addEventListener("click", () => {
  ["pengantar", "arsip", "penutup"].forEach((id) => { $(id).hidden = false; });
  setTimeout(() => $("pengantar").scrollIntoView({ behavior: "smooth", block: "start" }), 60);
});

/* ---------- Musik ---------- */
const audio = $("audio"), mBtn = $("musicBtn"), mLabel = $("musicLabel");
audio.volume = 0.25;
function setMusic(on, text) {
  mBtn.classList.toggle("on", on);
  mBtn.setAttribute("aria-pressed", on);
  mLabel.textContent = text || (on ? "Lagu kita sedang diputar" : "Putar lagu kita");
}
mBtn.addEventListener("click", async () => {
  if (!audio.paused) { audio.pause(); setMusic(false); return; }
  try { await audio.play(); setMusic(true); }
  catch (err) { setMusic(false, "Lagu belum ditambahkan"); setTimeout(() => setMusic(false), 2600); }
});

/* ---------- Mulai ---------- */
buildNav();
renderMonth();
