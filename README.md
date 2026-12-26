# Tek Çizgi Oyunu

Android WebView tabanlı tek çizgi bulmaca oyunu.

## Bu sürümde
- 5.000 adet önceden üretilmiş ve doğrulanmış, birbirinden farklı seviye rotası.
- Her rotada bütün karoları bir kez ziyaret eden, yalnızca yatay/dikey komşu geçişler kullanan garanti çözüm yolu.
- Zorluk ilerleyişi: başlangıç seviyeleri 16-30 karo, sonraki seviyeler 48-63 karo; standart üst sınır 70 karo.
- Ana menü, seviye ilerlemesi, jeton ve ipucu ödülleri.
- Zor seviyelerde ve bonus karolar toplandığında ipucu ödülü.
- Ses, titreşim ve görsel efekt anahtarları.
- Düşük güç (60 FPS) ve yüksek güç (cihazın desteklediği en yüksek yenileme modu) seçenekleri.
- Var olan anahtar/kilit, bonus karo, karanlık alan ve günlük seviye mekanikleri korunur.

## Seviye doğrulama
Node.js yüklüyken proje kökünde `node tools/verify-levels.js` çalıştır. Komut 5.000 seviyenin rota benzersizliğini, karo sayısını ve komşuluk/çözüm kurallarını kontrol eder.

## Android APK
GitHub Actions içindeki **Build Android APK** iş akışını çalıştır. Başarılı derleme sonunda `TekCizgiOyunu-APK` artifact'inden APK indirilebilir.
