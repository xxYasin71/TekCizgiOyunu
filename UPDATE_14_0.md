# ZenPath 14.0 — görsel sistemi yeniden tasarlandı

## Bu sürümde
- Eski 12.x arayüzüne geri dönülmedi; 13.x görünümü de yamalanarak bırakılmadı. Ana menü, oyun HUD'ı, butonlar, ilerleme göstergeleri, modallar, ayarlar ve market için yeni, bütünlüklü bir görsel dil oluşturuldu.
- Ana menü sıcak doğal renkler, yeni kart hiyerarşisi, daha net Oyna eylemi ve düzenli ikincil menü ızgarasıyla yeniden tasarlandı.
- Oyun ekranı koyu, sade bir kabuk; daha okunaklı seviye başlığı, ilerleme ve kalan adım alanlarıyla düzenlendi.
- Oyun karolarındaki yoğun motifler kaldırıldı. Karolar düz, sade, aynı form dilinde ve daha az görsel gürültülü hale getirildi.
- Buz, duvar ve özel karo plakaları sade karoların geometrisine uyarlandı; duvarlar ve buz işaretleri daha net, fakat daha az kalabalık.
- Uygulama açılışına Piko esintili kısa ZenPath boot animasyonu eklendi. Yükleme tamamlanınca kapanır; emniyet zaman aşımı da vardır.
- Sonraki Seviye eylemi güçlendirildi: kazanma penceresi açıkken eski bir bayrak gecikmesi yüzünden ilerlemenin kilitlenmesini önleyen kontrol, çift tıklama koruması ve yeni tahtayı yükleme sonrası ekran temizliği eklendi.
- Android sürümü 14.0 / versionCode 24.

## Doğrulama
- Inline JavaScript `node --check`: başarılı.
- HTML ID taraması: yinelenen ID bulunmadı.
- Seviye doğrulayıcı `node tools/verify-levels.js 1 500`: 10 örnek seviye tek çözüm kontrolünden geçti.
- ZIP bütünlük testi: paketleme sonrası yapılacak.
- APK derlemesi yapılmadı; ortamda Gradle komutu veya Gradle wrapper bulunmuyor.
- Gerçek Android cihazında görsel/dokunmatik test yapılmadı. Bu nedenle cihaz üzerinde tamamen sorunsuz olduğu iddia edilmiyor.
