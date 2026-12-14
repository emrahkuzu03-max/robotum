// EV3 bağlantısı: USB (WebHID, bilgisayar) ve Bluetooth (Web Serial, bilgisayar + Android Chrome)
// EV3 "doğrudan komut" (direct command) biçimini kullanır.
import { ayar, pcSes } from './ortak.js';

const LC0 = v => [v & 0x3F];
const LC1 = v => [0x81, v & 255];
const LC2 = v => [0x82, v & 255, (v >> 8) & 255];
const GV0 = i => [0x60 | i];

export const TIP = { DOKUNMA: 16, RENK: 29, MESAFE: 30, JIRO: 32, KIZIL: 33, BUYUK_MOTOR: 7, ORTA_MOTOR: 8 };
export const TIP_AD = { 16: 'Dokunma sensörü', 29: 'Renk sensörü', 30: 'Mesafe sensörü', 32: 'Jiroskop', 33: 'Kızılötesi sensör', 7: 'Büyük motor', 8: 'Orta motor' };
// Her sensör türü için okunacak mod: renk sensöründe 2 = renk kodu
const MOD = { 16: 0, 29: 2, 30: 0, 32: 0, 33: 0, 7: 0, 8: 0 };
const MASKE = { A: 1, B: 2, C: 4, D: 8 };
const sinir = v => Math.max(-100, Math.min(100, Math.round(v)));

// Sensör girişleri 0-3 (ekranda 1-4), motor girişleri okurken 16-19 (A-D)
export const portAdi = p => p >= 16 ? 'ABCD'[p - 16] + ' çıkışı' : (p + 1) + '. giriş';

class EV3 {
  constructor() {
    Object.assign(this, { mod: null, cihaz: null, port: null, yazici: null, okuyucu: null, say: 0,
      kuyruk: Promise.resolve(), bekleyen: new Map(), tampon: new Uint8Array(0), dinle: new Set() });
    if ('hid' in navigator) navigator.hid.addEventListener('disconnect', e => {
      if (this.mod === 'usb' && e.device === this.cihaz) this._koptu();
    });
  }
  get bagli() { return !!this.mod; }
  get destek() { return { usb: 'hid' in navigator, bt: 'serial' in navigator }; }
  durumDinle(f) { this.dinle.add(f); f(this.mod); return () => this.dinle.delete(f); }
  _bildir() { for (const f of this.dinle) f(this.mod); }

  _paket(ops, glob, cevap) {
    const c = this.say = (this.say + 1) & 0xFFFF;
    const govde = [c & 255, c >> 8, cevap ? 0x00 : 0x80, glob & 255, (glob >> 8) & 3, ...ops];
    return { c, bayt: new Uint8Array([govde.length & 255, govde.length >> 8, ...govde]) };
  }
  async _yaz(b) {
    if (this.mod === 'usb') { const r = new Uint8Array(1024); r.set(b); await this.cihaz.sendReport(0, r); }
    else if (this.mod === 'bt') await this.yazici.write(b);
  }
  gonder(ops, glob = 0, cevap = false) {
    if (!this.mod) return Promise.resolve(null);
    const p = this._paket(ops, glob, cevap);
    let bekle = null;
    if (cevap) bekle = new Promise(res => {
      this.bekleyen.set(p.c, res);
      setTimeout(() => { if (this.bekleyen.has(p.c)) { this.bekleyen.delete(p.c); res(null); } }, 1500);
    });
    this.kuyruk = this.kuyruk.then(() => this._yaz(p.bayt)).catch(e => console.warn('Yazma hatası', e));
    return bekle || this.kuyruk.then(() => null);
  }
  _gelen(m) {
    if (m.length < 5) return;
    const uz = m[0] | (m[1] << 8), c = m[2] | (m[3] << 8), tur = m[4];
    const r = this.bekleyen.get(c);
    if (!r) return;
    this.bekleyen.delete(c);
    // 0x02/0x04: doğrudan komut cevabı (tamam/hata), 0x03/0x05: sistem komutu cevabı (tamam/hata)
    if (tur === 0x03 || tur === 0x05) r({ komut: m[5], durum: m[6], veri: m.slice(7, 2 + uz) });
    else r(tur === 0x02 ? m.slice(5, 2 + uz) : null);
  }

  // Sistem komutu (dosya işlemleri). Cevap: {komut, durum, veri} ya da null
  sistem(govde) {
    if (!this.mod) return Promise.resolve(null);
    const c = this.say = (this.say + 1) & 0xFFFF;
    const g = [c & 255, c >> 8, 0x01, ...govde];
    const bayt = new Uint8Array([g.length & 255, g.length >> 8, ...g]);
    const bekle = new Promise(res => {
      this.bekleyen.set(c, res);
      setTimeout(() => { if (this.bekleyen.has(c)) { this.bekleyen.delete(c); res(null); } }, 4000);
    });
    this.kuyruk = this.kuyruk.then(() => this._yaz(bayt)).catch(e => console.warn('Yazma hatası', e));
    return bekle;
  }
  // Dosyayı tuğlaya yükle. ilerleme(0..1) isteğe bağlı
  async dosyaGonder(yol, veri, ilerleme) {
    const ad = [...new TextEncoder().encode(yol), 0];
    const klasor = yol.slice(0, yol.lastIndexOf('/'));
    await this.sistem([0x9B, ...new TextEncoder().encode(klasor), 0]);   // klasör oluştur (varsa hata verir, sorun değil)
    const n = veri.length;
    const b = await this.sistem([0x92, n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255, ...ad]);
    if (!b) throw new Error('Robot cevap vermedi (yükleme başlatılamadı).');
    if (b.durum !== 0) throw new Error('Yükleme başlatılamadı, hata kodu ' + b.durum);
    const tutamac = b.veri[0];
    const PARCA = 900;
    for (let i = 0; i < n; i += PARCA) {
      const r = await this.sistem([0x93, tutamac, ...veri.slice(i, i + PARCA)]);
      if (!r) throw new Error('Robot cevap vermedi (yükleme yarıda kaldı).');
      if (r.durum !== 0 && r.durum !== 8) throw new Error('Yükleme hatası, kod ' + r.durum);
      if (ilerleme) ilerleme(Math.min(1, (i + PARCA) / n));
    }
  }
  // Tuğladaki programı başlat / durdur
  async programBaslat(yol) {
    const ad = [...new TextEncoder().encode(yol), 0];
    return this.gonder([0xC0, 0x08, ...LC0(1), 0x84, ...ad, ...GV0(0), ...GV0(4), 0x03, ...LC0(1), ...GV0(0), ...GV0(4), ...LC0(0)], 8, true);
  }
  programDurdur() { return this.gonder([0x02, ...LC0(1), 0xA3, ...LC0(0), ...LC0(15), ...LC0(1)]); }

  async usb() {
    const ds = await navigator.hid.requestDevice({ filters: [{ vendorId: 0x0694, productId: 0x0005 }] });
    if (!ds.length) return null;
    const d = ds[0];
    if (!d.opened) await d.open();
    d.addEventListener('inputreport', e => this._gelen(new Uint8Array(e.data.buffer, e.data.byteOffset, e.data.byteLength)));
    this.cihaz = d; this.mod = 'usb'; this._bildir();
    return this._dene();
  }
  async bt() {
    // Android'de Chrome'a seri port profilini (SPP) açıkça soruyoruz; bilgisayarda COM portları da listelensin
    const SPP = '00001101-0000-1000-8000-00805f9b34fb';
    const android = /Android/i.test(navigator.userAgent);
    const p = await navigator.serial.requestPort(android
      ? { filters: [{ bluetoothServiceClassId: SPP }], allowedBluetoothServiceClassIds: [SPP] }
      : {});
    await p.open({ baudRate: 115200 });
    this.port = p; this.yazici = p.writable.getWriter(); this.mod = 'bt'; this.tampon = new Uint8Array(0);
    this._oku(); this._bildir();
    return this._dene();
  }
  async _dene() { const t = await this.tipOku(0); this.nota(880, 150); return t !== null; }
  async _oku() {
    const rd = this.okuyucu = this.port.readable.getReader();
    try {
      while (true) {
        const { value, done } = await rd.read();
        if (done) break;
        const t = new Uint8Array(this.tampon.length + value.length);
        t.set(this.tampon); t.set(value, this.tampon.length); this.tampon = t;
        while (this.tampon.length >= 2) {
          const uz = this.tampon[0] | (this.tampon[1] << 8);
          if (this.tampon.length < uz + 2) break;
          this._gelen(this.tampon.slice(0, uz + 2));
          this.tampon = this.tampon.slice(uz + 2);
        }
      }
    } catch (e) { console.warn(e); }
    if (this.mod === 'bt') this._koptu();
  }
  async kes() {
    this.sur(0, 0);
    const mod = this.mod; this.mod = null;
    try {
      if (mod === 'usb' && this.cihaz) await this.cihaz.close();
      if (mod === 'bt') {
        try { await this.okuyucu.cancel(); } catch (e) {}
        try { this.yazici.releaseLock(); } catch (e) {}
        try { await this.port.close(); } catch (e) {}
      }
    } catch (e) { console.warn(e); }
    this._bildir();
  }
  _koptu() { this.mod = null; this._bildir(); }

  // Sol ve sağ tekerlek hızları (-100..100)
  sur(l, r) {
    if (!this.mod) return;
    const L = MASKE[ayar.sol], R = MASKE[ayar.sag], y = ayar.ters ? -1 : 1;
    if (l === 0 && r === 0) { this.gonder([0xA3, ...LC0(0), ...LC0(L | R), ...LC0(1)]); return; }
    this.gonder([0xA5, ...LC0(0), ...LC0(L), ...LC1(sinir(l * y)),
                 0xA5, ...LC0(0), ...LC0(R), ...LC1(sinir(r * y)),
                 0xA6, ...LC0(0), ...LC0(L | R)]);
  }
  robotSes(f, ms) { if (this.mod) this.gonder([0x94, ...LC0(1), ...LC1(80), ...LC2(f), ...LC2(ms)]); }
  nota(f, ms) { pcSes(f, ms); this.robotSes(f, ms); }

  async tipOku(p) {
    const t = await this.gonder([0x99, ...LC0(5), ...LC0(0), ...LC0(p), ...GV0(0), ...GV0(1)], 2, true);
    return t ? t[0] : null;
  }
  async degerOku(p, tip) {
    const v = await this.gonder([0x99, ...LC0(0x1D), ...LC0(0), ...LC0(p), ...LC0(0), ...LC0(MOD[tip] ?? 0), ...LC0(1), ...GV0(0)], 4, true);
    if (!v || v.length < 4) return null;
    return new DataView(v.buffer, v.byteOffset, 4).getFloat32(0, true);
  }
  // İstenen türde sensörü/motoru bulur: {port, tip} ya da null
  async bul(tipler) {
    const portlar = tipler.some(t => t === 7 || t === 8) ? [17, 18, 16, 19] : [0, 1, 2, 3];
    for (const p of portlar) {
      const t = await this.tipOku(p);
      if (tipler.includes(t)) return { port: p, tip: t };
    }
    return null;
  }
}
export const ev3 = new EV3();
