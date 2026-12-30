# ZenPath 14.3 – 3D Sandık Odası

- v14.2 projesi temel alındı; Android/WebView mimarisi ve mevcut oyun sistemleri korundu.
- Eski SVG sandık yerine CSS 3D perspektifli, gövde/yan yüz/kapak/kilit katmanları olan sandık modeli eklendi.
- Sıradan, Nadir, Epik ve Efsanevi sandıklara ayrı materyal renkleri/ışıklandırma verildi.
- Dokunma ve nadirlik yükseltme animasyonları 3D dönüş, sıçrama ve yükselme olarak yenilendi.
- Sandık açılışında kapak yukarı ve geriye açılıyor.
- Ödül, küçük alt yazı yerine tam ekran ışık huzmeli kartta büyük ikon, başlık ve açıklamayla sunuluyor.
- Ödülün mevcut ipucu/jeton/tema/efekt dağıtım mantığı değiştirilmedi.
- Sürüm 14.3 / versionCode 27.

## Kontrol
- ZIP bütünlüğü: geçti.
- Inline JavaScript sözdizimi (`node --check`): geçti.
- `tools/verify-levels.js 1 10`: 30 saniyede tamamlanmadı; seviye doğrulaması sonuçsuz.
- Android cihaz testi ve APK derlemesi: yapılmadı.
