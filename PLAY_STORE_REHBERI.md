# Gülce: Regl & Adet Takvimi — Google Play Store Yayın Rehberi

Bu proje, **Google Play Store**'da yayınlamaya hazır **Android Studio (Kotlin + Google AdMob + Yerel Bildirim)** paketidir.

---

## 1. İmzalı Yayın Paketi (`.aab`) Oluşturma
1. Bu Mac'e **Android Studio** indir ve kur *(ücretsiz)*.
2. Android Studio'da **Open** → `gulce-android` klasörünü seç.
3. İlk açılışta Gradle senkronizasyonunun bitmesini bekle (internet gerekir).
4. Üst menüden **Build → Generate Signed App Bundle / APK…** seç:
   - **Android App Bundle (`.aab`)** seçeneğini işaretle *(Google Play bunu ister)*.
   - **Create new…** diyerek kendi **keystore** dosyanı ve şifreni oluştur *(bu dosyayı mutlaka güvenli bir yerde yedekle; sonraki güncellemelerde gerekir!)*.
   - Build variant olarak **`release`** seç → **Create**.
5. Oluşan dosya `app/release/app-release.aab` konumunda olur.

> **Güvenlik:** `debug` derlemelerinde otomatik olarak **Google resmi test reklam ID'leri**, `release` derlemesinde ise senin gerçek **AdMob** ID'lerin (`gulce_banner`, `gulce_gecis`) ve **`npa=1` (kişiselleştirilmemiş)** modu kullanılır.

---

## 2. Google Play Console Kontrol Listesi
Google Play Console'da (tek seferlik **25 USD** geliştirici ücreti) yeni uygulama oluştur:

### Mağaza Bilgileri *(hazır metinler `gulce-takvim/magaza-metni.md` içinde)*
- **Uygulama adı:** `Gülce: Regl & Adet Takvimi`
- **Kısa açıklama (80/80):** `Gizli bildirim, yıllık düzenlilik analizi ve haftalık önerilerle ücretsiz takip.`
- **Uygulama ikonu:** `gulce-takvim/icons/icon-512.png` *(512×512 PNG — hazır!)*
- **Özellik grafiği (1024×500):** İstersen bunu da hemen oluşturabilirim.
- **Telefon ekran görüntüleri:** En az 2 adet (Bugün, Takvim, Yıllık Analiz, Ayarlar).

### Zorunlu Formlar (Doğru Cevaplar)
1. **Gizlilik Politikası URL'si:** `gulce-takvim/gizlilik-politikasi.html` dosyasındaki `[BURAYA_EPOSTA_ADRESINIZI_YAZIN]` kısmını kendi e-postanla değiştirip ücretsiz bir yere (ör. GitHub Pages, Netlify veya kendi siten) yükle ve linkini gir.
2. **Reklamlar:** *"Evet, uygulamam reklam içeriyor."*
3. **Veri Güvenliği (Data Safety):**
   - Sağlık/döngü verileri: **Cihazda saklanır, sunucuya toplanmaz veya paylaşılmaz.**
   - Reklam SDK'sı (AdMob): **Cihaz kimliği / yaklaşık konum / performans** verilerinin Google AdMob tarafından reklam ve dolandırıcılık önleme amacıyla toplanabileceğini belirt.
4. **Sağlık Uygulamaları Beyanı:** *"Döngü / regl takibi — tıbbi cihaz değildir, teşhis koymaz."*
5. **İçerik Derecelendirmesi:** Soruları doldur (genel / PEGI 3+ beklenir).

### Kapalı Test Kuralı *(Yeni Kişisel Hesaplar İçin)*
- Yeni açılmış **kişisel** Google Play geliştirici hesaplarında üretim (herkese açık) yayınından önce en az **12 test kullanıcısının 14 gün boyunca** kapalı testte kalması gerekir *(kurumsal hesaplarda bu şart yoktur)*.

---

## 3. Yayın Öncesi Son Kontrol
- [ ] `gizlilik-politikasi.html` içindeki e-posta adresini doldur ve yayınla.
- [ ] Android Studio'da kendi telefonunda `debug` modunda çalıştırıp bildirim + test reklamlarını kontrol et.
- [ ] `release` `.aab` paketini alıp Play Console'a yükle.
- [ ] İstersen **1024×500 Play Store özellik grafiğini** ve **ekran görüntülerini** de hazırlayalım!
