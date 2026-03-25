# README03

## Odev Ozeti

Bu dalda (`hw3-crud`) contacts API uygulamasi CRUD seviyesine tasindi.
Eklenen ana yetenekler:

- yeni contact olusturma
- mevcut contact guncelleme
- mevcut contact silme
- merkezi hata yonetimi
- route/controller/service ayriminin netlestirilmesi

## Kullanilan Yapi

```text
src/
  controllers/
  db/
    data/
    models/
  middlewares/
  routers/
  scripts/
  services/
  utils/
```

## Endpointler

### `GET /contacts`

Tum contactlari getirir.

### `GET /contacts/:contactId`

Tek bir contact getirir.
Kayit yoksa `404 Contact not found`.

### `POST /contacts`

Gerekli alanlar:

- `name`
- `phoneNumber`
- `contactType`

Opsiyonel alanlar:

- `email`
- `isFavourite`

Basarili response:

```json
{
  "status": 201,
  "message": "Successfully created a contact!",
  "data": {}
}
```

### `PATCH /contacts/:contactId`

Var olan bir kaydi kismi olarak gunceller.
Kayit yoksa `404 Contact not found`.

Basarili response:

```json
{
  "status": 200,
  "message": "Successfully patched a contact!",
  "data": {}
}
```

### `DELETE /contacts/:contactId`

Kaydi siler.
Basarili durumda `204 No Content` doner.
Kayit yoksa `404 Contact not found`.

## Hata Yonetimi

- `src/middlewares/notFoundHandler.js`
- `src/middlewares/errorHandler.js`
- `src/utils/ctrlWrapper.js`

Bu yapi sayesinde:

- olmayan route'lar `404 Route not found`
- olmayan contact'lar `404 Contact not found`
- beklenmeyen hatalar `500 Something went wrong`

## Local Calistirma

```bash
npm install
npm run seed
npm run dev
```

## Kontrol Listesi

1. `.env` dosyasi olusturuldu mu?
2. `MONGODB_URI` eklendi mi?
3. `npm run seed` hatasiz gecti mi?
4. `npm run dev` ile sunucu kalkti mi?
5. Tum endpointler Postman veya Bruno ile denendi mi?

## Teslim Icin Gerekli Linkler

Bu kisim mentor tesliminde doldurulmalidir:

- GitHub branch linki: `https://github.com/CigdemErgal/nodejs-hw-mongodb/tree/hw3-crud`
- Render deployment linki: `https://nodejs-hw-mongodb-xrpo.onrender.com/`

## Not

Odevi hazir kod ezberiyle degil, mantikla tekrar etmek icin detayli anlatim dosyasi:

- `LEARNINGNOTES03.md`
