// Ekrandaki robot: yukarıdan görünüş, gittiği yolu çizer.
// Sahneler: 'bos', 'engel' (duvar), 'renk' (renkli kareler), 'cizgi' (siyah pist).
// Sanal sensörler: mesafe (cm), renk (EV3 renk kodu), dokunma (çarptı mı).
import { ayar } from './ortak.js';

const W = 640, H = 440;
const PX_CM = 5;                 // 5 piksel = 1 cm
const RENK_HEX = { 1: '#111', 2: '#0055bf', 3: '#13a05a', 4: '#ffcf00', 5: '#e3000b', 6: '#fff', 7: '#7a4a1f' };

// Pist: elips şeklinde siyah çizgi
const PIST = { cx: 320, cy: 220, rx: 230, ry: 150, kalin: 22 };
const pistNoktalari = Array.from({ length: 360 }, (_, i) => {
  const t = i / 360 * Math.PI * 2;
  return [PIST.cx + PIST.rx * Math.cos(t), PIST.cy + PIST.ry * Math.sin(t)];
});
const pisteUzaklik = (x, y) => { let m = 1e9; for (const [px, py] of pistNoktalari) m = Math.min(m, Math.hypot(px - x, py - y)); return m; };

const SAHNE = {
  bos:   { baslangic: { x: W / 2, y: H / 2, a: -Math.PI / 2 }, engeller: [], kareler: [] },
  engel: { baslangic: { x: W / 2, y: 390, a: -Math.PI / 2 }, engeller: [{ x: 200, y: 30, w: 240, h: 36 }], kareler: [] },
  renk:  { baslangic: { x: W / 2, y: 400, a: -Math.PI / 2 }, engeller: [],
           kareler: [{ x: 270, y: 290, w: 100, h: 40, r: 3 }, { x: 270, y: 195, w: 100, h: 40, r: 2 }, { x: 270, y: 100, w: 100, h: 40, r: 5 }, { x: 270, y: 20, w: 100, h: 40, r: 4 }] },
  cizgi: { baslangic: { x: PIST.cx, y: PIST.cy - PIST.ry + 14, a: Math.PI }, engeller: [], kareler: [], pist: true }
};

export function simKur(cv, sahneAdi = 'bos') {
  const ctx = cv.getContext('2d');
  const sahne = SAHNE[sahneAdi] || SAHNE.bos;
  const s = { ...sahne.baslangic, l: 0, r: 0, iz: [], kalem: true, calis: true, carpti: false, izle: null, teker: 0 };
  s.iz = [[s.x, s.y]];
  let olcek = 1;
  const boyutla = () => {
    const w = cv.clientWidth, dpr = window.devicePixelRatio || 1;
    if (!w) return;
    cv.width = Math.round(w * dpr); cv.height = Math.round(w * H / W * dpr); olcek = w / W * dpr;
  };
  const ro = new ResizeObserver(boyutla); ro.observe(cv); boyutla();

  const icinde = (x, y, k) => x >= k.x && x <= k.x + k.w && y >= k.y && y <= k.y + k.h;
  const engelde = (x, y) => x < 0 || y < 0 || x > W || y > H || sahne.engeller.some(e => icinde(x, y, e));
  const onNokta = (uzak) => [s.x + Math.cos(s.a) * uzak, s.y + Math.sin(s.a) * uzak];

  function renkAt(x, y) {
    if (sahne.pist && pisteUzaklik(x, y) <= PIST.kalin / 2) return 1;
    const k = sahne.kareler.find(k => icinde(x, y, k));
    return k ? k.r : 6;
  }
  function mesafe() {
    const [x0, y0] = onNokta(28);
    for (let d = 0; d < 255 * PX_CM; d += 2) {
      if (engelde(x0 + Math.cos(s.a) * d, y0 + Math.sin(s.a) * d)) return Math.min(255, d / PX_CM);
    }
    return 255;
  }

  function ciz() {
    ctx.setTransform(olcek, 0, 0, olcek, 0, 0);
    ctx.fillStyle = '#fbfbf7'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#e6e6dc'; ctx.lineWidth = 1;
    for (let x = 40; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 40; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (const k of sahne.kareler) { ctx.fillStyle = RENK_HEX[k.r]; ctx.fillRect(k.x, k.y, k.w, k.h); ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 2; ctx.strokeRect(k.x, k.y, k.w, k.h); }
    if (sahne.pist) { ctx.strokeStyle = '#111'; ctx.lineWidth = PIST.kalin; ctx.beginPath(); ctx.ellipse(PIST.cx, PIST.cy, PIST.rx, PIST.ry, 0, 0, Math.PI * 2); ctx.stroke(); }
    for (const e of sahne.engeller) {
      ctx.fillStyle = '#b5651d'; ctx.fillRect(e.x, e.y, e.w, e.h);
      ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 3; ctx.strokeRect(e.x, e.y, e.w, e.h);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('DUVAR', e.x + e.w / 2, e.y + e.h / 2 + 6);
    }
    ctx.strokeStyle = sahne.pist ? '#ffcf00' : '#0055bf'; ctx.lineWidth = 4; ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath(); let yeni = true;
    for (const p of s.iz) { if (!p) { yeni = true; continue; } if (yeni) { ctx.moveTo(p[0], p[1]); yeni = false; } else ctx.lineTo(p[0], p[1]); }
    ctx.stroke();
    ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.a + Math.PI / 2);
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(-29, -16, 9, 32); ctx.fillRect(20, -16, 9, 32);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = s.carpti ? '#e3000b' : '#1b1b1b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-20, -26, 40, 52, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#cfe3c8'; ctx.strokeStyle = '#1b1b1b'; ctx.fillRect(-13, -18, 26, 14); ctx.strokeRect(-13, -18, 26, 14);
    ctx.fillStyle = '#e3000b'; ctx.beginPath(); ctx.arc(0, 10, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffcf00'; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(-9, -29); ctx.lineTo(9, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (sahneAdi !== 'bos') { ctx.fillStyle = '#7ad0ff'; ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -32, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.restore();
    if (s.carpti) { ctx.fillStyle = '#e3000b'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('ÇARPTI!', s.x, s.y - 50); }
  }

  let son = performance.now();
  function kare(t) {
    if (!s.calis) return;
    const dt = Math.min(0.05, (t - son) / 1000); son = t;
    const v = s.l + s.r; // hız 50 → 100 piksel/sn (20 cm/sn)
    const w = ((s.r - s.l) / 100) * (Math.PI / 2) / (ayar.donus / 1000);
    s.a -= w * dt;
    const nx = Math.max(30, Math.min(W - 30, s.x + Math.cos(s.a) * v * dt));
    const ny = Math.max(30, Math.min(H - 30, s.y + Math.sin(s.a) * v * dt));
    // Robotun burnu duvara girecekse ilerleme, "çarptı" de
    const yon = v >= 0 ? 1 : -1;
    const bx = nx + Math.cos(s.a) * 30 * yon, by = ny + Math.sin(s.a) * 30 * yon;
    if (sahne.engeller.some(e => icinde(bx, by, e))) { if (v !== 0) s.carpti = true; }
    else { s.x = nx; s.y = ny; s.teker += 2 * s.l * dt / 87.5 * 360; }   // 1 tur ≈ 17,5 cm = 87,5 piksel
    if (s.izle && (s.l || s.r)) { s.izle.toplam++; const [sx, sy] = onNokta(32); if (pisteUzaklik(sx, sy) < 34) s.izle.uzerinde++; }
    if (s.kalem) {
      const p = s.iz[s.iz.length - 1];
      if (!p || Math.hypot(p[0] - s.x, p[1] - s.y) > 2) { s.iz.push([s.x, s.y]); if (s.iz.length > 5000) s.iz.shift(); }
    }
    ciz(); requestAnimationFrame(kare);
  }
  requestAnimationFrame(kare);

  return {
    sur(l, r) { s.l = l; s.r = r; },
    ortala() { Object.assign(s, sahne.baslangic, { carpti: false }); s.iz = [[s.x, s.y]]; },
    sil() { s.iz = [[s.x, s.y]]; },
    kalem(acik) { s.kalem = acik; if (!acik) s.iz.push(null); },
    sensor(tur) {
      if (tur === 'mesafe') return mesafe();
      if (tur === 'renk') { const [x, y] = onNokta(32); return renkAt(x, y); }
      if (tur === 'dokunma') return s.carpti ? 1 : 0;
      if (tur === 'jiro') return s.a * 180 / Math.PI;
      if (tur === 'motor') return s.teker;
      return 0;
    },
    izlemeBasla() { s.izle = { toplam: 0, uzerinde: 0 }; },
    izlemeBitir() { const i = s.izle; s.izle = null; return i && i.toplam ? i.uzerinde / i.toplam : 0; },
    durum() { const [x, y] = onNokta(32); return { carpti: s.carpti, mesafe: mesafe(), renk: renkAt(x, y) }; },
    kapat() { s.calis = false; ro.disconnect(); }
  };
}
