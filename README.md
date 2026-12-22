# Threadline v6 — Ultra Smooth Edition

## v5 Optimizasyonları
- **Zero-GC Render Loop:** Her karede yeni `Set`, `Array`, `String` veya `Gradient` oluşturulmaz; önceden ayrılmış buffer ve typed/flat yapılar kullanılır.
- **Dirty-Flag & Offscreen Static Board:** Sabit arka plan ızgarası ve değişmeyen kareler önbelleğe alınır; sadece aktif yol, animasyonlu kareler ve parçacıklar çizilir.
- **DPR Tavanı ve Akıllı Glow:** `shadowBlur` her karede tüm çizgiye değil yalnızca aktif uç noktaya uygulanır (GPU darboğazı önlenir).
- **Circular Particle Pool:** Parçacıklar sabit havuzdan (ring buffer) yönetilir, GC duraklaması (jank) sıfırlanır.
- **Android 12+ Frame Rate Category:** `FRAME_RATE_CATEGORY_HIGH` + `Display.Mode` ile 120 Hz kararlılığı artırıldı.
- **Otomatik/Manuel Performans Modu:** Çok büyük ızgaralarda (100+ kare) gereksiz gölge ve blur maliyetleri otomatik kısılır.