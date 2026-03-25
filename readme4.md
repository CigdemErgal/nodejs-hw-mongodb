# Homework 4 Notes

## Adim 1

### Odev gerekliligi
- `hw3-crud` dalindan `hw4-validation` dali olustur.
- Gorevi `hw4-validation` dalinda yap.

### Bu adimda yapilan
- `hw4-validation` branch'ine gecildi.

## Adim 2

### Odev gerekliligi
- Uygulamada giris verilerinin dogrulamasini gelistir.
- Dogrulama semasini arguman olarak alacak ve request body dogrulamasi icin middleware dondurecek `validateBody` fonksiyonunu olustur.
- `POST /contacts` ve `PATCH /contacts/:contactId` rotalarina dogrulama ekle.
- MongoDB modelinin ozelliklerine gore `/db/models/contact.js` dosyasina uygun dogrulama semalari olustur.
- String alanlar icin minimum uzunluk `3`, maksimum uzunluk `20` olsun.
- ID'nin gecerliligini kontrol etmek icin `isValidId` middleware'i ekle.
- ID ile calisan tum rotalarda `isValidId` kullan.

### Bu adimda yapilan

#### 1. `validateBody` middleware'i eklendi
- Dosya: `src/middlewares/validateBody.js`
- Gorevi: `req.body` verisini Joi semasi ile kontrol etmek
- Hata varsa `400 Bad Request` donmek
- Hata yoksa `next()` ile devam etmek

#### 2. Joi dogrulama semalari olusturuldu
- Dosya: `src/validation/contact.js`

Olusturulan semalar:
- `createContactSchema`
- `updateContactSchema`

`createContactSchema` mantigi:
- `name` zorunlu
- `phoneNumber` zorunlu
- `contactType` zorunlu
- `email` opsiyonel
- `isFavourite` opsiyonel
- Tum string alanlarda `min(3)` ve `max(20)` var

`updateContactSchema` mantigi:
- Tum alanlar opsiyonel
- Ama bos obje gonderilemez
- Bu nedenle schema sonunda `.min(1)` kullanildi

#### 3. `isValidId` middleware'i eklendi
- Dosya: `src/middlewares/isValidId.js`
- Gorevi: `req.params.contactId` degerinin MongoDB ObjectId formatinda olup olmadigini kontrol etmek
- Gecersizse `400 Bad Request`
- Gecerliyse `next()`

#### 4. Route'lara middleware baglandi
- Dosya: `src/routers/contacts.js`

Eklenenler:
- `POST /contacts` -> `validateBody(createContactSchema)`
- `PATCH /contacts/:contactId` -> `isValidId`, `validateBody(updateContactSchema)`
- `GET /contacts/:contactId` -> `isValidId`
- `DELETE /contacts/:contactId` -> `isValidId`

### Bu adimda ogrenilen mantik
- `validateBody` body verisini kontrol eder
- `isValidId` URL parametresindeki id'yi kontrol eder
- `POST` ve `PATCH` ayni validation kurallarina sahip degildir
- Joi schema alan isimleri Mongoose model alanlariyla birebir ayni olmalidir

## Adim 3

### Odev gerekliligi
- `GET /contacts` rotasina sayfalandirma ekle.
- Query parametreleri:
- `page` -> sayfa numarasi, varsayilan `1`
- `perPage` -> sayfadaki oge sayisi, varsayilan `10`
- Sunucu yanitinda `data` ozelligi su alanlari icermeli:
- `data`
- `page`
- `perPage`
- `totalItems`
- `totalPages`
- `hasPreviousPage`
- `hasNextPage`

### Bu adimda yapilan

#### 1. Controller'da query parametreleri alindi
- Dosya: `src/controllers/contacts.js`
- `req.query` icinden `page` ve `perPage` alindi
- Varsayilan degerler `1` ve `10` olarak verildi
- Gelen degerler `Number(...)` ile sayiya cevrildi

#### 2. Service katmaninda sayfalandirma uygulandi
- Dosya: `src/services/contacts.js`
- MongoDB sorgusunda `.skip(...)` ve `.limit(...)` kullanildi
- Kullanilan temel formul: `(page - 1) * perPage`

#### 3. Toplam sayi bilgileri hesaplandi
- `totalItems` icin `countDocuments()` kullanildi
- `totalPages` icin `Math.ceil(totalItems / perPage)` kullanildi
- `hasPreviousPage` ve `hasNextPage` degerleri hesaplandi

#### 4. Response formati odev yapisina uygun hale getirildi
- Service artik sadece contact listesi degil, pagination bilgileriyle birlikte obje donduruyor
- Controller bu objeyi `data` icine koyarak odevde istenen yapiyi donduruyor

### Bu adimda ogrenilen mantik
- `req.query` degerleri string gelir
- Pagination icin bu degerleri sayiya cevirmek gerekir
- Controller request/response ile ilgilenir
- Service veri cekme ve hesaplama mantigini ustlenir

## Adim 4

### Odev gerekliligi
- `GET /contacts` rotasi icin iletisimleri isme gore siralama imkani ekle.
- Query parametreleri:
- `sortBy` -> hangi ozellige gore siralanacagini belirler
- `sortOrder` -> siralama yonu, `asc` veya `desc`
- Varsayilan `sortOrder` degeri `asc` olmali

### Bu adimda yapilan

#### 1. Controller'da sorting query parametreleri alindi
- Dosya: `src/controllers/contacts.js`
- `req.query` icinden `sortBy` ve `sortOrder` alindi
- `sortOrder` icin varsayilan deger olarak `asc` verildi

#### 2. Sorting parametreleri service katmanina gonderildi
- `getAllContacts` fonksiyonu artik pagination verileriyle birlikte `sortBy` ve `sortOrder` da aliyor

#### 3. Service katmaninda MongoDB sorting eklendi
- Dosya: `src/services/contacts.js`
- `sortOrder` degeri `asc` ise `1`, `desc` ise `-1` olarak yorumlandi
- `sortBy` varsa query'ye `.sort({ [sortBy]: sortValue })` eklendi

#### 4. Pagination ve sorting birlikte calisacak sekilde korundu
- Once query hazirlandi
- Gerekirse sorting eklendi
- Sonra `.skip(...)` ve `.limit(...)` ile sayfalandirma uygulandi

### Bu adimda ogrenilen mantik
- Sorting bilgisi de query parametresi olarak gelir
- MongoDB'de artan siralama `1`, azalan siralama `-1` ile temsil edilir
- Dinamik alan adlari icin `[sortBy]` kullanilir

## Adim 5

### Odev gerekliligi
- `GET /contacts` rotasi icin filtreleme imkani ekle.
- Query parametreleri:
- `type` -> `contactType` alaninin degeri
- `isFavourite` -> contact'in favori olup olmadigi

### Bu adimda yapilan

#### 1. Controller'da filtre query parametreleri alindi
- Dosya: `src/controllers/contacts.js`
- `req.query` icinden `type` ve `isFavourite` degerleri alindi
- Bu degerler `getAllContacts` fonksiyonuna gonderildi

#### 2. Service katmaninda `filter` objesi olusturuldu
- Dosya: `src/services/contacts.js`
- `type` gelirse `filter.contactType = type` yapildi
- `isFavourite` gelirse string deger boolean'a cevrildi

#### 3. Filtre, hem veri cekme hem toplam sayi hesaplamada kullanildi
- `ContactCollection.find(filter)` ile filtrelenmis kayitlar cekildi
- `ContactCollection.countDocuments(filter)` ile filtrelenmis toplam kayit sayisi hesaplandi

#### 4. Filtering, sorting ve pagination birlikte korunmus oldu
- Once filtre hazirlandi
- Sonra toplam sayi ve query bu filtreyle kuruldu
- Ardindan sorting ve pagination uygulandi

### Bu adimda ogrenilen mantik
- Query parametresinden gelen boolean degerler string olur
- `type` query parametresi modeldeki `contactType` alanina eslenir
- `totalItems` filtreli veriyle uyumlu olmalidir
