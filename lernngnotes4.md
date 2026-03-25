# Learning Notes 4

## Middleware tablosu

### `GET /contacts`
- Middleware: ekstra middleware yok
- Neden: URL'de `contactId` yok, body doğrulaması da gerekmiyor.

### `GET /contacts/:contactId`
- Middleware: `isValidId`
- Neden: Bu route URL'den bir `contactId` alır. Kullanici gecersiz bir MongoDB id'si gonderebilir. Once id formatini kontrol ederiz, sonra controller calisir.

### `POST /contacts`
- Middleware: `validateBody(createContactSchema)`
- Neden: Yeni contact olustururken kullanicinin gonderdigi `req.body` verisinin dogru formatta oldugunu kontrol ederiz.

### `PATCH /contacts/:contactId`
- Middleware: `isValidId`, `validateBody(updateContactSchema)`
- Neden: Bu route hem URL'den id alir, hem de body'de guncelleme verisi alir. Bu yuzden hem id'yi hem body'yi kontrol ederiz.

### `DELETE /contacts/:contactId`
- Middleware: `isValidId`
- Neden: Silme islemi belirli bir id ile yapilir. Gecersiz id ile database'e gitmeden once hata donmek daha dogrudur.

## `isValidId` ne ise yarar?

Bu middleware sadece URL'deki `contactId` degerine bakar.

Ornek:

```http
GET /contacts/67d2a4f9c1b2e34a56789012
```

Buradaki son kisim `contactId`'dir.

Express bunu su alana koyar:

```js
req.params.contactId
```

Biz neden kontrol ediyoruz?

- Cunku kullanici gecerli olmayan bir id gonderebilir.
- Ornek: `abc`, `123`, `test`
- Bunlar MongoDB `ObjectId` formati degildir.

Bu durumda controller'a ve database'e gitmeden once hatayi yakalamak isteriz.

Temel mantik:

```js
const { contactId } = req.params;

if (!isValidObjectId(contactId)) {
  return next(createHttpError(400, 'Invalid contact ID'));
}

next();
```

Yani:
- id gecersizse `400 Bad Request`
- id gecerliyse devam

## `validateBody` ne ise yarar?

Bu middleware `req.body` icindeki veriyi kontrol eder.

Mantik su:
- kullanici veri gonderir
- biz "bu veri dogru formatta mi?" diye bakariz
- dogruysa devam ederiz
- yanlissa hata doneriz

En basic dusunce:

```js
export const validateBody = (schema) => (req, _res, next) => {
  const { error } = schema.validate(req.body);

  if (error) {
    return next(createHttpError(400, error.message));
  }

  next();
};
```

Burada:
- `schema` = Joi kurallari
- `req.body` = kullanicinin gonderdigi veri
- `error` = veri kurallara uymuyorsa dolu gelir
- `next()` = siradaki middleware veya controller'a gec

## Neden `validateBody(schema)` fonksiyon donduruyor?

Cunku her route'un kurali farkli olabilir.

Ornek:

```js
validateBody(createContactSchema)
validateBody(updateContactSchema)
```

`POST` ve `PATCH` ayni kurallara sahip degildir. Bu nedenle tek middleware yazip disaridan farkli schema veriyoruz.

## Joi ne yapiyor?

Joi, gelen verinin nasil gorunmesi gerektigini tanimlamaya yarar.

Ornek:

```js
Joi.object({
  name: Joi.string().min(3).max(20).required(),
});
```

Bu su demek:
- body bir obje olmali
- `name` alani olmali
- `name` string olmali
- en az 3, en fazla 20 karakter olmali

## Mongoose schema ile Joi schema farki

Bu konu basta cok karisabiliyor.

### Mongoose schema
- Dosya: `src/db/models/contact.js`
- Amac: MongoDB'deki model yapisini tanimlar

### Joi schema
- Dosya: `src/validation/contact.js`
- Amac: API'ye gelen istegin body verisini kontrol eder

Kisa fark:
- Mongoose = veritabani modeli
- Joi = istek dogrulamasi

## `createContactSchema` nasil dusunuldu?

Modeldeki alanlara baktik:

- `name` -> required
- `phoneNumber` -> required
- `email` -> optional
- `isFavourite` -> optional, default degeri var
- `contactType` -> required

Odevin ek kurali:
- string alanlarda min `3`
- string alanlarda max `20`

Bu yuzden `createContactSchema`'de:
- `name` required
- `phoneNumber` required
- `contactType` required
- `email` optional
- `isFavourite` optional

`contactType` icin sadece belirli degerler gecerli:

```js
Joi.string().valid('work', 'home', 'personal').required()
```

## `updateContactSchema` neden farkli?

`POST` yeni kayit olusturur. Bu yuzden zorunlu alanlar gerekir.

`PATCH` ise mevcut kaydi gunceller. Kullanici sadece bir alani gonderebilir.

Ornek:

```json
{
  "name": "Ahmet"
}
```

Bu `PATCH` icin gecerli olmalidir.

Bu nedenle `updateContactSchema`'de:
- alanlar vardir
- ama `required()` yoktur

Fakat bos obje de kabul edilmemeli:

```json
{}
```

Bu durumda guncellenecek bir sey yoktur.

Bu yuzden:

```js
Joi.object({
  ...
}).min(1);
```

Yani obje icinde en az 1 alan olmali.

## Alan isimlerinde neden birebir eslesme onemli?

Joi'de yazdigimiz alan isimleri modelle ayni olmali.

Dogru ornekler:
- `phoneNumber`
- `isFavourite`

Yanlis ornekler:
- `phone`
- `isFavorite`

Neden?

Cunku validation kurali ile model alani ayni seyi temsil etmeli. Isim farkliysa dogrulama yanlis alana uygulanmis olur.

## Copilot neden bazen yanlis onerir?

Copilot genelde benzer projelere gore tahmin yapar.

Bu projede sunlar yanlis cikmisti:
- `phone` yazmasi
- `email`'i required yapmasi
- `contactType`'i atlamasi
- min/max kurallarini eklememesi

Buradaki ders:
- Copilot kodu uretebilir
- ama sen modelle birebir uyup uymadigini kontrol etmelisin

## Route'lara middleware ekleme mantigi

Son durumda dusunce su oldu:

```js
router.get('/:contactId', isValidId, ctrlWrapper(getContactByIdController));

router.post(
  '/',
  validateBody(createContactSchema),
  ctrlWrapper(createContactController),
);

router.patch(
  '/:contactId',
  isValidId,
  validateBody(updateContactSchema),
  ctrlWrapper(patchContactController),
);

router.delete('/:contactId', isValidId, ctrlWrapper(deleteContactController));
```

Route'ta birden fazla middleware olabilir.

`PATCH` icin sira:
1. `isValidId`
2. `validateBody(updateContactSchema)`
3. controller

Yani once URL kontrol edilir, sonra body kontrol edilir, en son is mantigi calisir.

## Bu adimda ne ogrendim?

- Middleware, controller'dan once calisan ara katmandir
- `validateBody`, body verisini kontrol eder
- `isValidId`, URL'deki id'yi kontrol eder
- Joi ile istek dogrulamasi yapilir
- `POST` ve `PATCH` icin farkli schema gerekir
- Alan isimleri modelle birebir ayni olmalidir
- Gecersiz veri varsa controller'a gitmeden hata donmek daha dogrudur

## Pagination nedir?

Pagination, tum veriyi tek seferde donmek yerine parca parca donmektir.

Ornek:
- 100 contact varsa hepsini tek response'ta yollamak yerine
- bir sayfada sadece belirli sayida kayit doneriz

Bu daha duzenli ve daha verimlidir.

## `GET /contacts` icin pagination mantigi

Bu adimda iki query parametresi kullanildi:
- `page`
- `perPage`

Ornek:

```http
GET /contacts?page=2&perPage=10
```

Bu su anlama gelir:
- 2. sayfayi istiyorum
- her sayfada 10 kayit olsun

## `req.query` neden sayiya cevrildi?

`req.query` ile gelen degerler string olur.

Ornek:

```js
req.query.page // "2"
```

Ama biz matematiksel hesap yapacagimiz icin sayiya cevirdik:

```js
const parsedPage = Number(page);
const parsedPerPage = Number(perPage);
```

## En onemli formul: `skip`

Pagination'in temel mantigi:

```js
skip = (page - 1) * perPage
```

Ornek:
- `page = 1`, `perPage = 10` -> `skip = 0`
- `page = 2`, `perPage = 10` -> `skip = 10`
- `page = 3`, `perPage = 10` -> `skip = 20`

Bu bize kac kaydi atlamamiz gerektigini soyler.

## MongoDB tarafinda nasil uygulandi?

```js
ContactCollection.find()
  .skip((page - 1) * perPage)
  .limit(perPage);
```

Burada:
- `skip(...)` = onceki kayitlari atla
- `limit(...)` = bu sayfada kac kayit donecegini belirle

## `totalItems` neden gerekli?

Kullanicinin sadece mevcut sayfadaki veriyi degil, toplam kac kayit oldugunu da bilmesi gerekir.

Bu nedenle:

```js
const totalItems = await ContactCollection.countDocuments();
```

## `totalPages` nasil hesaplandi?

```js
const totalPages = Math.ceil(totalItems / perPage);
```

Ornek:
- `totalItems = 6`
- `perPage = 4`
- `totalPages = 2`

## `hasPreviousPage` ve `hasNextPage` ne ise yarar?

Bu alanlar API kullanan kisinin gezinmesini kolaylastirir.

Mantik:

```js
const hasPreviousPage = page > 1;
const hasNextPage = page < totalPages;
```

Yani:
- 1. sayfadaysan onceki sayfa yok
- son sayfadaysan sonraki sayfa yok

## Service neden obje dondurdu?

Sayfalandirma eklenince sadece contact listesi yetmedi.

Ek olarak su bilgileri de donmek gerekti:
- mevcut sayfa
- sayfa boyutu
- toplam kayit sayisi
- toplam sayfa sayisi
- onceki ve sonraki sayfa bilgisi

Bu nedenle service su tipte bir sonuc dondurdu:

```js
{
  data,
  page,
  perPage,
  totalItems,
  totalPages,
  hasPreviousPage,
  hasNextPage
}
```

## Controller ve service gorev ayrimi

### Controller
- `req.query` degerlerini alir
- `page` ve `perPage` degerlerini okur
- service'i cagirir
- response dondurur

### Service
- veritabani sorgusunu yapar
- pagination hesaplarini yapar
- sonucu hazirlar

## Sorting nedir?

Sorting, gelen verilerin hangi siraya gore dizilecegini belirlemektir.

Ornek:
- isimlere gore A'dan Z'ye
- isimlere gore Z'den A'ya

Bu adimda `GET /contacts` rotasina sorting eklendi.

## Kullanilan query parametreleri

- `sortBy`
- `sortOrder`

Ornek:

```http
GET /contacts?sortBy=name&sortOrder=asc
```

Bu su anlama gelir:
- `name` alanina gore sirala
- artan sirada getir

## `sortOrder` neden varsayilan olarak `asc` alindi?

Cunku odev bunu istiyor.

Bu nedenle controller'da:

```js
const { sortBy, sortOrder = 'asc' } = req.query;
```

Boylece kullanici `sortOrder` gondermese bile sistem varsayilan olarak artan siralama yapabilir.

## MongoDB sorting mantigi

MongoDB ve Mongoose tarafinda siralama genelde su sekilde yapilir:

```js
.sort({ name: 1 })
```

veya

```js
.sort({ name: -1 })
```

Burada:
- `1` = artan siralama
- `-1` = azalan siralama

## Neden `sortOrder` degerini `1` veya `-1`'e cevirdik?

Cunku query parametresi olarak gelen deger metindir:
- `asc`
- `desc`

Ama MongoDB sayisal yon bekler.

Bu nedenle:

```js
const sortValue = sortOrder === 'desc' ? -1 : 1;
```

Mantik:
- `desc` ise `-1`
- degilse `1`

## Neden once `query` degiskeni olusturduk?

Ilk basta direkt:

```js
ContactCollection.find()
```

diye gidiyorduk.

Ama sorting bazen var, bazen yok.

Bu nedenle query'yi once bir degiskene aldik:

```js
const query = ContactCollection.find();
```

Sonra ihtiyaca gore sorting ekledik:

```js
if (sortBy) {
  query.sort({ [sortBy]: sortValue });
}
```

Bu yontem daha esnektir.

## `[sortBy]` neden koseli parantezle yazildi?

Cunku alan adi sabit degil, disaridan geliyor.

Ornek:
- `sortBy = 'name'`
- `sortValue = 1`

Bu durumda:

```js
{ [sortBy]: sortValue }
```

su objeye donusur:

```js
{ name: 1 }
```

Yani bu "dinamik property" mantigidir.

## Sorting ve pagination birlikte nasil calisti?

Mantik sirasi sunun gibi:

1. query olusturuldu
2. `sortBy` varsa sorting eklendi
3. sonra `skip(...)` ile onceki kayitlar atlandi
4. sonra `limit(...)` ile bu sayfadaki kayit sayisi sinirlandi

Bu sayede hem siralama hem sayfalandirma ayni anda calisabildi.

## Filtering nedir?

Filtering, verilerin belirli bir kosula gore suzulmesidir.

Ornek:
- sadece `work` tipindeki contact'lar
- sadece favori olan contact'lar
- hem `work` hem de favori olan contact'lar

Bu adimda `GET /contacts` rotasina filtreleme eklendi.

## Kullanilan query parametreleri

- `type`
- `isFavourite`

Ornek:

```http
GET /contacts?type=work
GET /contacts?isFavourite=true
GET /contacts?type=home&isFavourite=false
```

## `type` neden direkt `type` alanina yazilmadi?

Cunku modelde alanin adi `type` degil, `contactType`.

Bu nedenle:

```js
if (type) {
  filter.contactType = type;
}
```

Yani query parametresi ile model alani arasinda esleme yapildi.

## `isFavourite` neden boolean'a cevrildi?

`req.query` icinden gelen degerler string olur.

Ornek:
- `"true"`
- `"false"`

Ama modeldeki `isFavourite` alani boolean'dir:
- `true`
- `false`

Bu nedenle:

```js
filter.isFavourite = isFavourite === 'true';
```

Boylece:
- `"true"` -> `true`
- `"false"` -> `false`

## Neden `filter` objesi olusturduk?

Filtre bazen sadece `type`, bazen sadece `isFavourite`, bazen de ikisi birden olabilir.

Bu nedenle once bos bir obje olusturduk:

```js
const filter = {};
```

Sonra gelen query parametrelerine gore bu objeyi doldurduk.

Bu yontem, filtreleri parca parca kurmayi kolaylastirir.

## `filter` neden once hazirlandi?

Bu cok onemliydi.

Eger query'yi filtre hazirlanmadan once olustursaydik, sorgu bos filtreyle calisirdi.

Dogru sira:
1. `filter` olustur
2. filtre alanlarini ekle
3. `countDocuments(filter)` yap
4. `find(filter)` yap

Yani once kosullar, sonra sorgu.

## `totalItems` neden filtreli sayildi?

Ornek:

```http
GET /contacts?type=work
```

Bu durumda response icindeki `data` yalnizca `work` contact'lari icermelidir.

Bu nedenle `totalItems` de tum koleksiyonu degil, sadece `work` contact'larini saymalidir.

Bu yuzden:

```js
const totalItems = await ContactCollection.countDocuments(filter);
```

Eger filtresiz saysaydik, response icindeki sayi bilgileri veriyle uyusmazdi.

## Filtering, sorting ve pagination birlikte nasil calisti?

Bu adimda uc farkli mantik ayni query ustunde birlesti:

1. once `filter` hazirlandi
2. sonra `find(filter)` ile filtreleme uygulandi
3. `sort(...)` ile siralama eklendi
4. `skip(...)` ve `limit(...)` ile sayfalandirma uygulandi

Bu siralama sayesinde hepsi birlikte dogru sekilde calisti.
