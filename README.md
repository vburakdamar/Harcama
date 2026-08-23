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


