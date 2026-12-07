# Akuvox & Akubela kullanıcı portalı — V2.4.250 GitHub Ready (aday)

Yalnız kullanıcı portalı. Yönetici HTML, özel Drive kimlikleri, PDF kopyaları ve tam arşiv bu klasöre dahil değildir. 94 mevcut model (93 varsayılan kapsam), 157 filtre, 6 proje şablonu korunur.

## Yayın öncesi
- Bu aday mevcut katalogdan çıkarılan görselleri içerir. Üretici görsellerinin ve teknik içeriklerin yeniden yayımlama izni/lisansı henüz doğrulanmamıştır; izinleri kontrol etmeden herkese açık yayın yapmayın.
- PDF dosyaları yayın paketinde yoktur; belge adı/önceki sayfa bilgisi ve resmî site bağlantıları gösterilir. Çevrimdışı datasheet filtresi artık açık paketteki belge bulunabilirliğini ifade eder.
- GitHub Pages tüm gönderilen statik içeriği sunar; gizli bilgi eklemeyin.

## GitHub Pages kurulumu
1. ZIP içeriğini çıkarın. İçindeki **index.html** ile `assets`, `images`, `data`, `documents`, `modules`, `.nojekyll` dosya/klasörlerini deponun köküne yükleyin. ZIP dosyasını değil içeriğini yükleyin.
2. GitHub Desktop veya Git ile commit/push edin.
3. Depoda Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save.
4. Yayın URL'sini Pages ekranından alın. Model kartı, filtreler, proje sihirbazı, görseller ve kaynak kaydını kontrol edin.

Yerel önizleme: `python -m http.server 8000` komutunu bu klasörde çalıştırıp `http://localhost:8000/` adresini açın. Yerel dosyaya çift tıklamak yerine HTTP kullanın. Proje seçimleri tarayıcıya özeldir; JSON ile aktarılabilir.

## Dosyalar
- `assets/css`, `assets/js`: sırası korunan CSS/JS; eski ürün kartı kodu ayrı dosyalara çıkarıldı.
- `images`: içerik karmasına göre tekilleştirilen mevcut görseller.
- `modules`: filtre motoru ve proje sihirbazının mevcut ortak çalışma kodu.
- `data`: inceleme için veri kopyaları; çalışma zamanı kart verileri ve indeks ilgili JS dosyalarındadır. JSON'u tek başına değiştirmek çalışma zamanı verisini değiştirmez.
- `documents`: özel PDF'lere gitmeyen belge kayıt sayfası.

Bu paket teknik ürün ön seçimidir, saha uyumluluğu onayı değildir.

Resmî yayın yönergesi: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
