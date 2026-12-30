# ZenPath 13.1 — Envanter, sandıklar ve Piko düzenlemesi

- Piko mesaj alanı küçültüldü; mesaj köşesine anında kapatma (×) düğmesi eklendi. Mesajlar oyun akışını durdurmaz; maskot/yardım düğmesiyle tekrar açılabilir.
- Tekrarlanan Piko mesajları için alternatif metin havuzları eklendi. Oyun içi `note` uyarıları ayrı toast olarak çizilmek yerine Piko mesajına yönlendirildi. Duvar, buz, kilit, sıra ve bitiş hamlesi geri bildirimleri Piko üzerinden verilir. Süre dolumu/çıkmaz için eski hata penceresi kaldırıldı.
- Tüm tahtayı gösteren Rota Taraması artık ücretsiz ipucu tüketmez; her kullanımda 1.500 jeton harcar. Sandık/ödül havuzlarında Rota Taraması hakkı tanımlı değildir.
- Marketten alınan tema ve efektler kalıcı Envanter'e kaydedilir. Envanter Temalar, Efektler, İpuçları ve Diğer sekmelerine ayrıldı; sahip olunan temalar uygulanabilir, efektler kuşanılabilir ve ipucu sayısı görüntülenir.
- Neon ve Gökkuşağı efektleri ücretsiz ayar seçenekleri olmaktan çıkarıldı; marketin Efektler sekmesinde jetonla açılır. Neon çizgi parlak, nabız atan ışık; gökkuşağı çizgi animasyonlu çok renkli gradyan kullanır. Kilitli efekt ayarlardan seçilemez.
- Sandık koleksiyonu eklendi: İpucu, Kozmetik, Usta ve günlük Efsanevi sandık tipleri; Sıradan/Nadir/Epik/Efsanevi nadirlikleri; 4 dokunuşta nadirlik yükseltme şansı ve Efsanevi için 1 dokunuş + açılış. Sandıklar 5 yeni bölümde bir kazanılır; giriş serisinin 7. günü 4 yıldızlı Efsanevi sandık verir.
- Sandık açılışlarında nadirliğe göre renk, parıltı ve ses efektleri eklendi. Kozmetik sandığı sahip olunmayan çizgi efektlerinden ödül verir; Usta/Efsanevi sandıklar daha yüksek jeton ve ipucu ödülleri içerir.
- Oyun tahtası çerçevesi ve ayar satırlarının yüzey/kontrast renkleri seçili temanın renk değişkenlerine bağlandı.
- Android sürümü 13.1 / versionCode 22.

## Doğrulama
- JavaScript sözdizimi: `node --check` başarılı.
- Seviye doğrulayıcı örneklemesi: `node tools/verify-levels.js 1 500` başarılı (1, 501, ... 4501 olmak üzere 10 örnek seviyede tek çözüm doğrulandı; örneklemde ortalama 1,2 duvar ve 0,8 buz karosu görüldü).
- Daha yoğun örnekleme (`node tools/verify-levels.js 1 5`) 60 saniyelik sınırda tamamlanmadı; 5.000 seviyenin tamamı için tek çözüm iddiası yapılmıyor.
- Android APK derlemesi yapılmadı: çalışma ortamında Gradle komutu/Gradle wrapper bulunmuyor.
- Cihaz üzerinde dokunmatik, ses, titreşim ve görsel performans testi yapılmadı.
