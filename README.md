# Turnly — Abonelik Takipçisi (PWA)

Spiral takvim arayüzlü, 3D sayfa çevirme animasyonlu, aydınlık/karanlık mod destekli ve tamamen çevrimdışı çalışabilen **PWA (Progressive Web App)** abonelik takip uygulaması.

## Özellikler
- Spiral halkalı aylık takvim görünümü ve yumuşak yatay kaydırmalı ay geçişi
- Aydınlık / Karanlık / Sistem tema desteği (varsayılan: Sistem)
- İlk açılışta uygulamayı anlatan tanıtım penceresi (ayarlardan yeniden açılır)
- Türkçe ve İngilizce arayüz (varsayılan: Türkçe, sağ üstteki bayrakla değişir)
- Popüler markalar için hazır SVG logolar ve Aralık 2026 güncel plan fiyatları seçicisi (Claude, ChatGPT, Gemini, ElevenLabs, Spotify, Netflix, YouTube Premium, Disney+, HBO Max, TV+, Trendyol Plus, beIN Connect, TOD, Tabii, Google One, iCloud+, Amazon Prime, Notion, Figma, Dropbox)
- Abonelik başına para birimi (₺, $, €); dövizli ücretler güncel kurla varsayılan para birimine çevrilir (kur: frankfurter.dev, yedek: currency-api; çevrimdışıyken son kur)
- Ücretleri servis, kategori veya aya göre sıralayıp karşılaştıran sütun görünümü
- Görüntülenen ay için animasyonlu, görsel olarak kaydedilebilen aylık fatura fişi (bilgi amaçlı)
- Inter yazı tipi uygulamayla birlikte gelir (`fonts/`, SIL Open Font License 1.1)
- Aboneliğe basınca, basılan yerde açılan küçük işlem penceresi (ödendi, düzenle, takvime ekle, sil)
- Listeden tek dokunuşla "ödendi" işareti; işaretlenmeyen geçmiş ödemeler kalan tutarda sayılır
- Yaklaşan ödemelerde kalan gün yazar, hatırlatma süresi gelen mavi olur (telefona bildirim gönderilmez)
- Ödemeyi tekrar kuralı ve hatırlatmasıyla telefon takvimine (`.ics`) veya Google Takvim'e ekleme
- `localStorage` ile yerel veri saklama, dosyaya yedek alma ve geri yükleme
- `manifest.json` ve `sw.js` ile tam çevrimdışı PWA desteği

## GitHub Pages ile Yayınlama
1. GitHub'da yeni bir **Public** repository oluşturun (ör. `turnly`).
2. Bu klasördeki tüm dosyaları (`index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-full-180.png`, `icon-full-192.png`, `icon-full-512.png`, `icon-mask-192.png`, `icon-mask-512.png`, `logo.png`, `README.md`) ve `fonts` klasörünü repository içine yükleyin.
3. **Settings → Pages** menüsünde **Source: Deploy from a branch**, **Branch: `main` / `(root)`** seçip **Save** deyin.
4. Birkaç dakika içinde `https://<kullanici-adin>.github.io/turnly/` adresinden uygulamanız yayında olur. Telefondan açıp **Ana Ekrana Ekle** diyerek tam ekran kurabilirsiniz.

## Güncelleme
`main` dalına gönderilen değişiklikler, internete bağlı kullanıcılara uygulamayı bir sonraki açışlarında ulaşır. Çevrimdışıyken son indirilen sürüm açılır; `sw.js` içindeki önbellek adını değiştirmek gerekmez.
