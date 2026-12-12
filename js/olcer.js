// Canlı ölçüm göstergeleri ve deneme (robotsuz) kontrolleri
export const RENKLER = [
  ['Renk yok', 'transparent'], ['Siyah', '#111'], ['Mavi', '#0055bf'], ['Yeşil', '#13a05a'],
  ['Sarı', '#ffcf00'], ['Kırmızı', '#e3000b'], ['Beyaz', '#fff'], ['Kahverengi', '#7a4a1f']
];

const GOSTERGE = {
  dokunma: {
    html: `<div class="g-dok"><div class="g-daire"></div><div><strong class="g-buyuk"></strong><p>Robotun gördüğü sayı: <b class="g-sayi"></b></p></div></div>`,
    guncelle(el, v) {
      const b = v >= 0.5;
      el.querySelector('.g-daire').classList.toggle('acik', b);
      el.querySelector('.g-buyuk').textContent = b ? 'Basılı' : 'Basılı değil';
      el.querySelector('.g-sayi').textContent = b ? '1' : '0';
    }
  },
  renk: {
    html: `<div class="g-renk"><div class="g-kare"></div><div><strong class="g-buyuk"></strong><p>Robotun gördüğü sayı: <b class="g-sayi"></b></p></div></div>
      <div class="g-tablo">${RENKLER.map((r, i) => `<span data-r="${i}"><i style="background:${r[1]}"></i>${i} ${r[0]}</span>`).join('')}</div>`,
    guncelle(el, v) {
      const c = Math.max(0, Math.min(7, Math.round(v)));
      el.querySelector('.g-kare').style.background = c ? RENKLER[c][1] : 'repeating-linear-gradient(45deg,#eee 0 10px,#fff 10px 20px)';
      el.querySelector('.g-buyuk').textContent = RENKLER[c][0];
      el.querySelector('.g-sayi').textContent = c;
      el.querySelectorAll('[data-r]').forEach(s => s.classList.toggle('secili', +s.dataset.r === c));
    }
  },
  mesafe: {
    html: `<div class="g-mesafe"><strong class="g-buyuk"></strong>
      <div class="g-cetvel"><div class="g-dolu"></div>${[0, 20, 40, 60, 80, 100].map(x => `<span style="left:${x}%">${x}</span>`).join('')}</div>
      <p class="g-not"></p></div>`,
    guncelle(el, v) {
      const yok = v >= 250;
      el.querySelector('.g-buyuk').textContent = yok ? '255 cm' : Math.round(v) + ' cm';
      el.querySelector('.g-dolu').style.width = (yok ? 100 : Math.min(100, v)) + '%';
      el.querySelector('.g-not').textContent = yok ? 'Hiçbir şey görmüyor' : v < 10 ? 'Çok yakın!' : v > 100 ? '1 metreden uzak' : '';
    }
  },
  jiro: {
    html: `<div class="g-yuvarlak"><svg viewBox="-60 -60 120 120"><circle r="52" fill="#fff" stroke="#1b1b1b" stroke-width="4"/>
      ${[0, 90, 180, 270].map(a => `<line x1="0" y1="-52" x2="0" y2="-42" stroke="#1b1b1b" stroke-width="4" transform="rotate(${a})"/>`).join('')}
      <g class="g-ibre"><path d="M0 -44 L7 4 L-7 4Z" fill="#e3000b"/><circle r="7" fill="#1b1b1b"/></g></svg>
      <div><strong class="g-buyuk"></strong><p class="g-not"></p></div></div>`,
    guncelle(el, v) {
      el.querySelector('.g-ibre').setAttribute('transform', `rotate(${v})`);
      el.querySelector('.g-buyuk').textContent = Math.round(v) + '°';
      const a = Math.abs(v);
      el.querySelector('.g-not').textContent = a >= 355 ? 'Tam tur!' : a >= 175 && a <= 185 ? 'Yarım tur' : a >= 85 && a <= 95 ? 'Çeyrek tur (köşe)' : '';
    }
  },
  motor: {
    html: `<div class="g-yuvarlak"><svg viewBox="-60 -60 120 120"><g class="g-teker"><circle r="52" fill="#1b1b1b"/><circle r="30" fill="#e3000b" stroke="#fff" stroke-width="3"/>
      <path d="M0 -22V22M-22 0H22" stroke="#1b1b1b" stroke-width="8" stroke-linecap="round"/><circle cy="-42" r="5" fill="#ffcf00"/></g></svg>
      <div><strong class="g-buyuk"></strong><p class="g-not"></p></div></div>`,
    guncelle(el, v) {
      el.querySelector('.g-teker').setAttribute('transform', `rotate(${v})`);
      el.querySelector('.g-buyuk').textContent = Math.round(v) + '°';
      el.querySelector('.g-not').textContent = (Math.abs(v) / 360).toFixed(1).replace('.', ',') + ' tur';
    }
  }
};

export function olcerKur(el, tur) {
  const g = GOSTERGE[tur];
  el.innerHTML = g.html;
  return { guncelle: v => g.guncelle(el, v) };
}

// Robot yokken değeri elle değiştirmek için kontroller
export const BASLANGIC = { dokunma: 0, renk: 0, mesafe: 50, jiro: 0, motor: 0 };
export function denemeKur(el, tur, ayarla) {
  if (tur === 'dokunma') {
    el.innerHTML = `<button class="d-bas">Basılı tut</button>`;
    const b = el.querySelector('button');
    b.addEventListener('pointerdown', e => { e.preventDefault(); ayarla(1); b.classList.add('basili'); });
    for (const t of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(t, () => { ayarla(0); b.classList.remove('basili'); });
  } else if (tur === 'renk') {
    el.innerHTML = `<div class="d-renkler">${RENKLER.map((r, i) => `<button data-r="${i}" style="--r:${r[1]}" aria-label="${r[0]}"><i></i>${r[0]}</button>`).join('')}</div>`;
    el.onclick = e => { const b = e.target.closest('[data-r]'); if (b) ayarla(+b.dataset.r); };
  } else {
    const a = { mesafe: [3, 120, 1, 50, 'Uzaklık'], jiro: [-360, 360, 5, 0, 'Dönüş'], motor: [-720, 720, 10, 0, 'Tekerlek'] }[tur];
    el.innerHTML = `<label class="d-kaydir">${a[4]} <input type="range" min="${a[0]}" max="${a[1]}" step="${a[2]}" value="${a[3]}"></label>
      ${tur === 'mesafe' ? '<button class="d-hic">Önünde hiçbir şey yok</button>' : ''}`;
    const r = el.querySelector('input');
    r.oninput = () => ayarla(+r.value);
    const h = el.querySelector('.d-hic'); if (h) h.onclick = () => ayarla(255);
    return { sifirla: () => { r.value = a[3]; } };
  }
  return { sifirla() {} };
}
