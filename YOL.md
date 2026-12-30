# Yol haritası

Kaynak: MEB'in 2026-2027'de 5. sınıfta uygulanan Türkiye Yüzyılı Maarif Modeli programları.

| Aşama | Ders | Üniteler | Durum |
| --- | --- | --- | --- |
| 1 | Matematik | 7 tema, 32 konu | v1.0, bitti |
| 2 | Fen Bilimleri | 7 ünite, 24 konu | v2.0, bitti |
| 3 | Türkçe | Beceriye göre: okuduğunu anlama, söz varlığı, dil yapıları (isim, fiil, sıfat, zamir), yazım ve noktalama, yazma. Program temaları: Oyun Dünyası, Atatürk'ü Tanımak, Duygularımı Tanıyorum, Geleneklerimiz, İletişim ve Sosyal İlişkiler, Sağlıklı Yaşıyorum | sırada |
| 4 | Sosyal Bilgiler | Birlikte Yaşamak, Evimiz Dünya, Ortak Mirasımız, Yaşayan Demokrasimiz, Hayatımızdaki Ekonomi, Teknoloji ve Sosyal Bilimler | |
| 5 | İngilizce | School Life, Classroom Life, Personal Life, Family Life, Life in the Neighbourhood & City, Life in the World, Life in Nature, Life in the Universe & Future | |
| 6 | Din Kültürü ve Ahlak Bilgisi | Allah İnancı, Namaz, Kur'an-ı Kerim, Peygamber Kıssaları, Mimarimizde Dinî Motifler | |
| 7 | Bütün dersler | Ortak deneme, zayıf konuya göre haftalık plan, sesli okuma | |

## Yeni ders ekleme
1. `ders.js`: `DERS.push({id,ad,i,r,tkv})`, `TEMA.push({ders,id,ad,alt,r,ev})`, `KONU.push({...})`. Örnek: `fen.js`.
2. Konu alanları: `m` tahmin sorusu · `kart` [çizim, başlık, metin] · `bal` ["p" pratik yol ya da "d" hata, metin] · `lab` [etkinlik, veri, yönerge] · `q` sorular · `u` üreteçler · `oz` özet · `y` yazılı sorusu.
3. Soru: `[soru, ["doğru","yanlış|neden yanlış"], açıklama, {v,ip,b}]` ya da `[soru, sayı, açıklama, {...}]`. İlk seçenek hep doğru, uygulama karıştırır.
4. Konu ve tema kimlikleri benzersiz olmalı, yayından sonra değişmemeli (ilerleme bunlarla kayıtlı).
5. `index.html` ve `sw.js` listelerine dosyayı ekle, `sw.js` sürümünü artır, `SIRADA` listesinden dersi çıkar.
