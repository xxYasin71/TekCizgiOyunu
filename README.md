# ZenPath — Tek Çizgi Bulmaca Oyunu

Android WebView tabanlı, Türkçe arayüzlü tek çizgi mantık oyunu.

## v8 içerik güncellemesi
- 5.000 deterministik seviye; her seviyede tek çözüm rotası hedefi ve alternatif rota araması. Üretilen rota uzunluğu seviyeye göre yaklaşık 11–57 karodur.
- Rotalar yalnızca yatay/dikey komşu hücrelere ilerler, hücre tekrarı içermez ve tahtada boş alanlar bırakır.
- Anahtar/kilit, portal, bonus karo ve karanlık görüş mekanikleri.
- Günlük bulmaca, jeton ve ipucu ödülleri.
- Yeni Gelişim Merkezi: seviye istatistikleri, başarımlar ve jeton ödülleri.
- Kozmetik dükkânı: Altın İz, Buz Kristali, Orkide ve Zümrüt çizgi stilleri; Yumuşak, Kare, Elmas ve Altıgen karo görünümleri.
- 10 tematik dünya; her dünyada 500 seviye ve ilerlemeye bağlı kilit açma.
- Günlük seri ve günlük ödül takibi.
- Ana menü / seviye seçimi / ayarlar / modal katmanlama düzeltmeleri.
- Ses, titreşim, efekt ve 60 FPS / maksimum yenileme hızı seçenekleri.
- ZenPath adı ve yeni Android launcher simgesi.

## Seviye doğrulama
Proje kökünde `node tools/verify-levels.js` çalıştır. Araç 5.000 seviye tohumunu yeniden üretir; rota benzersizliğini, aktif karo sayısını, hücre tekrarını ve komşuluk kurallarını denetler.

## Android APK
GitHub Actions içindeki **Build Android APK** iş akışını çalıştır. Başarılı derlemeden sonra `ZenPath-APK` artifact'ini indir. Bu kaynak paketinin Android Gradle derlemesi bu ortamda çalıştırılmadı.
