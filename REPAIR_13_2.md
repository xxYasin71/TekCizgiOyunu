# ZenPath 13.2 — arayüz ve seviye geçişi onarımı

## Değişiklikler
- 13.0 ile eklenen geniş kapsamlı global görsel yenileme kaldırıldı. Önceki 12.3 arayüzünün menü, buton, oyun tahtası ve modal tasarım kuralları korundu.
- Piko ve yeni Envanter/Sandık bileşenleri yerel stillerle bırakıldı; tahtaya ve mevcut tema sistemine zorla tek renk paleti uygulanmıyor.
- Seviye başarı ekranı açılırken Piko katmanı gizleniyor; başarı penceresinin butonlarının üzerine binmesi engellendi.
- Sonraki Seviye işlemi açık biçimde güvenceye alındı: kazanma durumu kontrolü, seviye sınırı, yeni seviye numarasının kaydedilmesi, eski kayıtlı yolun temizlenmesi ve yeni tahtanın yüklenmesi.
- Android versionName 13.2 / versionCode 23.

## Doğrulama
- Inline JavaScript: `node --check` başarılı.
- Seviye doğrulayıcı: `node tools/verify-levels.js 1 500` başarılı; 10 örnek seviyede tek çözüm kontrolü geçti.
- Android APK derlemesi ve cihaz üzerinde dokunmatik/UI testi bu ortamda yapılmadı. Bu nedenle APK veya tam cihaz testi başarılı denmiyor.
