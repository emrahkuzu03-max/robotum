# Robotum – EV3 Robot Okulu

LEGO® MINDSTORMS® EV3 için **Türkçe**, ders ders ilerleyen bir robot okulu. Tarayıcıda çalışır, kurulum gerekmez.

## Nasıl açılır?

- **Android tablet:** Chrome ile sitenin adresini açın. Menüden “Ana ekrana ekle” derseniz uygulama gibi açılır.
- **Bilgisayar:** Chrome veya Edge ile açın.
- iPad / iPhone tarayıcıları robota bağlanamaz. Dersler ve deneme modu yine de çalışır.

## Tek dosya sürümü

`indir/robotum.html` sitenin tamamını tek dosyada içerir. İnternet olmadan da açılır: dosyayı bilgisayara indirip Chrome veya Edge ile açmanız yeterli. Ders içeriklerini değiştirdikten sonra bu dosyayı yeniden üretmek için:

```
python3 araclar/tek-dosya.py
```

## Robota bağlanma

**Bluetooth (tablet ve bilgisayar)**

1. EV3: Ayarlar → Bluetooth açık, Visibility açık.
2. Tablet: Ayarlar → Bluetooth → EV3’ü eşleştir (şifre 1234).
3. Sitede “Bluetooth ile bağlan” → EV3’ü seç.

**USB (sadece bilgisayar)**

EV3’ün üstündeki PC yuvasından bilgisayara takın, “USB ile bağlan”a basın.

## Dersler (katmanlar)

| Katman | Dersler |
|---|---|
| 1. Robotu tanıyalım | Tuğla, dokunma, renk, mesafe, jiroskop, motorun ölçüsü |
| 2. Robotu hareket ettirelim | Kumanda, ilk program |
| 3. Düşünen robot | Yakında: engel görünce dur, renge göre davran, çizgi izleme |

Her derste: kısa anlatım, canlı ölçüm (robot yoksa deneme modu), bir görev ve bir soru var. Görev + soru bitince sonraki ders açılır. Ayarlar sayfasından ebeveyn tüm dersleri açabilir.

## Dosyalar

```
index.html        Sayfa iskeleti
css/stil.css      Görünüm
js/uygulama.js    Ders haritası, ders sayfaları, ayarlar
js/dersler.js     Ders içerikleri (yeni ders buraya eklenir)
js/olcer.js       Canlı ölçüm göstergeleri ve deneme modu
js/ev3.js         EV3 bağlantısı (USB + Bluetooth) ve komutlar
js/sim.js         Ekrandaki robot
js/kumanda.js     Kumanda
js/program.js     Blok programlama
araclar/tek-dosya.py   Tek dosya sürümünü üretir
indir/robotum.html     Tek dosya sürümü (otomatik üretilir)
```

LEGO® ve MINDSTORMS® LEGO Group’un markalarıdır. Bu proje resmi bir LEGO ürünü değildir.
