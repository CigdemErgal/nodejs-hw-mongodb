# Learning Mode Notes

Bu dosya, ödevi yaparken yazdığımız kodların ne işe yaradığını anlamak için hazırlandı.
Amaç sadece ödevi bitirmek değil, Node.js + Express + MongoDB akışını mantığıyla öğrenmek.

## 1. Bu projede ne yapıyoruz?

Bu projede bir API geliştiriyoruz.
Bu API, `contacts` adlı verilerle çalışıyor.

İki temel endpoint var:

- `GET /contacts`
- `GET /contacts/:contactId`

Yani kullanıcı:

- tüm kişileri isteyebilir
- belirli bir kişiyi id ile isteyebilir

Bu veri MongoDB içinde tutulur.

## 2. Neden katmanlı yapı kullanıyoruz?

Projede kodu tek dosyaya yazmıyoruz.
Çünkü proje büyüdükçe karışır.

Bu yüzden sorumlulukları ayırıyoruz:

- `index.js` uygulamayı başlatır
- `server.js` express ayarlarını yapar
- `routes` gelen URL'leri karşılar
- `controllers` request ve response yönetir
- `services` veritabanı işlemlerini yapar
- `models` verinin şemasını tanımlar
- `utils` yardımcı fonksiyonlar içerir

Bu yapı neden iyidir?

- kod daha okunur olur
- hata bulmak kolaylaşır
- her dosyanın görevi net olur
- ekip çalışmasında düzen sağlar

## 3. Uygulama nasıl başlıyor?

Dosya: `src/index.js`

Burada önce MongoDB bağlantısı kuruluyor, sonra server açılıyor.

Mantık şu:

1. veritabanına bağlan
2. bağlantı başarılıysa server başlat

Neden?

Çünkü server çalışıp veritabanı çalışmazsa, kullanıcı istek gönderdiğinde uygulama eksik cevap verir.
Bu yüzden önce bağlantıyı hazır hale getiriyoruz.

## 4. `setupServer` neden var?

Dosya: `src/server.js`

`setupServer` fonksiyonu Express uygulamasını hazırlar.

Burada:

- `express.json()` ile JSON body okunabilir hale gelir
- `cors()` ile farklı originlerden istek kabul edilir
- `pino-http` ile request logları tutulur
- route'lar bağlanır
- bulunamayan route'lar için `404 Not found` döner

Bu dosyanın işi:
"Sunucuyu kur ve dinlemeye başlat."

## 5. `env()` fonksiyonu neden var?

Dosya: `src/utils/env.js`

Bu fonksiyon `.env` içindeki değerleri okumak için kullanılır.

Örnek:

```js
const PORT = Number(env('PORT', '3000'));
```

Bu ne yapar?

- eğer `.env` içinde `PORT` varsa onu alır
- yoksa `3000` kullanır

Neden faydalı?

- kodun içine sabit bilgi gömmeyiz
- proje farklı ortamlarda kolay çalışır
- eksik değer varsa erkenden hata verir

## 6. Mongo bağlantısı nasıl kuruluyor?

Dosya: `src/db/initMongoConnection.js`

Bu dosyanın görevi sadece MongoDB'ye bağlanmaktır.

Bağlantı kurulunca şu mesaj yazdırılır:

```txt
Mongo connection successfully established!
```

Bu iyi bir pratiktir çünkü uygulamanın hangi aşamada olduğunu görürüz.

## 7. Model nedir?

Dosya: `src/db/models/contact.js`

Model, verinin şeklini tanımlar.

Bizim `Contact` modelimiz şunları içerir:

- `name`
- `phoneNumber`
- `email`
- `isFavourite`
- `contactType`

Burada önemli nokta:

- bazı alanlar zorunludur
- bazı alanların varsayılan değeri vardır
- `contactType` sadece belirli değerlerden biri olabilir

Bu neden önemli?

Çünkü veritabanına yanlış veri gitmesini azaltır.

## 8. Service katmanı neden var?

Dosya: `src/services/contacts.js`

Service katmanı veritabanı ile konuşur.

Örnek:

- tüm contactları getir
- id ile contact getir

Burada HTTP bilgisi olmaz.
Yani `req`, `res` ile ilgilenmez.

Sadece veri işini yapar.

Bu ayrım neden güzel?

Çünkü veritabanı mantığı ile HTTP mantığı birbirine karışmaz.

## 9. Controller ne yapar?

Dosya: `src/controllers/contacts.js`

Controller, request alır ve response döner.

Örnek:

- service'i çağırır
- sonuç varsa `200` döner
- veri yoksa `404` döner

Yani controller:
"İstek geldi, şimdi kullanıcıya hangi cevabı vermeliyim?" sorusunu yönetir.

## 10. Route ne yapar?

Dosya: `src/routes/contacts.js`

Route, URL ile controller'ı eşleştirir.

Örnek:

```js
router.get('/', getContactsController);
router.get('/:contactId', getContactByIdController);
```

Bu ne demek?

- `/contacts` isteği gelirse tüm contactlar döner
- `/contacts/:contactId` isteği gelirse tek contact döner

## 11. İstek akışı nasıl ilerler?

`GET /contacts` geldiğinde sıra şöyledir:

1. istek server'a gelir
2. server `/contacts` route'unu bulur
3. route controller'ı çağırır
4. controller service'i çağırır
5. service model üzerinden MongoDB'den veriyi çeker
6. sonuç controller'a döner
7. controller response üretir

Bu ödevin en önemli mantığı budur.

## 12. `404 Not found` neden ekledik?

Eğer kullanıcı var olmayan bir route'a giderse uygulama boş kalmamalı.

Bu yüzden:

```json
{
  "message": "Not found"
}
```

dönen bir yapı ekledik.

Bu API'yi daha düzenli ve öngörülebilir yapar.

## 13. Neden `lint` ve `prettier` kullanıyoruz?

- `eslint` kod hatalarını erken yakalar
- `prettier` kodu düzenli biçimde yazar

Bu araçlar sayesinde:

- kod daha temiz olur
- hatalar erken görünür
- ekipte herkes benzer stil kullanır

## 14. Bu ödevde öğrendiğim ana fikirler

- Express ile server kurma
- route, controller, service, model ayrımı
- environment variable kullanımı
- MongoDB bağlantısı kurma
- Mongoose schema tanımlama
- API response formatı oluşturma
- 404 hata yönetimi

## 15. Hâlâ dikkat etmem gerekenler

- MongoDB Atlas bağlantısı gerçekten çalışmalı
- `contacts.json` verisi MongoDB'ye aktarılmalı
- endpointler gerçek veriyle test edilmeli
- proje Render'a deploy edilmeli

## 16. Kısa özet

Bu projede amacımız:

"Express ile çalışan, MongoDB'den contact verisi okuyabilen bir REST API oluşturmak."

En önemli düşünce şekli şudur:

- route yolu tanır
- controller cevabı yönetir
- service işi yapar
- model veriyi tanımlar

Bu yapıyı anlarsam, sonraki backend projeleri çok daha kolay gelir.

## 17. Route, controller, service akışını nasıl anladım?

Bir istek geldiğinde akış şöyledir:

1. istek server'a gelir
2. server uygun route'u bulur
3. route controller'ı çağırır
4. controller service'i çağırır
5. service model üzerinden veritabanına gider
6. sonuç geri controller'a döner
7. controller response üretir

Örnek düşünce:

- server yolu tanır
- route hangi fonksiyonun çalışacağını belirler
- controller cevabı hazırlar
- service işi yapar
- model veritabanı yapısını temsil eder

## 18. Controller neden direkt model kullanmıyor?

Controller içine doğrudan `ContactCollection.find()` yazmak mümkün olurdu.
Ama bunu yapmıyoruz.

Neden?

Çünkü controller ile service farklı sorumluluklara sahiptir.

Controller'ın görevi:

- request'i almak
- gerekli bilgiyi okumak
- uygun HTTP status code seçmek
- response dönmek

Service'in görevi:

- veriyi çekmek
- veritabanı işlemini yapmak
- iş mantığını taşımak

Bu ayrımın faydaları:

- kod daha temiz olur
- tekrar kullanım kolaylaşır
- test etmek kolaylaşır
- proje büyüyünce yönetmek kolaylaşır

Kısa akılda tutma yöntemi:

- controller = kullanıcıya ne cevap vereceğim?
- service = bu işi nasıl yapacağım?

## 19. Düz obje ne demek?

Düz obje, normal bir JavaScript nesnesidir.

Örnek:

```js
const contact = {
  name: 'Ayse',
  phoneNumber: '+905551112233',
  email: 'ayse@example.com',
};
```

Bu sadece sıradan bir veridir.

Ama model kullandığımızda bu veri kurallı hale gelir.

Model bize şunları sağlar:

- hangi alanlar zorunlu
- hangi alanın tipi ne
- varsayılan değer var mı
- hangi değerler kabul edilir

Yani:

- düz obje = sadece veri
- model = kurallı veri

## 20. Schema ve model farkı

Bu fark çok önemlidir.

Schema:

- verinin yapısını tanımlar
- alanları belirtir
- tipleri belirler
- kısıtları belirler

Model:

- schema'yı kullanarak oluşturulur
- veritabanı işlemleri yapar
- `find`, `findById`, `create`, `insertMany` gibi işlemleri sağlar

Kısa formül:

- schema = yapı
- model = işlem

Yani `schema.find()` yazmayız.
Çünkü sorgu yapan schema değil, modeldir.

## 21. Neden `GET /contacts/:contactId` için 404 dönüyoruz?

Çünkü burada kullanıcı belirli bir contact ister.

Eğer bu id ile eşleşen kayıt veritabanında yoksa:

- route vardır
- server çalışıyordur
- ama istenen kaynak bulunamamıştır

Bu yüzden `404 Not Found` döneriz.

Bu:

- `200` değildir çünkü veri bulunmamıştır
- `500` değildir çünkü sunucu çökmedi

Yani problem sunucuda değil, istenen kaynağın bulunmamasıdır.

## 22. Neden `PORT` değerini `.env` dosyasından alıyoruz?

Çünkü uygulama her ortamda aynı portta çalışmak zorunda değildir.

Örnek:

- yerelde `3000`
- başka projede `5000`
- Render'da platformun verdiği port

Bu yüzden:

```js
const PORT = Number(env('PORT', '3000'));
```

kullanırız.

Mantık:

- `.env` içinde varsa onu al
- yoksa `3000` kullan

Yani `3000` sabit kural değil, varsayılan değerdir.

## 23. Neden `.env` dosyasını GitHub'a yüklemiyoruz?

Çünkü `.env` içinde gizli bilgiler olur.

Örnek:

- veritabanı kullanıcı adı
- veritabanı şifresi
- gizli anahtarlar
- servis bağlantı bilgileri

Bunlar GitHub'a yüklenirse güvenlik sorunu olur.

Bu yüzden:

- gerçek bilgiler `.env` içinde kalır
- GitHub'a sadece `.env.example` yüklenir

`.env.example` gerçek değerleri içermez.
Sadece hangi değişkenlerin gerektiğini gösterir.

## 24. `GET /contacts` ile `GET /contacts/:contactId` farkı

Bu fark sadece URL farkı değildir.
Dönen veri tipi de farklıdır.

`GET /contacts`:

- tüm contactları ister
- `data` içinde dizi döner

Örnek:

```json
{
  "status": 200,
  "message": "Successfully found contacts!",
  "data": [
    {},
    {}
  ]
}
```

`GET /contacts/:contactId`:

- tek bir contact ister
- `data` içinde tek obje döner

Örnek:

```json
{
  "status": 200,
  "message": "Successfully found contact with id ...!",
  "data": {}
}
```

Kısa özet:

- `/contacts` = liste
- `/contacts/:contactId` = detay

## 25. Neden `req.params.contactId` kullanıyoruz?

Çünkü `contactId`, URL içindeki yol parametresidir.

Örnek:

```txt
/contacts/123
```

Burada `123`, URL'nin dinamik parçasıdır.

Route şu şekilde tanımlanır:

```js
router.get('/:contactId', getContactByIdController);
```

Bu yüzden değer şuradan alınır:

```js
req.params.contactId
```

## 26. `req.params`, `req.query`, `req.body` farkı

Bu fark backend'de çok önemlidir.

### `req.params`

URL yolunun içindeki zorunlu parametreleri taşır.

Örnek:

```txt
/contacts/123
```

Burada:

```js
req.params.contactId === '123'
```

### `req.query`

URL'deki ek seçenekleri taşır.

Örnek:

```txt
/contacts?page=2&limit=10
```

Burada:

```js
req.query.page
req.query.limit
```

Query genelde şunlar için kullanılır:

- sayfalama
- filtreleme
- sıralama

Kısa mantık:

- `params` = hangi kaynak?
- `query` = nasıl getirilsin?

### `req.body`

İstek gövdesindeki veriyi taşır.

Genelde şu isteklerde kullanılır:

- `POST`
- `PUT`
- `PATCH`

Örnek:

Yeni contact eklerken kullanıcı veriyi body içinde yollar.

## 27. Neden `GET` isteğinde `req.body` kullanmıyoruz?

Çünkü bu ödevde `GET /contacts/:contactId` isteğinde aradığımız bilgi URL içindedir.

Örnek:

```txt
/contacts/123
```

Burada id zaten yolun içindedir.
Bu yüzden `req.body` yerine `req.params` kullanırız.

Kısa düşünce:

- URL içindeyse `params`
- `?` işaretinden sonra geliyorsa `query`
- gönderilen veri gövdedeyse `body`

## 28. Seed script ne yapıyor?

Dosya: `src/scripts/seedContacts.js`

Bu scriptin amacı:

- `contacts.json` dosyasını okumak
- MongoDB'ye bağlanmak
- eski kayıtları temizlemek
- yeni kayıtları topluca eklemek

Burada kullanılan önemli işlemler:

- `readFile` dosyayı okumak için
- `JSON.parse` veriyi JavaScript nesnesine çevirmek için
- `deleteMany()` eski kayıtları temizlemek için
- `insertMany()` tüm verileri tek seferde eklemek için

Bu neden kullanışlı?

- aynı veriyi tekrar tekrar yüklemek kolay olur
- arayüz yerine kodla veri eklemeyi öğreniriz
- seed işlemi otomatikleşir

## 29. `deleteMany()` ve `insertMany()` neden kullandık?

`deleteMany()`:

- collection içindeki eski kayıtları temizler

`insertMany()`:

- birden fazla kaydı tek seferde ekler

Neden ikisini birlikte kullandık?

Çünkü seed script'i her çalıştığında temiz başlangıç istiyoruz.

Bu sayede:

- veri çoğalıp kopyalanmaz
- test ortamı düzenli kalır

## 30. Bu ödevde en önemli backend mantığı

Bu ödevin kalbi şudur:

- route isteği yakalar
- controller cevabı yönetir
- service işi yapar
- model veriyi temsil eder
- MongoDB veriyi saklar

Eğer bu zinciri anladıysam, sadece bu ödevi değil, sonraki Express projelerini de daha rahat kurabilirim.

## 31. Calistirma kontrol listesi

Bu bolum, projeyi calistirirken hangi sirayla ilerlemem gerektigini hatirlatir.

### 1. `npm run seed`

Amaci:

- `contacts.json` verisini MongoDB'ye aktarmak

Beklenen sonuc:

- `Mongo connection successfully established!`
- `Successfully seeded ... contacts.`

Bu olursa:

- MongoDB baglantisi kurulmustur
- veriler collection'a aktarilmistir

Hata olursa olasi anlamlari:

- `querySrv ...` -> Atlas/DNS baglanti sorunu
- `authentication failed` -> kullanici adi veya sifre hatali
- `Missing: process.env[...]` -> `.env` eksik

### 2. `npm run dev`

Amaci:

- uygulamayi gelistirme modunda baslatmak

Beklenen sonuc:

- `Mongo connection successfully established!`
- `Server is running on port 3000`

Bu olursa:

- uygulama ayaga kalkmistir
- Express ve MongoDB birlikte calisiyordur

### 3. `GET /contacts`

Istek:

```txt
http://localhost:3000/contacts
```

Beklenen response:

```json
{
  "status": 200,
  "message": "Successfully found contacts!",
  "data": []
}
```

Buradaki `data` gercekte contact dizisi olmalidir.

Bu olursa:

- route dogru calisiyor
- controller dogru calisiyor
- service veriyi cekebiliyor

Hata olursa:

- `Not found` -> route baglanmamis olabilir
- bos dizi -> veri import edilmemis olabilir

### 4. `GET /contacts/:contactId`

Once `/contacts` sonucundan bir `_id` alin.
Sonra bu adrese gidin:

```txt
http://localhost:3000/contacts/ID_BURAYA
```

Beklenen response:

```json
{
  "status": 200,
  "message": "Successfully found contact with id ...!",
  "data": {}
}
```

Bu olursa:

- `req.params.contactId` dogru okunuyordur
- `findById()` dogru calisiyordur

Hata olursa:

- `Contact not found` -> o id veritabaninda yok
- `Not found` -> route yanlis olabilir

## 32. Dort adimlik hizli tekrar

- `npm run seed` -> veriyi yukler
- `npm run dev` -> uygulamayi baslatir
- `/contacts` -> listeyi test eder
- `/contacts/:contactId` -> detay endpointini test eder
