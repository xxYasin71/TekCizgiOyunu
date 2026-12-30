# Seviye doğrulaması

5.000 seviye sabit tek bir kolay zikzak listesi değildir. Her seviye, kendi sabit tohumundan rastgele bir kapsayan ağaç üretir ve ağacın çap rotasını alır. Tahtada yalnızca bu rotanın hücreleri gösterilir; diğer hücreler boşluk olarak kalır.

`node tools/verify-levels.js` şunları kontrol eder:
- 5.000 tohumun rota imzaları birbirinden farklı mı?
- Her rota 18–70 hücre arasında mı?
- Aynı hücre iki kez kullanılıyor mu?
- Her adım yatay/dikey komşu hücreye mi gidiyor?
- Rotalar yeterli dönüş çeşitliliğine sahip mi?

Not: Bu, her bulmacanın en az bir geçerli çözümü olduğunu doğrular. Oyunun ek mekanikleri (anahtar, kilit, portal gibi) ayrıca oynanış testine tabidir.
