# LiftTrack çalışma talimatları

- Görev kapsamını [PRODUCT.md](docs/PRODUCT.md) ile karşılaştır. Stitch örneklerindeki metrik, içerik ve davranışları ürün gereksinimi olarak alma. Çelişkide ürün belgesini esas al. Açık kararları [STATUS.md](docs/STATUS.md) üzerinden kontrol et.
- Bir ekran üzerinde çalışırken [DESIGN.md](docs/DESIGN.md) dizininden ilgili HTML kaynağını ve gerektiğinde ortak tasarım sistemini oku. Özgün dışa aktarımı olduğu gibi koru.
- iOS ve Android için Expo ve React Native bileşenleri kullan. Stitch HTML, CSS ve Tailwind tanımlarını görsel referans olarak kullan. WebView ve HTML tabanlı ekranlar kapsam dışıdır.
- Ortak renk, tipografi, boşluk ve bileşenleri paylaş. Kullanıcıya dönük metinleri Türkçe, ağırlıkları kg olarak göster.
- Antrenman kaydı, geçmiş ve rutin hedeflerini ayrı tut. Bir öneri ancak kullanıcı onaylarsa planlanan hedefe yansır.
- Yalnızca verilen geliştirme görevini uygula. Ekran değişikliklerinde yükleme, boş veri ve hata durumlarını ve ilgili iOS/Android akışını doğrula. [STATUS.md](docs/STATUS.md) içinde doğrulanan ilerlemeyi kaydet.


## Oturum devri ve doğrulama

- Oturuma [PROJECT_STATUS.md](PROJECT_STATUS.md) dosyasından başla. Öncelikli işler ve Cloud kurulum komutları burada yer alır. Güncel yetenekler, bilinen sorunlar veya kurulum değişirse devir dosyasını da güncelle.
- Bağımlılıkları `mobile/` altında `npm ci` ile kur. Mobil değişikliklerde TypeScript ve ilgili platform kontrollerini çalıştır. Paketleme ve fiziksel cihaz sonuçlarını ayrı belirt.
- Yerel .env dosyalarını, erişim belirteçlerini ve imzalama anahtarlarını Git'e ekleme. Yalnızca gizli değer içermeyen örnek ortam şablonu takip edilir. EXPO_PUBLIC_ değişkenlerine yalnızca herkese açık değer yaz.
