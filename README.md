# Beşgen

5. sınıf dersleri için internetsiz çalışan telefon uygulaması. Matematik (32 konu), Fen Bilimleri (24), Türkçe (25), Sosyal Bilgiler (22), İngilizce (26) ve Din Kültürü (21). Sıradaki işler: `YOL.md`.

- **Akış:** önce tahmin, kısa anlatım kartları, dokunarak deneme, beş soru, yazılı sorusu, özet.
- **Beşgen:** ilk denemede bilinen her soru bir köşeyi doldurur. Dört köşe konuyu geçirir, eksik köşeler yeniden sorulur.
- **Tekrar:** yanlış soru 1 gün sonra, ardından 3 gün sonra geri gelir.
- **Yazılı provası:** seçilen temalardan 10 soru, ipucu yok, sonuç en sonda.
- **Sorular:** 645 hazır soru, 355 soru üreteci (sayıları her seferinde değişir).

Konu sırası ve sınırlar: MEB Matematik (5-8) ve Fen Bilimleri (3-8) Dersi Öğretim Programları (2026), 5. sınıf. Resmî bir MEB uygulaması değildir. Reklam ve hesap yok, ilerleme yalnız cihazda durur. Adsız kullanım sayısı GoatCounter'a gider, Gelişim > Ayarlar bölümünden kapanır. Yazı tipi: Lexend (SIL OFL 1.1).

## Dosyalar
`mat-1.js`, `mat-2.js`, `fen.js`, `turkce.js`, `sosyal.js`, `ing.js`, `din.js` içerik · `cizim.js`, `fen-cizim.js` çizimler · `lab.js`, `fen-lab.js`, `turkce-lab.js`, `sosyal-lab.js`, `ing-lab.js`, `din-lab.js` etkinlikler · `sosyal-harita.js` harita verisi (iller: turkey-map-react, MIT; ülkeler: Natural Earth) · `gelistirici.js` bütün sayfaları gezme ve not alma ekranı · `cekirdek.js` motor · `karalama.js` karalama kâğıdı · `bildir.js` hata bildirme · `sayac.js` adsız kullanım sayısı

## v11.5 (1 Ocak 2027)

- Adsız kullanım sayısı: açılan konu, anlatım ve oyun, biten sorular, yanlış yapılan soru. Ad ve yazılan cevap gönderilmez. Çerez yok, dış kod yok, kapatılabilir.

## v11.4.1 (30 Aralık 2026)

- Hata e-postasının konusunda ve ilk satırında uygulama adı ile sürüm yazar.

## v11.4 (30 Aralık 2026)

- **Hataları gönder** artık adresi ve metni hazır bir e-posta açar.
- Yedek alma ve geri yükleme kaldırıldı. `yedek.js` yerine `bildir.js`.

## v11.3.1 (30 Aralık 2026)

- "Bu soruda hata mı var?" ders sonundaki "Şimdi sen söyle" sorusuna ve Türkiye Kâşifi sorularına da eklendi.

## v11.3 (30 Aralık 2026)

- **"Bu soruda hata mı var?"** Cevaptan sonra her sorunun altında, prova ve deneme sonuçlarında her cevabın içinde. Soru, uygulamanın cevabı ve öğrencinin cevabı Gelişim sayfasında birikir, "Hataları gönder" ile paylaşılır. Öğrencinin adı yazılmaz.
- **Yedek:** Gelişim sayfasında "Yedek al" ilerlemeyi dosya olarak paylaşır ya da indirir, "Yedekten geri yükle" yeni telefonda açar. Dosya yüklenmeden önce denetlenir ve onay istenir.
- Tarayıcıdan ilerlemeyi kalıcı saklaması istenir.
- Yeni dosya: `yedek.js`.

## v11.2 (30 Aralık 2026)

- **Oyunların hepsi baştan açık.** Dosya, bölüm, seviye ve şehir kilitleri kalktı. Beşgen Fethi, üçten az konu bitmişse okulda bu haftaya kadar işlenen konulardan da sorar.

## v11.1 (30 Aralık 2026)

- **Dedektif** artık doğal yönden oynanır: öğrenci ipucuna uyan kartlara dokunur, uymayanlar kendiliğinden düşer.

## v11.0 (30 Aralık 2026)

- **Oyun bölümü:** Alt menüde yeni sekme, beş oyun.
  - **Beşgen Fethi:** 24 bölgeli haritada soru bilerek bölge alınır, yanlışta sis yayılır. Yanlışlar tekrar listesine girer. Yarıda bırakılınca kaldığı yerden sürer.
  - **Türkiye Kâşifi:** Tarım, hayvancılık, iklim, yer altı ve gezi başlıklarında 43 keşif. Önce bölge, sonra şehir. Yanlışta yön tarifi verir.
  - **Dedektif:** Konulara bağlı 18 dosya. Sona kalan bulunur, cevap her seferinde değişir.
  - **Sayı Avı:** Verilen sayılarla hedefe ulaşma, üç seviye. Her hedefin çözümü vardır.
  - **Robot Parkuru:** Üç bölgede 15 bölüm.
- **Kendiliğinden büyüyen soru havuzu:** Oyunlar yalnız anlatımı bitirilen ya da köşesi dolan konulardan sorar (`ogr`, `havuz`).
- Yeni dosyalar: `oyun.js`, `oyun-veri.js`.

## v10.1 (30 Aralık 2026)

İçerik ve kullanım incelemesinden sonraki düzeltme sürümü.

- **Ders içerikleri:** Yedi derste bilgi, yazım ve anlatım düzeltmeleri. Din Kültürü'nde uygulaması ayrılan yerlere Şafii notu eklendi.
- **Robot tahtası:** Bir bloğa dokununca yeni blok onun altına girer. Bloklar numaralı, tekrar sayısı − ve + ile değişir, "Baştan" geri alınabilir. Harita uzun kodda ekranda kalır.
- **Yazılı provası** yarıda bırakılınca kaybolmaz. "Önceki" düğmesi ve boş soru uyarısı eklendi.
- **Geri tuşu** konu adımından konu sayfasına döner, karalama kâğıdı açıksa önce onu kapatır. Anlatım kaldığı adımdan sürer.
- Silme işlemleri ayrı düğmeyle onay ister. Yeni soru açılırken gelen ikinci dokunuş cevap sayılmaz.
- Sahne yazılarında görünen `*` ve `~` işaretleri, harita kenarında kesilen il adları ve küçük metinler düzeltildi.

## v10.0 (30 Aralık 2026)

- **Yedinci ders: Bilişim Teknolojileri ve Yazılım.** MEB programındaki 6 tema, 26 konu: bilişim ve hayatımız, dijital ürün tasarımı, ağlar, etik ve güvenlik, yapay zekâ, yazılım ve kodlama. Toplam 176 konu.
- **Robot kodlama tahtası:** Öğrenci ileri, dön, tekrarla ve "yol kapalıysa dön" bloklarını dizer, robot satır satır çalıştırır. Hatalı kodu onarma ve en az blokla çözme görevleri var.
- **Piksel boyama** (satır kodundan resim) ve **VE, VEYA, DEĞİL lambaları**.
- 26 konuda hikâyeli, sesli anlatım ve 78 hareketli sahne.
- Ortak deneme altı dersle sürüyor, Bilişim soruları yazılı provasında seçilebilir.
- Yeni dosyalar: `bilisim-lab.js`, `bilisim.js`, `anlatim-bil.js`, `hareket-bil.js`.

## v9.6 (30 Aralık 2026)

- **Din Kültürü ders anlatımı:** 21 konunun hikâyesi, kart anlatımları ve akılda kalsın bölümü yazıldı. Böylece altı dersin hepsinde konu önce anlatılıyor, soru sonra geliyor.
- **63 hareketli sahne:** Güneş'i sürükleyip namaz vakitlerini görmek, bir rekâtın hareketlerini sürüklemek, caminin bölümlerini tanımak, sekiz köşeli yıldızı kareden kurmak gibi.
- Peygamberler, aileleri ve melekler hiçbir sahnede çizilmez. Arapça okunuşlar seslendirilmez.
- "Hz." kısaltmasında cümlenin ikiye bölünmesi düzeltildi, sesli okumada "Hazreti" denir.
- Yeni dosyalar: `anlatim-din.js`, `hareket-din.js`.

## v9.5 (30 Aralık 2026)

- **İngilizce ders anlatımı:** 26 konunun hikâyesi, kart anlatımları ve akılda kalsın bölümü yazıldı. Anlatım Türkçe, içindeki İngilizce sözler İngilizce sesle okunur.
- **57 konuşan sahne:** Resme dokununca cümle değişir ve İngilizce okunur, yanında ayrı ses düğmesi vardır. Örnek: saatin kolunu çevirmek, kediyi kutunun içine, üstüne, altına koymak, s harfinin does'a zıplaması.
- Yeni dosyalar: `anlatim-ing.js`, `hareket-ing.js`.

## v9.4 (30 Aralık 2026)

- **Sosyal Bilgiler ders anlatımı:** 22 konunun hikâyesi, kart anlatımları ve akılda kalsın bölümü yazıldı.
- **73 hareketli Sosyal sahnesi:** Çök, kapan, tutun; haritada gezilen iller ve komşu ülkeler; zaman makinesi; Çatalhöyük evine damdan girmek; gelir ve gider musluğu. Komşu iller sahnesi öğrencinin seçtiği ile göre değişir.
- Yeni dosyalar: `anlatim-sos.js`, `hareket-sos.js`.

## v9.3 (30 Aralık 2026)

- **Türkçe ders anlatımı:** 25 konunun hikâyesi, kart anlatımları ve akılda kalsın bölümü yazıldı.
- **66 hareketli Türkçe sahnesi:** Virgülü kaydırıp anlamı değiştirmek, sözcüğü hecelerine ayırmak, sayfayı daraltıp satır sonunda bölmek, topu uzaklaştırıp bu, şu, o demek. Resme dokununca sıradaki duruma geçilir.
- Karttaki başka bir "Dinle" düğmesine basınca ders sesi susar.
- Yeni dosyalar: `anlatim-tur.js`, `hareket-tur.js`.

## v9.2 (30 Aralık 2026)

- **Fen Bilimleri ders anlatımı:** 24 konunun hikâyesi, kart anlatımları ve akılda kalsın bölümü yazıldı.
- **59 hareketli Fen sahnesi:** Ay'ı yörüngesinde gezdirip evresini görmek, lambayı yaklaştırıp gölgeyi büyütmek, pistonu itip havayı sıkıştırmak, anahtarı kapatıp ampulü yakmak. Tanecikler ve elektrik kendiliğinden hareket eder.
- Yeni dosyalar: `anlatim-fen.js`, `hareket-fen.js`.

## v9.1 (30 Aralık 2026)

- **Hareketli çizimler:** Matematiğin 32 konusunda 89 sahne. Sahne kart açılınca kendi oynar, sonra öğrenci resmi parmağıyla ya da alttaki çubukla değiştirir, altyazı anında güncellenir. Örnek: açıyı açıp kapatmak, üçgenin köşelerini koparıp dizmek, karıncayı çevrede yürütmek, grafiğin alt katlarını gömmek.
- Açılış hikâyelerine resim eklendi.
- Yeni dosya: `hareket.js` (`HRK[konu][kart]`, tek sayıya bağlı çizim).

## v9.0 (30 Aralık 2026)

- **Ders anlatımı yenilendi.** Anlatım artık soruyla başlamaz. Akış: açılış hikâyesi, kart kart anlatım (kısa not "Defterine" kutusunda), akılda kalsın, kapat ve hatırla, en sonda ders sorusu.
- **Sesli ders:** Telefon anlatımı cümle cümle okur, okunan cümle belirginleşir. "Durdur" seçimi hatırlanır.
- Matematiğin 32 konusunun anlatımı yazıldı. Öbür derslerde yeni akış çalışır, anlatım metinleri sırayla eklenecek.
- Yeni dosyalar: `anlatim.js` (akış ve ses), `anlatim-mat.js` (metinler: `ANL[konu] = [hikâye, [kart anlatımları], [başlık, akılda kalsın]]`).

## v8.0 (30 Aralık 2026)

- **Ortak deneme:** Altı dersten 18 ya da 36 soru, okulda bu haftaya kadar işlenen konulardan. Süre yok, sorular arasında gezilir, yarıda bırakılıp aynı sorulardan sürer. Sonuçta ders ders durum, geçen denemeyle kıyas ve bütün çözümler var.
- **Emin değilim işareti:** Sonuçta "emindin ama yanlış çıktı" ve "emin değildin ama bildin" sayıları görünür.
- **Haftalık plan:** Öğrenci günlerini seçer. Her güne bir zorlandığı konu ve başka dersten bir sıradaki konu düşer, her işin nedeni yazar. Kalan işler dağıtılabilir, yeni haftada plan kendiliğinden kurulur.
- **Dinle düğmesi:** Matematik, Fen, Türkçe ve Sosyal anlatım kartlarını telefon sesli okur.
- Alt menüdeki "Yazılı", "Sınav" oldu. Yeni dosya: `deneme.js`.

## v7.0 (30 Aralık 2026)

- **Desenin:** Geçilen her konu, beşgenlerden oluşan bir döşemeye (Kahire döşemesi) parça ekler. Sıra öğrencinin kendi çalışma sırasıdır. Parçaya dokununca konusu görünür, desen resim olarak kaydedilir.
- **Dolan beşgen:** İlk denemede bilinen sorunun köşesi anında dolar. Telefonda hareket azaltma açıksa canlandırma çalışmaz.
- **Beş renk teması:** Deniz, Orman, Mercan, Lavanta, Grafit.
- **Kendi rekorları:** Geçen hafta ile bu hafta, seçilen haftalık gün hedefi, en iyi gün, üst üste hatasız soru, en iyi yazılı, en hızlı kelime yarışı. Başkasıyla karşılaştırma yok.
- Ana ekran, Dersler ve Gelişim yenilendi, ders simgeleri çizildi. "Büyükler için" bölümü katlanır oldu.
- Yeni dosya: `arayuz.js`.

## v6.0 (30 Aralık 2026)
Din Kültürü eklendi: 5 ünite, 21 konu. Sure ve dua kartları, ayet sıralama, cami bölümlerini bulma, cami haritası, kavram yarışı. Altı ders tamamlandı.

## v5.0 (30 Aralık 2026)
İngilizce eklendi: 8 tema, 26 konu. Sözler ve cümleler dokununca telefonun İngilizce sesiyle okunur. Kelime yarışı (kişisel rekor), mesajlaşma, cümle kurma, dinleme, saat kurma, canavar yapma ve giydirme etkinlikleri. Yazarak cevaplanan sözcük soruları.

## v4.0 (30 Aralık 2026)
Sosyal Bilgiler eklendi: 6 öğrenme alanı, 22 konu. Öğrenci ilini seçer, komşularını ve yönleri kendi haritasında bulur. Komşu ülkeler ve medeniyetler haritası, zaman şeridi, bütçe etkinliği. Ayarlara ad değiştirme, geliştirici ekranı.

## v3.0 (30 Aralık 2026)
Türkçe eklendi: 5 beceri alanı, 25 konu. Yeni etkinlikler: sözcük işaretleme, noktalama yerleştirme, cümle sıralama, heceleme. Okuma parçaları özgündür, "Dinle" düğmesiyle telefonun Türkçe sesiyle okunur.

## v2.0 (30 Aralık 2026)
Uygulama çok dersli oldu. Fen Bilimleri eklendi: 7 ünite, 24 konu, 8 yeni sanal deney. Ana sayfada en uzun süredir çalışılmayan ders öne gelir. Yazılı provası ve gelişim sayfası iki dersi de kapsar.

## v1.0 (30 Aralık 2026)
İlk sürüm: matematik.
