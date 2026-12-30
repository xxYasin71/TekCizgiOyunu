# ZenPath 14.2 — Sandık Odası ve Duvar Görünürlüğü

- Sandık koleksiyonu küçük modal olmaktan çıkarıldı; tam ekran, ortalanmış özel ödül odası olarak yeniden tasarlandı.
- Sandık gövdesi emoji yerine özgün SVG çizim kullanıyor. Sıradan gümüş/buz beyazı, Nadir turuncu, Epik mor, Efsanevi sedef/holografik renk malzemeleri ayrı.
- Sandığın altında dokunuş haklarını gösteren soru işaretli yuvarlaklar var. Her dokunuş bir hakkı tüketiyor ve sandık zıplama/dönme animasyonu oynatıyor. Normal sandıkta 4 hak + sonraki dokunuşta açılış; Efsanevi sandıkta 1 hak + ikinci dokunuşta açılış.
- Nadirlik yükselmesinde arka plan, sandık malzemesi, yıldızlar, parlama ve yükselme animasyonu değişiyor. Açılışta kapak kalkıyor, ekran efekti ve ses çalıyor.
- Duvar çizimi yönü düzeltildi: yan yana karolar arasındaki engel dikey, üst-alt karolar arasındaki engel yatay çiziliyor. Turuncu gövde, koyu kalın kontur, parlak kenar ve uç perçinleriyle hangi bağlantının kapalı olduğu belirginleştirildi.

## Kontroller
- `node --check` ile gömülü JavaScript sözdizimi kontrol edildi.
- `node tools/verify-levels.js 1 500`: 10 örnek seviyede benzersiz çözüm kontrolü geçti.
- HTML kimliklerinin tekilliği ve sandık ekranı öğe bağlantıları statik olarak kontrol edildi.
- Android cihazda görsel/animasyon testi ve APK derlemesi bu ortamda yapılmadı. Sandık ödül olasılıklarının uzun süreli istatistik simülasyonu da henüz yapılmadı.
