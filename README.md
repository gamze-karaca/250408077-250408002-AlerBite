# AlerBite · Sofra Atlası

Türkiye’nin yedi bölgesinden ve ortak ev mutfağından 128 fotoğraflı tarifi bir araya getiren, Türkçe bir React Native uygulaması. Expo SDK 58, React Native 0.88 ve Expo Router kullanır.

## Kullanım

İlk açılışta yerel bir hesap oluştur, mevcut hesabına giriş yap veya misafir olarak keşfet. Defter simgesi tarifi pişirmek üzere saklar. Kalp simgesi favorilerine ekler. **Defterim → Tarif ekle** yoluyla fotoğraf, malzeme miktarları ve hazırlama adımlarını girerek kendi tarifini kaydedebilirsin.

**Keşfet** ekranında tarif adı, malzeme, kategori ve yöreye göre ara. Süre filtresiyle birlikte **Bugün ne pişirsem?** düğmesi, seçimlerine uyan tariflerden birini açar. Profilindeki alerjen tercihleri keşif listesini ve önerileri süzer. Tarif ayrıntısında porsiyonu değiştirerek malzemeleri ölçeklendirebilir, hazırladıklarını işaretleyebilir ve pişirme modunda adımları tek tek izleyebilirsin.

## Geliştirme ortamı

Node.js 24 ve npm ile doğrulandı. Proje klasöründe çalıştır:

~~~sh
npm ci
npm start
~~~

Android veya iOS için SDK 58 ile uyumlu Expo istemcisini kullan. Tarayıcı sürümünü açmak için `npm run web` çalıştır.

## Tek dosyalık sürüm

~~~sh
npm run standalone
~~~

`dist/Sofra-Atlasi.html` dosyası bir masaüstü tarayıcısında doğrudan açılır. Tarifler, görseller, uygulama kodu ve yazı tipleri dosyanın içindedir. Bu sürüm aynı React Native ekranlarını React Native Web ile çalıştırır.

## Veriler

- Hesap, tarif ve favoriler cihazda saklanır. Her hesap ve misafir profili ayrı bir deftere sahiptir. Parolalar bcrypt ile tuzlanmış özet olarak tutulur. E-posta, cihazdaki hesabın kullanıcı adıdır.
- Mobil uygulama AsyncStorage, tarayıcı sürümü yerel depolama kullanır. HTML dosyasının konumu veya tarayıcı profili değişirse önceki kayıtlara erişim değişebilir. Uygulama verilerini silmek defteri de siler.
- `src/data/foods.txt` gramaj esaslı hesap için ortalama protein, karbonhidrat ve yağ değerlerini içerir. Tarif gramajları ve toplam porsiyon sayısı ile kişi başına makrolar hesaplanır. Enerji için 4/4/9 katsayıları kullanılır. Bunlar yaklaşık değerlerdir. Kızartmalarda yağ miktarı porsiyona katıldığı tahmin edilen miktardır.
- Alerjen etiketleri tarifte listelenen malzemelerden türetilir. Kişisel tariflerde paket üzerinde görülen ek alerjenler seçilebilir. Ürün markası, hazır bileşenler ve çapraz temas için ürün etiketini ve hazırlama ortamını ayrıca değerlendirmek gerekir. Alerjen sınıflaması için [Tarım ve Orman Bakanlığının rehberi](https://tekirdag.tarimorman.gov.tr/Lists/Duyuru/Attachments/218/160822%20%281%29.pdf).
- Bölge ve yöreler keşif rotalarıdır. Birden fazla bölgede yapılan yemekler de bulunur. Uzun ön ıslatma, soğutma ve bekleme süreleri hazırlama adımlarında belirtilir.
- Katalog görselleri bu proje için yapay zekâyla üretildi. [Görsel ve yazı tipi bilgileri](scripts/NOTICE.md).

## Denetimler

~~~sh
npm run catalog
npm run lint
npm run typecheck
npx expo export --platform all --output-dir native-export
~~~

Katalog üreticisi tarif sayısını, adların benzersizliğini, malzeme referanslarını ve 128 görselin varlığını kontrol eder. Metin kaynakları `src/data/` altında tutulur. Tarif bilgileri değiştirildikten sonra `npm run catalog` ile uygulamanın JSON verisini yenile.
