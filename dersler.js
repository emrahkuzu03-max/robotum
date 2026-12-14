// Ders içerikleri. Katman katman ilerler: önce sensörler ve ölçüler.
// Yeni ders eklemek için DERSLER listesine bir nesne eklemek yeterli.

export const KATMANLAR = [
  { no: 1, ad: 'Robotu tanıyalım', alt: 'Sensörler ve ölçü birimleri', renk: '#0055bf' },
  { no: 2, ad: 'Robotu hareket ettirelim', alt: 'Kumanda ve ilk program', renk: '#13a05a' },
  { no: 3, ad: 'Düşünen robot', alt: 'Sensörlerle program yazmak', renk: '#e3000b' }
];

const R = {
  tugla: `<svg viewBox="0 -8 200 180"><rect x="50" y="10" width="100" height="140" rx="14" fill="#fff" stroke="#1b1b1b" stroke-width="5"/><rect x="66" y="26" width="68" height="44" rx="5" fill="#cfe3c8" stroke="#1b1b1b" stroke-width="4"/><circle cx="100" cy="110" r="16" fill="#e3000b" stroke="#1b1b1b" stroke-width="4"/><g font-family="sans-serif" font-weight="700" font-size="13" fill="#1b1b1b"><text x="58" y="8">1 2 3 4</text><text x="60" y="166">A B C D</text></g><rect x="20" y="40" width="22" height="80" rx="6" fill="#1b1b1b"/><rect x="158" y="40" width="22" height="80" rx="6" fill="#1b1b1b"/></svg>`,
  dokunma: `<svg viewBox="0 0 200 160"><rect x="40" y="40" width="110" height="80" rx="14" fill="#fff" stroke="#1b1b1b" stroke-width="5"/><rect x="150" y="62" width="30" height="36" rx="6" fill="#e3000b" stroke="#1b1b1b" stroke-width="4"/><path d="M165 70v20M156 80h18" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="10" y="70" width="30" height="20" rx="4" fill="#1b1b1b"/><path d="M188 50l8-8M190 80h8M188 110l8 8" stroke="#e3000b" stroke-width="4" stroke-linecap="round"/></svg>`,
  renk: `<svg viewBox="0 0 200 160"><rect x="50" y="20" width="100" height="90" rx="14" fill="#fff" stroke="#1b1b1b" stroke-width="5"/><circle cx="100" cy="65" r="26" fill="#1b1b1b"/><circle cx="100" cy="65" r="13" fill="#7ad0ff"/><path d="M75 118l-25 32h100l-25-32z" fill="#ffcf00" opacity=".55"/><rect x="40" y="148" width="40" height="10" fill="#e3000b"/><rect x="80" y="148" width="40" height="10" fill="#13a05a"/><rect x="120" y="148" width="40" height="10" fill="#0055bf"/></svg>`,
  mesafe: `<svg viewBox="0 0 200 160"><rect x="20" y="45" width="100" height="70" rx="14" fill="#fff" stroke="#1b1b1b" stroke-width="5"/><circle cx="52" cy="80" r="19" fill="#1b1b1b"/><circle cx="88" cy="80" r="19" fill="#1b1b1b"/><circle cx="52" cy="80" r="8" fill="#e3000b"/><circle cx="88" cy="80" r="8" fill="#e3000b"/><g fill="none" stroke="#0055bf" stroke-width="5" stroke-linecap="round"><path d="M130 60q12 20 0 40"/><path d="M146 50q20 30 0 60"/><path d="M162 40q28 40 0 80"/></g><rect x="184" y="30" width="10" height="100" rx="3" fill="#1b1b1b"/></svg>`,
  jiro: `<svg viewBox="0 0 200 160"><rect x="60" y="40" width="80" height="80" rx="14" fill="#fff" stroke="#1b1b1b" stroke-width="5"/><circle cx="100" cy="80" r="20" fill="#e3000b" stroke="#1b1b1b" stroke-width="4"/><path d="M40 80a60 60 0 0 1 108-36" fill="none" stroke="#13a05a" stroke-width="6" stroke-linecap="round"/><path d="M150 30l4 20-20-2z" fill="#13a05a"/><path d="M160 80a60 60 0 0 1-108 36" fill="none" stroke="#13a05a" stroke-width="6" stroke-linecap="round"/><path d="M50 130l-4-20 20 2z" fill="#13a05a"/></svg>`,
  motor: `<svg viewBox="0 0 200 160"><path d="M20 60h110l40 30v30H20z" fill="#fff" stroke="#1b1b1b" stroke-width="5" stroke-linejoin="round"/><circle cx="150" cy="105" r="26" fill="#e3000b" stroke="#1b1b1b" stroke-width="5"/><path d="M150 90v30M135 105h30" stroke="#1b1b1b" stroke-width="6" stroke-linecap="round"/><path d="M150 62a44 44 0 0 1 42 30" fill="none" stroke="#0055bf" stroke-width="5" stroke-linecap="round"/><path d="M196 96l-14-4 10-10z" fill="#0055bf"/></svg>`,
  kumanda: `<svg viewBox="0 0 200 160"><g fill="#13a05a" stroke="#1b1b1b" stroke-width="4"><rect x="80" y="10" width="40" height="40" rx="8"/><rect x="80" y="110" width="40" height="40" rx="8"/><rect x="30" y="60" width="40" height="40" rx="8"/><rect x="130" y="60" width="40" height="40" rx="8"/></g><rect x="80" y="60" width="40" height="40" rx="8" fill="#e3000b" stroke="#1b1b1b" stroke-width="4"/></svg>`,
  program: `<svg viewBox="0 0 200 160"><g stroke="#1b1b1b" stroke-width="4"><rect x="30" y="14" width="140" height="34" rx="8" fill="#0055bf"/><rect x="30" y="62" width="140" height="34" rx="8" fill="#13a05a"/><rect x="30" y="110" width="140" height="34" rx="8" fill="#8a3fc4"/></g><g font-family="sans-serif" font-weight="700" font-size="18" fill="#fff"><text x="44" y="37">1  İleri git</text><text x="44" y="85">2  Sağa dön</text><text x="44" y="133">3  Bip</text></g></svg>`
};

R.engel = `<svg viewBox="0 0 200 160"><rect x="150" y="20" width="34" height="120" fill="#b5651d" stroke="#1b1b1b" stroke-width="5"/><rect x="30" y="55" width="70" height="50" rx="10" fill="#fff" stroke="#1b1b1b" stroke-width="5"/><circle cx="52" cy="80" r="9" fill="#1b1b1b"/><circle cx="78" cy="80" r="9" fill="#1b1b1b"/><g fill="none" stroke="#0055bf" stroke-width="5" stroke-linecap="round"><path d="M108 66q8 14 0 28"/><path d="M120 58q14 22 0 44"/></g><path d="M100 130h46" stroke="#e3000b" stroke-width="5" stroke-dasharray="6 6"/><text x="104" y="152" font-family="sans-serif" font-weight="700" font-size="16" fill="#e3000b">15 cm</text></svg>`;
R.renkYol = `<svg viewBox="0 0 200 160"><rect x="70" y="118" width="60" height="26" fill="#13a05a" stroke="#1b1b1b" stroke-width="3"/><rect x="70" y="76" width="60" height="26" fill="#0055bf" stroke="#1b1b1b" stroke-width="3"/><rect x="70" y="34" width="60" height="26" fill="#e3000b" stroke="#1b1b1b" stroke-width="3"/><path d="M40 140V30" stroke="#1b1b1b" stroke-width="4" stroke-dasharray="8 6"/><path d="M30 40l10-14 10 14" fill="#1b1b1b"/><circle cx="160" cy="47" r="16" fill="#ffcf00" stroke="#1b1b1b" stroke-width="4"/><path d="M152 47l6 6 10-12" fill="none" stroke="#1b1b1b" stroke-width="4"/></svg>`;
R.cizgi = `<svg viewBox="0 0 200 160"><ellipse cx="100" cy="80" rx="80" ry="55" fill="none" stroke="#111" stroke-width="14"/><path d="M60 40l14 8-6 6 14 6-8 6 14 6" fill="none" stroke="#ffcf00" stroke-width="4" stroke-linejoin="round"/><rect x="40" y="24" width="30" height="24" rx="5" fill="#fff" stroke="#1b1b1b" stroke-width="4" transform="rotate(-20 55 36)"/></svg>`;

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
    ilginc: 'EV3’ün beyni saniyede milyonlarca işlem yapabilir ve sadece 6 tane kalem pille çalışır.',
    gorev: { metin: 'Robota bağlan ve “Bip” düğmesine bas. Robotun yoksa da basabilirsin, ses bu cihazdan çıkar.',
      kontrol: v => ({ oran: v ? 1 : 0, yazi: v ? 'Bip!' : 'Henüz basılmadı' }) },
    sorular: [
      { metin: 'Sensörler tuğlanın hangi yuvalarına takılır?', secenek: ['1, 2, 3, 4 numaralı yuvalara', 'A, B, C, D harfli yuvalara', 'Pil kapağının içine'], dogru: 0, aciklama: 'Doğru! Sayılar sensörler için.' },
      { metin: 'Motorlar hangi yuvalara takılır?', secenek: ['1, 2, 3, 4 numaralı yuvalara', 'A, B, C, D harfli yuvalara', 'USB yuvasına'], dogru: 1, aciklama: 'Doğru! Harfler motorlar için.' },
      { metin: 'Robot dünyayı nasıl “görür”?', secenek: ['Resim olarak', 'Sayı olarak', 'Hiç göremez'], dogru: 1, aciklama: 'Doğru! Sensörler her şeyi sayıya çevirir.' }
    ]
  },
  {
    id: 2, katman: 1, tur: 'sensor', tipler: [16], olcer: 'dokunma', baslik: 'Dokunma sensörü', resim: R.dokunma,
    giris: 'Dokunma sensörü robotun parmağı gibidir. Bir şeye çarpıp çarpmadığını anlar.',
    anlatim: [
      ['Ne ölçer?', 'Ucundaki kırmızı düğmeye basılıp basılmadığını.'],
      ['Ölçüsü nedir?', 'Sadece iki cevabı var: 1 = basılı, 0 = basılı değil. Buna “evet ya da hayır” ölçüsü denir.'],
      ['Nerede kullanılır?', 'Duvara çarpınca durmak, düğmeye basınca başlamak, kapı zili yapmak.']
    ],
    ilginc: 'Asansör kapılarının kenarında da dokunmayı algılayan parçalar var. Kapı birine değerse hemen geri açılır.',
    gorev: { metin: 'Sensöre 5 kez bas.', kontrol: (v, d) => {
      const bas = v >= 0.5;
      if (bas && !d.onceki) d.sayi = (d.sayi || 0) + 1;
      d.onceki = bas;
      const n = Math.min(5, d.sayi || 0);
      return { oran: n / 5, yazi: `${n} / 5 basış` };
    } },
    sorular: [
      { metin: 'Dokunma sensörü kaç farklı cevap verebilir?', secenek: ['10', '2', '100'], dogru: 1, aciklama: 'Doğru! Ya basılı (1) ya da basılı değil (0).' },
      { metin: 'Robot dokunma sensöründen “1” aldı. Bu ne demek?', secenek: ['Düğme basılı', 'Düğme bozuk', 'Robot 1 metre gitti'], dogru: 0, aciklama: 'Doğru! 1 = basılı.' },
      { metin: 'Hangi iş için dokunma sensörü kullanırsın?', secenek: ['Renk tanımak', 'Duvara çarpınca durmak', 'Uzaklık ölçmek'], dogru: 1, aciklama: 'Doğru! Çarpınca düğmeye basılır, robot anlar.' }
    ]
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
    ilginc: 'Renk sensörü kırmızı, yeşil ve mavi ışığa ayrı ayrı bakar. Senin gözün de bu üç renge duyarlı hücrelerle görür!',
    gorev: { metin: 'Evde 3 farklı renk bul ve sensöre göster.', kontrol: (v, d) => {
      d.renkler = d.renkler || new Set();
      const c = Math.round(v);
      if (c >= 1 && c <= 7) d.renkler.add(c);
      const n = Math.min(3, d.renkler.size);
      return { oran: n / 3, yazi: `${n} / 3 renk bulundu` };
    } },
    sorular: [
      { metin: 'Robot “5” sayısını görürse önünde hangi renk vardır?', secenek: ['Mavi', 'Kırmızı', 'Beyaz'], dogru: 1, aciklama: 'Doğru! 5 kırmızının numarası.' },
      { metin: 'Renk sensörü en iyi nasıl ölçer?', secenek: ['1 metre uzaktan', 'Nesneye çok yakın tutunca', 'Karanlıkta uzaktan'], dogru: 1, aciklama: 'Doğru! Yaklaşık 1 cm yakından.' },
      { metin: 'Çizgi izleyen robot hangi iki rengi ayırt etmeli?', secenek: ['Siyah ve beyaz', 'Mor ve turuncu', 'Hiçbir renk'], dogru: 0, aciklama: 'Doğru! Siyah çizgi, beyaz zemin.' }
    ]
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
    ilginc: 'Yarasalar ve yunuslar da aynı yöntemi kullanır: ses gönderip yankısını dinleyerek karanlıkta yollarını bulurlar.',
    gorev: { metin: 'Elini önce 10 cm’den yakına getir, sonra 30 cm’den uzağa götür.', kontrol: (v, d) => {
      d.asama = d.asama || 0;
      if (d.asama === 0 && v < 10) d.asama = 1;
      else if (d.asama === 1 && v > 30 && v < 250) d.asama = 2;
      return { oran: d.asama / 2, yazi: ['Elini 10 cm’den yakına getir', 'Süper! Şimdi 30 cm’den uzağa götür', 'Harika, ikisini de yaptın!'][d.asama] };
    } },
    sorular: [
      { metin: 'Mesafe sensörü hangi birimle ölçer?', secenek: ['Kilogram', 'Derece', 'Santimetre'], dogru: 2, aciklama: 'Doğru! Uzaklığı santimetre (cm) ile ölçer.' },
      { metin: 'Sensör 255 gösteriyor. Bu ne demek?', secenek: ['Önünde 255 kişi var', 'Önünde hiçbir şey görmüyor', 'Sensör bozuldu'], dogru: 1, aciklama: 'Doğru! 255 = hiçbir şey yok.' },
      { metin: 'Hangisi robota en yakın?', secenek: ['80 cm', '25 cm', '8 cm'], dogru: 2, aciklama: 'Doğru! En küçük sayı en yakın demek.' }
    ]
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
    ilginc: 'Telefonu eğerek oynadığın yarış oyunları, telefonun içindeki jiroskop gibi algılayıcılar sayesinde çalışır.',
    gorev: { metin: 'Önce “Sıfırla”ya bas, sonra sensörü (ya da robotu) masada çeyrek tur, yani 90° döndür.', kontrol: (v, d) => {
      d.max = Math.max(d.max || 0, Math.abs(v));
      return { oran: Math.min(1, d.max / 85), yazi: `${Math.round(v)}° döndü (hedef 90°)` };
    } },
    sorular: [
      { metin: 'Robot tam bir tur dönerse jiroskop kaç derece gösterir?', secenek: ['360°', '90°', '100°'], dogru: 0, aciklama: 'Doğru! Tam tur 360 derecedir.' },
      { metin: 'Robot bir köşede sağa döndü. Jiroskop yaklaşık kaç gösterir?', secenek: ['10°', '90°', '360°'], dogru: 1, aciklama: 'Doğru! Köşe dönüşü 90°.' },
      { metin: 'Yarım tur kaç derecedir?', secenek: ['90°', '50°', '180°'], dogru: 2, aciklama: 'Doğru! 360’ın yarısı 180.' }
    ]
  },
  {
    id: 6, katman: 1, tur: 'sensor', tipler: [7, 8], olcer: 'motor', sifirla: true, baslik: 'Motorun gizli ölçüsü', resim: R.motor,
    giris: 'Motorlar robotun kaslarıdır. Ama bir sırları var: kendi dönüşlerini de ölçerler!',
    anlatim: [
      ['Ne ölçer?', 'Motorun ne kadar döndüğünü. İçinde dönüşleri sayan küçük bir sayaç var.'],
      ['Ölçüsü nedir?', 'Derece (°). Tekerlek bir tam tur dönerse 360°, iki tur dönerse 720°.'],
      ['Neden önemli?', 'Robota “2 tur ileri git” dersen motor kendi dönüşünü sayar ve tam yerinde durur.']
    ],
    ilginc: 'EV3 tekerleğinin çevresi yaklaşık 17,5 cm. Yani tekerlek 1 tur dönünce robot da yaklaşık 17,5 cm ilerler!',
    gorev: { metin: 'Önce “Sıfırla”ya bas, sonra motorun tekerleğini elinle tam 1 tur çevir.', kontrol: (v, d) => {
      d.max = Math.max(d.max || 0, Math.abs(v));
      return { oran: Math.min(1, d.max / 350), yazi: `${Math.round(v)}° döndü (hedef 360°)` };
    } },
    sorular: [
      { metin: 'Tekerlek 2 tam tur dönerse kaç derece olur?', secenek: ['360°', '720°', '200°'], dogru: 1, aciklama: 'Doğru! 360 + 360 = 720 derece.' },
      { metin: 'Tekerlek yarım tur dönerse motor kaç derece sayar?', secenek: ['180°', '360°', '90°'], dogru: 0, aciklama: 'Doğru! Yarım tur 180°.' },
      { metin: 'Motorun kendi dönüşünü ölçmesi ne işe yarar?', secenek: ['Daha çok ses çıkarır', 'Robot tam istediğimiz yerde durur', 'Pil çabuk biter'], dogru: 1, aciklama: 'Doğru! Ne kadar gittiğini bilir.' }
    ]
  },
  {
    id: 7, katman: 2, tur: 'kumanda', baslik: 'Robotu sür', resim: R.kumanda,
    giris: 'Artık robotu hareket ettirme zamanı! Tekerlekleri nasıl döndürürsen robot o yöne gider.',
    anlatim: [
      ['İki tekerlek', 'Sol tekerlek B motoruna, sağ tekerlek C motoruna bağlı. İkisi aynı yöne dönerse robot düz gider.'],
      ['Olduğu yerde dönmek', 'Bir tekerlek ileri, öteki geri dönerse robot olduğu yerde döner.'],
      ['Hız', 'Hız 0 ile 100 arasında bir sayıdır. 100 en hızlısı. Önce yavaş dene!']
    ],
    ilginc: 'Tankların ve kepçelerin direksiyonu yoktur. Bir tarafı yavaşlatıp ya da geri döndürüp dönerler, tıpkı senin robotun gibi!',
    gorev: { metin: 'Robotu dört yöne de hareket ettir: ileri, geri, sola, sağa.', olay: 'yon', kontrol: (v, d) => {
      d.yonler = d.yonler || new Set(); if (v) d.yonler.add(v);
      return { oran: d.yonler.size / 4, yazi: `${d.yonler.size} / 4 yön` };
    } },
    sorular: [
      { metin: 'Robot olduğu yerde sağa dönmek için tekerlekler ne yapmalı?', secenek: ['İkisi de ileri dönmeli', 'Sol ileri, sağ geri dönmeli', 'İkisi de durmalı'], dogru: 1, aciklama: 'Doğru! Sol ileri, sağ geri → sağa döner.' },
      { metin: 'Robotun düz ileri gitmesi için tekerlekler nasıl dönmeli?', secenek: ['İkisi de ileri', 'Biri ileri biri geri', 'Hiçbiri'], dogru: 0, aciklama: 'Doğru! İkisi birlikte ileri.' },
      { metin: 'Hangisi daha hızlı?', secenek: ['Hız 30', 'Hız 100', 'İkisi aynı'], dogru: 1, aciklama: 'Doğru! 100 en hızlısı.' }
    ]
  },
  {
    id: 8, katman: 2, tur: 'program', baslik: 'İlk programım', resim: R.program, ornekler: true,
    giris: 'Program, robota sırayla verilen komutların listesidir. Robot listeyi yukarıdan aşağıya okur.',
    anlatim: [
      ['Sıra önemli', 'Robot komutları sırayla yapar. Blokların yerini değiştirirsen robot başka bir şey yapar.'],
      ['Tekrar', 'Aynı şeyi birkaç kez yaptırmak için tekrar sayısını değiştir. Kare için: 4 kez (ileri git + sağa dön).'],
      ['Hata ayıklama', 'Robot yanlış yaptıysa kızma! Hangi blokta yanlış gittiğini bul ve düzelt. Programcılar buna “hata ayıklama” der.']
    ],
    ilginc: '1947’de bir bilgisayarın içinde gerçek bir güve bulunmuş. Programdaki hatalara bu yüzden de İngilizcede “bug”, yani böcek denir.',
    gorev: { metin: 'En az 3 bloktan oluşan bir program yap ve sonuna kadar çalıştır.', olay: 'program', kontrol: (v, d) => {
      if (v && v.n >= 3) d.oldu = true;
      return { oran: d.oldu ? 1 : 0, yazi: d.oldu ? 'Program sonuna kadar çalıştı!' : (v ? 'Programda en az 3 blok olmalı.' : 'Henüz çalıştırılmadı') };
    } },
    sorular: [
      { metin: 'Kare çizmek için “ileri git + sağa dön” kaç kez tekrarlanmalı?', secenek: ['2', '4', '10'], dogru: 1, aciklama: 'Doğru! Karenin 4 kenarı ve 4 köşesi var.' },
      { metin: 'Robot programı hangi sırayla okur?', secenek: ['Aşağıdan yukarıya', 'Karışık', 'Yukarıdan aşağıya'], dogru: 2, aciklama: 'Doğru! Yukarıdan aşağıya, sırayla.' },
      { metin: 'Programdaki hatayı bulup düzeltmeye ne denir?', secenek: ['Hata ayıklama', 'Hata saklama', 'Hata çizme'], dogru: 0, aciklama: 'Doğru! Programcılar bunu her gün yapar.' }
    ]
  },
  {
    id: 9, katman: 3, tur: 'program', sahne: 'engel', baslik: 'Engel görünce dur', resim: R.engel,
    bloklar: ['ileri', 'geri', 'sol', 'sag', 'bip', 'bekle', 'engel'],
    baslangic: { adimlar: [{ t: 'ileri', n: 5 }], tekrar: 1 },
    giris: 'Şimdi robot kendi kendine karar verecek! Mesafe sensörüne bakıp duvara gelince duracak.',
    anlatim: [
      ['Sensör + program', 'Şimdiye kadar robota “5 saniye git” dedik. Ama duvarın ne kadar uzakta olduğunu bilmiyorsak? Cevap: sensöre bakmak!'],
      ['“...e kadar” bloğu', 'Pembe “Engel görene kadar ileri git” bloğu robotu sürer ve sürekli mesafeye bakar. Mesafe senin yazdığın sayıdan az olunca durur.'],
      ['Döngü fikri', 'Robot aynı soruyu tekrar tekrar sorar: “Engel yakın mı? Değil mi? Devam!” Buna döngü denir.'],
      ['Gerçek robotta', 'Mesafe sensörünü robotun önüne, ileri bakacak şekilde tak.']
    ],
    ilginc: 'Arabalardaki park sensörleri de senin mesafe sensörün gibi ses dalgalarıyla çalışır. Duvara yaklaştıkça daha hızlı “bip bip” öter!',
    gorev: { metin: 'Başlangıçtaki program robotu duvara çarptırıyor. Programı değiştir: robot duvara çarpmadan, duvarın yakınında dursun.', olay: 'program', kontrol: (v, d) => {
      if (!v) return { oran: 0, yazi: 'Önce programı bir kez çalıştır, ne olduğunu gör.' };
      if (!v.tipler.includes('engel')) return { oran: v.sim.carpti ? 0.2 : 0.3, yazi: v.sim.carpti ? 'Robot duvara çarptı! Pembe “Engel görene kadar” bloğunu dene.' : 'Pembe “Engel görene kadar” bloğunu kullanmalısın.' };
      if (v.robot) return { oran: 1, yazi: 'Gerçek robot engel görünce durdu!' };
      if (v.sim.carpti) return { oran: 0.5, yazi: 'Yine çarptı. Engel bloğundan önce başka bir “ileri git” var mı?' };
      if (v.sim.mesafe > 40) return { oran: 0.7, yazi: `Duvara ${Math.round(v.sim.mesafe)} cm kala durdu. Biraz daha yaklaşsın: 40 cm’den az olsun.` };
      return { oran: 1, yazi: `Süper! Duvara ${Math.round(v.sim.mesafe)} cm kala durdu.` };
    } },
    sorular: [
      { metin: '“Engel görene kadar ileri git (15 cm)” ne zaman durur?', secenek: ['15 saniye sonra', 'Mesafe 15 cm’den az olunca', 'Hiç durmaz'], dogru: 1, aciklama: 'Doğru! Sensör 15 cm’den az ölçünce durur.' },
      { metin: 'Robotun aynı soruyu tekrar tekrar sormasına ne denir?', secenek: ['Döngü', 'Pil', 'Tekerlek'], dogru: 0, aciklama: 'Doğru! Döngü, programcılığın en önemli fikirlerinden biri.' },
      { metin: 'Bu görev için hangi sensör gerekir?', secenek: ['Renk sensörü', 'Jiroskop', 'Mesafe sensörü'], dogru: 2, aciklama: 'Doğru! Duvarın uzaklığını o ölçer.' }
    ]
  },
  {
    id: 10, katman: 3, tur: 'program', sahne: 'renk', baslik: 'Renge göre davran', resim: R.renkYol,
    bloklar: ['ileri', 'geri', 'sol', 'sag', 'bip', 'sarki', 'bekle', 'renkGit'],
    baslangic: { adimlar: [{ t: 'renkGit', n: 0, r: 3 }, { t: 'bip', n: 1 }], tekrar: 1 },
    giris: 'Robot gördüğü renge göre ne yapacağına karar verebilir. Tıpkı trafik ışığına bakan bir sürücü gibi!',
    anlatim: [
      ['Renkle karar', 'Pembe “Renk görene kadar ileri git” bloğu robotu sürer ve yere bakar. Seçtiğin rengi görünce durur.'],
      ['Diğer renkler', 'Yolda başka renkler de var. Robot sadece seçtiğin renkte durur, diğerlerinin üstünden geçip gider.'],
      ['Gerçek robotta', 'Renk sensörünü robotun önüne, yere bakacak şekilde ve yerden yaklaşık 1 cm yukarıda tak. Yere renkli kağıtlar koy.']
    ],
    ilginc: 'Fabrikalarda renk sensörlü makineler ürünleri renklerine göre ayırır. Örneğin kırmızı şekerleri bir kutuya, yeşilleri başka bir kutuya koyar.',
    gorev: { metin: 'Robot şimdi yeşilde duruyor. Programı değiştir: robot kırmızı kareye kadar gitsin ve orada dursun.', olay: 'program', kontrol: (v, d) => {
      if (!v) return { oran: 0, yazi: 'Önce programı bir kez çalıştır, robot nerede duruyor?' };
      const bloklar = v.adimlar.filter(a => a.t === 'renkGit');
      if (!bloklar.length) return { oran: 0.2, yazi: 'Pembe “Renk görene kadar” bloğunu kullanmalısın.' };
      if (v.robot && bloklar.some(a => +a.r === 5)) return { oran: 1, yazi: 'Gerçek robot kırmızıyı buldu!' };
      if (v.sim.renk === 5) return { oran: 1, yazi: 'Harika! Robot kırmızı karede durdu.' };
      return { oran: 0.5, yazi: 'Robot kırmızıda durmadı. Bloktaki rengi kontrol et.' };
    } },
    sorular: [
      { metin: 'Robot kırmızıyı bekliyor ama yolda önce yeşil ve mavi var. Ne yapar?', secenek: ['İlk renkte durur', 'Yeşil ve mavinin üstünden geçer, kırmızıda durur', 'Geri döner'], dogru: 1, aciklama: 'Doğru! Sadece aradığı renkte durur.' },
      { metin: 'Renk sensörü yere ne kadar yakın olmalı?', secenek: ['Yaklaşık 1 cm', '1 metre', 'Hiç fark etmez'], dogru: 0, aciklama: 'Doğru! Yakından daha iyi görür.' },
      { metin: 'Kırmızının renk numarası kaçtı?', secenek: ['2', '7', '5'], dogru: 2, aciklama: 'Doğru! 5 = kırmızı.' }
    ]
  },
  {
    id: 11, katman: 3, tur: 'program', sahne: 'cizgi', baslik: 'Çizgi izleyen robot', resim: R.cizgi,
    bloklar: ['cizgi', 'bip', 'sarki', 'bekle'],
    baslangic: { adimlar: [{ t: 'cizgi', n: 10, siyah: 'sol', beyaz: 'sol' }], tekrar: 1 },
    giris: 'Robotların en sevilen görevi: yere çizilmiş siyah bir yolu kendi kendine takip etmek!',
    anlatim: [
      ['Kenarı takip et', 'Robot çizginin tam ortasında değil, kenarında gider. Renk sensörü bazen siyahı, bazen beyazı görür.'],
      ['İki kural', 'Siyahı görünce bir yöne, beyazı görünce öbür yöne döner. Böylece çizginin kenarında zikzak yaparak ilerler.'],
      ['Deneyerek bul', 'Kuralları değiştir ve çalıştır. Robot olduğu yerde dönüp duruyorsa kurallar hatalı. Pistte ilerliyorsa buldun!'],
      ['Gerçek robotta', 'Beyaz bir zemine siyah elektrik bandıyla büyük bir oval çiz. Renk sensörü önde, yere bakacak şekilde olsun.']
    ],
    ilginc: 'Bazı fabrika ve depolarda, yerdeki çizgileri izleyerek yük taşıyan gerçek robotlar var. Senin robotunla aynı fikirle çalışırlar!',
    gorev: { metin: 'Kuralları doğru seç: robot en az 8 saniye boyunca çizgiyi takip etsin.', olay: 'program', kontrol: (v, d) => {
      if (!v) return { oran: 0, yazi: 'Önce programı olduğu gibi bir kez çalıştır. Robot ne yapıyor?' };
      if (!v.tipler.includes('cizgi')) return { oran: 0.1, yazi: '“Çizgiyi izle” bloğunu kullanmalısın.' };
      if (!v.kurallarFarkli) return { oran: 0.3, yazi: 'İki kural aynı yöne! Robot hep aynı yöne dönüyor. Birini değiştir.' };
      if (v.cizgiSure < 8) return { oran: 0.6, yazi: 'Kurallar doğru! Şimdi süreyi en az 8 saniye yap.' };
      if (!v.robot && v.cizgiOran < 0.6) return { oran: 0.7, yazi: 'Robot çizgiden kaçtı. Hızı biraz düşürüp tekrar dene.' };
      return { oran: 1, yazi: 'Tebrikler! Robotun çizgiyi takip etti.' };
    } },
    sorular: [
      { metin: 'İki kural da “sola dön” olursa ne olur?', secenek: ['Çizgiyi mükemmel izler', 'Olduğu yerde dönüp durur', 'Uçar'], dogru: 1, aciklama: 'Doğru! Hep aynı yöne döner.' },
      { metin: 'Siyahı görünce sola dönüyorsa, beyazı görünce ne yapmalı?', secenek: ['Sağa dönmeli', 'Sola dönmeli', 'Durmalı'], dogru: 0, aciklama: 'Doğru! Zıt yöne dönmeli.' },
      { metin: 'Çizgi izleyen robot hangi sensörü kullanır?', secenek: ['Mesafe sensörü', 'Renk sensörü', 'Jiroskop'], dogru: 1, aciklama: 'Doğru! Siyah ile beyazı o ayırt eder.' }
    ]
  },
  { id: 12, katman: 3, tur: 'yakinda', baslik: 'Serbest proje: kendi robotunu tasarla' }
];

// Her ders için: bağlantı şemasında vurgulanacak yuvalar ve deneme malzemeleri
const EK = {
  1: { portlar: null, malzemeler: ['pil', 'kablo'] },
  2: { portlar: ['1'], malzemeler: ['parmak', 'kitap'] },
  3: { portlar: ['3'], malzemeler: ['kagitlar', 'oyuncak'] },
  4: { portlar: ['4'], malzemeler: ['el', 'kutu', 'cetvel'] },
  5: { portlar: ['2'], malzemeler: ['masa'] },
  6: { portlar: ['B', 'C'], malzemeler: ['tekerlek'] },
  7: { portlar: ['B', 'C'], malzemeler: ['masa'] },
  8: { portlar: ['B', 'C'], malzemeler: ['masa'] },
  9: { portlar: ['4', 'B', 'C'], malzemeler: ['kutu', 'kitap'] },
  10: { portlar: ['3', 'B', 'C'], malzemeler: ['kagitlar'] },
  11: { portlar: ['3', 'B', 'C'], malzemeler: ['bant', 'zemin'] }
};
DERSLER.forEach(d => Object.assign(d, EK[d.id] || {}));

// Kodla: her dersin sonunda o sensörle küçük bir uygulama. Gerçek robot yoksa deneme modundaki değer kullanılır.
const sesVarMi = (v, sonra) => v.adimlar.some((a, k) => k > sonra && (a.t === 'bip' || a.t === 'sarki'));
const KOD = {
  1: { baslik: 'İlk kodun', metin: 'Robota toplam 3 kez “bip” dedirten bir program yap ve çalıştır. İpucu: “Bip sesi” bloğundaki sayıyı ya da tekrar sayısını değiştirebilirsin.',
    bloklar: ['bip', 'sarki', 'bekle'], baslangic: { adimlar: [{ t: 'bip', n: 1 }], tekrar: 1 },
    kontrol: v => { const n = v.adimlar.filter(a => a.t === 'bip').reduce((t, a) => t + a.n, 0) * v.tekrar;
      return n >= 3 ? { oran: 1, yazi: `Robot ${n} kez bip dedi!` } : { oran: n / 3, yazi: `Robot ${n} kez bip dedi, 3 olmalı.` }; } },
  2: { baslik: 'Kapı zili', metin: 'Kapı zili yap: dokunma sensörüne basılınca robot şarkı çalsın. Çalıştır, sonra sensöre bas. (Robot yoksa yukarıdaki “Basılı tut” düğmesine bas.)',
    bloklar: ['dokunBekle', 'bip', 'sarki', 'bekle'], baslangic: { adimlar: [{ t: 'dokunBekle', n: 0 }], tekrar: 1 },
    kontrol: v => { const i = v.tipler.indexOf('dokunBekle');
      if (i < 0) return { oran: 0.2, yazi: 'Pembe “basılana kadar bekle” bloğu olmalı.' };
      if (!sesVarMi(v, i)) return { oran: 0.6, yazi: 'Bekleme bloğundan sonra bir ses bloğu ekle (Şarkı ya da Bip).' };
      return { oran: 1, yazi: 'Ding dong! Kapı zilin çalışıyor.' }; } },
  3: { baslik: 'Renk alarmı', metin: 'Renk sensörü kırmızı görünce robot 3 kez bip çalsın. Çalıştır, sonra sensöre kırmızı bir şey göster. (Robot yoksa yukarıdan “Kırmızı”ya bas.)',
    bloklar: ['renkBekle', 'bip', 'sarki', 'bekle'], baslangic: { adimlar: [{ t: 'renkBekle', n: 0, r: 5 }], tekrar: 1 },
    kontrol: v => { const i = v.adimlar.findIndex(a => a.t === 'renkBekle');
      if (i < 0) return { oran: 0.2, yazi: 'Pembe “renk görene kadar bekle” bloğu olmalı.' };
      if (+v.adimlar[i].r !== 5) return { oran: 0.4, yazi: 'Bekleme bloğunda renk “Kırmızı” olmalı.' };
      if (!sesVarMi(v, i)) return { oran: 0.6, yazi: 'Arkasına bir “Bip sesi” bloğu ekle.' };
      return { oran: 1, yazi: 'Alarm çaldı! Robot kırmızıyı gördü.' }; } },
  4: { baslik: 'Yaklaşma alarmı', metin: 'Bir şey 10 cm’den yakına gelince robot bip çalsın. Çalıştır, sonra elini sensöre yaklaştır. (Robot yoksa kaydırıcıyı sola çek.)',
    bloklar: ['mesafeBekle', 'bip', 'sarki', 'bekle'], baslangic: { adimlar: [{ t: 'mesafeBekle', n: 10 }], tekrar: 1 },
    kontrol: v => { const i = v.tipler.indexOf('mesafeBekle');
      if (i < 0) return { oran: 0.2, yazi: 'Pembe “mesafe az olana kadar bekle” bloğu olmalı.' };
      if (!sesVarMi(v, i)) return { oran: 0.6, yazi: 'Arkasına bir ses bloğu ekle.' };
      return { oran: 1, yazi: 'Bip! Robot yaklaşan şeyi fark etti.' }; } },
  5: { baslik: 'Tam köşe', metin: 'Robot jiroskoba bakarak tam 90° sağa dönsün, sonra bip çalsın. (Robot yoksa program çalışırken kaydırıcıyı 90’a getir.)',
    bloklar: ['jiroDon', 'ileri', 'bip', 'bekle'], baslangic: { adimlar: [{ t: 'jiroDon', n: 90 }], tekrar: 1 },
    kontrol: v => { const a = v.adimlar.find(a => a.t === 'jiroDon');
      if (!a) return { oran: 0.2, yazi: 'Pembe “jiroskoba bakarak dön” bloğu olmalı.' };
      if (Math.abs(a.n - 90) > 5) return { oran: 0.5, yazi: 'Köşe dönüşü için derece 90 olmalı.' };
      if (!v.tipler.includes('bip')) return { oran: 0.8, yazi: 'Sonuna bir bip ekle.' };
      return { oran: 1, yazi: 'Tam köşe! Robot jiroskopla 90° döndü.' }; } },
  6: { baslik: 'Tam 2 tur', metin: 'Tekerlekleri tam 2 tur döndür, sonra bip çal. Robotu masanın kenarından uzak tut! (Robot yoksa program çalışırken kaydırıcıyı 720’ye getir.)',
    bloklar: ['turGit', 'bip', 'bekle'], baslangic: { adimlar: [{ t: 'turGit', n: 1 }], tekrar: 1 },
    kontrol: v => { const a = v.adimlar.find(a => a.t === 'turGit');
      if (!a) return { oran: 0.2, yazi: 'Pembe “tekerlekleri döndür” bloğu olmalı.' };
      if (a.n !== 2) return { oran: 0.5, yazi: `${a.n} tur döndü. Tam 2 tur olmalı.` };
      if (!v.tipler.includes('bip')) return { oran: 0.8, yazi: 'Sonuna bir bip ekle.' };
      return { oran: 1, yazi: 'Tam 2 tur = 720°! Robot yaklaşık 35 cm gitti.' }; } }
};
DERSLER.forEach(d => { if (KOD[d.id]) d.kod = KOD[d.id]; });
