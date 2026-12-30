# ZenPath 12.3 — değişiklik notları

## Bu pakette gerçekten değiştirilenler
- Kalan adım sayacı her ilerleme/g eri sarma güncellemesinde sayıyı güncelliyor; sayı değiştiğinde kısa görsel vuruş animasyonu veriyor. Kalan değer, henüz geçilmemiş rota karolarını ifade eder.
- Buz karosunun kristal çizgilerinde aktif temanın çizgi rengi kullanılıyor.
- Duvar engelleri düz neon çizgi yerine aktif temanın renklerinden türetilen, yuvarlatılmış ve iç çizgili karo bariyerleri olarak çiziliyor. Çarpışma/rota mantığı değiştirilmedi.
- Mağaza kartları, butonlar ve pencereler için mevcut tasarıma uyumlu yüzey/derinlik iyileştirmeleri yapıldı.
- Android versionName 12.3, versionCode 20 olarak artırıldı.

## Bilinen eksikler (tamamlandı diye sunulmuyor)
- Bu güncellemede yeni engel türü/oynanış mekaniği eklenmedi.
- Her tema için tamamen ayrı çizilmiş engel sprite/texture setleri üretilmedi; mevcut canvas çizimleri temanın renklerinden materyal türetiyor.
- Tüm ekranlar baştan tasarlanmış değildir.
- 5.000 seviyenin tamamında tek çözüm doğrulaması ve gerçek cihaz testleri yapılmadı.
