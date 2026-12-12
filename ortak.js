// Ortak yardımcılar: ayarlar, ilerleme, ses, bekleme, mesajlar
export const $ = (s, k = document) => k.querySelector(s);
export const $$ = (s, k = document) => [...k.querySelectorAll(s)];

export function yukle(k, d) {
  try { const v = JSON.parse(localStorage.getItem(k)); return v ? { ...d, ...v } : { ...d }; }
  catch (e) { return { ...d }; }
}
export function kaydet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

export const ayar = yukle('robotum-ayar', { sol: 'B', sag: 'C', ters: false, donus: 600, hiz: 50, pcSes: true });
export const ayarKaydet = () => kaydet('robotum-ayar', ayar);

export const ilerleme = yukle('robotum-ilerleme', { tamam: [], hepsiAcik: false });
export const ilerlemeKaydet = () => kaydet('robotum-ilerleme', ilerleme);

export function bekle(ms, tok) {
  return new Promise(res => {
    const t0 = performance.now();
    const f = () => { if ((tok && tok.dur) || performance.now() - t0 >= ms) res(); else setTimeout(f, 15); };
    f();
  });
}

let ses;
export function pcSes(f, ms) {
  if (!ayar.pcSes) return;
  try {
    ses = ses || new (window.AudioContext || window.webkitAudioContext)();
    const o = ses.createOscillator(), g = ses.createGain(), t = ses.currentTime;
    o.type = 'square'; o.frequency.value = f;
    g.gain.setValueAtTime(0.07, t);
    g.gain.setValueAtTime(0.07, t + ms / 1000 - 0.02);
    g.gain.linearRampToValueAtTime(0, t + ms / 1000);
    o.connect(g).connect(ses.destination); o.start(t); o.stop(t + ms / 1000);
  } catch (e) {}
}

let mesajZ;
export function mesaj(t, iyi) {
  const m = $('#mesaj'); if (!m) return;
  m.textContent = t; m.classList.toggle('iyi', !!iyi);
  clearTimeout(mesajZ);
  if (t) mesajZ = setTimeout(() => { m.textContent = ''; }, 7000);
}

export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
