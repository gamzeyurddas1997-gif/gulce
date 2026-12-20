# Gülce: Regl & Adet Takvimi — Google Play Console Adım Adım Doldurma Dosyası

> **Önemli Bilgi:** Google Play Console bir `.md` dosyasını yükleyip alanları otomatik olarak doldurmaz. Bu dosya, Play Console'daki **her ekranın sırasına göre** hangi kutuyu işaretleyeceğini ve ne yapıştıracağını birebir hazırlar.

- **Paket adı (`applicationId`):** `com.gulce.takvim`
- **Uygulama adı:** `Gülce: Regl & Adet Takvimi`
- **AdMob Uygulama ID:** `ca-app-pub-7014091731996245~9658613456`

---

## 1. Gizlilik Politikası *(Policy → App content → Privacy policy)*
- `../gulce-takvim/gizlilik-politikasi.html` dosyasını aç, `[BURAYA_EPOSTA_ADRESINIZI_YAZIN]` yerine kendi e-postanı yaz.
- Dosyayı ücretsiz bir web adresine yükle *(ör. GitHub Pages, Netlify veya kendi siten)*.
- Çıkan `https://...` adresini Play Console'daki **Gizlilik Politikası** kutusuna yapıştır → **Kaydet**.

---

## 2. Uygulama Erişimi *(App access)*
- Seçenek: **Tüm işlevler özel erişim olmadan kullanılabilir** *(Gülce'de giriş / hesap / şifre yok)*.

---

## 3. Reklamlar *(Ads)*
- Soru: *"Uygulamanız reklam içeriyor mu?"*
- Seçenek: **Evet, uygulamam reklam içeriyor.** *(Google AdMob üst banner ve 3 dakika kurallı geçiş reklamı mevcut.)*

---

## 4. İçerik Derecelendirmesi *(Content rating)*
- E-posta adresini gir → Kategori: **Yardımcı Program, Üretkenlik, İletişim veya Diğer** *(Utility / Productivity / Other)*.
- Şiddet, cinsellik, kumar, küfür, uyuşturucu, kullanıcılar arası sohbet / konum paylaşımı sorularının **hepsine Hayır** de.
- Kaydet → Derecelendirmeyi uygula *(genel / 3+ / PEGI 3 beklenir)*.

---

## 5. Hedef Kitle ve İçerik *(Target audience)*
- Hedef yaş grupları: **13–15**, **16–17**, **18 ve üzeri** *(13 yaş altını işaretleme; çocuk politikaları ekstra kısıtlama getirir)*.
- *"Çocuklara yönelik mi?"*: **Hayır**.

---

## 6. Veri Güvenliği *(Data safety)*

### Genel Sorular
- *"Uygulamanız zorunlu kullanıcı verisi türlerinden herhangi birini topluyor veya paylaşıyor mu?"*: **Evet** *(yalnızca Google AdMob SDK'sının otomatik teknik verileri için)*.
- *"Toplanan tüm veriler aktarım sırasında şifreleniyor mu?"*: **Evet** *(HTTPS / TLS)*.
- *"Hesap oluşturma yöntemleri / kullanıcı verisi silme talebi"*: Gülce'de hesap yoktur *(döngü verileri yalnızca cihazda tutulur ve Ayarlar'dan silinir)*.

### Veri Türleri İşaretleme Özeti
- **Sağlık ve Fitness (Regl / döngü / not verileri):**
  - **İşaretleme!** Çünkü bu veriler cihaz dışına çıkmaz, hiçbir sunucuya toplanmaz veya paylaşılmaz. *(Sadece kendi cihazında `localStorage` içinde durur.)*
- **Google AdMob SDK nedeniyle işaretlenecekler:**
  - **Konum → Yaklaşık konum:** Toplanıyor *(IP'den genel bölge)* • Amacı: Reklam veya pazarlama, Dolandırıcılık önleme.
  - **Uygulama etkinliği → Uygulama etkileşimleri:** Toplanıyor • Amacı: Reklam veya pazarlama, Analiz.
  - **Uygulama bilgileri ve performansı → Kilitlenme günlükleri / Teşhis:** Toplanıyor • Amacı: Analiz, Uygulama işlevselliği.
  - **Cihaz veya diğer kimlikler:** Toplanıyor • Amacı: Reklam veya pazarlama, Dolandırıcılık önleme.
  - *(Her birinde "Kullanıcıya isteğe bağlı mı?" sorusuna reklam SDK'sı otomatik çalıştığı için **Hayır** de; "İşlenmeden sonra hemen siliniyor mu?" sorusuna **Hayır** de.)*

---

## 7. Sağlık Uygulamaları Beyanı *(Health apps)*
- Seçenek: **Döngü / regl takibi (Period & cycle tracking)** *(veya en yakın Kadın Sağlığı / Sağlık takibi kategorisi)*.
- *"Tıbbi cihaz mı / teşhis veya tedavi sağlıyor mu?"*: **Hayır**.
- Uygulama açıklamamızda tıbbi sorumluluk reddi metni zaten mevcuttur.

---

## 8. Diğer Kısa Beyanlar
- **Haber uygulaması mı?**: **Hayır**
- **Finansal özellikler var mı?**: **Hayır**
- **Kamu / devlet uygulaması mı?**: **Hayır**
- **Reklam Kimliği (Advertising ID):** **Evet** → Kullanım amacı: **Reklam veya pazarlama** ve **Dolandırıcılık önleme, güvenlik ve uygunluk**.

---

## 9. Mağaza Ayarları *(Store settings)*
- **Uygulama / Oyun:** Uygulama
- **Kategori:** Sağlık ve Fitness (*Health & Fitness*)
- **Etiketler:** `Kadın Sağlığı`, `Takvim`, `Sağlık`
- **İletişim e-postası:** Kendi destek e-posta adresin

---

## 10. Ana Mağaza Girişi *(Main store listing)*

### Uygulama Adı *(26 / 30)*
```text
Gülce: Regl & Adet Takvimi
```

### Kısa Açıklama *(80 / 80)*
```text
Gizli bildirim, yıllık düzenlilik analizi ve haftalık önerilerle ücretsiz takip.
```

### Tam Açıklama
```text
Gülce: Regl & Adet Takvimi — Karmaşık ekranlar ve ücretli abonelikler olmadan döngünü sade, zarif ve güvenle takip et.

Piyasadaki çoğu regl takip uygulamasında en faydalı özellikler ücretli duvarların arkasındadır. Gülce'de aylık takip, akıllı tahmin, 1 gün öncesi gizli hatırlatıcı, haftalık iyi oluş önerileri ve yıllık düzenlilik analizi herkes için tamamen ücretsizdir.

ÖNE ÇIKAN ÖZELLİKLER

• Aylık Regl ve Adet Takvimi
Tek dokunuşla "Regl Başladı / Bitti" kaydı oluştur. Geçmiş günlerini, tahmini sonraki başlangıcını ve yumurtlama dönemini sade gül tonlarındaki temiz takvimde tek bakışta gör.

• 1 Gün Öncesi Gizli Bildirim ve Alarm
Bir sonraki döngün yaklaşırken (1, 2 veya 3 gün öncesinde) dilediğin saatte nazik bir hatırlatma al. Gizli bildirim modu açıkken kilit ekranında yalnızca "Yarın bir hatırlatman var" yazar — meraklı gözler hiçbir özel detay görmez.

• Yıllık Düzenlilik ve Sapma Analizi
Yılın 12 ayını tek grafikte incele. Hangi aylarda düzenli olduğunu, hangi aylarda erken veya geç sapma yaşandığını renkli sütunlarla kolayca takip et. Stres, seyahat, hastalık veya ilaç gibi etiketlerle sapmaların olası nedenlerini not al.

• Haftalık Sağlıklı Yaşam Önerileri
Döngünün her haftasına (Regl, Foliküler, Yumurtlama, PMS & Hazırlık) özel pratik beslenme, dinlenme, hareket ve öz bakım önerileriyle haftanı daha rahat geçir.

• Doktor Görüşmesi İçin Hazır Özet & Yedekleme
İstediğinde yıllık özetini PDF/yazdırma veya CSV olarak dışa aktar; tüm kayıtlarını tek dokunuşla JSON olarak yedekle ve geri yükle.

• Kişisel Verilerin Seninle Kalır
Gülce hesap açmanı istemez. Döngü kayıtların, etiketlerin ve notların yalnızca kendi cihazında saklanır. Uygulamanın ücretsiz kalması için yalnızca üstte tek bir küçük banner ve en az 3 dakikalık kullanım sonrası sekme geçişlerinde açılan kişiselleştirilmemiş reklam alanı yer alır; hiçbir sağlık verin reklam ağlarıyla paylaşılmaz.

• Sade, Zarif ve Göz Yormayan Tasarım
Açık pembe, sade gül ve koyu pembe tonlarında, ince çiçek, yaprak, kelebek ve uğur böceği detaylarıyla sakin bir kullanım deneyimi sunar.

Bilgilendirme Notu: Gülce genel bilgilendirme ve kişisel takip amaçlıdır; tıbbi teşhis, tedavi veya doğum kontrol yöntemi yerine geçmez. Döngünüzde uzun süreli düzensizlik veya endişe verici bir belirti varsa lütfen bir sağlık uzmanına danışın.
```

### Yüklenecek Görseller
- **Uygulama ikonu (512×512 PNG):** `play-store-assets/icon-512.png`
- **Özellik grafiği (1024×500 PNG):** `play-store-assets/feature-graphic-yazili-1024x500.png` *(yazısız alternatif: `feature-graphic-1024x500.png`)*
- **Telefon ekran görüntüleri (sırasıyla 01 → 06, 1080×1920 PNG):**
  1. `play-store-assets/ekran-goruntuleri/01-bugun-takip.png`
  2. `play-store-assets/ekran-goruntuleri/02-gizli-hatirlatma.png`
  3. `play-store-assets/ekran-goruntuleri/03-aylik-takvim.png`
  4. `play-store-assets/ekran-goruntuleri/04-yillik-analiz.png`
  5. `play-store-assets/ekran-goruntuleri/05-haftalik-oneriler.png`
  6. `play-store-assets/ekran-goruntuleri/06-gizli-ve-ucretsiz.png`

---

## 11. İmzalı `.aab` Paketi Yükleme & Sürüm Notu
1. **Android Studio** ile `gulce-android` klasörünü aç.
2. **Build → Generate Signed App Bundle / APK… → Android App Bundle (`.aab`) → `release`**.
3. Çıkan `app/release/app-release.aab` dosyasını Play Console'da **Test → Kapalı test** *(yeni kişisel hesaplarda en az 12 test kullanıcısı / 14 gün kuralı var)* veya **Üretim** bölümüne yükle.
4. **Sürüm notu (`tr-TR`):**
   ```text
   Gülce'nin ilk sürümü yayında! Ücretsiz aylık regl takvimi, 1 gün öncesi gizli hatırlatıcı, haftalık öneriler ve 12 aylık düzenlilik analiziyle tanışın.
   ```
5. **Kaydet → İncelemeye gönder.**
