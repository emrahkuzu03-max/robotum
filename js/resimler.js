// Çizimler: bağlantı şeması ve deneme malzemeleri (hepsi elle çizilmiş SVG)

const C = { ink: '#1b1b1b', kir: '#e3000b', mav: '#0055bf', yes: '#13a05a', sar: '#ffcf00', gri: '#cfe3c8' };

// Sensör ve motor simgeleri: (x, y) sol üst köşe, 100x64 kutuya sığar
const PARCA = {
  dokunma: (x, y) => `<g transform="translate(${x},${y})"><rect x="6" y="10" width="64" height="44" rx="8" fill="#fff" stroke="${C.ink}" stroke-width="4"/><rect x="70" y="18" width="22" height="28" rx="5" fill="${C.kir}" stroke="${C.ink}" stroke-width="3"/><path d="M81 24v16M73 32h16" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`,
  jiro: (x, y) => `<g transform="translate(${x},${y})"><rect x="22" y="6" width="56" height="52" rx="8" fill="#fff" stroke="${C.ink}" stroke-width="4"/><circle cx="50" cy="32" r="12" fill="${C.kir}" stroke="${C.ink}" stroke-width="3"/><path d="M8 32a42 42 0 0 1 20-30" fill="none" stroke="${C.yes}" stroke-width="4" stroke-linecap="round"/><path d="M92 32a42 42 0 0 1-20 30" fill="none" stroke="${C.yes}" stroke-width="4" stroke-linecap="round"/></g>`,
  renk: (x, y) => `<g transform="translate(${x},${y})"><rect x="22" y="6" width="56" height="52" rx="8" fill="#fff" stroke="${C.ink}" stroke-width="4"/><circle cx="50" cy="32" r="16" fill="${C.ink}"/><circle cx="50" cy="32" r="8" fill="#7ad0ff"/></g>`,
  mesafe: (x, y) => `<g transform="translate(${x},${y})"><rect x="8" y="10" width="84" height="44" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="4"/><circle cx="34" cy="32" r="14" fill="${C.ink}"/><circle cx="66" cy="32" r="14" fill="${C.ink}"/><circle cx="34" cy="32" r="6" fill="${C.kir}"/><circle cx="66" cy="32" r="6" fill="${C.kir}"/></g>`,
  buyukMotor: (x, y) => `<g transform="translate(${x},${y})"><path d="M6 10h62l26 20v24H6z" fill="#fff" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/><circle cx="76" cy="42" r="14" fill="${C.kir}" stroke="${C.ink}" stroke-width="3"/><path d="M76 34v16M68 42h16" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/></g>`,
  ortaMotor: (x, y) => `<g transform="translate(${x},${y})"><rect x="22" y="10" width="56" height="44" rx="8" fill="#fff" stroke="${C.ink}" stroke-width="4"/><circle cx="50" cy="32" r="12" fill="${C.kir}" stroke="${C.ink}" stroke-width="3"/><path d="M50 25v14M43 32h14" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/></g>`
};

// Varsayılan bağlantı düzeni (LEGO eğitim setindeki gibi)
export const BAGLANTI = [
  { k: 'dokunma', port: '1', ad: 'Dokunma sensörü', ust: true, px: 40 },
  { k: 'jiro', port: '2', ad: 'Jiroskop', ust: true, px: 190 },
  { k: 'renk', port: '3', ad: 'Renk sensörü', ust: true, px: 350 },
  { k: 'mesafe', port: '4', ad: 'Mesafe sensörü', ust: true, px: 500 },
  { k: 'ortaMotor', port: 'A', ad: 'Orta motor (kol, kepçe)', ust: false, px: 40 },
  { k: 'buyukMotor', port: 'B', ad: 'Sol tekerlek', ust: false, px: 190 },
  { k: 'buyukMotor', port: 'C', ad: 'Sağ tekerlek', ust: false, px: 350 },
  { k: null, port: 'D', ad: 'Boş', ust: false, px: 500 }
];

// Tüm bağlantı şeması. vurgu: port harfi/numarası listesi (diğerleri soluk)
export function semaSVG(vurgu) {
  const W = 640, H = 490;
  const tx = 230, ty = 150, tw = 180, th = 170;           // tuğla
  const portX = i => tx + 30 + i * 40;
  const soluk = p => vurgu && !vurgu.includes(p) ? ' opacity=".22"' : '';
  const parcalar = BAGLANTI.map((b, i) => {
    const j = i % 4, px = portX(j);
    const py = b.ust ? ty : ty + th;
    const ix = b.px, iy = b.ust ? 18 : H - 92;
    const kx = ix + 50, ky = b.ust ? iy + 64 : iy;
    const kablo = b.k ? `<path d="M${kx} ${ky} C ${kx} ${b.ust ? ky + 50 : ky - 50}, ${px} ${b.ust ? py - 50 : py + 50}, ${px} ${py}" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>` : '';
    const etiketY = b.ust ? iy - 4 : iy + 88;
    return `<g${soluk(b.port)}>${kablo}${b.k ? PARCA[b.k](ix, iy) : `<rect x="${ix + 20}" y="${iy + 12}" width="60" height="40" rx="8" fill="none" stroke="#999" stroke-width="3" stroke-dasharray="6 5"/>`}
      <text x="${ix + 50}" y="${etiketY}" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">${b.ad}</text></g>`;
  }).join('');
  const portlar = BAGLANTI.map((b, i) => {
    const j = i % 4, px = portX(j), py = b.ust ? ty - 2 : ty + th - 16;
    return `<g${soluk(b.port)}><rect x="${px - 13}" y="${py}" width="26" height="18" rx="3" fill="${b.ust ? C.mav : C.kir}" stroke="${C.ink}" stroke-width="2"/>
      <text x="${px}" y="${b.ust ? py + 36 : py - 6}" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">${b.port}</text></g>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="EV3 bağlantı şeması" font-family="Baloo 2, system-ui, sans-serif">
    ${parcalar}
    <rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="16" fill="#fff" stroke="${C.ink}" stroke-width="5"/>
    <rect x="${tx + 40}" y="${ty + 42}" width="${tw - 80}" height="40" rx="5" fill="${C.gri}" stroke="${C.ink}" stroke-width="3"/>
    <circle cx="${tx + tw / 2}" cy="${ty + 104}" r="12" fill="${C.kir}" stroke="${C.ink}" stroke-width="3"/>
    <text x="${tx + tw / 2}" y="${ty + 68}" text-anchor="middle" font-size="16" font-weight="800" fill="${C.ink}">EV3</text>
    ${portlar}
  </svg>`;
}

// Deneme malzemeleri: 80x80 küçük çizimler
const ESYA = {
  el: ['Elin', `<path d="M24 70V36q0-6 6-6t6 6v-18q0-6 6-6t6 6v14q0-6 6-6t6 6v24q0 16-14 18H34q-10 0-10-4z" fill="#f6c9a0" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`],
  parmak: ['Parmağın', `<path d="M30 74V20q0-8 8-8t8 8v54" fill="#f6c9a0" stroke="${C.ink}" stroke-width="3"/><rect x="31" y="14" width="14" height="10" rx="4" fill="#fff" stroke="${C.ink}" stroke-width="2"/>`],
  kitap: ['Kitap', `<rect x="14" y="20" width="52" height="40" rx="3" fill="${C.mav}" stroke="${C.ink}" stroke-width="3"/><rect x="14" y="56" width="52" height="8" fill="#fff" stroke="${C.ink}" stroke-width="3"/><path d="M24 30h24" stroke="#fff" stroke-width="3"/>`],
  kagitlar: ['Renkli kağıtlar', `<rect x="10" y="30" width="34" height="40" fill="${C.kir}" stroke="${C.ink}" stroke-width="3" transform="rotate(-10 27 50)"/><rect x="24" y="22" width="34" height="40" fill="${C.yes}" stroke="${C.ink}" stroke-width="3"/><rect x="38" y="14" width="34" height="40" fill="${C.sar}" stroke="${C.ink}" stroke-width="3" transform="rotate(8 55 34)"/>`],
  oyuncak: ['Renkli oyuncaklar', `<rect x="10" y="40" width="26" height="26" rx="3" fill="${C.kir}" stroke="${C.ink}" stroke-width="3"/><circle cx="56" cy="52" r="14" fill="${C.mav}" stroke="${C.ink}" stroke-width="3"/><path d="M26 38l12-22 12 22z" fill="${C.yes}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`],
  kutu: ['Kutu ya da duvar', `<path d="M14 30l26-12 26 12v32l-26 12-26-12z" fill="#d9a066" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M14 30l26 12 26-12M40 42v32" fill="none" stroke="${C.ink}" stroke-width="3"/>`],
  cetvel: ['Cetvel', `<rect x="6" y="30" width="68" height="20" rx="3" fill="${C.sar}" stroke="${C.ink}" stroke-width="3"/>${[14, 22, 30, 38, 46, 54, 62].map((x, i) => `<path d="M${x} 30v${i % 2 ? 6 : 10}" stroke="${C.ink}" stroke-width="2"/>`).join('')}`],
  masa: ['Düz bir masa', `<rect x="8" y="30" width="64" height="10" rx="2" fill="#b5651d" stroke="${C.ink}" stroke-width="3"/><path d="M16 40v30M64 40v30" stroke="${C.ink}" stroke-width="5"/>`],
  tekerlek: ['Tekerlek', `<circle cx="40" cy="40" r="28" fill="${C.ink}"/><circle cx="40" cy="40" r="14" fill="#ddd" stroke="#fff" stroke-width="3"/><path d="M40 30v20M30 40h20" stroke="${C.ink}" stroke-width="4"/>`],
  bant: ['Siyah elektrik bandı', `<circle cx="40" cy="40" r="26" fill="${C.ink}"/><circle cx="40" cy="40" r="12" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M60 56l14 10" stroke="${C.ink}" stroke-width="8"/>`],
  zemin: ['Beyaz zemin (karton)', `<rect x="8" y="20" width="64" height="44" fill="#fff" stroke="${C.ink}" stroke-width="3"/><ellipse cx="40" cy="42" rx="22" ry="12" fill="none" stroke="${C.ink}" stroke-width="5"/>`],
  pil: ['6 kalem pil', `${[12, 24, 36, 48, 60].map(x => `<rect x="${x}" y="22" width="9" height="40" rx="2" fill="${C.sar}" stroke="${C.ink}" stroke-width="2"/>`).join('')}`],
  kablo: ['Bağlantı kablosu', `<path d="M10 60c20 0 10-40 30-40s10 40 30 40" fill="none" stroke="${C.ink}" stroke-width="5"/><rect x="4" y="54" width="12" height="14" rx="2" fill="#fff" stroke="${C.ink}" stroke-width="2"/><rect x="64" y="54" width="12" height="14" rx="2" fill="#fff" stroke="${C.ink}" stroke-width="2"/>`]
};

export function esyalarHTML(liste) {
  return liste.filter(k => ESYA[k]).map(k => `<figure class="esya"><svg viewBox="0 0 80 80" aria-hidden="true">${ESYA[k][1]}</svg><figcaption>${ESYA[k][0]}</figcaption></figure>`).join('');
}
