// Blok programlama: renkli bloklarla sıra kur, tekrar et, çalıştır
import { ayar, yukle, kaydet, bekle, mesaj } from './ortak.js';
import { sesCal } from './kumanda.js';

const BLOK = {
  ileri: { ad: 'İleri git', birim: 'sn', def: 1, max: 30, renk: '#0055bf', simge: '↑' },
  geri:  { ad: 'Geri git',  birim: 'sn', def: 1, max: 30, renk: '#0055bf', simge: '↓' },
  sol:   { ad: 'Sola dön',  birim: '°',  def: 90, max: 720, renk: '#13a05a', simge: '↺' },
  sag:   { ad: 'Sağa dön',  birim: '°',  def: 90, max: 720, renk: '#13a05a', simge: '↻' },
  bip:   { ad: 'Bip sesi',  birim: 'kez', def: 1, max: 10, renk: '#8a3fc4', simge: '♪' },
  sarki: { ad: 'Şarkı çal', birim: '',   def: 0, max: 0, renk: '#8a3fc4', simge: '♫' },
  bekle: { ad: 'Bekle',     birim: 'sn', def: 1, max: 30, renk: '#f07d00', simge: '⏱' }
};
const ORNEK = {
  kare:   { adimlar: [{ t: 'ileri', n: 1 }, { t: 'sag', n: 90 }], tekrar: 4 },
  yildiz: { adimlar: [{ t: 'ileri', n: 1.5 }, { t: 'sag', n: 144 }], tekrar: 5 },
  dans:   { adimlar: [{ t: 'sol', n: 180 }, { t: 'sag', n: 180 }, { t: 'bip', n: 2 }, { t: 'ileri', n: 0.5 }, { t: 'geri', n: 0.5 }, { t: 'sarki', n: 0 }], tekrar: 2 }
};

export function programKur(el, { sur, nota, bildir, sim }) {
  const prog = yukle('robotum-program', { adimlar: [{ t: 'ileri', n: 1 }, { t: 'sag', n: 90 }], tekrar: 4 });
  el.innerHTML = `
    <p class="ipucu">Bir bloğa dokun, listeye eklensin. Sonra “Çalıştır”a bas.</p>
    <div class="palet">${Object.entries(BLOK).map(([k, b]) => `<button data-ekle="${k}" style="background:${b.renk}">${b.simge} ${b.ad}</button>`).join('')}</div>
    <ol class="liste"></ol>
    <div class="calistir">
      <label>Kaç kez tekrarlasın? <input type="number" class="tekrar" min="1" max="20"></label>
      <button class="cal">▶ Çalıştır</button><button class="durdur" disabled>Durdur</button><button class="temizle">Hepsini sil</button>
    </div>
    <div class="ornekler"><b>Hazır örnekler:</b><button data-ornek="kare">Kare çiz</button><button data-ornek="yildiz">Yıldız çiz</button><button data-ornek="dans">Dans et</button></div>`;
  const liste = el.querySelector('.liste'), tekrar = el.querySelector('.tekrar');
  let calisan = null;

  function ciz() {
    liste.innerHTML = !prog.adimlar.length ? '<li class="bos">Henüz blok yok. Yukarıdan bir blok seç.</li>'
      : prog.adimlar.map((s, i) => {
        const b = BLOK[s.t];
        const giris = b.birim ? `<input type="number" data-i="${i}" min="0" max="${b.max}" step="${b.birim === 'sn' ? 0.5 : b.birim === '°' ? 15 : 1}" value="${s.n}" aria-label="${b.ad} değeri"> ${b.birim}` : '';
        return `<li style="background:${b.renk}"><span class="ad">${b.simge} ${b.ad}</span>${giris}
          <button class="kucuk" data-yukari="${i}" aria-label="Yukarı taşı">▲</button><button class="kucuk" data-asagi="${i}" aria-label="Aşağı taşı">▼</button><button class="kucuk" data-sil="${i}" aria-label="Sil">✕</button></li>`;
      }).join('');
    tekrar.value = prog.tekrar;
    kaydet('robotum-program', prog);
  }
  ciz();

  el.querySelector('.palet').onclick = e => {
    const b = e.target.closest('[data-ekle]'); if (!b || calisan) return;
    if (prog.adimlar.length >= 40) return mesaj('En fazla 40 blok eklenebilir.');
    prog.adimlar.push({ t: b.dataset.ekle, n: BLOK[b.dataset.ekle].def }); ciz();
  };
  liste.onclick = e => {
    const b = e.target.closest('button'); if (!b || calisan) return;
    const a = prog.adimlar;
    if (b.dataset.sil != null) a.splice(+b.dataset.sil, 1);
    if (b.dataset.yukari != null) { const i = +b.dataset.yukari; if (i > 0) [a[i - 1], a[i]] = [a[i], a[i - 1]]; }
    if (b.dataset.asagi != null) { const i = +b.dataset.asagi; if (i < a.length - 1) [a[i + 1], a[i]] = [a[i], a[i + 1]]; }
    ciz();
  };
  liste.onchange = e => {
    const g = e.target; if (g.dataset.i == null) return;
    const s = prog.adimlar[+g.dataset.i];
    s.n = Math.max(0, Math.min(BLOK[s.t].max, parseFloat(g.value) || 0)); g.value = s.n; kaydet('robotum-program', prog);
  };
  tekrar.onchange = () => { prog.tekrar = Math.max(1, Math.min(20, parseInt(tekrar.value) || 1)); ciz(); };
  el.querySelector('.temizle').onclick = () => { if (calisan) return; prog.adimlar = []; prog.tekrar = 1; ciz(); };
  el.querySelectorAll('[data-ornek]').forEach(b => b.onclick = () => {
    if (calisan) return;
    const o = ORNEK[b.dataset.ornek];
    prog.adimlar = o.adimlar.map(s => ({ ...s })); prog.tekrar = o.tekrar; ciz();
    if (sim) sim.sil();
  });

  const vurgula = i => liste.querySelectorAll('li').forEach((li, k) => li.classList.toggle('simdi', k === i));
  async function adim(s, tok) {
    const h = ayar.hiz;
    switch (s.t) {
      case 'ileri': sur(h, h); await bekle(s.n * 1000, tok); break;
      case 'geri': sur(-h, -h); await bekle(s.n * 1000, tok); break;
      case 'sol': sur(-50, 50); await bekle(s.n / 90 * ayar.donus, tok); break;
      case 'sag': sur(50, -50); await bekle(s.n / 90 * ayar.donus, tok); break;
      case 'bip': for (let k = 0; k < s.n && !tok.dur; k++) { nota(880, 200); await bekle(350, tok); } break;
      case 'sarki': await sesCal('sarki', nota, tok); break;
      case 'bekle': sur(0, 0); await bekle(s.n * 1000, tok); break;
    }
    sur(0, 0); await bekle(150, tok);
  }
  const cal = el.querySelector('.cal'), durdur = el.querySelector('.durdur');
  cal.onclick = async () => {
    if (calisan || !prog.adimlar.length) return;
    const tok = calisan = { dur: false };
    cal.disabled = true; durdur.disabled = false;
    try {
      for (let k = 0; k < prog.tekrar && !tok.dur; k++)
        for (let i = 0; i < prog.adimlar.length && !tok.dur; i++) { vurgula(i); await adim(prog.adimlar[i], tok); }
      if (!tok.dur) bildir('program', prog.adimlar.length);
    } finally {
      sur(0, 0); vurgula(-1); calisan = null; cal.disabled = false; durdur.disabled = true;
    }
  };
  durdur.onclick = () => { if (calisan) calisan.dur = true; sur(0, 0); };
  return { kapat() { if (calisan) calisan.dur = true; sur(0, 0); } };
}
