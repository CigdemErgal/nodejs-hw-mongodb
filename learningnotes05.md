# HW5 Auth Learning Notes

Bu dosya, odevi ezberlemeden anlamak icin tutuluyor.
Her adimda 3 soruya cevap veriyoruz:

1. Gorev ne istedi?
2. Biz ne yazdik?
3. Neden o sekilde yazdik?

---

## Adim 1 - Baslangic ve branch

Gorev ne istedi?

- Odevi hw5-auth branchinde yapmak.
- Var olan proje ustune auth ozellikleri eklemek.

Biz ne yaptik?

- Calismayi hw5-auth branch mantiginda baslattik.
- Adim adim not tutmak icin bu dosyayi olusturduk.

Neden boyle yaptik?

- Ayrik branch, degisiklikleri guvenli yonetir.
- Not tutmak, neden-sonuc iliskisini guclendirir.

---

## Adim 2.1 - User modeli

Gorev ne istedi?

User modelinde su alanlar:

- name: string, required
- email: string, email, unique, required
- password: string, required
- createdAt ve updatedAt

Biz ne yazdik?

- Mongoose ile userSchema tanimlandi.
- name required string eklendi.
- email required + unique string eklendi.
- password required string eklendi.
- timestamps true acilarak createdAt ve updatedAt otomatik yapildi.
- users koleksiyonu icin model export edildi.

Neden boyle yazdik?

- name: kullaniciyi tanimlamak icin temel alan.
- email unique: ayni email ile ikinci kaydi engellemek icin.
- password required: login icin zorunlu veri.
- timestamps: kaydin olusma ve guncellenme zamanini otomatik takip etmek icin.

Not:

- Email alaninda format dogrulama da istenir. Bunu schema seviyesinde match veya validate ile eklemek iyi pratiktir.

---

## Adim 2.2 - Session modeli

Gorev ne istedi?

Session modelinde su alanlar:

- userId: string, required
- accessToken: string, required
- refreshToken: string, required
- accessTokenValidUntil: Date, required
- refreshTokenValidUntil: Date, required

Biz ne yazdik?

- `src/db/models/session.js` dosyasinda sessionSchema tanimlandi.
- userId alani ObjectId olarak yazildi, users koleksiyonuna baglandi.
- accessToken ve refreshToken alanlari required string olarak eklendi.
- accessTokenValidUntil ve refreshTokenValidUntil alanlari required Date olarak eklendi.
- timestamps true ve versionKey false ayarlari schema options bolumune yazildi.
- sessions koleksiyonu icin SessionCollection export edildi.

Neden boyle yazdik?

- userId baglantisi, oturumun hangi kullaniciya ait oldugunu net tutar.
- access ve refresh token ayri alanlarda tutulunca guvenlik akislarini yonetmek kolaylasir.
- token bitis tarihleri olmadan refresh ve login guvenli sekilde kontrol edilemez.
- timestamps ile session kaydinin olusma/guncellenme zamani takip edilir.
- options ayarlarini schema icinde field olarak degil, ikinci parametrede yazmak gerekir.

Kritik ogrenim:

- `schemaOptions` diye ekstra bir alan acilmaz.
- `timestamps` ve `versionKey`, `new Schema` icinde ikinci arguman olarak verilir.

---

## Araya giren teknik duzeltme - validateBody middleware

Gorev ne istedi?

- Dogrudan bu adim degil, ama proje stabil olmasi icin middleware dosyasinin temiz olmasi gerekiyordu.

Biz ne gorduk?

- validateBody dosyasinda route kodu ve gereksiz importlar vardi.
- Ayrica export ismi ile import ismi arasinda uyumsuzluk olustu.

Biz ne duzelttik?

- Dosya sadece middleware gorevi yapacak sekilde birakildi.
- Export ismi, routerda kullanilan isimle ayni yapildi: validateBody.

Neden boyle duzelttik?

- Middleware dosyasinda route olmamali; sorumluluklar ayrilmali.
- Export-import ismi farkli olursa runtime hatasi olusur.

---

## Sirada ne var?

Bir sonraki odev adimi Session modeli:

- userId
- accessToken
- refreshToken
- accessTokenValidUntil
- refreshTokenValidUntil

Bu model login, refresh ve logout akisinin temelidir.

---

## Kisa ozet

- Odevin istedigi User modelini kurduk.
- Modelin neden bu alanlara ihtiyac duydugunu netlestirdik.
- Projeyi bozabilecek middleware isim ve sorumluluk sorununu temizledik.
- Sonraki adim icin Session modeline hazir hale geldik.

---

## Adim 3 - Register route

Gorev ne istedi?

- `POST /auth/register` rotasi olusturmak.
- Gelen body icinde `name`, `email`, `password` almak.
- Veriyi dogrulamak.
- Ayni email varsa `409 Email in use` donmek.
- Password'u bcrypt ile hashlemek.
- Yeni user olusturunca `201` donmek.
- Response icinde password olmamali.

Biz ne yazdik?

- `src/validation/auth.js` icinde `registerUserSchema` yazdik.
- `src/services/auth.js` icinde `registerUser` service fonksiyonu yazdik.
- `src/controllers/auth.js` icinde `registerUserController` yazdik.
- `src/routers/auth.js` icinde `POST /register` rotasini bagladik.
- `src/server.js` icinde `/auth` routerini bagladik.

Service icinde yaptigimiz isler:

- Email ile kullanici var mi diye baktik.
- Varsa `createHttpError(409, 'Email in use')` dondurduk.
- Password'u `bcrypt.hash` ile sifreledik.
- Yeni user kaydi olusturduk.
- Response'a password gitmesin diye object'ten `password` alanini cikardik.

Controller icinde yaptigimiz isler:

- `req.body` verisini service'e gonderdik.
- `201` status ile cevap donduk.
- Message olarak `Successfully registered a user!` kullandik.

Router icinde yaptigimiz isler:

- `validateBody(registerUserSchema)` ile body dogrulamasi yaptik.
- `ctrlWrapper(registerUserController)` ile controller'i bagladik.

Neden boyle yazdik?

- Validation controller veya service yerine once router seviyesinde calisirsa hatali veri erkenden yakalanir.
- Email cakismasi service katmaninda kontrol edilir; cunku bu is veritabani mantigidir.
- Password plain text saklanmaz, mutlaka hashlenir.
- Controller sadece request-response isi yapar, is mantigi service'te kalir.
- Router sadece yolu ilgili middleware ve controller'a baglar.

Kritik ogrenim:

- Default import ile named import farkini burada net gorduk.
- Service ve controller ayni isimde olursa karisiklik cikabilir.
- `type: module` kullandigimiz icin local importlarda `.js` uzantisi gerekir.

Adim 3 sonunda ne kazanmis olduk?

- Artik `POST /auth/register` endpointimiz var.
- Kullanici kaydi guvenli sekilde alinabiliyor.
- Ayni email ile ikinci kayit engelleniyor.
- Response'ta password gosterilmiyor.

---

## Adim 4 - Login route

Gorev ne istedi?

- `POST /auth/login` rotasi olusturmak.
- Gelen body: `email`, `password`.
- Email+sifre dogrulama yapmak.
- Eski session varsa silmek.
- Yeni session olusturmak (access 15 dk, refresh 30 gun).
- Refresh token'i cookie'ye yazmak.
- Access token'i response body'sinde donmek.

Biz ne yazdik?

- `src/validation/auth.js` icine `loginUserSchema` eklendi.
- `src/services/auth.js` icine `loginUser` eklendi.
- `src/controllers/auth.js` icine `loginUserController` eklendi.
- `src/routers/auth.js` icine `POST /login` eklendi.
- `src/server.js` icine `cookie-parser` eklendi.

Service tarafinda ne yazdik?

- Email ile user aradik.
- User yoksa 401 donduk.
- `bcrypt.compare` ile sifreyi kontrol ettik.
- Sifre yanlissa 401 donduk.
- Eski sessionlari sildik (`deleteMany`).
- Yeni session kaydi olusturduk.

Controller tarafinda ne yazdik?

- `loginUser(req.body)` cagrildi.
- Cookie'lere `sessionId` ve `refreshToken` yazildi.
- Response: 200 + `Successfully logged in an user!` + `accessToken`.

Neden boyle yazdik?

- Login'de asla plain text password kontrolu yapilmaz, `bcrypt.compare` kullanilir.
- Session yenileme ve logout icin `sessionId` + `refreshToken` cookie'de gerekir.
- Access token'i body'de donmek istemci tarafinin API cagrilarini kolaylastirir.

---

## Adim 5 - Refresh route

Gorev ne istedi?

- `POST /auth/refresh` rotasi.
- Cookie'deki refresh token (ve session) ile oturumu yenilemek.
- Eski session'i silip yeni session olusturmak.
- Yeni access token donmek.

Biz ne yazdik?

- `src/services/auth.js` icine `refreshUserSession` eklendi.
- `src/controllers/auth.js` icine `refreshUserSessionController` eklendi.
- `src/routers/auth.js` icine `POST /refresh` eklendi.

Service tarafinda ne yazdik?

- `sessionId` ve `refreshToken` birlikte kontrol edildi.
- Session bulundu, refresh suresi dolmamis mi kontrol edildi.
- Eski session silindi.
- Yeni session olusturuldu ve geri donuldu.

Controller tarafinda ne yazdik?

- Cookie'den `sessionId` ve `refreshToken` okundu.
- Service cagrildi.
- Yeni `sessionId` ve yeni `refreshToken` cookie'ye tekrar yazildi.
- Response: 200 + `Successfully refreshed a session!` + yeni `accessToken`.

Neden boyle yazdik?

- Refresh isleminde eski session'i silmek replay riskini azaltir.
- Cookie'leri her refresh'te guncellemek oturum tutarliligini korur.

---

## Adim 6 - Logout route

Gorev ne istedi?

- `POST /auth/logout` rotasi.
- Session'i silmek.
- Basarili durumda `204` ve bos body donmek.

Biz ne yazdik?

- `src/services/auth.js` icine `logoutUser` eklendi.
- `src/controllers/auth.js` icine `logoutUserController` eklendi.
- `src/routers/auth.js` icine `POST /logout` eklendi.

Service tarafinda ne yazdik?

- `sessionId` + `refreshToken` ile session arandi.
- Varsa silindi.
- Yoksa sessizce donuldu (idempotent davranis).

Controller tarafinda ne yazdik?

- Cookie'den `sessionId` ve `refreshToken` okundu.
- `logoutUser` cagrildi.
- Cookie'ler temizlendi (`clearCookie`).
- `res.status(204).send()` donuldu.

Neden boyle yazdik?

- Logout'un idempotent olmasi kullanici deneyimini bozmadan guvenli cikis saglar.
- `204` + body yok, HTTP semantigine uygundur.

---

## Adim 7 - Authenticate middleware

Gorev ne istedi?

- `authenticate` middleware yazmak.
- `Authorization: Bearer <accessToken>` ile user'i bulmak.
- Access token suresi gecmisse 401 `Access token expired` donmek.
- Dogrulanan user'i `req.user` icine koymak.
- Tum contacts rotalarina uygulamak.

Biz ne yazdik?

- `src/middlewares/authenticate.js` olusturuldu.
- `src/routers/contacts.js` icinde tum rotalara auth zorunlulugu eklendi.

Middleware icinde ne yazdik?

- Header var/yok kontrolu.
- Bearer format kontrolu.
- Access token ile session arama.
- `accessTokenValidUntil` suresi kontrolu.
- `session.userId` ile user bulma.
- `req.user = user` atayip `next()`.

Neden boyle yazdik?

- Middleware merkezi kontrol saglar; her controller'da tekrar yazmayiz.
- Bu adimdan sonra contacts endpointleri sadece login olan kullaniciya acik olur.

---

## Adim 8 - Contacts'i user bazli yapma

Gorev ne istedi?

- Contact modeline `userId` eklemek.
- Yeni contact olusurken `userId` de kaydetmek (`req.user._id`).
- Tum contact islemlerini sadece ilgili kullanicinin kayitlariyla sinirlamak.

Biz ne yazdik?

- `src/db/models/contact.js` icine `userId` eklendi (ObjectId, ref users, required).
- `src/controllers/contacts.js` icinde create'de `userId` eklendi.
- `src/services/contacts.js` icinde list/get/patch/delete userId ile filtrelendi.

Service tarafinda ne yazdik?

- `getAllContacts(userId, ...)` -> filtreye `userId` eklendi.
- `getContactById(contactId, userId)`
- `patchContact(contactId, userId, payload)`
- `deleteContact(contactId, userId)`

Controller tarafinda ne yazdik?

- Her islemde `const userId = req.user._id` alindi.
- Service cagrilarina `userId` parametresi gecildi.

Neden boyle yazdik?

- Kullanici A'nin B'nin contactlarina erismesi engellenir.
- Veri gizliligi ve yetkilendirme kurali bu adimla saglanir.

---

## Nerede kaldik?

- Adim 1-8 kod tarafi tamamlandi.
- Sonraki is: endpointleri uc uca test etmek ve deploy kontrolu (Adim 9).

---

## Adim 9 - Deploy, env ve teslim kontrolu

Gorev ne istedi?

- Projenin deploy edilen branch'ini `hw5-auth` yapmak.
- Render uzerinde uygulamanin calistigini dogrulamak.
- Env degiskenlerini dogru eklemek.
- Mentor tesliminde hem GitHub branch linkini hem Render linkini vermek.

Biz ne yapacagiz?

- Once lokal tarafta tum endpointleri test edecegiz.
- Sonra GitHub'a `hw5-auth` branch'ini push edecegiz.
- Render'da servis ayarinda branch'i `hw5-auth` yapacagiz.
- Render env degiskenlerini eksiksiz girecegiz.
- Deploy basarili olduktan sonra endpointleri canli ortamda tekrar deneyecegiz.

Render icin gerekli kontrol listesi:

- Branch: `hw5-auth`
- Build/Start komutlari dogru mu?
- MongoDB baglanti bilgileri eklendi mi?
- `PORT` Render tarafinda otomatik geliyor mu ya da uyumlu mu?
- `NODE_ENV=production` gerekli mi?

Auth icin canli test listesi:

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- Auth header ile `GET /contacts`
- Auth header ile `POST /contacts`

Neden bu adim onemli?

- Odev sadece kodu yazmakla bitmez; calisir halde teslim edilmelidir.
- Lokal ortamda calisan sey, env eksikse Render'da calismayabilir.
- Son kontrol, mentor karsisinda surpriz cikmasini engeller.

Teslim ederken ne verecegim?

- GitHub repo linki (`hw5-auth` branch)
- Render deploy linki

Kisa final checklist:

- Kod hatasiz mi?
- Auth akislari calisiyor mu?
- Contacts sadece ilgili user'a mi ait?
- Render deploy ayakta mi?
- Linkler hazir mi?
