# Tasarım

Özgün [Stitch tasarım sistemi](design/stitch_lifttrack_fitness_mobile_app/lifttrack_design_system.md) LiftTrack Athletic Dark paletini, tipografisini, boşluklarını ve bileşenlerini tanımlar. HTML kaynaklarında CSS/Tailwind ayarları ve harici yazı tipi bağlantıları var. Pakette ayrı CSS veya PNG dosyası bulunmuyor. Geliştirmede HTML’leri görsel referans olarak kullan ve bileşenleri React Native’de kur.

## Ekran dizini

| Ekran | Stitch dosyası |
| --- | --- |
| Giriş | [giri_yap/code.html](design/stitch_lifttrack_fitness_mobile_app/giri_yap/code.html) |
| Kayıt | [kay_t_ol/code.html](design/stitch_lifttrack_fitness_mobile_app/kay_t_ol/code.html) |
| E-posta doğrulama | [e_posta_do_rulama/code.html](design/stitch_lifttrack_fitness_mobile_app/e_posta_do_rulama/code.html) |
| Şifre sıfırlama | [ifre_s_f_rlama/code.html](design/stitch_lifttrack_fitness_mobile_app/ifre_s_f_rlama/code.html) |
| Ana sayfa | [ana_sayfa/code.html](design/stitch_lifttrack_fitness_mobile_app/ana_sayfa/code.html) |
| Rutinler ve oluşturucu | [rutinler_ve_olu_turucu/code.html](design/stitch_lifttrack_fitness_mobile_app/rutinler_ve_olu_turucu/code.html) |
| Aktif antrenman | [aktif_antrenman/code.html](design/stitch_lifttrack_fitness_mobile_app/aktif_antrenman/code.html) |
| Dinlenme zamanlayıcısı | [dinlenme_zamanlay_c_s/code.html](design/stitch_lifttrack_fitness_mobile_app/dinlenme_zamanlay_c_s/code.html) |
| Egzersiz kütüphanesi | [egzersiz_k_t_phanesi/code.html](design/stitch_lifttrack_fitness_mobile_app/egzersiz_k_t_phanesi/code.html) |
| Özel egzersiz oluşturma | [zel_egzersiz_olu_tur/code.html](design/stitch_lifttrack_fitness_mobile_app/zel_egzersiz_olu_tur/code.html) |
| Egzersiz detayı ve rekorlar | [egzersiz_detay_ve_rekorlar/code.html](design/stitch_lifttrack_fitness_mobile_app/egzersiz_detay_ve_rekorlar/code.html) |
| Antrenman özeti ve kişisel rekor | [antrenman_zeti_ve_pr/code.html](design/stitch_lifttrack_fitness_mobile_app/antrenman_zeti_ve_pr/code.html) |
| Geçmiş ve ilerleme | [ge_mi_ve_i_lerleme/code.html](design/stitch_lifttrack_fitness_mobile_app/ge_mi_ve_i_lerleme/code.html) |
| Antrenman geçmişi detayı | [antrenman_ge_mi_i_detay/code.html](design/stitch_lifttrack_fitness_mobile_app/antrenman_ge_mi_i_detay/code.html) |
| Aşamalı yüklenme önerileri | [a_amal_y_klenme_nerileri/code.html](design/stitch_lifttrack_fitness_mobile_app/a_amal_y_klenme_nerileri/code.html) |
| Profil ve ayarlar | [profil_ve_ayarlar/code.html](design/stitch_lifttrack_fitness_mobile_app/profil_ve_ayarlar/code.html) |
| Boş, yükleme ve hata durumları | [bo_y_kleme_ve_hata_durumlar/code.html](design/stitch_lifttrack_fitness_mobile_app/bo_y_kleme_ve_hata_durumlar/code.html) |

## Mobil uygulama kuralları

- Antrasit taban `#111214`, katmanlı yüzeyler `#1A1C20` ve `#22252A`, birincil vurgu Volt Lime `#C8F135`. Durumlar için renk yanında metin veya ikon kullan.
- Başlıkta Plus Jakarta Sans, arayüzde DM Sans, kg/tekrar/süre gibi sayılarda JetBrains Mono. Küçük ekranlarda okunabilirliği ve sistem yazı boyutuyla düzeni doğrula.
- Tek elle set kaydını kolaylaştır. Beş sekmeli ana gezinme, platform güvenli alanları ve yeterli dokunma hedefleri kullan. Aktif antrenmanda dinlenme göstergesi erişilebilir kalsın.
- Giriş ve kayıt ayrı akışlardır. Rutin oluşturucuda gün ataması isteğe bağlıdır ve hedefler set bazında girilir. Özet ekranında not ve açık rutin eylemleri bulunur. Geçmişte tarih ve egzersiz filtreleri, profilde hesap ve bildirim tercihleri yer alır.
- Örnek içerikler ve öneri metrikleri için [PRODUCT.md](PRODUCT.md) geçerlidir. Set hızı ölçümünü ve sosyal girişi örnek HTML’den uygulamaya taşıma.

