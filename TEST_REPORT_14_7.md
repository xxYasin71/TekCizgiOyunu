# v14.7 test raporu

- `node --check` ile index.html içindeki JavaScript bloğunun sözdizimi kontrol edildi: PASS.
- `node tools/verify-levels.js 1 100` ile 1, 101, ... 4901 seviyeleri (50 örnek) tek çözüm kontrolünden geçti.
- Tam `node tools/verify-levels.js` çalıştırması zaman sınırını aştı; 5.000 seviyenin tamamı için PASS iddiası yoktur.
- Android Gradle derlemesi ve gerçek cihaz FPS/açılış animasyonu testi bu ortamda yapılamadı.
- Sandık görseli `app/src/main/assets/royal-reliquary-chest.png` konumunda ve HTML'de iki hizalı katman olarak kullanılıyor.
