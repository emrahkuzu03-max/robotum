// Blok programını EV3'ün kendi program dosyasına (.rbf, LMS2012 bayt kodu) çevirir.
// Böylece program tuğlaya gönderilir ve tablet/bilgisayar olmadan çalışır.
import { ayar } from './ortak.js';

const LC0 = v => [v & 0x3F];
const LC1 = v => [0x81, v & 255];
const LC2 = v => [0x82, v & 255, (v >> 8) & 255];
const LC4 = v => [0x83, v & 255, (v >> 8) & 255, (v >> 16) & 255, (v >>> 24) & 255];
const LV0 = i => [0x40 | i];                 // yerel değişken (bayt adresi < 32)
const LCX = v => (v >= -31 && v <= 31) ? LC0(v) : (v >= -127 && v <= 127) ? LC1(v) : (v >= -32767 && v <= 32767) ? LC2(v) : LC4(v);

// Yerel değişkenler (bayt adresi)
const ZAMANLAYICI = 0, OKUNAN_F = 4, OKUNAN = 8, BASLANGIC = 12, GECEN = 16, YEREL_BOYUT = 20;

const op = {
  OBJECT_END: 0x0A, JR: 0x40, MOVEF_32: 0x3E, SUB32: 0x16,
  JR_LT32: 0x66, JR_NEQ32: 0x72, JR_LTEQ32: 0x76, JR_GTEQ32: 0x7A,
  TIMER_WAIT: 0x85, TIMER_READY: 0x86, TIMER_READ: 0x87,
  SOUND: 0x94, SOUND_READY: 0x96, INPUT_DEVICE: 0x99,
  OUTPUT_STOP: 0xA3, OUTPUT_SPEED: 0xA5, OUTPUT_START: 0xA6, OUTPUT_READY: 0xAA, OUTPUT_STEP_SPEED: 0xAE
};
const MASKE = { A: 1, B: 2, C: 4, D: 8 };
const MOD = { 16: 0, 29: 2, 30: 0, 32: 0 };
const SARKI = [[523, 180], [659, 180], [784, 180], [1047, 320], [784, 180], [1047, 420]];

class Montajci {
  constructor() { this.b = []; this.etiket = {}; this.duzelt = []; this.sayac = 0; }
  yaz(...parcalar) { for (const p of parcalar) Array.isArray(p) ? this.b.push(...p) : this.b.push(p); }
  yeni() { return 'e' + (this.sayac++); }
  koy(ad) { this.etiket[ad] = this.b.length; }
  // Koşullu/koşulsuz atlama: göreli adres sonradan doldurulur (her zaman 3 bayt LC2)
  atla(kod, argumanlar, hedef) {
    this.yaz(kod, ...argumanlar);
    const yer = this.b.length; this.yaz(0x82, 0, 0);
    this.duzelt.push({ yer, son: this.b.length, hedef });
  }
  bitir() {
    for (const d of this.duzelt) {
      const fark = this.etiket[d.hedef] - d.son;
      this.b[d.yer + 1] = fark & 255; this.b[d.yer + 2] = (fark >> 8) & 255;
    }
    return this.b;
  }
}

/**
 * @param prog {adimlar, tekrar}
 * @param portlar {dokunma, renk, mesafe, jiro}: sensörlerin takılı olduğu giriş (0-3)
 * @returns Uint8Array .rbf dosyası
 */
export function derle(prog, portlar = {}) {
  const m = new Montajci();
  const L = MASKE[ayar.sol], R = MASKE[ayar.sag], y = ayar.ters ? -1 : 1;
  const hizSinir = v => Math.max(-100, Math.min(100, Math.round(v * y)));
  const sur = (l, r) => {
    if (!l && !r) { m.yaz(op.OUTPUT_STOP, LC0(0), LC0(L | R), LC0(1)); return; }
    m.yaz(op.OUTPUT_SPEED, LC0(0), LC0(L), LC1(hizSinir(l)), op.OUTPUT_SPEED, LC0(0), LC0(R), LC1(hizSinir(r)), op.OUTPUT_START, LC0(0), LC0(L | R));
  };
  const bekle = ms => m.yaz(op.TIMER_WAIT, LC4(Math.round(ms)), LV0(ZAMANLAYICI), op.TIMER_READY, LV0(ZAMANLAYICI));
  const nota = (f, ms) => m.yaz(op.SOUND, LC0(1), LC1(80), LC2(f), LC2(ms), op.SOUND_READY);
  // Sensörü oku → OKUNAN (tam sayı)
  const oku = (port, tip) => m.yaz(op.INPUT_DEVICE, 0x1D, LC0(0), LC0(port), LC0(0), LC0(MOD[tip] ?? 0), LC0(1), LV0(OKUNAN_F), op.MOVEF_32, LV0(OKUNAN_F), LV0(OKUNAN));
  const gerekli = (ad, adi) => { if (portlar[ad] == null) throw new Error(`Programda ${adi} kullanılıyor ama robotta bulunamadı. Sensörü 1–4 yuvalarından birine tak.`); return portlar[ad]; };
  // Koşul sağlanmadıkça başa dön: kosul(etiket) → koşul yanlışsa etikete atlayan kod yazar
  const dongu = (okut, tekrarla) => { const e = m.yeni(); m.koy(e); okut(); tekrarla(e); };

  const h = ayar.hiz;
  for (let k = 0; k < prog.tekrar; k++) for (const s of prog.adimlar) {
    switch (s.t) {
      case 'ileri': sur(h, h); bekle(s.n * 1000); break;
      case 'geri': sur(-h, -h); bekle(s.n * 1000); break;
      case 'sol': sur(-50, 50); bekle(s.n / 90 * ayar.donus); break;
      case 'sag': sur(50, -50); bekle(s.n / 90 * ayar.donus); break;
      case 'bip': for (let i = 0; i < s.n; i++) { nota(880, 200); bekle(150); } break;
      case 'sarki': for (const [f, d] of SARKI) { nota(f, d); bekle(40); } break;
      case 'bekle': sur(0, 0); bekle(s.n * 1000); break;
      case 'dokunBekle': { const p = gerekli('dokunma', 'dokunma sensörü');
        dongu(() => oku(p, 16), e => m.atla(op.JR_LT32, [LV0(OKUNAN), LC0(1)], e)); break; }
      case 'renkBekle': { const p = gerekli('renk', 'renk sensörü');
        dongu(() => oku(p, 29), e => m.atla(op.JR_NEQ32, [LV0(OKUNAN), LCX(+s.r)], e)); break; }
      case 'mesafeBekle': { const p = gerekli('mesafe', 'mesafe sensörü');
        dongu(() => oku(p, 30), e => m.atla(op.JR_GTEQ32, [LV0(OKUNAN), LCX(Math.round(s.n))], e)); break; }
      case 'engel': { const p = gerekli('mesafe', 'mesafe sensörü'); sur(h, h);
        dongu(() => oku(p, 30), e => m.atla(op.JR_GTEQ32, [LV0(OKUNAN), LCX(Math.round(s.n))], e)); break; }
      case 'renkGit': { const p = gerekli('renk', 'renk sensörü'); sur(h, h);
        dongu(() => oku(p, 29), e => m.atla(op.JR_NEQ32, [LV0(OKUNAN), LCX(+s.r)], e)); break; }
      case 'jiroDon': { const p = gerekli('jiro', 'jiroskop'), n = Math.round(s.n);
        oku(p, 32); m.yaz(op.MOVEF_32, LV0(OKUNAN_F), LV0(BASLANGIC)); sur(50, -50);
        const bas = m.yeni(), son = m.yeni(); m.koy(bas); oku(p, 32);
        m.yaz(op.SUB32, LV0(OKUNAN), LV0(BASLANGIC), LV0(GECEN));
        m.atla(op.JR_GTEQ32, [LV0(GECEN), LCX(n)], son);
        m.atla(op.JR_LTEQ32, [LV0(GECEN), LCX(-n)], son);
        m.atla(op.JR, [], bas); m.koy(son); break; }
      case 'turGit': { const derece = Math.round(s.n * 360);
        m.yaz(op.OUTPUT_STEP_SPEED, LC0(0), LC0(L | R), LC1(hizSinir(h)), LC0(0), LC4(derece), LC0(0), LC0(1), op.OUTPUT_READY, LC0(0), LC0(L | R)); break; }
      case 'cizgi': { const p = gerekli('renk', 'renk sensörü'), hz = Math.min(h, 40);
        const yon = d => d === 'sol' ? [hz * 0.15, hz] : [hz, hz * 0.15];
        m.yaz(op.TIMER_READ, LV0(BASLANGIC));
        const bas = m.yeni(), beyaz = m.yeni(), kontrol = m.yeni();
        m.koy(bas); oku(p, 29);
        m.atla(op.JR_NEQ32, [LV0(OKUNAN), LC0(1)], beyaz);
        sur(...yon(s.siyah)); m.atla(op.JR, [], kontrol);
        m.koy(beyaz); sur(...yon(s.beyaz));
        m.koy(kontrol); m.yaz(op.TIMER_READ, LV0(GECEN), op.SUB32, LV0(GECEN), LV0(BASLANGIC), LV0(GECEN));
        m.atla(op.JR_LT32, [LV0(GECEN), LC4(Math.round(s.n * 1000))], bas); break; }
    }
    if (!['bip', 'sarki', 'dokunBekle', 'renkBekle', 'mesafeBekle'].includes(s.t)) { sur(0, 0); bekle(150); }
  }
  m.yaz(op.OUTPUT_STOP, LC0(0), LC0(15), LC0(1), op.OBJECT_END);
  const kod = m.bitir();

  // Dosya başlığı (16 bayt) + tek iş parçacığı başlığı (12 bayt) + kod
  const boyut = 16 + 12 + kod.length;
  const dosya = new Uint8Array(boyut), dv = new DataView(dosya.buffer);
  dosya.set([0x4C, 0x45, 0x47, 0x4F], 0);   // "LEGO"
  dv.setUint32(4, boyut, true);
  dv.setUint16(8, 104, true);                // bayt kodu sürümü 1.04
  dv.setUint16(10, 1, true);                 // nesne sayısı
  dv.setUint32(12, 0, true);                 // genel değişken baytı
  dv.setUint32(16, 28, true);                // kodun başladığı yer
  dv.setUint16(20, 0, true);                 // sahibi: yok (ana iş parçacığı)
  dv.setUint16(22, 0, true);                 // tetik sayısı
  dv.setUint32(24, YEREL_BOYUT, true);       // yerel değişken baytı
  dosya.set(kod, 28);
  return dosya;
}

// Programın ihtiyaç duyduğu sensörler
export function gerekenSensorler(prog) {
  const t = new Set(prog.adimlar.map(a => a.t)), g = [];
  if (t.has('dokunBekle')) g.push('dokunma');
  if (['renkBekle', 'renkGit', 'cizgi'].some(x => t.has(x))) g.push('renk');
  if (['mesafeBekle', 'engel'].some(x => t.has(x))) g.push('mesafe');
  if (t.has('jiroDon')) g.push('jiro');
  return g;
}
