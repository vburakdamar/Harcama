<div align="center">

<img src="icon-192.png" width="88" alt="Akış">

# Akış

**Paranın nereye gittiğini gör.**

Gelirini, sabit giderlerini, kredi kartı harcamalarını ve taksitlerini tek yerde
toplayan; ay içindeki para akışını görsel olarak gösteren kişisel finans takipçisi.

### → **[vburakdamar.github.io/Harcama](https://vburakdamar.github.io/Harcama/)** ←

Kurulum yok · üyelik yok · reklam yok · veriler telefonunda kalır

</div>

---

## Ne işe yarar?

Uygulamayı açtığında üç sorunun cevabını saniyeler içinde alırsın:

| | |
|---|---|
| **Bu ay ne kadar harcadım?** | Gerçekleşen harcama, planlanan ödemeler ve bu aya düşen taksitler ayrı ayrı |
| **Param en çok nereye gitti?** | Gelirden kategorilere, kategorilerden alt kategorilere akan interaktif para akışı diyagramı |
| **Ayın kalanında ne bekliyor?** | Yaklaşan ödemeler zaman çizelgesi ve ay sonu tahmini |

## Öne çıkan özellikler

**Doğal dille harcama ekleme**
Uzun formlar doldurmak yerine ne harcadığını yaz, gerisini uygulama halleder:

```
"migros 850"                          → 850 ₺ · Market › Süpermarket · bugün
"dün taksiye 400 tl"                  → 400 ₺ · Ulaşım › Taksi · dün
"15 ağustosta zara 2350 tl"           → 2.350 ₺ · Alışveriş › Giyim · 15 Ağustos
"nike 6000 tl garanti karttan 3 taksit" → 3 × 2.000 ₺ · Garanti · Alışveriş › Ayakkabı
```

Tutar, tarih, işletme, kategori, ödeme yöntemi, kart ve taksit sayısı mesajdan çıkarılır.
Bir kategoriyi düzelttiğinde uygulama bunu öğrenir; o işletmeyi bir daha aynı yere yazar.

**Toplu harcama girişi**  
Hızlı ekle → Toplu içe aktar: CSV/TSV dosyası seç veya satırları yapıştır. Tarih,
Açıklama ve Tutar sütunlarıyla başlayan bir tablo kullan. Örn. `15.06.2026;Migros;850,25`.
Önizlemede satırları düzenleyebilir, seçebilir ve olası tekrarları kontrol edebilirsin.
Yalnızca TL ve tek çekim giderler içindir; iade, borç ödemesi ve taksitleri ayrı ele al.
Dosya tarayıcıda okunur, bir sunucuya gönderilmez.

**Fiş fotoğrafından harcama taslağı**  
Hızlı ekle → Fotoğraf ile çek veya galeriden seç. İşletme, fiş tarihi ve toplamı
otomatik önerilir; belirsiz alanları sen tamamlarsın. Ekranda kontrol edip
**Fiş harcamasını kaydet** demeden bir işlem oluşturulmaz. İlk sürüm TL fişler
içindir ve ürün satırlarını kalem kalem aktarmayı amaçlamaz. Fotoğraf
tarayıcıda işlenir, yüklenmez ve uygulama tarafından saklanmaz.
OCR motoru ve Türkçe dil dosyası indirilirken internet gerekir.
Tarama için uygulamayı web üzerinden veya localhost'ta aç (dosya önizlemesi değil).

**Para akışı diyagramı**
Gelirinden başlayıp kategorilere dağılan bir Sankey diyagramı. Çizgi kalınlığı harcanan
tutarı temsil eder; bir kategoriye dokununca toplam tutarı, oranı, işlem sayısı ve en
yüksek harcamaları açılır. Alt kategori kırılımına geçilebilir.

**Doğru taksit ve kredi kartı mantığı**
Çoğu takip uygulamasının yanlış yaptığı yer burası:

- 18.000 ₺'lik 9 taksitli alışveriş, satın alma ayına 18.000 ₺ olarak yazılmaz — her aya yalnızca **2.000 ₺** düşer
- Henüz gelmemiş taksitler ayrı bir **"gelecek yükümlülük"** olarak takip edilir
- Kredi kartı ekstresini ödemek **gider değildir**, borç kapatmadır — aynı harcama iki kez sayılmaz
- Kapanmış ekstre, açık dönem ve sonraki dönem taksitleri ayrı görünür. Ekstre hesabı kayıtlarına dayanır; tutarı bankanın ekstresiyle karşılaştır.

**Sabit giderler**
Kirayı, faturaları, abonelikleri bir kez tanımla; her ay otomatik işlensin. Bitiş tarihi
verebilirsin (Türkiye'de kira sözleşmeleri gibi) — süresi dolduğunda uygulama seni uyarır,
sessizce sonsuza kadar devam ettirmez. Bir gideri dondurabilir veya iptal edebilirsin;
geçmiş kayıtların silinmez.

**Gerçekleşen ile planlanan ayrımı**
Ayın 10'undayken 25'inde ödenecek kira "harcandı" olarak gösterilmez. Gerçekleşen ve
planlanan her ekranda birbirinden ayrı durur.

**Bütçeler — zorunlu değil**
İstersen toplam aylık bütçe, istersen sadece birkaç kategoriye bütçe koy, istersen hiç
kullanma. Kullanım oranı %50 / 75 / 90 / 100 eşiklerinde renk değiştirir.

**Analizler**
Günlük ve haftalık harcama trendi, en yüksek 5 harcama, en sık alışveriş yaptığın yerler,
nakit / banka kartı / kredi kartı dağılımı, sabit-değişken gider oranı, geçen aya göre
kategori bazlı değişim ve ay sonu tahmini.

## Kurulum

Telefonda uygulama gibi çalışsın istiyorsan:

**iPhone** — Linki **Safari**'de aç → Paylaş → **Ana Ekrana Ekle**
**Android** — Chrome'da aç → menü (⋮) → **Uygulamayı yükle**

> iPhone'da "Ana Ekrana Ekle" seçeneği yalnızca Safari'de görünür. WhatsApp veya Instagram
> içindeki tarayıcıdan açtıysan önce "Safari'de aç" demen gerekir.

Ana ekrana ekledikten sonra tam ekran açılır, adres çubuğu görünmez ve internet olmadan
da çalışır.

İlk açılışta iki seçenek sunulur: **kendi verinle başla** veya **örnek verilerle gez**.
Örnek verilerle başlasan bile Profil › Veri'den tek dokunuşla temizleyebilirsin.

Kurulum sihirbazı 5 kısa adım — hepsi atlanabilir:

1. **Adın** — sadece selamlamalarda kullanılır
2. **Gelirin** — tutar ve ayın kaçında yattığı
3. **Sabit giderlerin** — Kira, Elektrik, Netflix gibi şablonlara dokun, tutarı gir
4. **Kredi kartın** — limit, hesap kesim ve son ödeme günü
5. **Devam eden taksitlerin** — aşağıya bak

### Geçmişten devir

Uygulamayı ayın ortasında kullanmaya başlayan biri sıfırdan başlamıyor: 5 ay önce aldığı
telefonun 7 taksiti daha var. Kurulumun son adımında (ve sonradan Profil › Kartlarım ›
**Devam eden taksit ekle**) bunu girebilirsin — aylık taksit, toplam taksit sayısı ve kaç
tanesinin ödendiği yeterli.

Uygulama geçmiş taksitleri ödenmiş sayar, kalanları doğru aylara dağıtır, kart borcuna
ekler ve "gelecek taksit yükü" hesabına katar. Bütün alışverişi geriye dönük yeniden
girmene gerek kalmaz.

## Gizlilik

Sunucu yok, hesap yok, analitik yok. Bütün kayıtlar tarayıcının kendi deposunda
(`localStorage`) tutulur ve cihazdan hiç çıkmaz. Kimse — bu repo'nun sahibi dahil —
verilerini göremez.

Bunun bedeli: tarayıcı verileri temizlenirse kayıtlar da gider. Profil › Veri bölümünden
Profil → Veri → **Yedek indir (JSON)** ile dosya olarak yedek al. Aynı bölümden
dosyayı seçerek veya eski JSON metnini yapıştırarak, içeriği kontrol edip onayladıktan sonra geri yükleyebilirsin.

## Teknik

Uygulama tek bir `index.html` dosyasında ve çalışma zamanında sıfır bağımlılıkla çalışır. Framework yok, build adımı yok,
paket yöneticisi yok. Sankey diyagramı dahil bütün grafikler elle üretilen SVG.

| Dosya | |
|---|---|
| `index.html` | Uygulamanın tamamı (HTML + CSS + JS) |
| `manifest.webmanifest` | PWA tanımı — ana ekrandan tam ekran açılış |
| `sw.js` | Service worker — offline çalışma ve otomatik güncelleme |
| `icon-*.png`, `apple-touch-icon.png` | Uygulama ikonları |

**Veri modeli:** `Income`, `Expense`, `Category`, `CreditCard`, `InstallmentPlan`,
`Installment`, `RecurringExpense`, `Budget`, `PaymentAccount`, `CardPayment`.
İleride banka entegrasyonu veya birikim hedefi eklenebilecek şekilde tasarlandı.

### Kendi kopyanı yayınlamak

1. Bu repo'yu fork'la
2. Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `(root)` → Save
3. Birkaç dakika içinde `https://KULLANICI-ADIN.github.io/REPO-ADI/` yayında

### Güncelleme yaparken

`index.html`'i değiştirdikten sonra `sw.js` içindeki sürüm numarasını artır:

```js
const CACHE = 'akis-v1';   // → 'akis-v2'
```

Aksi halde bazı kullanıcılarda eski sürüm önbellekte kalabilir.

## Testler

`node --test test/*.test.cjs` ile ekstre, toplu giriş, yedekleme ve fiş kontrollerini çalıştır.

## Yol haritası

- [x] Devam eden taksitleri geçmişten devralma
- [x] CSV/TSV ile tek çekim harcamaları önizleyerek toplu ekleme
- [x] Fiş fotoğrafından düzenlenebilir harcama taslağı (işletme, tarih, toplam)
- [ ] Fişteki ürünleri kalem kalem aktarma
- [ ] Birikim hedefleri
- [ ] Çoklu para birimi

---

<div align="center">
<sub>Türkçe finansal alışkanlıklar düşünülerek yapıldı — süreli kira sözleşmeleri, taksitli alışveriş, kart ekstresi mantığı.</sub>
</div>
