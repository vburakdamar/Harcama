# Akış — kişisel gelir & gider takibi

Tek dosyalık, sunucusuz bir web uygulaması. Tüm veriler kullanıcının kendi
tarayıcısında (localStorage) durur — hiçbir veri hiçbir yere gönderilmez.
Her kullanıcının verisi kendi telefonunda ayrı kalır.

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Uygulamanın tamamı (HTML + CSS + JS, tek dosya) |
| `manifest.webmanifest` | Ana ekrana eklenince uygulama gibi açılmasını sağlar |
| `sw.js` | Service worker — internet yokken de açılır, varken kendini günceller |
| `icon-192.png`, `icon-512.png` | Uygulama ikonu (Android / masaüstü) |
| `apple-touch-icon.png` | iPhone ana ekran ikonu |
| `favicon-32.png` | Tarayıcı sekmesi ikonu |

---

## GitHub Pages'te yayınlama (5 dakika)

### 1. Yeni repo oluştur

1. [github.com/new](https://github.com/new) adresine git
2. **Repository name:** `akis`
3. **Public** seç (GitHub Pages ücretsiz planda public repo ister)
4. **Create repository**

### 2. Dosyaları yükle

1. Açılan sayfada **uploading an existing file** bağlantısına tıkla
2. Bu klasördeki **tüm dosyaları** sürükleyip bırak
   (`index.html`, `manifest.webmanifest`, `sw.js` ve 4 png)
3. Aşağıdaki **Commit changes** düğmesine bas

> Önemli: dosyalar reponun **kök dizininde** olmalı, klasör içinde değil.
> Yani `akis/index.html` değil, doğrudan `index.html`.

### 3. Pages'i aç

1. Repo'da **Settings** → sol menüden **Pages**
2. **Source:** `Deploy from a branch`
3. **Branch:** `main` · klasör `/ (root)` → **Save**
4. 1–2 dakika bekle, sayfayı yenile — yeşil kutuda adresin çıkacak:

```
https://KULLANICI-ADIN.github.io/akis/
```

### 4. Paylaş

Bu linki arkadaşlarına gönder. Herkes şunu yapsın:

**iPhone:** Safari'de aç → **Paylaş** (alttaki kare-ok simgesi) → **Ana Ekrana Ekle**
**Android:** Chrome'da aç → menü (⋮) → **Uygulamayı yükle**

Uygulama tam ekran açılır, ikonu ana ekranda durur, internet olmadan da çalışır.

> iPhone'da "Ana Ekrana Ekle" seçeneği yalnızca **Safari**'de görünür.
> Chrome veya Instagram içi tarayıcıdan açarlarsa bu seçenek çıkmaz.

---

## Güncelleme yapmak

1. `index.html` dosyasını repoda değiştir (veya yenisini yükle)
2. `sw.js` içindeki `const CACHE = 'akis-v1'` satırını `'akis-v2'` yap

İkinci adım önemli: sürüm numarasını artırmazsan bazı kullanıcılarda eski
sürüm önbellekte kalabilir. Sürüm değişince herkes bir sonraki açılışta
yeni sürümü alır.

Link hiç değişmez — arkadaşlarının bir şey yapmasına gerek kalmaz.

---

## Sık sorulanlar

**Veriler nerede duruyor?**
Sadece kullanıcının tarayıcısında. Sunucu, hesap, giriş yok. Bu yüzden
Safari geçmişi/site verisi temizlenirse veriler de gider — Profil › Veri
bölümünden JSON yedek almak mümkün.

**Arkadaşlarım birbirinin verisini görür mü?**
Hayır. Herkesin kopyası tamamen kendine ait ve birbirinden bağımsız.

**İlk açılışta örnek veriler geliyor.**
Kasıtlı: boş ekran yerine çalışan bir demo görünsün diye. Profil › Veri ›
**Örnek verilere sıfırla**'nın hemen üstündeki dışa/içe aktarma ile kendi
verine geçilebilir; ya da işlemleri silip sıfırdan başlanabilir.

**Sonradan App Store'a çıkarmak istersem?**
Bu kod olduğu gibi [Capacitor](https://capacitorjs.com) ile native iOS
kabuğuna sarılabilir; sıfırdan yazmak gerekmez. Apple Developer Program
üyeliği (yıllık 99 USD) ve bir Mac gerekir.
