# Seviye doğrulaması

`node tools/verify-levels.js` komutu uygulamaya gömülü 5.000 seviyenin tamamını denetler.

Denetim her seviyede şunları kontrol eder:
- Tahta boyutuyla tam olarak aynı sayıda karo bulunması.
- Hiçbir karonun tekrar ziyaret edilmemesi.
- Her adımın yatay veya dikey komşu karoya ilerlemesi.
- Her karonun çözüm yolunda tam bir kez bulunması.
- 5.000 seviyenin rota imzalarının birbirinden farklı olması.
- Standart seviyelerde en fazla 70 karo; nadir özel seviyelerde 64 karo.

Seviye çözüm yolları önceden üretildi ve doğrulandı. Oyun her seviyede bu çözüm yolundaki karoları tahta olarak gösterir; böylece oluşturulan seviyenin kendi çözüm yolu garanti edilir.
