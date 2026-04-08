# HW6 Learning Notes

Bu dosya, 6. odevi ezberlemeden anlamak icin tutuluyor.

1. Odev ne istiyor?
2. Hangi dosyaya neden dokunuyoruz?
3. Oraya ne yazmaliyiz?
4. Yazdigimiz kod ne isi cozuuyor?

---

## Odevin Ozeti

Bu odev 2 ana parcadan olusuyor:

1. Sifre sifirlama
2. Contact icin resim yukleme

Yani bu odevin mantigi su:

- Kullanici "sifremi unuttum" der.
- Biz ona mail ile bir sifirlama linki yollariz.
- Linkin icinde kisa omurlu bir token olur.
- Kullanici yeni sifre girer.
- Backend bu tokeni dogrular ve sifreyi degistirir.

Ikinci kisimda ise:

- Contact olustururken veya guncellerken fotograf da alabiliriz.
- Dosyayi Cloudinary'ye yollariz.
- Donen URL'yi MongoDB'de `photo` alanina kaydederiz.

---

## Bu Odevde Hangi Kavramlari Ogreniyoruz?

- `jsonwebtoken` ile token uretme ve dogrulama
- `nodemailer` ile e-posta gonderme
- `multer` ile `multipart/form-data` alma
- `cloudinary` ile resim yukleme
- Mevcut auth yapisina yeni endpoint ekleme
- Controller, service, middleware ayrimini koruma

---

## Buyuk Resim

Bu odevde buyuk ihtimalle su dosyalara dokunacagiz:

- `src/validation/auth.js`
- `src/routers/auth.js`
- `src/controllers/auth.js`
- `src/services/auth.js`
- `src/validation/contact.js`
- `src/routers/contacts.js`
- `src/controllers/contacts.js`
- `src/db/models/contact.js`
- `.env.example`

Muhtemelen yeni olusturulacak yardimci dosyalar:

- `src/utils/sendMail.js`
- `src/utils/createResetToken.js` veya benzeri bir utility
- `src/middlewares/upload.js`
- `src/utils/saveFileToCloudinary.js`

---

## Adim 1 - Once odevi parcala

Bu odevi tek parca gorme.
Iki blok var:

1. Reset email gonderme + sifre yenileme
2. Contact photo upload

Kendine su soruyu sor:

"Ben once hangi akisla baslarsam daha az kafam karisir?"

Onerim:

1. Once auth tarafini bitir
2. Sonra image upload tarafina gec

---

## Adim 2 - Gerekli paketleri anla

Bu odevde neden yeni paketler gerekir?

- `jsonwebtoken`: reset linkinin icine guvenli token koymak icin
- `nodemailer`: Brevo SMTP ile mail gondermek icin
- `multer`: `multipart/form-data` body almak icin

Senin gorevin:

- `package.json` icine hangi paketlerin eklenecegini kendin yaz
- Sonra `npm install` ile kur

Kendine kontrol sorusu:

"Bu paketler controller'da mi kullanilir, service'te mi, utility'de mi?"

Cevap:

- `jsonwebtoken`: genelde service veya utility
- `nodemailer`: utility veya service
- `multer`: middleware

---

## Adim 3 - Env degiskenlerini ekle

Odev burada cok net:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASSWORD`
- `SMTP_FROM`
- `JWT_SECRET`
- `APP_DOMAIN`

Muhtemelen Cloudinary icin de su env'ler gerekecek:

- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

Burada ogrenecegin sey:

- Hassas veri koda yazilmaz
- `.env.example` sadece isimleri gosterir
- Gercek degerler `.env` icinde olur

Senin gorevin:

- `.env.example` dosyasina bu alanlari ekle

Kontrol sorusu:

"Neden `JWT_SECRET` kodun icinde sabit durmuyor?"

---

## Adim 4 - `send-reset-email` rotasini dusun

Endpoint:

- `POST /auth/send-reset-email`

Body:

- `email`

Bu endpointin isi ne?

1. Email body'den gelir
2. Validation calisir
3. Kullanici var mi diye DB'de bakilir
4. Varsa reset token uretilir
5. Token ile reset linki olusturulur
6. Mail gonderilir
7. Basarili response donulur

Bu akisi katmanlara bol:

- Router: route + middleware baglar
- Validation: email dogrular
- Controller: req/res yonetir
- Service: is mantigini yapar

Senin gorevin:

- `auth.js` validation dosyasina bu endpoint icin yeni Joi schema ekle
- Router'a yeni `POST /send-reset-email` rotasi ekle
- Controller icin yeni fonksiyon ismi belirle
- Service icin yeni fonksiyon ismi belirle

Kontrol sorusu:

"Email gonderme isi neden controller'da degil de service veya utility'de olmali?"

---

## Adim 5 - Reset token mantigini anla

Token icine ne koyacagiz?

Minimum bilgi:

- kullanicinin `email` bilgisi

Token ne kadar sure gecerli olacak?

- 5 dakika

Burada ogrenmen gereken mantik:

- JWT bir veri tasir
- Ama tek basina "rastgele string" degildir
- Imzali oldugu icin backend sonradan bunun bozulup bozulmadigini anlayabilir

Senin gorevin:

- `jwt.sign(...)` cagrisi nasil yaziliyor ogren
- payload, secret ve expiresIn kisimlarini ayirt et

Mini not:

- Link formati: `<APP_DOMAIN>/reset-password?token=...`
- `APP_DOMAIN` sonunda slash varsa cift slash olmamasina dikkat et

Kontrol sorusu:

"Token icine password koyar miyiz?"

Hayir.

---

## Adim 6 - Mail utility dusuncesi

Mail gondermeyi ayri utility dosyasina almak temiz olur.

Bu utility ne yapar?

1. SMTP ayarlari ile transporter olusturur
2. `to`, `subject`, `html` veya `text` alir
3. Mail gonderir

Senin gorevin:

- `src/utils/sendMail.js` benzeri bir dosya olustur
- `nodemailer.createTransport(...)` yapisini kur
- Env degerlerini buradan oku

Kontrol sorusu:

"SMTP bilgilerini neden service dosyasina dagitmak yerine tek utility icinde toplamak daha iyi?"

---

## Adim 7 - Hata durumlarini netlestir

Odevin istedigi hatalar:

- validation hatasi -> `validateBody`
- kullanici yok -> `404 User not found!`
- mail gonderilemedi -> `500 Failed to send the email, please try again later.`

Buradaki ogrenim:

- Her hata ayni katmanda olusmaz
- Validation router/middleware seviyesinde olur
- DB'de user arama service seviyesinde olur
- Mail gonderme hatasi da service/utility seviyesinde yakalanir

---

## Adim 8 - `reset-pwd` rotasi

Endpoint:

- `POST /auth/reset-pwd`

Body:

- `token`
- `password`

Bu endpointin mantigi:

1. Body validate edilir
2. Token dogrulanir
3. Token icinden email okunur
4. User bulunur
5. Yeni password hashlenir
6. User password guncellenir
7. O user'in tum sessionlari silinir
8. Basarili cevap donulur

Senin gorevin:

- Bu endpoint icin Joi schema yaz
- Router'a rotayi ekle
- Controller fonksiyonunu ekle
- Service icinde reset mantigini yaz

Kontrol sorusu:

"Sifreyi neden direkt kaydetmiyoruz da tekrar bcrypt ile hashliyoruz?"

---

## Adim 9 - Token dogrulama mantigi

Burasi en kritik kisimlardan biri.

`jwt.verify(...)` ne icin kullanilir?

- token bozulmus mu?
- suresi dolmus mu?
- bizim secret ile mi imzalanmis?

Odevin istedigi hata:

- `401 Token is expired or invalid.`

Senin gorevin:

- `verify` cagrisi hata verirse `createHttpError(401, ...)` dondur

Kontrol sorusu:

"Token dogrulanmadan kullanicinin sifresi neden degistirilemez?"

---

## Adim 10 - Session silme neden gerekli?

Odev diyor ki:

- sifre degistiginde mevcut sessionlari sil

Neden?

- Cunku eski access/refresh tokenlarla oturum acik kalmasin
- Guvenlik acisindan kullanici yeni sifreyle yeniden login olsun

Senin gorevin:

- `SessionCollection.deleteMany({ userId: ... })` mantigini mevcut kodla baglastir

Kontrol sorusu:

"Sifre resetlendikten sonra neden eski oturumlar yasamaya devam etmemeli?"

---

## Adim 11 - Contact modeline `photo` ekle

Burasi daha kolay kisim.

Contact modelinde yeni alan:

- `photo: String`

Bu alan ne tutacak?

- resmin kendisini degil
- Cloudinary'den donen URL'yi

Senin gorevin:

- `src/db/models/contact.js` icine `photo` alanini ekle

Kontrol sorusu:

"Neden resmi MongoDB icine binary olarak basmiyoruz da URL sakliyoruz?"

---

## Adim 12 - Multipart/form-data ne demek?

Simdiye kadar genelde `application/json` kullandin.

Ama dosya yuklemede body farkli gelir:

- `multipart/form-data`

Express'in `express.json()` middleware'i bunu tek basina parse etmez.
Bu yuzden `multer` gerekir.

Senin gorevin:

- bir upload middleware dosyasi olustur
- `multer`'in ne yaptigini oku
- `upload.single('photo')` mantigini anla

Kontrol sorusu:

"Neden file upload'ta `express.json()` yetmiyor?"

---

## Adim 13 - Contact route'lara upload ekle

Odevin istedigi route'lar:

- `POST /contacts`
- `PATCH /contacts/:contactId`

Bu iki route'ta:

- body alanlari gelebilir
- bir de `photo` dosyasi gelebilir

Senin gorevin:

- `contacts.js` router dosyasinda sadece bu iki route'a upload middleware ekle

Dusun:

Middleware sirasi neden onemli?

Ornek dusunce:

1. authenticate
2. upload
3. validate
4. controller

Kontrol sorusu:

"Validation, multer'dan once mi sonra mi calismali?"

---

## Adim 14 - Cloudinary'ye dosya gonderme mantigi

Akis su:

1. `multer` dosyayi alir
2. Sen controller veya utility icinde bu dosyayi Cloudinary'ye yollarsin
3. Cloudinary bir URL doner
4. Bu URL'yi contact verisine eklersin

Senin gorevin:

- `saveFileToCloudinary` benzeri bir utility dusun
- Bu utility input olarak `file` alsin
- Output olarak URL donsun

Kontrol sorusu:

"Controller'da uzun uzun Cloudinary konfig yazmak neden iyi bir fikir degil?"

---

## Adim 15 - Create ve Patch controller mantigi

Burada dusunmen gereken sey:

- Dosya gelirse `photo` URL'si olustur
- Dosya gelmezse normal body ile devam et

Yani controller tarafinda yaklasik mantik:

1. payload'i body'den al
2. `req.file` var mi kontrol et
3. Varsa Cloudinary URL'si al
4. payload'a `photo` ekle
5. Service'e payload gonder

Senin gorevin:

- `createContactController` icin bu akisi ciz
- `patchContactController` icin de ayni mantigi adapte et

Kontrol sorusu:

"Dosya opsiyonelse controller bunu nasil sakin sekilde ele almali?"

---

## Adim 16 - Validation konusu burada neden ince?

Patch route'ta sorun cikabilir.

Neden?

- Bazen sadece dosya gelecek
- Bazen sadece text alanlari gelecek
- Bazen ikisi birden gelecek

Yani validation yazarken su durumu dusun:

- `req.body` bos olabilir ama `req.file` dolu olabilir

Bu kisimda dikkatli ol.

Senin gorevin:

- `createContactSchema` ve `updateContactSchema` dosyasina tekrar bak
- `photo` validation'a nasil dahil edilecegini dusun

Kontrol sorusu:

"Sadece resim guncellemek istersek mevcut patch validation buna izin veriyor mu?"

---

## Adim 17 - Response formatini bozma

Yeni ozellik ekliyoruz ama mevcut API yapisini bozmuyoruz.

Yani:

- `status`
- `message`
- `data`

sekli korunmali.

Senin gorevin:

- Auth ve contacts controller'larin mevcut response yapisini incele
- Yeni endpointleri ayni tarzda yaz

---

## Adim 18 - Teslim oncesi kontrol listesi

Kod bittiginde su senaryolari test et:

1. `POST /auth/send-reset-email`
2. olmayan email ile ayni endpoint
3. `POST /auth/reset-pwd` gecerli token ile
4. `POST /auth/reset-pwd` gecersiz token ile
5. `POST /contacts` sadece text body ile
6. `POST /contacts` text + image ile
7. `PATCH /contacts/:id` sadece image ile
8. `GET /contacts` donen contact'ta `photo` URL'si var mi

---

## Beraber Calisma Kurali

Bu dosyada ben sana cozumu vermiyorum.
Ben sana dusunme sirasi veriyorum.

Biz bundan sonra soyle ilerleyecegiz:

1. Sen bir adimi yazacaksin
2. Bana kodunu atacaksin
3. Ben kontrol edip neyin dogru neyin eksik oldugunu anlatacagim
4. Sonra bir sonraki adima gececegiz

---

## Ilk Mini Gorev

Simdi ilk olarak senin yapmani istedigim sey sadece su:

1. `package.json` icine eklenecek 3 paketi soyle
2. `.env.example` icine eklenecek yeni alanlari soyle
3. `POST /auth/send-reset-email` icin hangi 4 dosyada degisiklik olacagini soyle

Bu 3 soruyu cevapladiginda birlikte ilk kod adimina gececegiz.

---

## Bugun Gercekte Ne Yaptik?

Bu bolum teorik degil, bugun projede gercekten yaptigimiz adimlarin ozeti.

### 1. Auth reset akisinda neleri ekledik?

Eklenenler:

- `sendResetEmailSchema`
- `resetPasswordSchema`
- `POST /auth/send-reset-email`
- `POST /auth/reset-pwd`
- `sendResetEmailController`
- `resetPasswordController`
- `sendResetEmail` service
- `resetPassword` service
- `sendMail` utility

Burada ne ogrendik?

- Yeni endpoint eklemek tek dosya isi degil.
- Validation, router, controller ve service birlikte ilerliyor.
- Bir endpoint calismiyorsa sorun her zaman controller'da olmaz.

---

### 2. Reset email mantiginda ne yazdik?

`sendResetEmail` service icinde:

1. Email ile user aradik
2. User yoksa `404 User not found!` donduk
3. `jwt.sign` ile 5 dakikalik token urettik
4. `APP_DOMAIN` kullanarak reset linki olusturduk
5. `sendMail` utility ile mail gonderme akisini kurduk
6. Mail gonderilemezse `500 Failed to send the email, please try again later.` hatasi verdik

Burada kritik ogrenim:

- Token uretmek ile token dogrulamak farkli seydir
- `sign` reset linki olusturur
- `verify` reset isteginde tokeni kontrol eder

---

### 3. Reset password mantiginda ne yazdik?

`resetPassword` service icinde:

1. Body'den `token` ve `password` aldik
2. `jwt.verify` ile tokeni kontrol ettik
3. Token bozuk veya suresi dolmussa `401 Token is expired or invalid.` donduk
4. Token icinden email aldik
5. O email ile user aradik
6. User yoksa `404 User not found!` donduk
7. Yeni sifreyi `bcrypt.hash` ile hashledik
8. User password alanini guncelledik
9. O user'in tum sessionlarini sildik

Burada kritik ogrenim:

- Reset password yaparken plain text sifre asla DB'ye yazilmaz
- Sifre degisince eski sessionlarin silinmesi guvenlik icin gerekir

---

### 4. Cloudinary ve image upload tarafinda ne yazdik?

Eklenenler:

- Contact modeline `photo` alani
- `upload` middleware (`multer.memoryStorage`)
- `saveFileToCloudinary` utility
- `POST /contacts` icin `upload.single('photo')`
- `PATCH /contacts/:contactId` icin `upload.single('photo')`
- `createContactController` icinde `req.file` varsa photo URL ekleme
- `patchContactController` icinde `req.file` varsa photo URL ekleme

Burada kritik ogrenim:

- Foto dosyasi DB'ye direkt basilmadi
- Cloudinary'ye yuklenip donen URL kaydedildi
- `photo` alani dosyanin kendisini degil linkini tutuyor

---

## Gercek Test Notlari

Bugun test ederken sadece Postman degil, PowerShell terminalini de kullandik.

Neden terminal kullandik?

- Postman web arayuzu body ve route tarafinda kafa karistirdi
- Ozellikle gizli satir sonu karakteri (`↵`) URL'yi bozdu
- Terminal komutu ile daha net test alabildik

---

### Test 1 - Server ayakta mi?

Tarayicida:

- `http://127.0.0.1:3000/`

Sonuc:

- `Server is alive`

Bu neyi kanitladi?

- Uygulama calisiyor
- Dogru host/port kullaniyoruz

---

### Test 2 - Contacts route auth istiyor mu?

Tarayicida:

- `http://127.0.0.1:3000/contacts`

Sonuc:

- `401 Not authorized`

Bu neyi kanitladi?

- Route mevcut
- Ama auth korumasi da aktif
- Yani artik 404 degil, beklenen davranisa geldik

---

### Test 3 - Register endpoint calisti mi?

PowerShell ile su mantikta test yaptik:

- Body olusturduk
- `Invoke-RestMethod` ile `POST /auth/register` cagrisi yaptik

Sonuc:

- `201 Successfully registered a user!`

Bu neyi kanitladi?

- Register endpoint calisiyor
- Validation, controller ve service zinciri ayakta
- MongoDB'ye user kaydi gidiyor

---

### Test 4 - Login endpoint calisti mi?

Register sonrasi login denendi.

Sonuc:

- Login basarili oldu
- `accessToken` dondu

Bu neyi kanitladi?

- Auth akisi calisiyor
- Artik korumali endpointleri token ile test edebiliriz

---

## Bugun Gorduugumuz Onemli Hatalar

### 1. Import karisikliklari

Yaptigim hatalar:

- Schema'yi validation dosyasinda tanimlamak yerine bazi yerlerde import etmeye calistik
- Controller ile validation katmani karisti

Buradan ne ogrendik?

- Validation dosyasi schema tanimlar
- Router dosyasi schema ve controller import eder
- Controller dosyasi service import eder

---

### 2. Exact mesajlar onemli

Yaptigimiz hata:

- Hata mesajlarini kendi cumlemizle yazdik

Ama odev ne istiyor?

- Mesajlarin cogu birebir istenen sekilde olmali

Buradan ne ogrendik?

- Mentor kontrolunde bazen sadece mantik degil, exact response string de onemlidir

---

### 3. `sendMail.js` yuzunden app acilista patladi

Yaptigim hata:

- SMTP env degerleri dosya import edilir edilmez okundu

Ne oldu?

- `.env` eksikse server daha acilmadan patladi

Nasil duzelttik?

- `createTransport` islemini `sendMail` fonksiyonu icine tasidik

Buradan ne ogrendik?

- Bazi env degerlerini uygulama acilisinda degil, gercekten ihtiyac aninda okumak daha sagliklidir

---

### 4. Postman web arayuzunde gizli `↵` karakteri

Yaptigimiz hata:

- URL yazarken satir sonu karakteri girdi

Ne oldu?

- Dogru route var oldugu halde `404 Route not found` gorduk

Buradan ne ogrendik?

- Problem her zaman backend kodunda olmayabilir
- Bazen istemci araci da yanlis istek gonderebilir

---

## Su Anda Neler Tamamlandi?

Buyuk oranda tamamlananlar:

- Reset email endpointleri
- Reset password endpointleri
- Mail utility
- Cloudinary utility
- Upload middleware
- Contact modeline `photo`
- Contacts create/patch tarafinda file -> Cloudinary -> photo URL akisi
- `.env.example` guncellemesi
- `npm run lint` temiz sonuc
- Register testi
- Login testi

---

## Hala Dikkat Edilmesi Gerekenler

Tam teslim oncesi halen kontrol edilmesi iyi olacak seyler:

1. `POST /auth/send-reset-email` gercek SMTP env ile test edilmeli
2. `POST /auth/reset-pwd` gercek token ile test edilmeli
3. `POST /contacts` form-data + image ile gercekten denenmeli
4. `PATCH /contacts/:id` sadece photo ile test edilmeli

Ozellikle riskli nokta:

- `PATCH` route'ta sadece file gelirse validation sorunu cikabilir
- Cunku mevcut validation daha cok `req.body` alanlarini kontrol ediyor

Bu nedenle su soru halen canli:

"Sadece resim guncellemesi geldiginde mevcut validation buna izin veriyor mu?"

---

## Teslim Oncesi Mini Checklist

- `npm run lint` temiz mi?
- Register calisiyor mu?
- Login calisiyor mu?
- Access token donuyor mu?
- `send-reset-email` calisiyor mu?
- `reset-pwd` calisiyor mu?
- Contact olustururken `photo` URL kaydoluyor mu?
- Contact guncellerken `photo` degisebiliyor mu?
- Render env degiskenleri girildi mi?
- Branch `hw6-email-and-images` mi?

---

## Kendime Not

Bu odevde kazanim;

- Endpoint nasil parcalanir
- Hangi kod hangi katmana yazilir
- Neden utility gerekir
- Neden env gerekir
- Neden test olmadan "tamam" denmez

Yani bu odevin ozeti su:

"Sadece yazmak degil, neden oyle yazdigimi anlamaya basladim."
