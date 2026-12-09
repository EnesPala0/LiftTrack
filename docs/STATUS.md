# Durum

## 7 Aralık 2026

- Antrenman özetinde tamamlanan setlerden adlandırılmış yeni rutin oluşturma ve mevcut rutinin tamamlanan set hedeflerini güncelleme seçenekleri eklendi. Geçmiş kaydı ve seçilen rutin işlemi birlikte saklanıyor. İki seçenek iOS ve Android bileşen testlerinde doğrulandı. Fiziksel cihaz kontrolü bekliyor.

- Rutinler ekranında son iki rutin kaydında aynı set hedefi aşıldığında +1 tekrar veya pozitif ağırlıkta +2,5 kg öneriliyor. iOS/Android bileşen testlerinde iki seçeneğin görünmesi ve ağırlık seçiminin yalnızca planı güncellemesi doğrulandı. Cihaz testi bekliyor.

- Egzersiz detayında kayıtlı set geçmişi, en yüksek kg (eşitlikte tekrar) ve son iki antrenman karşılaştırması gösteriliyor. iOS/Android bileşen testleri düzenlenmiş kayıt, iki antrenman farkı, detaya geçiş ve silme sonrası boş durumu doğruladı. Fiziksel cihaz testi bekliyor.

- Geçmiş, kayıt günü ve egzersize göre filtrelenebiliyor. Detaydan set kg/tekrarları ve not düzenlenebiliyor; silme işlemi açık onay istiyor. iOS ve Android bileşen testlerinde egzersiz filtresi, düzeltmenin saklanması ve onaylı silme sonrası boş geçmiş doğrulandı. Fiziksel cihaz kontrolü bekliyor.

- Rutinli ve serbest antrenmanda gerçekleşen setler, önceki performans, isteğe bağlı dinlenme sayacı ve notlu özet hazır. Kaydedilen setler cihazda saklanıyor ve ana sayfa ile geçmişte gösteriliyor. iOS/Android bileşen akışında kayıt hatasından tekrar deneme, yeniden yükleme ve rutin hedeflerinin korunması doğrulandı. Fiziksel cihaz kontrolü bekliyor.

- Aktif antrenman, geçmiş kaydı, egzersiz detayı ve özel egzersiz formu ortak güvenli alan başlığına geçirildi. Sekmelerde alt boşluğu gezinme çubuğu, detaylarda ekran yönetiyor. iPhone’da ilk açılışın fiziksel kontrolü bekliyor.

- iPhone’da gezinme başlığının rutin adı alanının üzerine bindiği görüldü. Rutin ekranı artık başlığı ve ad alanını aynı güvenli alan düzeninde gösteriyor. Egzersiz kartları set sayısını özetliyor ve aynı anda tek kart açılıyor. Kartlar kapansa da taslak hedefleri korunuyor. Bileşen kontrolünde başlık, gezinme, kartlar arasında geçiş ve geçersiz setin yeniden açılması doğrulandı. Yeni yerleşimin fiziksel iPhone kontrolü bekliyor.
- Rutin adı alanı kaydırılan bölümün üstünde sabitlendi. İlk setin geçerli hedefleri yeni sete otomatik geliyor. **İlk seti diğerlerine uygula** düğmesi aynı egzersizdeki mevcut setleri dolduruyor. Setler ayrı ayrı düzenlenebiliyor.
- Yerleşik egzersizler yaygın İngilizce adlarla gösteriliyor. Egzersiz araması Türkçe adları da eşleştiriyor. Egzersiz kimlikleri korunduğu için kayıtlı rutinler yeni adları gösteriyor.
- Egzersiz kütüphanesinde ad ve ekipman araması, kas grubu filtresi, özel egzersiz oluşturma ve egzersiz bilgilerini görüntüleme hazır.
- Rutin oluşturma ve düzenleme hazır. Haftanın günü isteğe bağlı, kg ve tekrar hedefleri set bazında giriliyor. Rutinler ve özel egzersizler Expo Go ile uyumlu AsyncStorage üzerinden cihazda saklanıyor.
- Ana Sayfa, telefonun yerel gününe denk gelen rutinleri gösteriyor. Rutinler sekmesinden gün atanmamış bir rutin de başlatılabiliyor. Antrenman önizlemesi kayıtlı hedefleri gösteriyor, geçmiş örnek kayıtlarla çalışıyor.
- TypeScript ve Expo bağımlılık kontrolleri geçti. iOS ve Android Metro paketleri oluşturuldu. Bileşen kontrollerinde yükleme, boş liste, okuma ve yazma hatalarından sonra tekrar deneme, iki dilde egzersiz arama, hedefleri kopyalama ve ayrı düzenleme, kaydın yeniden yüklenmesi, rutin düzenleme ve Ana Sayfa’dan başlatma geçti. Klavye yerleşiminin fiziksel Expo Go testi bekliyor.

## 5 Aralık 2026

- `mobile/` altında Expo SDK 58, React Native, TypeScript ve Expo Router kuruldu. Stitch’in renkleri, tipografisi ve boşlukları ortak yerel bileşenlere aktarıldı.
- Beş sekmeli gezinme ve örnek verili ana ekran hazır. Ana ekrandan planlanan rutin, boş antrenman akışı ve yakın geçmiş açılıyor. Örnek antrenman hedefleri ile geçmişte gerçekleşen setler ayrı tutuluyor.
- TypeScript ve Expo bağımlılık kontrolleri geçti. iOS ve Android paketleri oluşturuldu ve Metro geliştirme sunucusu her iki Expo Go isteğine yanıt verdi. Bileşen düzeyinde ana ekran eylemleri, yükleme, boş veri ve hatadan sonra tekrar deneme kontrol edildi. Fiziksel iOS ve Android cihazlarda Expo Go testi bekliyor.

### Başlangıç paketi

- Başlangıç paketi hazır. Stitch mobil dışa aktarımı 17 ekran HTML’i ve özgün bir tasarım sistemi belgesiyle arşivlendi.
- Yedi proje belgesi hazır. [DESIGN.md](DESIGN.md) özgün ekran yollarını içerir.
- Mobil uygulama ve arka uç geliştirmesi bu paket aşamasında başlamadı. Cihaz üzerinde çalışma testi geliştirme sonrasına ait.

## Açık kararlar

- Veri tabanı, kimlik sağlayıcısı ve ayrı bir arka uç gereksinimi.
- Öneri eşikleri, yeterli geçmiş ölçütü ve kişisel rekor hesapları.
- Sayaç varsayılan süresi, bildirim davranışı ve çevrimdışı çalışma kapsamı.
- Gerekirse rutin oluşturucu ve hesap/bildirim ayarları için daha ayrıntılı tasarım durumları.

Ürün kapsamı erişilebilen [LiftTrack Gereksinimleri](chatgpt-conversation://6b13d7a1-de34-83eb-bcc4-467771692e03) kaydındaki MVP revizyonuna ve tasarım aktarım kararlarına dayanır. Bu kayıtta ayrıntıları doğrulanamayan kararlar açık bırakıldı.

