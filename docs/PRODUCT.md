# Ürün ve MVP

LiftTrack’in ana akışı rutin planlama, hızlı set kaydı ve ilerleme takibidir. İlk sürüm iOS ve Android’i hedefler. Arayüz Türkçedir ve tek ağırlık birimi kg’dır.

| Alan | MVP davranışı |
| --- | --- |
| Hesap | E-posta ile ayrı giriş ve kayıt akışları, e-posta doğrulama ve şifre sıfırlama. |
| Ana sayfa | Planlanan rutine erişim, antrenman başlatma ve yakın geçmişe erişim. |
| Rutinler | Rutin oluşturma ve düzenleme, egzersiz seçimi, isteğe bağlı haftanın günü ataması ve her set için ayrı kg ve tekrar hedefi. |
| Aktif antrenman | Egzersiz ve set bazında gerçekleşen kg ve tekrarı girip tamamlandı olarak işaretleme. Varsa önceki performansı gösterme. |
| Dinlenme | Set sonrası dinlenme zamanlayıcısına aktif antrenmandan erişim. Sayaç kayıt ekranını bloke etmez, tam ekran görünüm isteğe bağlıdır. |
| Egzersizler | Kütüphaneden egzersiz seçme, özel egzersiz oluşturma, egzersiz detayı, performans geçmişi ve kişisel rekorlar. |
| Antrenman özeti | Tamamlanan antrenmanı gözden geçirme, isteğe bağlı not, antrenmanı kaydetme, bağlı rutini güncelleme veya yeni rutin olarak kaydetme. Rutin işlemlerini kullanıcı seçer. |
| Geçmiş ve ilerleme | Tarih filtresi ve egzersiz seçimi, antrenman detayı, kayıt düzenleme ve silme. Egzersize göre ilerleme ve kişisel rekorlar. |
| Aşamalı yüklenme | Kaydedilen performansa dayanan, isteğe bağlı ve açıklanabilir öneriler. Mevcut hedef ile önerilen hedefi göster. Kullanıcı reddedebilir veya uygulamayı seçebilir. |
| Profil ve ayarlar | Bildirim tercihleri, gizlilik politikası, çıkış ve hesap silme. |
| Ortak durumlar | Boş veri, yükleme ve hata durumları için Türkçe geri bildirim. Uygun olduğunda tekrar deneme eylemi. |

## Kabul senaryoları

1. Kullanıcı gün atamadan rutin kaydedebilir. Aynı egzersizdeki iki sete farklı kg ve tekrar hedefleri verebilir.
2. Kullanıcı aktif antrenmanda önceki performansı görüp gerçekleşen değerleri kaydeder. Dinlenme sürerken set listesine dönebilir.
3. Kullanıcı not ekleyerek veya notu boş bırakarak antrenmanı kaydeder. Rutin hedefleri yalnızca ayrı bir rutin eylemiyle değişir.
4. Kaydedilen antrenman tarih ve egzersize göre bulunabilir. Düzenleme ve silme sonrası ilgili geçmiş, ilerleme ve rekorlar güncel kayıtlara dayanır.
5. Geçmiş veri yetersizse öneri uydurulmaz. Öneriyi reddetmek rutini veya geçmişi değiştirmez.

Sosyal giriş ve set hızı ölçümü MVP kapsamı dışındadır. Stitch örnekleri yeni metrik veya özellik eklemek için kaynak sayılmaz. Öneri eşikleri, rekor hesabının ayrıntıları ve zamanlayıcı varsayılanları açık kararlardır.

