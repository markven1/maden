# MERKEZE YOLCULUK v3 — Tam Oyun (3 Bölüm)

Nizam & Efe'nin dedelerinin izinde, kasabadan dünyanın merkezine uzanan
yolculuğu. Telefonda tam ekran, çevrimdışı çalışan bir PWA.

## Hayatta Kalma Katmanı
- **♥ Can:** 3 kalp; yarasa, gölge sürüngeni ve düşen sarkıtlar vurur.
  Sıfırlanırsan son **mola taşına** dönersin (kıvılcımların düştüğü yerde bekler).
- **Fener yağı:** mağarada azalır, ışık çemberi daralır — kav mantarıyla doldur.
- **Kaynak & üretim:** lif/odun/kav/şifa otu topla → çantadan **meşale** (ışık + düşman yavaşlatır),
  **ip** (tamir), **şifa çayı** (+1♥). B2'de kırık merdiveni tamir edip kestirme aç.
- **Dash = silah:** yarasa 1, sürüngen 2 vuruş.

## BÖLÜM 4 — MERKEZDE HAYAT ∞
Hikâyeyi bitirince açılır. Gündüz topla-üret, gece dalga dalga saldırıyı atlat.
Skor = gece×100 + av×5 + kıvılcım. Rekorun kaydedilir. (Arcade mod: ortasında kayıt yok.)

## Bölümler
1. **KASABA** — dedenin defter sayfalarını topla, kasabalıya yardım et
2. **DÜNYANIN BOĞAZI** — iple obruğa in, feneri bul, Madenci Veli'yle konuş
3. **MERKEZ** — kristal sütunları uyandır, köprüyü kur... ve kavuşma

Oyun **her 3 saniyede ve uygulamayı kapatınca otomatik kaydedilir**; "DEVAM ET" kaldığın karodan açar. Bölüm bitince sonraki açılır. Süre, kıvılcım yüzdesi ve 🏅 başarımlar bölüm sonunda görünür.

## Kontroller
- **Yürüme:** ekranın sol yarısına bas & sürükle
- **Etkileşim:** "!" görünce sağ yarıya dokun
- **İp/merdiven:** üzerindeyken yukarı-aşağı sürükle
- **Küçük çıkıntılar:** otomatik tırmanılır
- **Zıpla:** sağ alttaki ▲ (basılı tut: yüksek, erken bırak: kısa)
- **Konuş/Al:** yakındayken ▲ tuşu "!"e dönüşür
- **DASH:** ⚡ tuşu ya da hızlı fiske (havada 1 hak) — yarasanın içinden geçersen STİL
- **Kıvılcımlar ✦:** yol boyunca topla; combo yap, %100'ü kovala
- **Çarpılırsan:** kıvılcım düşürürsün, hızlıca geri kap (Sonic usulü)
- **Diyalog:** dokun = ilerlet, ⏭ = sahneyi atla
- **Çanta + görev listesi:** sağ üstteki 🎒
- **Müzik/Ses:** duraklat (Ⅱ) menüsünden açılıp kapanır

## iPhone'a Kurulum (GitHub Pages)
1. github.com → yeni repo (public), adı örn. `merkez`
2. Bu klasördeki TÜM dosyaları repoya yükle
   (index.html, sw.js, manifest.json, 3 ikon, bu dosya)
3. Repo → Settings → Pages → Branch: `main`, klasör `/root` → Save
4. 1-2 dk sonra: `https://KULLANICIADIN.github.io/merkez/`
5. iPhone Safari'de aç → Paylaş → **Ana Ekrana Ekle**
6. Ana ekrandaki simgeden aç: tam ekran + çevrimdışı çalışır

## Güncelleme yüklersen
Repoya yeni dosyaları it; telefonda uygulamayı kapat-aç.
(sw.js içindeki CACHE adı "merkez-v3" — ileride v4 yaparsan adı değiştir,
eski önbellek otomatik silinir.)

İyi yolculuklar. Çay demlenince dönersiniz.
