// Ana uygulama: ders haritası, ders sayfaları, ayarlar
import { $, $$, ayar, ayarKaydet, ilerleme, ilerlemeKaydet, bekle, mesaj, esc } from './ortak.js';
import { ev3, TIP_AD, portAdi } from './ev3.js';
import { KATMANLAR, DERSLER } from './dersler.js';
import { olcerKur, denemeKur, BASLANGIC } from './olcer.js';
import { kumandaKur, sesCal } from './kumanda.js';
import { programKur } from './program.js';
import { simKur } from './sim.js';
import { semaSVG, esyalarHTML, BAGLANTI } from './resimler.js';

const icerik = $('#icerik');
let temizle = () => {};
let sonHata = '';

/* ---------- Bağlantı çubuğu ---------- */
const d = ev3.destek;
$('#usb').hidden = !d.usb;
$('#bt').hidden = !d.bt;
if (!d.usb && !d.bt) $('#destekYok').hidden = false;
ev3.durumDinle(mod => {
  const el = $('#durum');
  el.classList.toggle('ok', !!mod);
  el.innerHTML = '<b>●</b> ' + (mod ? 'Robot bağlı' : 'Robot bağlı değil');
  $('#usb').hidden = !!mod || !d.usb;
  $('#bt').hidden = !!mod || !d.bt;
  $('#kes').hidden = !mod;
});
async function baglan(tur) {
  try {
    const sonuc = await (tur === 'usb' ? ev3.usb() : ev3.bt());
    if (sonuc === null) return;
    if (sonuc) mesaj('Robot bağlandı! Bip sesini duydun mu?', true);
    else sonHata = new Date().toLocaleTimeString('tr-TR') + ' – bağlandı ama EV3 cevap vermedi';
    if (!sonuc) mesaj(tur === 'bt' ? 'Bağlandı ama robot cevap vermedi. Bağlantıyı kesip listedeki diğer EV3 seçeneğini dene.' : 'Bağlandı ama robot cevap vermedi. EV3 açık mı?');
  } catch (e) {
    console.warn(e);
    const ayrinti = e ? `${e.name || ''}: ${e.message || e}` : '';
    sonHata = new Date().toLocaleTimeString('tr-TR') + ' – ' + (tur === 'bt' ? 'Bluetooth' : 'USB') + ' – ' + ayrinti;
    if (e && e.name === 'NotFoundError') { mesaj('Listeden bir cihaz seçilmedi. Listede EV3 yoksa Ayarlar sayfasındaki “Bağlantı kontrolü”ne bak.'); return; }
    mesaj((tur === 'bt' ? 'Bluetooth ile bağlanılamadı. ' : 'USB ile bağlanılamadı. ') + 'Hata: ' + ayrinti);
  }
}
$('#usb').onclick = () => baglan('usb');
$('#bt').onclick = () => baglan('bt');
$('#kes').onclick = () => ev3.kes();

/* ---------- Yönlendirme ---------- */
const acikMi = ders => ders.tur !== 'yakinda' && (ilerleme.hepsiAcik || ders.id === 1 || ilerleme.tamam.includes(ders.id - 1));
function git() {
  temizle(); temizle = () => {};
  const h = location.hash.slice(1);
  const m = h.match(/^ders-(\d+)$/);
  if (m) { const ders = DERSLER.find(x => x.id === +m[1]); if (ders && acikMi(ders)) { dersSayfasi(ders); return scrollTo(0, 0); } }
  if (h === 'ayarlar') { ayarSayfasi(); return scrollTo(0, 0); }
  if (h === 'sema') { semaSayfasi(); return scrollTo(0, 0); }
  anaSayfa();
}
addEventListener('hashchange', git);

/* ---------- Ana sayfa: ders haritası ---------- */
function anaSayfa() {
  const toplam = DERSLER.filter(x => x.tur !== 'yakinda').length;
  const biten = ilerleme.tamam.length;
  icerik.innerHTML = `
    <section class="karsilama">
      <div><h1>Robot okuluna hoş geldin!</h1>
      <p>Her ders bir basamak. Önce robotun duyularını, yani sensörlerini ve ölçülerini tanıyacağız. Sonra robotu hareket ettireceğiz, en sonunda düşünen robotlar yapacağız.</p>
      <div class="ilerleme"><div style="width:${Math.round(biten / toplam * 100)}%"></div></div>
      <p class="ilerleme-yazi">${biten} / ${toplam} ders tamamlandı</p></div>
    </section>
    ${KATMANLAR.map(k => `
      <section class="katman" style="--renk:${k.renk}">
        <h2><span>Katman ${k.no}</span>${k.ad}</h2><p class="katman-alt">${k.alt}</p>
        <div class="kartlar">${DERSLER.filter(x => x.katman === k.no).map(x => {
          const bitti = ilerleme.tamam.includes(x.id), acik = acikMi(x);
          const durum = x.tur === 'yakinda' ? 'Yakında' : bitti ? 'Tamamlandı ✓' : acik ? 'Başla' : 'Kilitli';
          const sinif = x.tur === 'yakinda' ? 'yakinda' : bitti ? 'bitti' : acik ? 'acik' : 'kilitli';
          const ic = `<span class="no">${x.id}</span><span class="ad">${esc(x.baslik)}</span><span class="durum">${durum}</span>`;
          return acik ? `<a class="ders-kart ${sinif}" href="#ders-${x.id}">${ic}</a>` : `<div class="ders-kart ${sinif}" aria-disabled="true">${ic}</div>`;
        }).join('')}</div>
      </section>`).join('')}`;
}

/* ---------- Ders sayfası ---------- */
function dersSayfasi(ders) {
  const k = KATMANLAR[ders.katman - 1];
  const sonraki = DERSLER.find(x => x.id === ders.id + 1);
  const calismaBaslik = { tugla: 'Bağlan ve dene', sensor: 'Canlı ölçüm', kumanda: 'Kumanda', program: 'Program yap' }[ders.tur];
  icerik.innerHTML = `
    <article class="ders" style="--renk:${k.renk}">
      <a href="#ana" class="geri-link">← Tüm dersler</a>
      <header class="ders-bas">
        <div><span class="rozet">Katman ${k.no} · Ders ${ders.id}</span><h1>${esc(ders.baslik)}</h1><p class="giris">${esc(ders.giris)}</p></div>
        <div class="resim">${ders.resim}</div>
      </header>
      <div class="ders-izgara">
        <div class="anlatim">
          ${ders.anlatim.map(([b, t]) => `<section class="bilgi"><h3>${esc(b)}</h3><p>${esc(t)}</p></section>`).join('')}
          ${ders.ilginc ? `<section class="ilginc"><h3>Biliyor muydun?</h3><p>${esc(ders.ilginc)}</p></section>` : ''}
          ${ders.malzemeler ? `<section class="bilgi malzeme"><h3>Deneme malzemeleri</h3><div class="esyalar">${esyalarHTML(ders.malzemeler)}</div></section>` : ''}
          <section class="bilgi sema-kart"><h3>${ders.portlar ? 'Nereye takılır?' : 'Bağlantı şeması'}</h3>
            <div class="sema">${semaSVG(ders.portlar)}</div>
            <p class="ipucu">${ders.portlar ? 'Renkli olanlar bu derste gerekenler. ' : ''}Başka bir yuvaya taktıysan da olur: site sensörü kendisi bulur. <a href="#sema">Şemanın tamamı</a></p></section>
        </div>
        <div class="calisma">
          <section class="kart canli"><h2>${calismaBaslik}</h2><div class="alan"></div></section>
          <section class="kart gorev"><h2>Görev</h2><p>${esc(ders.gorev.metin)}</p><div class="cubuk"><i></i></div><p class="gorev-yazi">Başlamadı</p></section>
          ${ders.kod ? `<section class="kart kod"><h2>Kodla: ${esc(ders.kod.baslik)}</h2><p>${esc(ders.kod.metin)}</p>
            <div class="cubuk"><i></i></div><p class="kod-yazi">Henüz çalıştırılmadı</p><div class="kod-alan"></div></section>` : ''}
          <section class="kart soru"><h2>Sorular <small class="soru-sayac"></small></h2>
            ${ders.sorular.map((q, k) => `<div class="soru-blok" data-k="${k}"><p class="soru-metin"><b>${k + 1}.</b> ${esc(q.metin)}</p>
            <div class="secenekler">${q.secenek.map((s, i) => `<button data-i="${i}">${esc(s)}</button>`).join('')}</div><p class="cevap" role="status"></p></div>`).join('')}</section>
          <section class="kart bitti" hidden><h2>Tebrikler!</h2><p>Bu dersi tamamladın.</p>
            ${sonraki && sonraki.tur !== 'yakinda' ? `<a class="buyuk-dugme" href="#ders-${sonraki.id}">Sonraki ders: ${esc(sonraki.baslik)} →</a>` : `<a class="buyuk-dugme" href="#ana">Ders haritasına dön →</a>`}</section>
        </div>
      </div>
    </article>`;

  const alan = $('.canli .alan');
  const durum = {};
  let gorevBitti = ilerleme.tamam.includes(ders.id), soruBitti = gorevBitti;
  const cubuk = $('.gorev .cubuk i'), gorevYazi = $('.gorev-yazi');

  function gorevGuncelle(v) {
    if (gorevBitti && cubuk.style.width === '100%') return;
    const r = ders.gorev.kontrol(v, durum);
    cubuk.style.width = Math.round(r.oran * 100) + '%';
    gorevYazi.textContent = r.yazi;
    if (r.oran >= 1 && !gorevBitti) { gorevBitti = true; gorevYazi.textContent = r.yazi + ' Görev tamam!'; ev3.nota(1047, 200); tamamla(); }
  }
  gorevGuncelle.sifirla = () => { for (const k in durum) delete durum[k]; };
  if (gorevBitti) { cubuk.style.width = '100%'; gorevYazi.textContent = 'Bu görevi daha önce yaptın.'; }

  // Sorular: hepsi doğru cevaplanınca soru kısmı biter
  const cozulen = new Set();
  const sayac = () => { $('.soru-sayac').textContent = `${cozulen.size} / ${ders.sorular.length}`; };
  const coz = k => {
    const q = ders.sorular[k], blok = $(`.soru-blok[data-k="${k}"]`);
    cozulen.add(k); blok.classList.add('cozuldu');
    blok.querySelector(`[data-i="${q.dogru}"]`).classList.add('dogru');
    blok.querySelector('.cevap').textContent = q.aciklama;
  };
  $('.soru').onclick = e => {
    const b = e.target.closest('.secenekler button'); if (!b) return;
    const k = +b.closest('.soru-blok').dataset.k, q = ders.sorular[k];
    if (cozulen.has(k)) return;
    if (+b.dataset.i === q.dogru) {
      coz(k); sayac(); ev3.nota(988, 120);
      if (cozulen.size === ders.sorular.length) { soruBitti = true; tamamla(); }
    } else {
      b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
      b.closest('.soru-blok').querySelector('.cevap').textContent = 'Olmadı, bir daha dene! Bilgi kartlarını tekrar okuyabilirsin.';
    }
  };
  if (soruBitti) ders.sorular.forEach((_, k) => coz(k));
  sayac();

  let kodBitti = !ders.kod || ilerleme.tamam.includes(ders.id);
  function tamamla() {
    if (!(gorevBitti && soruBitti && kodBitti)) return;
    const yeni = !ilerleme.tamam.includes(ders.id);
    if (yeni) { ilerleme.tamam.push(ders.id); ilerlemeKaydet(); sesCal('sarki', (f, m) => ev3.nota(f, m)); }
    $('.bitti').hidden = false;
    if (yeni) $('.bitti').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  if (gorevBitti && soruBitti && kodBitti) $('.bitti').hidden = false;

  let okuyucu = async () => 0;
  if (ders.tur === 'tugla') tuglaAlani(alan, ders, gorevGuncelle);
  else if (ders.tur === 'sensor') okuyucu = sensorAlani(alan, ders, gorevGuncelle);
  else hareketAlani(alan, ders, gorevGuncelle);

  // Kodla: dersin sensörüyle küçük bir uygulama
  if (ders.kod) {
    const kCubuk = $('.kod .cubuk i'), kYazi = $('.kod-yazi');
    if (kodBitti) { kCubuk.style.width = '100%'; kYazi.textContent = 'Bu kodu daha önce yazdın. İstersen yine dene!'; }
    const onceki = temizle;
    const arac = programKur($('.kod-alan'), {
      sur: (l, r) => ev3.sur(l, r), nota: (f, m) => ev3.nota(f, m), oku: okuyucu,
      bloklar: ders.kod.bloklar, baslangic: ders.kod.baslangic, anahtar: 'robotum-kod-' + ders.id,
      bildir: (olay, v) => {
        if (olay !== 'program') return;
        const r = ders.kod.kontrol(v);
        if (kodBitti) { kYazi.textContent = r.yazi; return; }
        kCubuk.style.width = Math.round(r.oran * 100) + '%'; kYazi.textContent = r.yazi;
        if (r.oran >= 1) { kodBitti = true; kYazi.textContent = r.yazi + ' Kod tamam!'; ev3.nota(1047, 200); tamamla(); }
      }
    });
    temizle = () => { arac.kapat(); onceki(); };
  }
}

/* Ders 1: bağlantı ve bip */
function tuglaAlani(alan, ders, gorev) {
  alan.innerHTML = `
    <p class="kaynak"></p>
    <div class="sesler"><button data-ses="bip">Bip</button><button data-ses="sarki">Şarkı</button></div>
    <details class="yardim" open><summary>Robotu tablete nasıl bağlarım?</summary>
      <ol>
        <li>EV3’ü aç. Tuğlada: Ayarlar (anahtar simgesi) → <b>Bluetooth</b> → <b>Bluetooth</b> ve <b>Visibility</b> işaretli olsun, <b>iPhone/iPad/iPod</b> işaretli <b>olmasın</b>.</li>
        <li>Tablette: Ayarlar → Bluetooth → yeni cihaz ara → <b>EV3</b>’ü seç. EV3 ekranında onay iste, şifre <b>1234</b>.</li>
        <li>Bu sayfada yukarıdaki <b>Bluetooth ile bağlan</b> düğmesine bas, listeden EV3’ü seç.</li>
        <li>Robot “bip” derse bağlandın!</li>
      </ol>
      <p class="ipucu"><b>USB kablo tablette çalışmaz</b>, tablette sadece Bluetooth kullanılır. Bilgisayarda ise USB kablo ile de bağlanabilirsin: kabloyu EV3’ün üstündeki <b>PC</b> yuvasına tak, “USB ile bağlan”a bas.</p>
      <p class="ipucu">Bağlanmıyorsa: Ayarlar sayfasındaki <a href="#ayarlar">Bağlantı kontrolü</a> bölümüne bak.</p>
    </details>`;
  const kaynak = alan.querySelector('.kaynak');
  const iptal = ev3.durumDinle(mod => { kaynak.innerHTML = mod ? '<b class="iyi">Robot bağlı.</b> Ses hem robottan hem bu cihazdan çıkar.' : 'Robot bağlı değil. Ses bu cihazdan çıkar.'; });
  alan.querySelectorAll('[data-ses]').forEach(b => b.onclick = () => { sesCal(b.dataset.ses, (f, m) => ev3.nota(f, m)); if (b.dataset.ses === 'bip') gorev(1); });
  temizle = () => iptal();
}

/* Sensör dersleri: robottan ya da deneme modundan canlı ölçüm */
function sensorAlani(alan, ders, gorev) {
  alan.innerHTML = `<p class="kaynak"></p><div class="olcer"></div>
    ${ders.sifirla ? '<button class="sifirla">Sıfırla</button>' : ''}
    <div class="deneme"><h3>Deneme modu</h3><p class="ipucu">Robot bağlı değilken buradan sensörü taklit edebilirsin.</p><div class="deneme-alan"></div></div>`;
  const olcer = olcerKur(alan.querySelector('.olcer'), ders.olcer);
  let deneme = BASLANGIC[ders.olcer];
  const denemeEl = alan.querySelector('.deneme');
  const kontrol = denemeKur(alan.querySelector('.deneme-alan'), ders.olcer, v => { deneme = v; });
  const kaynak = alan.querySelector('.kaynak');
  let bulunan = null, sonArama = -1e9, fark = 0, ham = 0, calis = true, anlik = 0;

  const sifirla = alan.querySelector('.sifirla');
  if (sifirla) sifirla.onclick = () => {
    if (bulunan) fark = ham; else { deneme = 0; fark = 0; kontrol.sifirla(); }
    gorev.sifirla();
  };
  const gorevSar = v => gorev(v);

  function kaynakYaz(t) { if (kaynak.dataset.t !== t) { kaynak.dataset.t = t; kaynak.innerHTML = t; } }
  async function dongu() {
    while (calis) {
      let v;
      if (ev3.bagli) {
        if (!bulunan && performance.now() - sonArama > 2500) {
          sonArama = performance.now();
          bulunan = await ev3.bul(ders.tipler);
          if (bulunan) fark = 0;
        }
        if (bulunan) {
          const r = await ev3.degerOku(bulunan.port, bulunan.tip);
          if (r === null) bulunan = null; else { ham = r; v = r - fark; }
        }
      } else { bulunan = null; }
      if (v === undefined) {
        v = deneme;
        kaynakYaz(ev3.bagli
          ? `Robot bağlı ama <b>${esc(TIP_AD[ders.tipler[0]])}</b> bulunamadı. ${ders.tipler[0] >= 7 && ders.tipler[0] <= 8 ? 'Motoru A, B, C ya da D çıkışına tak.' : 'Sensörü 1–4 numaralı yuvalardan birine tak.'} Şimdilik deneme modundasın.`
          : 'Robot bağlı değil. Aşağıdaki deneme modunu kullanabilirsin.');
        denemeEl.hidden = false;
      } else {
        kaynakYaz(`<b class="iyi">Gerçek robottan ölçülüyor:</b> ${esc(TIP_AD[bulunan.tip])}, ${portAdi(bulunan.port)}`);
        denemeEl.hidden = true;
      }
      anlik = v;
      olcer.guncelle(v);
      gorevSar(v);
      await bekle(bulunan ? 60 : 100);
    }
  }
  dongu();
  temizle = () => { calis = false; };
  // Kodla bölümündeki program bu dersin sensörünü buradan okur (gerçek ya da deneme)
  return async () => anlik;
}

/* Kumanda ve program dersleri: ekrandaki robot + gerçek robot */
function hareketAlani(alan, ders, gorev) {
  const sahneli = !!ders.sahne;
  alan.innerHTML = `<canvas class="sahne" aria-label="Ekrandaki robot ve çizdiği yol"></canvas>
    ${sahneli ? '<p class="sensor-oku" aria-live="polite"></p>' : ''}
    <div class="sahne-alt"><button class="ortala">${sahneli ? 'Robotu başa al' : 'Robotu ortaya al'}</button><button class="sil">Çizgiyi sil</button>
    <label><input type="checkbox" class="kalem" checked> Kalem</label></div><div class="arac"></div>`;
  const sim = simKur(alan.querySelector('canvas'), ders.sahne || 'bos');
  alan.querySelector('.ortala').onclick = () => sim.ortala();
  alan.querySelector('.sil').onclick = () => sim.sil();
  alan.querySelector('.kalem').onchange = e => sim.kalem(e.target.checked);
  const sur = (l, r) => { sim.sur(l, r); ev3.sur(l, r); };
  const nota = (f, m) => ev3.nota(f, m);

  // Sensör okuma: robot bağlı ve sensör takılıysa gerçek değer, değilse ekrandaki robottan
  const TIPLER = { mesafe: [30], renk: [29], dokunma: [16], jiro: [32] };
  const bulunan = {};
  let gercekMi = false;
  async function oku(tur) {
    if (ev3.bagli && tur === 'motor') {
      const v = await ev3.degerOku(16 + 'ABCD'.indexOf(ayar.sol), 7);
      if (v !== null) { gercekMi = true; return v; }
    }
    if (ev3.bagli && TIPLER[tur]) {
      const b = bulunan[tur];
      if (!b || (b.yok && performance.now() - b.zaman > 3000)) {
        const r = await ev3.bul(TIPLER[tur]);
        bulunan[tur] = r ? r : { yok: true, zaman: performance.now() };
      }
      const c = bulunan[tur];
      if (c && !c.yok) {
        const v = await ev3.degerOku(c.port, c.tip);
        if (v !== null) { gercekMi = true; return v; }
        delete bulunan[tur];
      }
    }
    gercekMi = false;
    return sim.sensor(tur);
  }
  const bildir = (olay, v) => {
    if (olay !== ders.gorev.olay) return;
    if (v && typeof v === 'object') v = { ...v, sim: sim.durum(), robot: gercekMi };
    gorev(v);
  };
  const arac = (ders.tur === 'kumanda' ? kumandaKur : programKur)(alan.querySelector('.arac'), {
    sur, nota, bildir, sim, oku, sahneli,
    bloklar: ders.bloklar, baslangic: ders.baslangic, ornekler: ders.ornekler,
    anahtar: ders.id === 8 ? 'robotum-program' : 'robotum-program-' + ders.id
  });

  // Sahnede ekrandaki robotun sensörünü canlı göster
  let calis = true;
  if (sahneli) {
    const yazi = alan.querySelector('.sensor-oku');
    const RENK_AD = ['Renk yok', 'Siyah', 'Mavi', 'Yeşil', 'Sarı', 'Kırmızı', 'Beyaz', 'Kahverengi'];
    (async () => {
      while (calis) {
        const d = sim.durum();
        yazi.textContent = ders.sahne === 'engel' ? `Ekrandaki mesafe sensörü: ${Math.round(d.mesafe)} cm`
          : `Ekrandaki renk sensörü: ${RENK_AD[d.renk]} (${d.renk})`;
        await bekle(150);
      }
    })();
  }
  temizle = () => { calis = false; arac.kapat(); sim.kapat(); };
}

/* ---------- Bağlantı şeması ---------- */
function semaSayfasi() {
  icerik.innerHTML = `
    <article class="ders sema-sayfa" style="--renk:#0055bf">
      <a href="#ana" class="geri-link">← Tüm dersler</a>
      <h1>Bağlantı şeması</h1>
      <p class="giris-koyu">Sensörler üstteki <b>mavi 1–4</b> yuvalarına, motorlar alttaki <b>kırmızı A–D</b> yuvalarına takılır. Robotunu böyle kurarsan bütün dersler kolayca çalışır.</p>
      <div class="sema buyuk">${semaSVG(null)}</div>
      <table class="stack sema-tablo"><thead><tr><th>Yuva</th><th>Ne takılır?</th><th>Hangi derste?</th></tr></thead><tbody>
        ${BAGLANTI.map(b => `<tr><td><b>${b.port}</b></td><td>${esc(b.ad)}</td><td>${esc(DERSLER.filter(d => d.portlar && d.portlar.includes(b.port)).map(d => d.id + '. ' + d.baslik).join(', ') || '–')}</td></tr>`).join('')}
      </tbody></table>
      <section class="bilgi"><h3>İpuçları</h3><p>Kabloyu “klik” sesi gelene kadar it. Sensörü başka bir yuvaya taktıysan da sorun yok: site hangi yuvada olduğunu kendisi bulur. Sadece tekerlek motorları için <a href="#ayarlar">Ayarlar</a>’da sol ve sağ motoru seçebilirsin.</p></section>
    </article>`;
}

/* ---------- Ayarlar ---------- */
function ayarSayfasi() {
  const sec = 'ABCD'.split('').map(h => `<option>${h}</option>`).join('');
  icerik.innerHTML = `
    <article class="ders ayar-sayfa" style="--renk:#1b1b1b">
      <a href="#ana" class="geri-link">← Tüm dersler</a>
      <h1>Ayarlar</h1>
      <div class="ayarlar">
        <label>Sol tekerlek motoru <select id="solP">${sec}</select></label>
        <label>Sağ tekerlek motoru <select id="sagP">${sec}</select></label>
        <label>Robot ters gidiyorsa işaretle <input type="checkbox" id="ters"></label>
        <label>90° dönüş süresi (ms) <input type="number" id="donus" min="200" max="3000" step="50"></label>
        <label>Sesler bu cihazdan da çalsın <input type="checkbox" id="pcSes"></label>
      </div>
      <p class="ipucu">Robot tam 90° dönmüyorsa: az dönüyorsa süreyi artır, fazla dönüyorsa azalt.</p>
      <h2>Bağlantı kontrolü</h2>
      <div class="kontrol" id="kontrol"></div>
      <h2>Ebeveyn / öğretmen</h2>
      <div class="ayarlar">
        <label>Bütün dersleri aç (kilitleri kaldır) <input type="checkbox" id="hepsi"></label>
        <button id="sifirlaIlerleme">İlerlemeyi sıfırla</button>
        <p class="ipucu" id="sifirNot"></p>
      </div>
    </article>`;
  const surum = (navigator.userAgent.match(/Chrome\/(\d+)/) || [])[1];
  const satir = (ok, metin) => `<p class="${ok ? 'iyi' : 'kotu'}">${ok ? '✓' : '✗'} ${metin}</p>`;
  $('#kontrol').innerHTML = [
    satir(!!surum, surum ? `Chrome sürümü: ${surum}` : 'Chrome bulunamadı. Lütfen Chrome kullan (Samsung Internet, Firefox ve iPad çalışmaz).'),
    satir(location.protocol === 'https:' || location.protocol === 'file:', 'Güvenli bağlantı (https)'),
    satir(ev3.destek.bt, ev3.destek.bt ? 'Bluetooth ile bağlanma destekleniyor' : 'Bu tarayıcı Bluetooth ile bağlanamıyor. Chrome’u Play Store’dan en son sürüme güncelle.'),
    satir(ev3.destek.usb, ev3.destek.usb ? 'USB ile bağlanma destekleniyor' : 'USB ile bağlanma yok (tablette normal, sadece bilgisayarda çalışır)'),
    `<p><b>Son hata:</b> ${esc(sonHata || 'yok')}</p>`,
    `<details><summary>EV3 listede görünmüyorsa</summary><ol>
      <li>EV3’te Bluetooth menüsünde <b>iPhone/iPad/iPod</b> işaretini kaldır, EV3’ü kapatıp aç.</li>
      <li>Tabletin Bluetooth ayarlarında EV3’ü “Unut” de, yeniden eşleştir (şifre 1234, EV3 ekranında onayla).</li>
      <li>Tablet Ayarlar → Uygulamalar → Chrome → İzinler → <b>Yakındaki cihazlar</b> iznini aç.</li>
      <li>Chrome’u Play Store’dan güncelle, sonra bu sayfayı yeniden aç.</li>
    </ol></details>`
  ].join('');
  const bag = (id, alan, oku, yaz) => { const e = $('#' + id); yaz(e, ayar[alan]); e.onchange = () => { ayar[alan] = oku(e); ayarKaydet(); }; };
  bag('solP', 'sol', e => e.value, (e, v) => e.value = v);
  bag('sagP', 'sag', e => e.value, (e, v) => e.value = v);
  bag('ters', 'ters', e => e.checked, (e, v) => e.checked = v);
  bag('pcSes', 'pcSes', e => e.checked, (e, v) => e.checked = v);
  bag('donus', 'donus', e => { const v = Math.max(200, Math.min(3000, parseInt(e.value) || 600)); e.value = v; return v; }, (e, v) => e.value = v);
  $('#hepsi').checked = ilerleme.hepsiAcik;
  $('#hepsi').onchange = e => { ilerleme.hepsiAcik = e.target.checked; ilerlemeKaydet(); };
  let onay = false;
  $('#sifirlaIlerleme').onclick = e => {
    if (!onay) { onay = true; e.target.textContent = 'Emin misin? Tekrar bas'; return; }
    ilerleme.tamam = []; ilerlemeKaydet(); e.target.textContent = 'İlerlemeyi sıfırla'; onay = false;
    $('#sifirNot').textContent = 'İlerleme sıfırlandı.';
  };
}

git();

// Uygulama olarak kurulabilmesi ve internetsiz çalışması için
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(e => console.warn('Service worker kurulamadı', e));
}
