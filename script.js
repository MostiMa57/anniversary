/* =====================================================
   EDIT BAGIAN INI SAJA
   ===================================================== */
const CONFIG = {
  nama1: "Nikita Para Dhita",
  nama2: "Ariq Syauqi",
  // Tanggal jadian (format: TAHUN-BULAN-TANGGAL)
  tanggalJadian: "2021-12-17",
  pembuka: "For 5 Years We Have Been Together",
  penutup: "Terima kasih sudah memilihku, setiap hari."
  // Musik: taruh file di folder "musik/" dengan nama lagu.mp3 (ubah di index.html jika beda)
};

// Satu objek = satu kartu foto. Tambah/hapus sesuka hati.
// Taruh file foto di folder "foto/" lalu tulis namanya di "src".
const FOTO = [
  { src: "foto/early_pic.jpg", tanggal: "", judul: "Earliest Photo",   kata: "Ini foto paling lama yang bisa kutemuin, seingetku ini tahun 2023. Ini pas kita masih sering qtime diatas oohhh how i wish to hug and kisses you again. Iya ada foto lain tapi aku pilih ini hehe (i want to make more naughty pics with you)" },
  { src: "foto/forgot.jpeg", tanggal: "",          judul: "Do You Remember?",      kata: "Aku lupa ini dimana seingetku ini kita lagi makan apaaa gitu keknya makan misop i love this one karena niki keliatan seperti sudah jadi my binik." },
  { src: "foto/movie.jpeg", tanggal: "",          judul: "Movie Date",      kata: "Ini pas kita nungguin ruangannya dibuka di mall angker itu, aku masi inget tampilan dalam mall nya pas malam itu." },
  { src: "foto/mula.jpeg", tanggal: "",          judul: "Surprise From You",   kata: "Aku betul-betul kaget pas kakak-kakak itu nyanyi disampingku. Thank you so much for everything you've done for me babe" },
  { src: "foto/potobut.jpeg", tanggal: "",          judul: "Photobooth",    kata: "Photobooth dengan wanita paling cuteeee, btw aku mau next time gayanya jangan yang kaku gitu aku mau yang wadidaw" },
  { src: "foto/somewhere.jpeg", tanggal: "",      judul: "Your Smile",         kata: "I love your smiles but my favorite is your smile whenever you are about to be photoed" },
  { src: "foto/usual_sun.jpeg", tanggal: "",      judul: "Our Usual Date at Sun",         kata: "Suatu saat nanti kita pasti bisa lebih sering kencan tapi kali itu aku mau ajak ketempat yang lebih jauh lebih bagus lebih seru lebih keren lebih meriah pokoknya yang paling cihuy" },
  { src: "foto/ramen.jpeg", tanggal: "",      judul: "Today",         kata: "You look really beautiful tonight, malam yang bahagia bisa kuhabiskan samamu" },
  
];
/* ===================================================== */

document.documentElement.classList.add("js");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Gambar cadangan jika file foto belum ada (tidak ada ikon rusak)
const FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f6e3df'/><stop offset='1' stop-color='#d9a49b'/></linearGradient></defs><rect width='400' height='500' fill='url(#g)'/><text x='200' y='270' font-size='90' text-anchor='middle' fill='#fcf6f1'>♥</text></svg>"
);

const $ = (id) => document.getElementById(id);
$("n1").textContent = CONFIG.nama1;
$("n2").textContent = CONFIG.nama2;
$("gate-names").textContent = CONFIG.nama1 + " & " + CONFIG.nama2;
$("intro-text").classList.add("reveal");
$("intro-text").textContent = CONFIG.pembuka;
$("foot-text").textContent = CONFIG.penutup;
document.title = CONFIG.nama1 + " & " + CONFIG.nama2 + " · 5 Tahun";

// Hitung hari bersama
function updateCount() {
  const start = new Date(CONFIG.tanggalJadian + "T00:00:00");
  if (isNaN(start)) { $("count").textContent = ""; return; }
  const days = Math.floor((Date.now() - start.getTime()) / 86400000);
  $("count").innerHTML = days > 0 ? "<b>" + days.toLocaleString("id-ID") + "</b> hari bersama, dan terus bertambah" : "";
}
updateCount();

// Kartu foto
const tl = $("timeline");
const imgs = [];
FOTO.forEach((f) => {
  const art = document.createElement("article");
  art.className = "memory reveal";

  const ph = document.createElement("div");
  ph.className = "photo";
  const img = new Image();
  img.loading = "lazy";
  img.decoding = "async";
  img.alt = f.judul || "Foto kenangan";
  img.classList.add("pending");
  img.onload = () => img.classList.remove("pending");
  img.onerror = () => { img.onerror = null; img.src = FALLBACK; };
  img.src = f.src;
  img.dataset.i = String(imgs.length);
  imgs.push(img);
  ph.appendChild(img);

  const w = document.createElement("div");
  w.className = "words";
  const d = document.createElement("p"); d.className = "date"; d.textContent = f.tanggal || "";
  const h = document.createElement("h3"); h.textContent = f.judul || "";
  const p = document.createElement("p"); p.textContent = f.kata || "";
  w.append(d, h, p);

  art.append(ph, w);
  tl.appendChild(art);
});

// Kelopak jatuh
const petals = $("petals");
if (!reduce) {
  const n = window.innerWidth < 700 ? 12 : 22;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.className = "petal";
    const size = 7 + Math.random() * 9;
    s.style.cssText = "left:" + Math.random() * 100 + "%;width:" + size + "px;height:" + size * 1.4 + "px;" +
      "animation-duration:" + (9 + Math.random() * 10) + "s;animation-delay:-" + Math.random() * 15 + "s;" +
      "--dx:" + (Math.random() * 120 - 60) + "px;opacity:" + (0.35 + Math.random() * 0.5);
    petals.appendChild(s);
  }
}

// Muncul lembut saat terlihat
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

// Parallax (berbasis transform, aman di iOS/Android)
const speedEls = document.querySelectorAll("[data-speed]");
const photoBoxes = document.querySelectorAll(".photo");
const hero = $("hero");
let ticking = false;

function parallax() {
  ticking = false;
  const y = window.scrollY, vh = window.innerHeight;
  if (y < hero.offsetHeight + 100) {
    speedEls.forEach((el) => {
      const s = parseFloat(el.dataset.speed);
      if (el.classList.contains("big5")) {
        el.style.transform = "translate(-50%,calc(-50% + " + y * s + "px))";
      } else {
        el.style.transform = "translate3d(0," + y * s + "px,0)";
      }
    });
  }
  photoBoxes.forEach((box) => {
    const r = box.getBoundingClientRect();
    if (r.bottom < -80 || r.top > vh + 80) return;
    const p = (r.top + r.height / 2 - vh / 2) / vh;
    box.style.transform = "translate3d(0," + (p * 36).toFixed(1) + "px,0)";
  });
}
if (!reduce) {
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  parallax();
}

// Video: tampilkan catatan jika file belum ada
const vid = $("vid");
const src = vid.querySelector("source");
src.addEventListener("error", () => { $("vid-note").hidden = false; });

/* ---------- Gerbang pembuka + musik ---------- */
const gate = $("gate"), bgm = $("bgm"), mbtn = $("music");
let musicOk = true, resumeAfterVideo = false;
bgm.volume = 0.6;
bgm.querySelector("source").addEventListener("error", () => { musicOk = false; mbtn.hidden = true; });
bgm.addEventListener("play", () => { mbtn.classList.add("on"); mbtn.setAttribute("aria-pressed", "true"); });
bgm.addEventListener("pause", () => { mbtn.classList.remove("on"); mbtn.setAttribute("aria-pressed", "false"); });

function openGate() {
  gate.classList.add("open");
  document.body.classList.remove("locked");
  setTimeout(() => { gate.hidden = true; }, 1300);
  if (musicOk) {
    mbtn.hidden = false;
    const p = bgm.play();
    if (p && p.catch) p.catch(() => {});
  }
}
gate.addEventListener("click", openGate);
gate.focus();

mbtn.addEventListener("click", () => {
  if (bgm.paused) { const p = bgm.play(); if (p && p.catch) p.catch(() => {}); } else bgm.pause();
});

// Musik berhenti sementara saat video diputar, lanjut setelahnya
vid.addEventListener("play", () => { if (!bgm.paused) { resumeAfterVideo = true; bgm.pause(); } });
const backToMusic = () => { if (resumeAfterVideo) { resumeAfterVideo = false; const p = bgm.play(); if (p && p.catch) p.catch(() => {}); } };
vid.addEventListener("pause", backToMusic);
vid.addEventListener("ended", backToMusic);

/* ---------- Lightbox ---------- */
const lb = $("lightbox"), lbImg = $("lb-img"), lbCap = $("lb-cap");
let cur = 0, lastFocus = null;

function show(i) {
  cur = (i + imgs.length) % imgs.length;
  const f = FOTO[cur];
  lbImg.src = imgs[cur].currentSrc || imgs[cur].src;
  lbImg.alt = f.judul || "Foto kenangan";
  lbCap.textContent = [f.judul, f.kata].filter(Boolean).join(" — ");
}
function openLb(i) {
  lastFocus = document.activeElement;
  show(i);
  lb.hidden = false;
  document.body.classList.add("locked");
  $("lb-close").focus();
}
function closeLb() {
  lb.hidden = true;
  document.body.classList.remove("locked");
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
imgs.forEach((im, i) => { im.tabIndex = 0; im.setAttribute("role", "button"); im.addEventListener("click", () => openLb(i));
  im.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(i); } }); });
$("lb-close").addEventListener("click", closeLb);
$("lb-prev").addEventListener("click", () => show(cur - 1));
$("lb-next").addEventListener("click", () => show(cur + 1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  else if (e.key === "ArrowLeft") show(cur - 1);
  else if (e.key === "ArrowRight") show(cur + 1);
});
let tx = 0;
lb.addEventListener("touchstart", (e) => { tx = e.changedTouches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - tx;
  if (Math.abs(dx) > 50) show(dx < 0 ? cur + 1 : cur - 1);
}, { passive: true });
