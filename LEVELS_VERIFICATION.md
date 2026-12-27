# Seviye doğrulaması

5.000 seviye sabit tek bir kolay zikzak listesi değildir. Her seviye, kendi sabit tohumundan rastgele bir kapsayan ağaç üretir ve ağacın çap rotasını alır. Tahtada yalnızca bu rotanın hücreleri gösterilir; diğer hücreler boşluk olarak kalır.

`node tools/verify-levels.js` şunları kontrol eder:
- 5.000 tohumun rota imzaları birbirinden farklı mı?
- Her rota, seviye bandına göre beklenen uzunluk aralığında mı (yaklaşık 11–57 hücre)?
- Aynı hücre iki kez kullanılıyor mu?
- Her adım yatay/dikey komşu hücreye mi gidiyor?
- Rotalar yeterli dönüş çeşitliliğine sahip mi?

Araç, bulunan alternatif bir çözümde veya arama sınırına ulaşıldığında testi başarısız sayar; böylece yalnızca çözülebilirlik değil, tek çözüm iddiası da kontrol edilir. Portal ve kilit etkileşimleri ayrıca gerçek cihazda oynanış testine tabidir.
