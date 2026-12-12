// Ekrandaki robot: yukarıdan görünüş, gittiği yolu çizer
import { ayar } from './ortak.js';

export function simKur(cv) {
  const W = 640, H = 440, ctx = cv.getContext('2d');
  const s = { x: W / 2, y: H / 2, a: -Math.PI / 2, l: 0, r: 0, iz: [[W / 2, H / 2]], kalem: true, calis: true };
  let olcek = 1;
  const boyutla = () => {
    const w = cv.clientWidth, dpr = window.devicePixelRatio || 1;
    if (!w) return;
    cv.width = Math.round(w * dpr); cv.height = Math.round(w * H / W * dpr); olcek = w / W * dpr;
  };
  const ro = new ResizeObserver(boyutla); ro.observe(cv); boyutla();

  function ciz() {
    ctx.setTransform(olcek, 0, 0, olcek, 0, 0);
    ctx.fillStyle = '#fbfbf7'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#e6e6dc'; ctx.lineWidth = 1;
    for (let x = 40; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 40; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.strokeStyle = '#0055bf'; ctx.lineWidth = 4; ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath(); let yeni = true;
    for (const p of s.iz) { if (!p) { yeni = true; continue; } if (yeni) { ctx.moveTo(p[0], p[1]); yeni = false; } else ctx.lineTo(p[0], p[1]); }
    ctx.stroke();
    ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.a + Math.PI / 2);
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(-29, -16, 9, 32); ctx.fillRect(20, -16, 9, 32);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-20, -26, 40, 52, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#cfe3c8'; ctx.fillRect(-13, -18, 26, 14); ctx.strokeRect(-13, -18, 26, 14);
    ctx.fillStyle = '#e3000b'; ctx.beginPath(); ctx.arc(0, 10, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffcf00'; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(-9, -29); ctx.lineTo(9, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  let son = performance.now();
  function kare(t) {
    if (!s.calis) return;
    const dt = Math.min(0.05, (t - son) / 1000); son = t;
    const v = s.l + s.r; // hız 50 → 100 piksel/sn
    const w = ((s.r - s.l) / 100) * (Math.PI / 2) / (ayar.donus / 1000);
    s.a -= w * dt;
    s.x = Math.max(30, Math.min(W - 30, s.x + Math.cos(s.a) * v * dt));
    s.y = Math.max(30, Math.min(H - 30, s.y + Math.sin(s.a) * v * dt));
    if (s.kalem) {
      const p = s.iz[s.iz.length - 1];
      if (!p || Math.hypot(p[0] - s.x, p[1] - s.y) > 2) { s.iz.push([s.x, s.y]); if (s.iz.length > 5000) s.iz.shift(); }
    }
    ciz(); requestAnimationFrame(kare);
  }
  requestAnimationFrame(kare);

  return {
    sur(l, r) { s.l = l; s.r = r; },
    ortala() { s.x = W / 2; s.y = H / 2; s.a = -Math.PI / 2; s.iz = [[s.x, s.y]]; },
    sil() { s.iz = [[s.x, s.y]]; },
    kalem(acik) { s.kalem = acik; if (!acik) s.iz.push(null); },
    kapat() { s.calis = false; ro.disconnect(); }
  };
}
