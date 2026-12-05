# LiftTrack

LiftTrack, iOS ve Android için Türkçe bir kuvvet antrenmanı günlüğü. Kullanıcı rutin hazırlar, spor salonunda setlerini kg ve tekrar olarak kaydeder ve zaman içindeki performansını izler.

## Expo Go ile telefonda çalıştırma

Node.js 22.13 veya üzeri ve npm gerekir. VS Code’da proje kökündeki `LiftTrack` klasörünü aç, **Terminal → New Terminal** üzerinden PowerShell terminalini başlat. Telefona SDK 58 destekleyen Expo Go’yu yükle ve telefonu bilgisayarla aynı Wi‑Fi ağına bağla. [Expo Go](https://expo.dev/go)

```powershell
cd mobile
npm.cmd ci
npm.cmd start
```

Terminaldeki QR kodunu iPhone’da Kamera uygulamasıyla, Android’de Expo Go içinden tara. Fiziksel iPhone’da `npx.cmd expo login` ile giriş yap ve Expo Go’da aynı Expo hesabını kullan. Yerel ağdan bağlanamıyorsan Expo hesabına giriş yaptıktan sonra `npm.cmd start -- --tunnel` komutunu kullan. [Expo geliştirme kılavuzu](https://docs.expo.dev/get-started/start-developing/) · [Bağlantı sorunları](https://docs.expo.dev/troubleshooting/development-server-connection/)

Ana sayfadan boş antrenmanı ve planlanan rutini aç. Geri dönüp bir geçmiş kaydını seç ve beş sekme arasında geçiş yap. Başlatma ve geçmiş detayı örnek veriyle çalışır. Set girişi ve kalıcı kayıt sonraki aşamadadır.

### Ana ekran durumlarını deneme

Ana ekranı normal haliyle açmak için ortam dosyası gerekmez. Bir test durumu seçmek için `mobile/` içindeki `.env.example` dosyasını bir kere `.env` adıyla kopyala.

```powershell
Copy-Item .env.example .env
```

`.env` dosyasında `EXPO_PUBLIC_LIFTTRACK_HOME_SCENARIO` değerini değiştir ve sunucuyu `npm.cmd start` ile yeniden başlat. `hata` durumunda **Tekrar dene** örnek veriyi yükler. `bos` her iki bölümü boş açar. `yukleme` üç saniye boyunca yükleme durumunu gösterir. Normal görünüme dönmek için değeri boş bırak.

`.env.example` Git’e eklenebilir. Yerel `.env` dosyaları Git tarafından yok sayılır. Expo, `EXPO_PUBLIC_` değişkenlerini uygulamanın JavaScript paketine ekler. Bu değişkenlere yalnızca herkese açık ayarları yaz.

## Proje yapısı

- `mobile/app/` Expo Router ekranları ve gezinme düzenleri
- `mobile/src/ui/` ortak tema ve yerel bileşenler
- `mobile/src/workouts/` örnek rutinler, antrenman kayıtları ve ilgili bileşenler
- `docs/design/` özgün Stitch referansları

[Ürün kapsamı](docs/PRODUCT.md) · [Mimari](docs/ARCHITECTURE.md) · [Ekran dizini](docs/DESIGN.md) · [Yol haritası](docs/ROADMAP.md) · [Durum](docs/STATUS.md)

