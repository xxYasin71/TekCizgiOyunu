# ZenPath 14.1 – Seviye Tamamlama ve Çıkmaz Geri Sarma Düzeltmesi

## Düzeltmeler
- Seviye tamamlama akışındaki `isNewClear` kapsam hatası giderildi. Değişken artık ödül/sandık kontrolünde kullanıldığı kapsamda tanımlanıyor; bu hata tamamlanma ekranına ulaşılmasını engelleyebiliyordu.
- Sonraki seviye düğmesinin mevcut `isWon` / tamamlanma modalı kontrolü korunarak seviye yükleme akışı sürdürüldü.
- Çıkmazda tahta artık anında yeniden oluşturulmuyor. Mevcut rota görünür kalırken çizgi başlangıca doğru kare kare geri sarılıyor; kısa kırmızı ekran vurgusu, ses ve titreşim korunuyor.
- Geri sarma sürerken yeni dokunma/çizim girdileri engelleniyor; animasyon bittiğinde aynı seviye temiz tahtayla yeniden yükleniyor.
- Android sürümü 14.1 / versionCode 25 olarak güncellendi.

## Testler
- JavaScript sözdizimi: `node --check` başarılı.
- Seviye doğrulama örneklemi: `node tools/verify-levels.js 1 500` başarılı; 1, 501, ... seviyelerinden 10 tanesi tek çözüm kontrolünü geçti.
- ZIP bütünlük kontrolü: paketleme sonrası `unzip -t` ile kontrol edildi.

## Sınırlar
- Android Gradle derlemesi bu ortamda çalıştırılamadı; Gradle kurulu değil ve projede Gradle Wrapper bulunmuyor.
- Gerçek Android cihazında dokunmatik oyun akışı ve seviye geçişi testi yapılmadı. Bu nedenle cihaz testi başarılı diye raporlanmıyor.
