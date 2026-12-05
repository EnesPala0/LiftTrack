# Mimari

Mobil uygulama Expo ve React Native ile iOS ve Android için geliştirilecek. Ekranlar paylaşılan yerel bileşenler kullanacak. Tasarım dosyaları `docs/design/` altında geliştirme referansı olarak kalır.

## Önerilen ayrım

| Bölüm | Sorumluluk |
| --- | --- |
| Mobil arayüz | Hesap akışları, ana sekmeler, aktif antrenman, zamanlayıcı, geri bildirim ve ortak bileşenler. |
| Ürün mantığı | Rutin hedefleri, gerçekleşen setler, özet, geçmiş, rekorlar ve öneri kuralları. |
| Veri erişimi | Oturum, kullanıcıya ait verilerin okunması ve yazılması, kayıt hatalarının arayüze iletilmesi. Sağlayıcı seçimi açık. |

## Önerilen veri sınırları

- **Hesap ve tercihler** oturum, kullanıcı sahipliği ve bildirim tercihlerini kapsar. Kullanıcı verilerine erişim veri katmanında sahiplik üzerinden denetlenir.
- **Egzersiz** kütüphane veya kullanıcıya ait özel kayıt olabilir. Rutin ve antrenmanlar egzersiz kimliğiyle ilişkilendirilir.
- **Rutin** isteğe bağlı gün atamaları, sıralı egzersizler ve set başına kg/tekrar hedefleri taşır.
- **Antrenman** tarih, isteğe bağlı rutin bağlantısı ve notu içerir. Setlerde gerçekleşen kg, tekrar ve tamamlanma durumu tutulur. Rutin değiştiğinde geçmiş antrenman kaydı korunur.
- **İlerleme ve öneriler** tamamlanan kayıtları temel alır. Geçmiş düzenlenir veya silinirse türetilen sonuçlar güncellenir.

## Uygulama sırasında doğrulanacak davranışlar

- Antrenman ve setlerini tutarlı şekilde kaydet. Tekrar denemede aynı oturumun iki geçmiş kaydına dönüşmesini engelle.
- Sayacı bir bitiş zamanından hesaplamayı değerlendir. Arka plandan dönüşte kalan süreyi ve bildirim izinlerini iki platformda doğrula.
- Doğrulama ve şifre sıfırlama dönüşleri ile hesap silme kapsamını kimlik sağlayıcısı seçildikten sonra tasarla.

`mobile/` gelecekteki mobil proje köküdür. `backend/` ayrı bir servis veya sunucu yapılandırması gerektiren bir karar alındığında eklenir. Veri tabanı, kimlik sağlayıcısı, navigasyon kütüphanesi ve çevrimdışı davranış bu paketle kesinleştirilmedi.

