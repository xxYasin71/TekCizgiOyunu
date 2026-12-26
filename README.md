# ZenPath — Tek Çizgi Bulmaca Oyunu

Android WebView tabanlı, Türkçe arayüzlü tek çizgi mantık oyunu.

## v8 içerik güncellemesi
- 5.000 deterministik, birbirinden farklı seviye rotası; 10–70 aktif karo (v8.2 üreteci).
- Rotalar yalnızca yatay/dikey komşu hücrelere ilerler, hücre tekrarı içermez ve tahtada boş alanlar bırakır.
- Anahtar/kilit, portal, bonus karo ve karanlık görüş mekanikleri.
- Günlük bulmaca, jeton ve ipucu ödülleri.
- Yeni Gelişim Merkezi: seviye istatistikleri, başarımlar ve jeton ödülleri.
- Kozmetik dükkânı: Altın İz, Buz Kristali, Orkide ve Zümrüt çizgi stilleri.
- Günlük seri ve günlük ödül takibi.
- Ana menü / seviye seçimi / ayarlar / modal katmanlama düzeltmeleri.
- Ses, titreşim, efekt ve 60 FPS / maksimum yenileme hızı seçenekleri.
- ZenPath adı ve yeni Android launcher simgesi.

## Seviye doğrulama
Proje kökünde `node tools/verify-levels.js` çalıştır. Araç 5.000 seviye tohumunu yeniden üretir; rota benzersizliğini, aktif karo sayısını, hücre tekrarını ve komşuluk kurallarını denetler.

## Android APK
GitHub Actions içindeki **Build Android APK** iş akışını çalıştır. Başarılı derlemeden sonra `ZenPath-APK` artifact'ini indir. Bu kaynak paketinin Android Gradle derlemesi bu ortamda çalıştırılmadı.
