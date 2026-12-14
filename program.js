// Blok programlama: renkli bloklarla sıra kur, tekrar et, çalıştır.
// Sensörlü bloklar ctx.sensor(tur) ile ölçer: robot bağlıysa gerçek sensör, değilse ekrandaki robot.
import { ayar, yukle, kaydet, bekle, mesaj, esc } from './ortak.js';
import { sesCal } from './kumanda.js';
import { RENKLER } from './olcer.js';
import { ev3 } from './ev3.js';
import { derle, gerekenSensorler } from './derleyici.js';

export const BLOK = {
  ileri:  { ad: 'İleri git', birim: 'sn', def: 1, max: 30, renk: '#0055bf', simge: '↑' },
  geri:   { ad: 'Geri git',  birim: 'sn', def: 1, max: 30, renk: '#0055bf', simge: '↓' },
  sol:    { ad: 'Sola dön',  birim: '°',  def: 90, max: 720, renk: '#13a05a', simge: '↺' },
  sag:    { ad: 'Sağa dön',  birim: '°',  def: 90, max: 720, renk: '#13a05a', simge: '↻' },
  bip:    { ad: 'Bip sesi',  birim: 'kez', def: 1, max: 10, renk: '#8a3fc4', simge: '♪' },
  sarki:  { ad: 'Şarkı çal', birim: '',   def: 0, max: 0, renk: '#8a3fc4', simge: '♫' },
  bekle:  { ad: 'Bekle',     birim: 'sn', def: 1, max: 30, renk: '#f07d00', simge: '⏱' },
  // Sensörlü bloklar
  engel:  { ad: 'Engel görene kadar ileri git', birim: 'cm', def: 15, max: 100, renk: '#c2185b', simge: '◉', sensor: true },
  renkGit:{ ad: 'Renk görene kadar ileri git', birim: '', def: 0, max: 0, renk: '#c2185b', simge: '◉', sensor: true, renkSec: true },
  cizgi:  { ad: 'Çizgiyi izle', birim: 'sn', def: 10, max: 60, renk: '#c2185b', simge: '◉', sensor: true, kural: true },
  dokunBekle:  { ad: 'Dokunma sensörüne basılana kadar bekle', birim: '', def: 0, max: 0, renk: '#c2185b', simge: '◉', sensor: true },
  renkBekle:   { ad: 'Renk görene kadar bekle', birim: '', def: 0, max: 0, renk: '#c2185b', simge: '◉', sensor: true, renkSec: true },
  mesafeBekle: { ad: 'Mesafe şundan az olana kadar bekle', birim: 'cm', def: 10, max: 100, renk: '#c2185b', simge: '◉', sensor: true },
  jiroDon:     { ad: 'Jiroskoba bakarak sağa dön', birim: '°', def: 90, max: 720, renk: '#c2185b', simge: '◉', sensor: true },
  turGit:      { ad: 'Tekerlekleri döndür (ileri)', birim: 'tur', def: 1, max: 20, renk: '#c2185b', simge: '◉', sensor: true }
};
const TEMEL = ['ileri', 'geri', 'sol', 'sag', 'bip', 'sarki', 'bekle'];
const ORNEK = {
  kare:   { ad: 'Kare çiz', adimlar: [{ t: 'ileri', n: 1 }, { t: 'sag', n: 90 }], tekrar: 4 },
  yildiz: { ad: 'Yıldız çiz', adimlar: [{ t: 'ileri', n: 1.5 }, { t: 'sag', n: 144 }], tekrar: 5 },
  dans:   { ad: 'Dans et', adimlar: [{ t: 'sol', n: 180 }, { t: 'sag', n: 180 }, { t: 'bip', n: 2 }, { t: 'ileri', n: 0.5 }, { t: 'geri', n: 0.5 }, { t: 'sarki', n: 0 }], tekrar: 2 }
};
const yeniAdim = t => ({ t, n: BLOK[t].def, ...(BLOK[t].renkSec ? { r: 5 } : {}), ...(BLOK[t].kural ? { siyah: 'sol', beyaz: 'sol' } : {}) });
const kopya = o => JSON.parse(JSON.stringify(o));

export function programKur(el, ctx) {
  const { sur, nota, bildir, sim } = ctx;
  const bloklar = ctx.bloklar || TEMEL;
  const anahtar = ctx.anahtar || 'robotum-program';
  const baslangic = ctx.baslangic || { adimlar: [{ t: 'ileri', n: 1 }, { t: 'sag', n: 90 }], tekrar: 4 };
  const prog = yukle(anahtar, kopya(baslangic));
  el.innerHTML = `
    <p class="ipucu">Bir bloğa dokun, listeye eklensin. Sonra “Çalıştır”a bas.</p>
    <div class="palet">${bloklar.map(k => { const b = BLOK[k]; return `<button data-ekle="${k}" style="background:${b.renk}">${b.simge} ${b.ad}</button>`; }).join('')}</div>
    <ol class="liste"></ol>
    <div class="calistir">
      <label>Kaç kez tekrarlasın? <input type="number" class="tekrar" min="1" max="20"></label>
      <button class="cal">▶ Çalıştır</button><button class="durdur" disabled>Durdur</button>
      <button class="basa">Başa al</button><button class="temizle">Hepsini sil</button>
    </div>
    <div class="gonder">
      <button class="ev3-gonder">⬆ EV3'e gönder</button><button class="ev3-baslat" disabled>▶ EV3'te başlat</button><button class="ev3-durdur" disabled>■ Durdur</button>
      <p class="gonder-yazi ipucu">Programı robota kaydeder. Sonra robot tablet olmadan da çalıştırır: tuğlada <b>Dosya</b> → <b>Robotum</b> → <b>robotum</b>.</p>
    </div>
    ${ctx.ornekler ? `<div class="ornekler"><b>Hazır örnekler:</b>${Object.entries(ORNEK).map(([k, o]) => `<button data-ornek="${k}">${o.ad}</button>`).join('')}</div>` : ''}`;
  const liste = el.querySelector('.liste'), tekrar = el.querySelector('.tekrar');
  let calisan = null;

  const yonSec = (i, alan, deger, etiket) => `<label class="kural">${etiket} <select data-i="${i}" data-alan="${alan}"><option value="sol"${deger === 'sol' ? ' selected' : ''}>sola dön</option><option value="sag"${deger === 'sag' ? ' selected' : ''}>sağa dön</option></select></label>`;
  function ciz() {
    liste.innerHTML = !prog.adimlar.length ? '<li class="bos">Henüz blok yok. Yukarıdan bir blok seç.</li>'
      : prog.adimlar.map((s, i) => {
        const b = BLOK[s.t];
        let giris = b.birim ? `<input type="number" data-i="${i}" data-alan="n" min="0" max="${b.max}" step="${b.birim === 'sn' || b.birim === 'tur' ? 0.5 : b.birim === '°' ? 15 : b.birim === 'cm' ? 5 : 1}" value="${s.n}" aria-label="${b.ad} değeri"> ${b.birim}` : '';
        if (b.renkSec) giris += `<select data-i="${i}" data-alan="r" aria-label="Renk">${RENKLER.map((r, k) => k ? `<option value="${k}"${+s.r === k ? ' selected' : ''}>${r[0]}</option>` : '').join('')}</select>`;
        if (b.kural) giris += `<span class="kurallar">${yonSec(i, 'siyah', s.siyah, 'Siyahı görünce')}${yonSec(i, 'beyaz', s.beyaz, 'Beyazı görünce')}</span>`;
        return `<li style="background:${b.renk}"><span class="ad">${b.simge} ${esc(b.ad)}</span>${giris}
          <span class="tasi"><button class="kucuk" data-yukari="${i}" aria-label="Yukarı taşı">▲</button><button class="kucuk" data-asagi="${i}" aria-label="Aşağı taşı">▼</button><button class="kucuk" data-sil="${i}" aria-label="Sil">✕</button></span></li>`;
      }).join('');
    tekrar.value = prog.tekrar;
    kaydet(anahtar, prog);
  }
  ciz();

  el.querySelector('.palet').onclick = e => {
    const b = e.target.closest('[data-ekle]'); if (!b || calisan) return;
    if (prog.adimlar.length >= 40) return mesaj('En fazla 40 blok eklenebilir.');
    prog.adimlar.push(yeniAdim(b.dataset.ekle)); ciz();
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
    const s = prog.adimlar[+g.dataset.i], alan = g.dataset.alan;
    if (alan === 'n') { s.n = Math.max(0, Math.min(BLOK[s.t].max, parseFloat(g.value) || 0)); g.value = s.n; }
    else if (alan === 'r') s.r = +g.value;
    else s[alan] = g.value;
    kaydet(anahtar, prog);
  };
  tekrar.onchange = () => { prog.tekrar = Math.max(1, Math.min(20, parseInt(tekrar.value) || 1)); ciz(); };
  el.querySelector('.temizle').onclick = () => { if (calisan) return; prog.adimlar = []; prog.tekrar = 1; ciz(); };
  el.querySelector('.basa').onclick = () => { if (calisan) return; Object.assign(prog, kopya(baslangic)); ciz(); if (sim) sim.ortala(); };
  el.querySelectorAll('[data-ornek]').forEach(b => b.onclick = () => {
    if (calisan) return;
    const o = ORNEK[b.dataset.ornek];
    prog.adimlar = kopya(o.adimlar); prog.tekrar = o.tekrar; ciz();
    if (sim) sim.sil();
  });

  const vurgula = i => liste.querySelectorAll('li').forEach((li, k) => li.classList.toggle('simdi', k === i));
  const bilgi = { cizgiSure: 0, cizgiOran: 0, kurallarFarkli: false };

  // Koşul sağlanana kadar ileri git (en çok 30 sn)
  // Koşul sağlanana kadar bekle (isteğe bağlı olarak giderken). En çok 60 sn.
  async function kadar(tur, kosul, tok, git) {
    const h = ayar.hiz, t0 = performance.now();
    if (git) sur(h, h);
    while (!tok.dur && performance.now() - t0 < 60000) {
      if (kosul(await ctx.oku(tur))) break;
      await bekle(20, tok);
    }
  }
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
      case 'engel': await kadar('mesafe', v => v < s.n, tok, true); break;
      case 'renkGit': await kadar('renk', v => Math.round(v) === +s.r, tok, true); break;
      case 'dokunBekle': await kadar('dokunma', v => v >= 0.5, tok); break;
      case 'renkBekle': await kadar('renk', v => Math.round(v) === +s.r, tok); break;
      case 'mesafeBekle': await kadar('mesafe', v => v < s.n, tok); break;
      case 'jiroDon': { const bas = await ctx.oku('jiro'); sur(50, -50); await kadar('jiro', v => Math.abs(v - bas) >= s.n, tok); break; }
      case 'turGit': { const bas = await ctx.oku('motor'); sur(h, h); await kadar('motor', v => Math.abs(v - bas) >= s.n * 360, tok); break; }
      case 'cizgi': {
        const hiz = Math.min(ayar.hiz, 40), t0 = performance.now();
        const don = y => y === 'sol' ? [hiz * 0.15, hiz] : [hiz, hiz * 0.15];
        if (sim) sim.izlemeBasla();
        while (!tok.dur && performance.now() - t0 < s.n * 1000) {
          const siyah = Math.round(await ctx.oku('renk')) === 1;
          sur(...don(siyah ? s.siyah : s.beyaz));
          await bekle(20, tok);
        }
        bilgi.cizgiSure = (performance.now() - t0) / 1000;
        bilgi.cizgiOran = sim ? sim.izlemeBitir() : 0;
        bilgi.kurallarFarkli = s.siyah !== s.beyaz;
        break;
      }
    }
    sur(0, 0); await bekle(150, tok);
  }
  const cal = el.querySelector('.cal'), durdur = el.querySelector('.durdur');
  cal.onclick = async () => {
    if (calisan || !prog.adimlar.length) return;
    const tok = calisan = { dur: false };
    cal.disabled = true; durdur.disabled = false;
    if (ctx.sahneli && sim) sim.ortala();
    Object.assign(bilgi, { cizgiSure: 0, cizgiOran: 0, kurallarFarkli: false });
    try {
      for (let k = 0; k < prog.tekrar && !tok.dur; k++)
        for (let i = 0; i < prog.adimlar.length && !tok.dur; i++) { vurgula(i); await adim(prog.adimlar[i], tok); }
      if (!tok.dur) bildir('program', { n: prog.adimlar.length, tekrar: prog.tekrar, tipler: prog.adimlar.map(a => a.t), adimlar: kopya(prog.adimlar), ...bilgi });
    } finally {
      sur(0, 0); vurgula(-1); calisan = null; cal.disabled = false; durdur.disabled = true;
    }
  };
  durdur.onclick = () => { if (calisan) calisan.dur = true; sur(0, 0); };

  // EV3'e gönder: programı .rbf dosyasına çevirip tuğlaya kaydet
  const YOL = '../prjs/Robotum/robotum.rbf';
  const gYazi = el.querySelector('.gonder-yazi'), gBtn = el.querySelector('.ev3-gonder');
  const bBtn = el.querySelector('.ev3-baslat'), dBtn = el.querySelector('.ev3-durdur');
  const SENSOR_TIP = { dokunma: [16], renk: [29], mesafe: [30], jiro: [32] };
  const SENSOR_AD = { dokunma: 'dokunma sensörü', renk: 'renk sensörü', mesafe: 'mesafe sensörü', jiro: 'jiroskop' };
  gBtn.onclick = async () => {
    if (!ev3.bagli) { gYazi.textContent = 'Önce robota bağlan (sayfanın üstündeki Bluetooth ya da USB düğmesi).'; return; }
    if (!prog.adimlar.length) { gYazi.textContent = 'Program boş. Önce birkaç blok ekle.'; return; }
    gBtn.disabled = true;
    try {
      const portlar = {};
      for (const s of gerekenSensorler(prog)) {
        gYazi.textContent = SENSOR_AD[s] + ' aranıyor…';
        const b = await ev3.bul(SENSOR_TIP[s]);
        if (b) portlar[s] = b.port;
      }
      const dosya = derle(prog, portlar);
      await ev3.dosyaGonder(YOL, dosya, o => { gYazi.textContent = `Gönderiliyor… %${Math.round(o * 100)}`; });
      gYazi.innerHTML = '<b class="iyi">Gönderildi!</b> Şimdi “EV3’te başlat”a bas ya da tuğlada Dosya → Robotum → robotum’u seç. Artık kabloya da tablete de gerek yok.';
      bBtn.disabled = dBtn.disabled = false;
      nota(1047, 150);
    } catch (e) {
      gYazi.textContent = 'Gönderilemedi: ' + (e.message || e);
    } finally { gBtn.disabled = false; }
  };
  bBtn.onclick = async () => {
    const r = await ev3.programBaslat(YOL);
    gYazi.textContent = r ? 'Program robotta çalışıyor. Durdurmak için “Durdur” ya da tuğladaki geri düğmesi.' : 'Program başlatılamadı. Tuğlada Dosya → Robotum → robotum ile elle başlatmayı dene.';
  };
  dBtn.onclick = () => { ev3.programDurdur(); gYazi.textContent = 'Robottaki program durduruldu.'; };
  return { kapat() { if (calisan) calisan.dur = true; sur(0, 0); } };
}
