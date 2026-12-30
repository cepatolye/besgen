# Yol haritası

Kaynak: MEB'in 2026-2027'de 5. sınıfta uygulanan Türkiye Yüzyılı Maarif Modeli programları.

| Aşama | Ders | Üniteler | Durum |
| --- | --- | --- | --- |
| 1 | Matematik | 7 tema, 32 konu | v1.0, bitti |
| 2 | Fen Bilimleri | 7 ünite, 24 konu | v2.0, bitti |
| 3 | Türkçe | 5 beceri alanı, 25 konu (okuduğunu anlama, söz varlığı, dil yapıları, yazım ve noktalama, yazma) | v3.0, bitti |
| 4 | Sosyal Bilgiler | 6 öğrenme alanı, 22 konu, il ve komşu ülke haritaları | v4.0, bitti |
| 5 | İngilizce | 8 tema, 26 konu, seslendirme ve kelime yarışı | v5.0, bitti |
| 6 | Din Kültürü ve Ahlak Bilgisi | 5 ünite, 21 konu | v6.0, bitti |
| 7 | Arayüz | 4. sınıf ile LGS arası ton: beşgen dolma animasyonu, büyüyen desen, kendi rekorları, renk teması | v7.0, bitti |
| 8 | Bütün dersler | Ortak deneme, zayıf konuya göre haftalık plan, anlatım kartlarını sesli okuma | v8.0, bitti |
| 9 | Ders anlatımı | Hikâyeli, sesli anlatım: Matematik bitti (v9.0), 89 hareketli sahnesiyle (v9.1). Fen bitti, 59 sahneyle (v9.2). Türkçe bitti, 66 sahneyle (v9.3). Sosyal bitti, 73 sahneyle (v9.4). İngilizce bitti, 57 sahneyle (v9.5). Din Kültürü bitti, 63 sahneyle (v9.6). Altı ders tamam | bitti |
| 10 | Bilişim Teknolojileri ve Yazılım | 6 tema, 26 konu, 78 sahne. Robot kodlama tahtası, piksel boyama, mantık anahtarları | v10.0, bitti |
| 11 | Düzeltmeler | İçerik ve kullanım incelemesi v10.1'de işlendi. Kalan: Kemal'in notları, gerçek öğrenciyle deneme | sürüyor |
| 12 | Oyunlar | Beşgen Fethi, Türkiye Kâşifi, Dedektif, Sayı Avı, Robot Parkuru. Yeni konu eklenince Fetih kendiliğinden kullanır; Dedektif dosyası için `oyun-veri.js` içindeki `DOSYA`ya kayıt eklenir | v11.0, bitti |
| 13 | Güven | Soruda hata bildirme, ilerleme yedeği | v11.3, bitti |

## Yeni ders ekleme
1. `ders.js`: `DERS.push({id,ad,i,r,tkv})`, `TEMA.push({ders,id,ad,alt,r,ev})`, `KONU.push({...})`. Örnek: `fen.js`.
2. Konu alanları: `m` tahmin sorusu · `kart` [çizim, başlık, metin] · `bal` ["p" pratik yol ya da "d" hata, metin] · `lab` [etkinlik, veri, yönerge] · `q` sorular · `u` üreteçler · `sz` kelime yarışı listesi [resim, İngilizce, Türkçe] · `oz` özet · `y` yazılı sorusu.
3. Soru: `[soru, ["doğru","yanlış|neden yanlış"], açıklama, {v,ip,b}]` ya da `[soru, sayı, açıklama, {...}]`. Cevap düz metinse öğrenci yazar. `~söz~` dokununca İngilizce okunur. İlk seçenek hep doğru, uygulama karıştırır.
4. Konu ve tema kimlikleri benzersiz olmalı, yayından sonra değişmemeli (ilerleme bunlarla kayıtlı).
5. Ders rengi `DRN` ve simgesi `IKN` (`arayuz.js`), anlatım `ANL`, sahneler `HRK`, giriş resmi `HGR`.
6. `index.html` ve `sw.js` listelerine dosyayı ekle, `sw.js` sürümünü artır, `SIRADA` listesinden dersi çıkar.
