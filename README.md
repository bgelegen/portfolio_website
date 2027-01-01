# Batuhan Gelegen: kişisel portfolyo

[batuhangelegen.dev](https://batuhangelegen.dev) sitesinin kaynak kodu. HTML, CSS ve JavaScript; derleme adımı ve dış bağımlılık yoktur.

## Çalıştırma

```bash
python -m http.server 5501
```

Ardından `http://localhost:5501` adresini açın.

## İçeriği düzenleme

| Ne | Nerede |
|---|---|
| Projeler, deneyim, yetkinlikler (iki dil yan yana) | `js/data.js` |
| Diğer Türkçe metinler, iletişim bilgileri, SEO etiketleri | `index.html` |
| Diğer İngilizce metinler | `js/i18n.js` |
| Renkler ve yazı tipleri | `css/styles.css`, en üstteki `:root` |
| Özgeçmiş | `assets/Batuhan_Gelegen_CV.pdf` |
| Portre | `assets/batuhan_gelegen.avif` (saydam arka planlı, sitede) ve `.jpg` (arama motorları için) |

- `lead: true` olan projeler geniş, diğerleri "Diğer projeler" altında kart olarak gösterilir.
- Bir dosyayı değiştirdiğinizde `index.html` içindeki `?v=210` sayısını artırın; ziyaretçiler böylece yeni sürümü görür.
- Dosyalar küçültülmeden yüklenir, ayrıca `.min` sürümü üretmeniz gerekmez.

## Teklif formu

Form [Web3Forms](https://web3forms.com) üzerinden e-posta gönderir. Gönderim sınırları `js/main.js` içindeki `LIMIT` değerleridir.

## Yazı tipleri

Source Serif 4 ve Public Sans, SIL Open Font License ile `assets/fonts` içinde sunulur.
