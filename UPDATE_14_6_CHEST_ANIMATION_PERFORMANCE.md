# ZenPath v14.6 — Sandık açılışı ve performans düzeltmesi

- Sandık kapağı bağımsız SVG katmanına alındı; açılışta menteşe hareketiyle yukarı kalkar.
- Açılış animasyonunun ödül ekranı tarafından erken kesilmesi düzeltildi; ödül animasyonu kapak hareketinden sonra başlar.
- Sandık odası önce görünür hâle gelir, içerik bir sonraki animasyon karesinde çizilir.
- Açılış patlaması 64 yerine 28 parçacık üretir.
- Ağır SVG Gaussian blur ve birden çok drop-shadow filtreleri kaldırılarak WebView çizim yükü azaltıldı.

## Kontrol
- Ana JavaScript bloğu `node --check` ile sözdizimi kontrolünden geçti.
- `tools/verify-levels.js 1 8` bu çalışma ortamında 60 saniyede tamamlanmadı; seviye doğrulaması başarılı olarak raporlanamaz.
- Android cihazda FPS / gerçek açılış testi yapılmadı.
