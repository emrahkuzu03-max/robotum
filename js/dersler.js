// Ders içerikleri. Katman katman ilerler: önce sensörler ve ölçüler.
// Yeni ders eklemek için DERSLER listesine bir nesne eklemek yeterli.

export const KATMANLAR = [
  { no: 1, ad: 'Robotu tanıyalım', alt: 'Sensörler ve ölçü birimleri', renk: '#0055bf' },
  { no: 2, ad: 'Robotu hareket ettirelim', alt: 'Kumanda ve ilk program', renk: '#13a05a' },
  { no: 3, ad: 'Düşünen robot', alt: 'Sensörlerle program yazmak', renk: '#e3000b' }
];

const R = {
  tugla: `<svg viewBox="0 0 200 160"><rect x="50" y="10" width="100" height="140" rx="14" fill="#fff" stroke="#1b1b1b" stroke-width="5"/><rect x="66" y="26" width="68" height="44" rx="5" fill="#cfe3c8" stroke="#1b1b1b" stroke-width="4"/><circle cx="100" cy="110" r="16" fill="#e3000b" stroke="#1b1b1b" stroke-width="4"/><g font-family="sans-serif" font-weight="700" font-size="13" fill="#1b1b1b"><text x="58" y="8">1 2 3 4</text><text x="60" y="166">A B C D</text></g><rect x="20" y="40" width="22" height="80" rx="6" fill="#1b1b1b"/><rect x="158" y="40" width="22" height="80" rx="6" fill="#1b1b1b"/></svg>`,
  dokunma: `<svg viewBox="0 0 200 160"><rect x="40" y="40" width="110" height="80" rx="14" fill="#fff" stroke="#1b1b1b" stroke-width="5"/><rect x="150" y="62" width="30" height="36" rx="6" fill="#e3000b" stroke="#1b1b1b" stroke-width="4"/><path d="M165 70v20M156 80h18" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="10" y="70" width="30" height="20" rx="4" fill="#1b1b1b"/><path d="M188 50l8-8M190 80h8M188 110l8 8" stroke="#e3000b" stroke-width="4" stroke-linecap="round"/></svg>`,
  renk: `<svg viewBox="0 0 200 160"><rect x="50" y="20" width="100" height="90" rx="14" fill="#fff" stroke="#1b1b1b" stroke-width="5"/><circle cx="100" cy="65" r="26" fill="#1b1b1b"/><circle cx="100" cy="65" r="13" fill="#7ad0ff"/><path d="M75 118l-25 32h100l-25-32z" fill="#ffcf00" opacity=".55"/><rect x="40" y="148" width="40" height="10" fill="#e3000b"/><rect x="80" y="148" width="40" height="10" fill="#13a05a"/><rect x="120" y="148" width="40" height="10" fill="#0055bf"/></svg>`,
  mesafe: `<svg viewBox="0 0 200 160"><rect x="20" y="45" width="100" height="70" rx="14" fill="#fff" stroke="#1b1b1b" stroke-width="5"/><circle cx="52" cy="80" r="19" fill="#1b1b1b"/><circle cx="88" cy="80" r="19" fill="#1b1b1b"/><circle cx="52" cy="80" r="8" fill="#e3000b"/><circle cx="88" cy="80" r="8" fill="#e3000b"/><g fill="none" stroke="#0055bf" stroke-width="5" stroke-linecap="round"><path d="M130 60q12 20 0 40"/><path d="M146 50q20 30 0 60"/><path d="M162 40q28 40 0 80"/></g><rect x="184" y="30" width="10" height="100" rx="3" fill="#1b1b1b"/></svg>`,
  jiro: `<svg viewBox="0 0 200 160"><rect x="60" y="40" width="80" height="80" rx="14" fill="#fff" stroke="#1b1b1b" stroke-width="5"/><circle cx="100" cy="80" r="20" fill="#e3000b" stroke="#1b1b1b" stroke-width="4"/><path d="M40 80a60 60 0 0 1 108-36" fill="none" stroke="#13a05a" stroke-width="6" stroke-linecap="round"/><path d="M150 30l4 20-20-2z" fill="#13a05a"/><path d="M160 80a60 60 0 0 1-108 36" fill="none" stroke="#13a05a" stroke-width="6" stroke-linecap="round"/><path d="M50 130l-4-20 20 2z" fill="#13a05a"/></svg>`,
  motor: `<svg viewBox="0 0 200 160"><path d="M20 60h110l40 30v30H20z" fill="#fff" stroke="#1b1b1b" stroke-width="5" stroke-linejoin="round"/><circle cx="150" cy="105" r="26" fill="#e3000b" stroke="#1b1b1b" stroke-width="5"/><path d="M150 90v30M135 105h30" stroke="#1b1b1b" stroke-width="6" stroke-linecap="round"/><path d="M150 62a44 44 0 0 1 42 30" fill="none" stroke="#0055bf" stroke-width="5" stroke-linecap="round"/><path d="M196 96l-14-4 10-10z" fill="#0055bf"/></svg>`,
  kumanda: `<svg viewBox="0 0 200 160"><g fill="#13a05a" stroke="#1b1b1b" stroke-width="4"><rect x="80" y="10" width="40" height="40" rx="8"/><rect x="80" y="110" width="40" height="40" rx="8"/><rect x="30" y="60" width="40" height="40" rx="8"/><rect x="130" y="60" width="40" height="40" rx="8"/></g><rect x="80" y="60" width="40" height="40" rx="8" fill="#e3000b" stroke="#1b1b1b" stroke-width="4"/></svg>`,
  program: `<svg viewBox="0 0 200 160"><g stroke="#1b1b1b" stroke-width="4"><rect x="30" y="14" width="140" height="34" rx="8" fill="#0055bf"/><rect x="30" y="62" width="140" height="34" rx="8" fill="#13a05a"/><rect x="30" y="110" width="140" height="34" rx="8" fill="#8a3fc4"/></g><g font-family="sans-serif" font-weight="700" font-size="18" fill="#fff"><text x="44" y="37">1  İleri git</text><text x="44" y="85">2  Sağa dön</text><text x="44" y="133">3  Bip</text></g></svg>`
};

export const DERSLER = [
  {
    id: 1, katman: 1, tur: 'tugla', baslik: 'Robotun beyni: EV3 tuğlası', resim: R.tugla,
    giris: 'Her robotun bir beyni vardır. EV3 robotunun beyni, üzerinde ekran ve düğmeler olan bu tuğladır.',
    anlatim: [
      ['Ne işe yarar?', 'Tuğlanın içinde küçük bir bilgisayar var. Senin yazdığın programı çalıştırır, sensörleri dinler, motorlara ne yapacaklarını söyler.'],
      ['Sayılı girişler: 1, 2, 3, 4', 'Üst taraftaki numaralı yuvalara sensörler takılır. Sensörler robotun duyu organlarıdır: gözü, kulağı, parmağı gibi.'],
      ['Harfli çıkışlar: A, B, C, D', 'Alt taraftaki harfli yuvalara motorlar takılır. Motorlar robotun kaslarıdır.'],
      ['Ölçmek ne demek?', 'Sensörler dünyayı ölçer ve tuğlaya bir sayı gönderir. Robot her şeyi sayı olarak görür! Sonraki derslerde her sensörün hangi sayıyı gönderdiğini öğreneceğiz.']
    ],
    gorev: { metin: 'Robota bağlan ve “Bip” düğmesine bas. Robotun yoksa da basabilirsin, ses bu cihazdan çıkar.',
      kontrol: v => ({ oran: v ? 1 : 0, yazi: v ? 'Bip!' : 'Henüz basılmadı' }) },
    soru: { metin: 'Sensörler tuğlanın hangi yuvalarına takılır?', secenek: ['1, 2, 3, 4 numaralı yuvalara', 'A, B, C, D harfli yuvalara', 'Pil kapağının içine'], dogru: 0,
      aciklama: 'Doğru! Sayılar sensörler için, harfler motorlar için.' }
  },
  {
    id: 2, katman: 1, tur: 'sensor', tipler: [16], olcer: 'dokunma', baslik: 'Dokunma sensörü', resim: R.dokunma,
    giris: 'Dokunma sensörü robotun parmağı gibidir. Bir şeye çarpıp çarpmadığını anlar.',
    anlatim: [
      ['Ne ölçer?', 'Ucundaki kırmızı düğmeye basılıp basılmadığını.'],
      ['Ölçüsü nedir?', 'Sadece iki cevabı var: 1 = basılı, 0 = basılı değil. Buna “evet ya da hayır” ölçüsü denir.'],
      ['Nerede kullanılır?', 'Duvara çarpınca durmak, düğmeye basınca başlamak, kapı zili yapmak.']
    ],
    gorev: { metin: 'Sensöre 5 kez bas.', kontrol: (v, d) => {
      const bas = v >= 0.5;
      if (bas && !d.onceki) d.sayi = (d.sayi || 0) + 1;
      d.onceki = bas;
      const n = Math.min(5, d.sayi || 0);
      return { oran: n / 5, yazi: `${n} / 5 basış` };
    } },
    soru: { metin: 'Dokunma sensörü kaç farklı cevap verebilir?', secenek: ['10', '2', '100'], dogru: 1,
      aciklama: 'Doğru! Ya basılı (1) ya da basılı değil (0).' }
  },
  {
    id: 3, katman: 1, tur: 'sensor', tipler: [29], olcer: 'renk', baslik: 'Renk sensörü', resim: R.renk,
    giris: 'Renk sensörü robotun gözüdür. Kendi küçük ışığını yakar ve geri yansıyan ışığa bakarak rengi tanır.',
    anlatim: [
      ['Ne ölçer?', 'Önüne tutulan şeyin rengini. Işığın ne kadar parlak olduğunu da ölçebilir.'],
      ['Ölçüsü nedir?', 'Her rengin bir numarası var: 1 siyah, 2 mavi, 3 yeşil, 4 sarı, 5 kırmızı, 6 beyaz, 7 kahverengi. 0 ise “renk yok” demek.'],
      ['İpucu', 'Sensörü nesneye çok yaklaştır, yaklaşık 1 cm. Uzaktan bakınca renkleri karıştırabilir.'],
      ['Nerede kullanılır?', 'Yerdeki siyah çizgiyi izlemek, renkli kartlara göre farklı şeyler yapmak.']
    ],
    gorev: { metin: 'Evde 3 farklı renk bul ve sensöre göster.', kontrol: (v, d) => {
      d.renkler = d.renkler || new Set();
      const c = Math.round(v);
      if (c >= 1 && c <= 7) d.renkler.add(c);
      const n = Math.min(3, d.renkler.size);
      return { oran: n / 3, yazi: `${n} / 3 renk bulundu` };
    } },
    soru: { metin: 'Robot “5” sayısını görürse önünde hangi renk vardır?', secenek: ['Mavi', 'Kırmızı', 'Beyaz'], dogru: 1,
      aciklama: 'Doğru! 5 kırmızının numarası.' }
  },
  {
    id: 4, katman: 1, tur: 'sensor', tipler: [30], olcer: 'mesafe', baslik: 'Mesafe sensörü', resim: R.mesafe,
    giris: 'Mesafe sensörü yarasa gibi çalışır: bir ses gönderir ve yankısını dinler.',
    anlatim: [
      ['Ne ölçer?', 'Önündeki şeyin ne kadar uzakta olduğunu.'],
      ['Ölçüsü nedir?', 'Santimetre (cm). Cetvelindeki küçük çizgiler gibi. Bir adımın yaklaşık 50 cm’dir.'],
      ['Nasıl çalışır?', 'Göze benzeyen iki yuvadan biri insanların duyamadığı bir ses gönderir, diğeri yankıyı dinler. Yankı ne kadar geç gelirse şey o kadar uzaktadır.'],
      ['255 ne demek?', 'Önünde hiçbir şey yoksa 255 cm gösterir. Bu “hiçbir şey görmüyorum” demektir.']
    ],
    gorev: { metin: 'Elini önce 10 cm’den yakına getir, sonra 30 cm’den uzağa götür.', kontrol: (v, d) => {
      d.asama = d.asama || 0;
      if (d.asama === 0 && v < 10) d.asama = 1;
      else if (d.asama === 1 && v > 30 && v < 250) d.asama = 2;
      return { oran: d.asama / 2, yazi: ['Elini 10 cm’den yakına getir', 'Süper! Şimdi 30 cm’den uzağa götür', 'Harika, ikisini de yaptın!'][d.asama] };
    } },
    soru: { metin: 'Mesafe sensörü hangi birimle ölçer?', secenek: ['Kilogram', 'Derece', 'Santimetre'], dogru: 2,
      aciklama: 'Doğru! Uzaklığı santimetre (cm) ile ölçer.' }
  },
  {
    id: 5, katman: 1, tur: 'sensor', tipler: [32], olcer: 'jiro', sifirla: true, baslik: 'Jiroskop: dönme ölçer', resim: R.jiro,
    giris: 'Jiroskop robotun denge organıdır. Robotun ne kadar döndüğünü bilir.',
    anlatim: [
      ['Ne ölçer?', 'Robotun kendi etrafında ne kadar döndüğünü.'],
      ['Ölçüsü nedir?', 'Derece (°). Tam bir tur 360°, yarım tur 180°, bir köşe dönüşü 90°.'],
      ['İpucu', 'Robotu açarken ve sensörü takarken kıpırdatma, yoksa sayılar yavaş yavaş kayabilir.'],
      ['Nerede kullanılır?', 'Robotun tam 90° dönmesi, düz bir çizgide gitmesi.']
    ],
    gorev: { metin: 'Önce “Sıfırla”ya bas, sonra sensörü (ya da robotu) masada çeyrek tur, yani 90° döndür.', kontrol: (v, d) => {
      d.max = Math.max(d.max || 0, Math.abs(v));
      return { oran: Math.min(1, d.max / 85), yazi: `${Math.round(v)}° döndü (hedef 90°)` };
    } },
    soru: { metin: 'Robot tam bir tur dönerse jiroskop kaç derece gösterir?', secenek: ['360°', '90°', '100°'], dogru: 0,
      aciklama: 'Doğru! Tam tur 360 derecedir.' }
  },
  {
    id: 6, katman: 1, tur: 'sensor', tipler: [7, 8], olcer: 'motor', sifirla: true, baslik: 'Motorun gizli ölçüsü', resim: R.motor,
    giris: 'Motorlar robotun kaslarıdır. Ama bir sırları var: kendi dönüşlerini de ölçerler!',
    anlatim: [
      ['Ne ölçer?', 'Motorun ne kadar döndüğünü. İçinde dönüşleri sayan küçük bir sayaç var.'],
      ['Ölçüsü nedir?', 'Derece (°). Tekerlek bir tam tur dönerse 360°, iki tur dönerse 720°.'],
      ['Neden önemli?', 'Robota “2 tur ileri git” dersen motor kendi dönüşünü sayar ve tam yerinde durur.']
    ],
    gorev: { metin: 'Önce “Sıfırla”ya bas, sonra motorun tekerleğini elinle tam 1 tur çevir.', kontrol: (v, d) => {
      d.max = Math.max(d.max || 0, Math.abs(v));
      return { oran: Math.min(1, d.max / 350), yazi: `${Math.round(v)}° döndü (hedef 360°)` };
    } },
    soru: { metin: 'Tekerlek 2 tam tur dönerse kaç derece olur?', secenek: ['360°', '720°', '200°'], dogru: 1,
      aciklama: 'Doğru! 360 + 360 = 720 derece.' }
  },
  {
    id: 7, katman: 2, tur: 'kumanda', baslik: 'Robotu sür', resim: R.kumanda,
    giris: 'Artık robotu hareket ettirme zamanı! Tekerlekleri nasıl döndürürsen robot o yöne gider.',
    anlatim: [
      ['İki tekerlek', 'Sol tekerlek B motoruna, sağ tekerlek C motoruna bağlı. İkisi aynı yöne dönerse robot düz gider.'],
      ['Olduğu yerde dönmek', 'Bir tekerlek ileri, öteki geri dönerse robot olduğu yerde döner.'],
      ['Hız', 'Hız 0 ile 100 arasında bir sayıdır. 100 en hızlısı. Önce yavaş dene!']
    ],
    gorev: { metin: 'Robotu dört yöne de hareket ettir: ileri, geri, sola, sağa.', olay: 'yon', kontrol: (v, d) => {
      d.yonler = d.yonler || new Set(); if (v) d.yonler.add(v);
      return { oran: d.yonler.size / 4, yazi: `${d.yonler.size} / 4 yön` };
    } },
    soru: { metin: 'Robot olduğu yerde sağa dönmek için tekerlekler ne yapmalı?', secenek: ['İkisi de ileri dönmeli', 'Sol ileri, sağ geri dönmeli', 'İkisi de durmalı'], dogru: 1,
      aciklama: 'Doğru! Sol tekerlek ileri, sağ tekerlek geri dönünce robot sağa döner.' }
  },
  {
    id: 8, katman: 2, tur: 'program', baslik: 'İlk programım', resim: R.program,
    giris: 'Program, robota sırayla verilen komutların listesidir. Robot listeyi yukarıdan aşağıya okur.',
    anlatim: [
      ['Sıra önemli', 'Robot komutları sırayla yapar. Blokların yerini değiştirirsen robot başka bir şey yapar.'],
      ['Tekrar', 'Aynı şeyi birkaç kez yaptırmak için tekrar sayısını değiştir. Kare için: 4 kez (ileri git + sağa dön).'],
      ['Hata ayıklama', 'Robot yanlış yaptıysa kızma! Hangi blokta yanlış gittiğini bul ve düzelt. Programcılar buna “hata ayıklama” der.']
    ],
    gorev: { metin: 'En az 3 bloktan oluşan bir program yap ve sonuna kadar çalıştır.', olay: 'program', kontrol: (v, d) => {
      if (v >= 3) d.oldu = true;
      return { oran: d.oldu ? 1 : 0, yazi: d.oldu ? 'Program sonuna kadar çalıştı!' : 'Henüz çalıştırılmadı' };
    } },
    soru: { metin: 'Kare çizmek için “ileri git + sağa dön” kaç kez tekrarlanmalı?', secenek: ['2', '4', '10'], dogru: 1,
      aciklama: 'Doğru! Karenin 4 kenarı ve 4 köşesi var.' }
  },
  { id: 9, katman: 3, tur: 'yakinda', baslik: 'Engel görünce dur' },
  { id: 10, katman: 3, tur: 'yakinda', baslik: 'Renge göre davran' },
  { id: 11, katman: 3, tur: 'yakinda', baslik: 'Çizgi izleyen robot' }
];
