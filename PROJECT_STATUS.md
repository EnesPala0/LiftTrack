# LiftTrack proje durumu

Güncelleme 9 Aralık 2026. Yeni oturumda önce [AGENTS.md](AGENTS.md) ve bu dosyayı, ardından [ürün kapsamını](docs/PRODUCT.md) oku. [Durum günlüğü](docs/STATUS.md) önceki kontrolleri, [tasarım dizini](docs/DESIGN.md) ekran referanslarını içerir.

## Tamamlanan özellikler

- Beş sekmeli yerel mobil arayüz. Ana sayfa cihazın gününe göre planlanan rutinleri ve son gerçek antrenmanları gösterir.
- Egzersiz kütüphanesinde ad ve ekipman araması, kas grubu filtresi, özel egzersiz oluşturma ve egzersiz detayı. Yerleşik egzersizler yaygın İngilizce adlarla gösterilir ve Türkçe arama karşılıkları vardır.
- Rutin oluşturma ve düzenleme, isteğe bağlı gün atama, açılır egzersiz kartları ve sete özel kg/tekrar hedefleri. İlk setin hedefleri diğer setlere kopyalanabilir.
- Rutinli ve serbest antrenman, gerçek kg ve tekrar girişi, set tamamlama, önceki performans, kayıt ekranını engellemeyen 60/90/120 saniyelik dinlenme sayacı.
- Özet ekranından notla antrenman kaydetme, tamamlanan setlerden yeni rutin oluşturma veya bağlı rutinin tamamlanan set hedeflerini açık seçimle güncelleme.
- Geçmişte gün ve egzersiz filtresi, detay, set ve not düzenleme, onaylı silme. Egzersiz detayında performans geçmişi, en iyi set ve son iki antrenman karşılaştırması.
- Rutinler sayfasında aşamalı yüklenme önerileri. Son iki rutin kaydında aynı set, hedef kg ile planlanandan fazla tekrara ulaştığında +1 tekrar veya pozitif ağırlıkta +2,5 kg seçeneği gösterilir. Yeni hedef seçildiğinde ilgili set güncellenir.

## Teknik kararlar

- Expo SDK 58, React Native 0.88, TypeScript 6 ve Expo Router. Uygulama ve kilit dosyası [mobile/](mobile/) altında. Stitch çıktıları görsel referanstır. Arayüz yerel React Native bileşenleriyle, Türkçe ve kg birimiyle geliştirilir.
- Rutinler, özel egzersizler ve geçmiş AsyncStorage'da `lifttrack:planning:v1` kaydında tutulur. [PlanningProvider](mobile/src/planning/PlanningProvider.tsx) yazmaları sıraya alır. Geçmiş kaydı ve özetten seçilen rutin işlemi aynı yazmada saklanır.
- Planlanan hedefler ve gerçekleşen setler ayrı alanlardır. Öneriler için yeni rutin kayıtlarında rutin kimliği, set sırası ve hedef anlık görüntüsü saklanır. Egzersiz geçmişi ve rekorlar kayıtlardan türetilir. En iyi set önce kg, eşitlikte tekrar ile belirlenir.
- Backend, veri tabanı ve kimlik sağlayıcısı seçimi açık. AWS, Cloudflare ve alan adı kurulumu zamanı geldiğinde proje sahibiyle birlikte yürütülecek.

## Bilinen sınırlamalar ve doğrulama

- Daha önce iPhone'da gezinme başlığı ilk içeriğin üzerine biniyordu. Ortak güvenli alan düzeni uygulandı. Fiziksel iPhone ve Android'de ilk açılış, klavye ve geri gezinme yeniden kontrol edilecek.
- Aktif antrenman taslağı bellekte. Kaydetmeden ekrandan ayrılınca veya uygulama kapanınca taslak kaybolur.
- Rutin/set bağlantısı eklenmeden önceki kayıtlar egzersiz geçmişinde görünür. Öneri için bağlantılı iki yeni kayıt gerekir. Öneriyi gizleme ekranın belleğinde tutulur ve ekran yeniden bağlandığında öneri tekrar görünebilir.
- Hesap akışları, cihazlar arası eşitleme, bildirimler, gizlilik politikası ve hesap silme henüz geliştirilmedi. Dinlenme sayacı için tam ekran görünüm henüz eklenmedi.

## Sonraki işler

1. **P0 — Cihaz doğrulaması.** Aşağıdaki akışı iOS ve Android'de çalıştır. Güvenli alan ve klavye sorunlarını yeniden üret, varsa düzelt. Yereldeki geçici bileşen kontrolleri Git'te yer almadığı için kritik kayıt ve rutin işlemleri için Cloud'da tekrar çalıştırılabilir regresyon kontrolleri oluştur.
2. **P1 — Yerel kayıt dayanıklılığı.** Aktif taslağı kaydetme ve geri yükleme davranışını tanımla. Öneri reddini kalıcılaştır ve yeni ilgili antrenman verisi geldiğinde yeniden değerlendirilmesini sağla. İsteğe bağlı tam ekran dinlenme görünümünü tamamla.
3. **P1 — Hesap ve veri mimarisi.** Sağlayıcı, veri sahipliği ve mevcut yerel verinin geçişi konusunda proje sahibiyle karar al. E-posta akışları, eşitleme, gizlilik ve hesap silme özelliklerini bu karara göre geliştir.
4. **P2 — Bildirimler ve yayın.** İsteğe bağlı öneri bildirimleri, ayarlardan açma/kapatma ve bildirime dokununca ilgili öneriye geçiş. Cihaz üstü yayın kontrolleri ve dağıtım hazırlığı.

## Codex Cloud kurulumu ve kontrolleri

Ortamda GitHub'daki `EnesPala0/LiftTrack` deposunu ve güncel `main` dalını seç. Node.js **22.13 veya üzeri** kullan. Devir kontrolleri Node.js 26.14.0 ile yapıldı. Depo kökünden çalışan ortam kurulum betiği aşağıdadır. Kurulum sırasında npm kayıt deposuna erişim gerekir. Mevcut uygulama için gizli değişken veya yerel `.env` gerekmez. [Codex Cloud ortamı](https://learn.chatgpt.com/docs/environments/cloud-environment)

```bash
cd mobile
node --version
npm ci
```

Cloud görevinde depo kökünden aşağıdaki kontrolleri çalıştır. Metro çıktısı iOS ve Android için JavaScript paketlemesini doğrular. Cihaz testi için aşağıdaki Expo Go akışını ayrıca uygula.

```bash
cd mobile
npm run typecheck
EXPO_OFFLINE=1 npm exec -- expo export --platform ios --platform android --output-dir dist --max-workers 2
```

Metro'yu geliştirme amaçlı başlatmak için `mobile/` içinde `npm start` çalıştır. Fiziksel telefon testi için depoyu bilgisayarına alıp Metro'yu bilgisayarında çalıştır ve Expo Go ile QR kodunu okut. Windows komutları ve ağ seçenekleri için [README](README.md) dosyasını kullan.

1. Rutin oluştur, iki egzersiz ekle ve ayrı set hedefleri gir. Kartları kapatıp aç, kaydet ve uygulamayı yeniden aç.
2. Rutin başlat, bir seti tamamla, dinlenme sayacını başlat ve özette notla kaydet. Yeni rutin oluşturmayı ve bağlı rutin güncellemesini ayrı antrenmanlarda dene.
3. Aynı rutin hedefini aynı kg ile iki seans üst üste en az bir tekrar aş. Rutinler sekmesinin altında iki öneriyi gör ve birini uygula.
4. Geçmişte kaydı filtrele ve düzenle. Egzersiz detayındaki performansı kontrol et. Son olarak onayla sil ve boş veri durumunu dene.

Yerel `.env` dosyalarını, erişim belirteçlerini ve imzalama anahtarlarını Git'e ekleme. `mobile/.env.example` yalnızca boş bir test ayarı şablonu. `EXPO_PUBLIC_` değişkenleri istemci paketine girer ve yalnızca herkese açık değerler içindir.
