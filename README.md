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


## v12.0 changes
- Reworked the visual palette and screen styling toward a brighter Aurora/cosmic identity while preserving the existing Android WebView architecture.
- Replaced the launcher icon artwork across Android density buckets.
- Split the single hint control into three independent on-screen tools: Path (short solution guidance), Rewind (undoes up to three recent path steps), and Scan (temporarily previews the full solution). All use the existing shared hint inventory.
- Bumped Android versionCode to 17 and versionName to 12.0.

## Remaining work / limitations
This is a partial implementation, not the complete redesign originally requested. The chest rarity/reward system, rotating 7-day reward calendar with a guaranteed legendary day-7 chest, expanded market categories and equip-later flow, new obstacle families and unlock tutorials, and comprehensive 5,000-level uniqueness validation have not been completed. Do not treat these features as implemented.

## 13.1 güncellemesi

13.1 ile Piko mesajları kapatılabilir ve daha az yer kaplayan bir alana taşındı; oyun içi uyarılar Piko'ya yönlendirildi. Envanter, sandık koleksiyonu, 1.500 jetonluk Rota Taraması, marketten alınan Neon/Gökkuşağı efektleri ve tema ile değişen karo yüzeyleri eklendi. Ayrıntılar için `UPDATE_13_1.md` ve `TEST_REPORT_13_1.md` dosyalarına bakın.


## 14.2 sandık odası ve duvar
Tam ekran animasyonlu sandık açma deneyimi ve kenar yönü belirginleştirilmiş turuncu duvar çizimi eklendi. Ayrıntılar ve test sınırları için `UPDATE_14_2.md`.

## v14.7 Royal Reliquary sandığı
- Önceki SVG/CSS sandık çizimi yerine projeye yeni, yüksek detaylı 3D Royal Reliquary sandık görseli eklendi.
- Kapak ve gövde aynı görselin hizalı ayrı katmanları olarak işlendi; açılışta kapak bağımsız kalkar.
- Sıradan, Nadir, Epik ve Efsanevi nadirliklerinde ayrı materyal tonlamaları ve ışık renkleri uygulanır.
- Dokunuş, nadirlik yükseltme ve açılış animasyonları mevcut ödül/Envanter mantığı korunarak güncellendi.
