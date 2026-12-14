// Kumanda: basılı tutunca giden ok düğmeleri, hız ve sesler
import { ayar, ayarKaydet, bekle } from './ortak.js';

const YON = { ileri: [1, 1], geri: [-1, -1], sol: [-.5, .5], sag: [.5, -.5] };
const SARKI = [[523, 180], [659, 180], [784, 180], [1047, 320], [784, 180], [1047, 420]];

export async function sesCal(tur, nota, tok) {
  if (tur === 'bip') { nota(880, 200); await bekle(260, tok); }
  if (tur === 'sarki') for (const [f, d] of SARKI) { if (tok && tok.dur) break; nota(f, d); await bekle(d + 40, tok); }
  if (tur === 'siren') for (let i = 0; i < 3; i++) { nota(700, 300); await bekle(330, tok); nota(1000, 300); await bekle(330, tok); }
}

export function kumandaKur(el, { sur, nota, bildir }) {
  el.innerHTML = `
    <div class="ok-izgara">
      <span></span><button data-yon="ileri" aria-label="İleri">↑<small>İleri</small></button><span></span>
      <button data-yon="sol" aria-label="Sola">↺<small>Sol</small></button>
      <button class="dur" data-dur>DUR</button>
      <button data-yon="sag" aria-label="Sağa">↻<small>Sağ</small></button>
      <span></span><button data-yon="geri" aria-label="Geri">↓<small>Geri</small></button><span></span>
    </div>
    <label class="hiz">Hız <input type="range" min="10" max="100" step="5" value="${ayar.hiz}"> <output>${ayar.hiz}</output></label>
    <div class="sesler"><button data-ses="bip">Bip</button><button data-ses="sarki">Şarkı</button><button data-ses="siren">Siren</button></div>`;

  const basla = y => { const [a, b] = YON[y]; sur(a * ayar.hiz, b * ayar.hiz); bildir('yon', y); };
  el.querySelectorAll('[data-yon]').forEach(b => {
    b.addEventListener('pointerdown', e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (_) {} b.classList.add('basili'); basla(b.dataset.yon); });
    const bit = () => { if (b.classList.contains('basili')) { b.classList.remove('basili'); sur(0, 0); } };
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, bit);
  });
  el.querySelector('[data-dur]').onclick = () => sur(0, 0);
  const hiz = el.querySelector('.hiz input'), out = el.querySelector('.hiz output');
  hiz.oninput = () => { ayar.hiz = +hiz.value; out.textContent = ayar.hiz; ayarKaydet(); };
  el.querySelectorAll('[data-ses]').forEach(b => b.onclick = () => sesCal(b.dataset.ses, nota));

  const TUS = { ArrowUp: 'ileri', ArrowDown: 'geri', ArrowLeft: 'sol', ArrowRight: 'sag' };
  let tus = null;
  const asagi = e => {
    if (!TUS[e.key] || /INPUT|SELECT/.test(document.activeElement.tagName)) return;
    e.preventDefault(); if (e.repeat || tus === e.key) return;
    tus = e.key; basla(TUS[e.key]);
  };
  const yukari = e => { if (e.key === tus) { tus = null; sur(0, 0); } };
  addEventListener('keydown', asagi); addEventListener('keyup', yukari);
  return { kapat() { removeEventListener('keydown', asagi); removeEventListener('keyup', yukari); sur(0, 0); } };
}
