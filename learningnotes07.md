# HW7 Learning Notes

Bu dosya, 7. odevi sifirdan ve anlayarak yapmak icin tutuluyor.

Bu odev boyunca her adimda sadece 3 soruya cevap verecegiz:

1. Bizden ne istendi?
2. Ne yazdik?
3. Neden yazdik?

Amacimiz sadece odevi bitirmek degil.
Amacimiz, yazdigimiz her satirin ne ise yaradigini anlamak.

Bu yuzden:

- Mikro adimlarla ilerleyecegiz.
- Bir adim bitmeden digerine gecmeyecegiz.
- Her kurulum, dosya acma, dosya olusturma ve kod yazma isini mantigiyla birlikte not edecegiz.
- Kisa, sade ve acik bir dil kullanacagiz.

---

## Odev Gelmeden Once Bildigimiz Sey

Su an sadece odevin adimlarini henuz gormeden not dosyasini hazirliyoruz.

Yani su anda hedefimiz:

- 7. odev icin ayri bir ogrenme dosyasi olusturmak
- Bundan sonraki her adimi duzenli sekilde buraya yazmak
- Odev geldikten sonra her bolumu tek tek aciklamak

---

## Bu Dosyayi Nasil Kullanacagiz?

Her yeni adimda asagidaki yapıyı kullanacagiz:

### Adim X - Baslik

Bizden ne istendi?

- Buraya o adimda istenen gorevi sade bir sekilde yazacagiz.

Ne yazdik?

- Buraya ekledigimiz kodu, actigimiz dosyayi veya yaptigimiz kurulumu yazacagiz.

Neden yazdik?

- Buraya bu islemin mantigini yazacagiz.
- Yani "bu satir ne ise yariyor?" sorusunu cevaplayacagiz.

---

## Calisma Kurallarimiz

- Once odev adimini okuyacagiz.
- Sonra o adimi cok kucuk parcalara bolecegiz.
- Sen adimi uygulayacaksin, ben mentor gibi ne yapman gerektigini sade dille anlatacagim.
- Bir adim netlesmeden yeni adıma gecmeyecegiz.
- Gerekiyorsa ayni noktayi farkli cümlelerle tekrar aciklayacagim.

---

## Baslangic Notu

Su anda sadece not dosyasini olusturduk.
Henuz odevin teknik adimlarina baslamadik.

Bir sonraki asamada sen odev adimlarini gondereceksin.
Ben de gelen adimi:

1. Sade dile cevirecegim
2. Mikro parcalara bolecegim
3. Sana satir satir ne yapacagini soyleyecegim
4. Bu dosyaya da "bizden ne istendi / ne yazdik / neden yazdik" mantigiyla isleyecegim

---

## Odevin Kisa Ozeti

Bu odevde backend projemize API dokumantasyonu ekleyecegiz.

Bu dokumantasyonun ana amaci su:

- Projede hangi endpoint var, bunu gostermek
- Endpoint ne aliyor, ne donduruyor, bunu aciklamak
- Projeyi kullanan birisinin API'yi daha kolay anlamasini saglamak

Bu odevde kullanacagimiz ana araclar:

- Swagger / OpenAPI
- ReDocly
- swagger-ui-express

Yani kisaca:

- Once OpenAPI dosyalari yazacagiz
- Sonra bu dokumani uretecegiz
- En son bunu proje icinde `/api-docs` rotasinda gosterecegiz

---

## Adim 1 - Branch Hazirlama

Bizden ne istendi?

- `hw6-email-and-images` dalindan `hw7-swagger` adinda yeni bir dal olusturmak
- Bu odevi sadece bu dal uzerinde yapmak

Ne yazdik?

- Henuz kod yazmadik
- Once calisma dali olarak `hw7-swagger` branchini hazirladik

Neden yazdik?

- Her odevi ayri branchte yapmak, degisiklikleri duzenli tutar
- Boylece onceki odevi bozmadan yeni odevi guvenli sekilde gelistiririz
- Sonradan Github'a gonderirken hangi odeve ait oldugu net olur

---

## Adim 2.1 - ReDocly Paketini Kurma

Bizden ne istendi?

- `@redocly/cli` paketini `devDependency` olarak kurmak

Ne yazdik?

- Terminalde su komutu calistiracagiz:

```bash
npm install @redocly/cli --save-dev
```

Neden yazdik?

- `@redocly/cli`, OpenAPI dokumanini derlemek ve onizlemek icin kullanilan aractir
- Bu paket sayesinde yazdigimiz `openapi.yaml` dosyasindan dokuman uretebiliriz
- `--save-dev` yazmamizin nedeni, bunun uygulamanin calisma kodu degil, gelistirme araci olmasidir
- Yani bu paket kullaniciya hizmet veren ana backend mantiginin parcasi degil, bizim gelistirme sirasinda kullandigimiz yardimci aractir

Komutun acik acik anlami:

- `npm install`: npm ile paket kur demektir
- `@redocly/cli`: kurulacak paketin adidir
- `--save-dev`: bu paketi `devDependencies` altina ekle demektir

Bu adimdan sonra ne oldu?

- Paket basariyla kuruldu
- `package.json` icindeki `devDependencies` alanina `@redocly/cli` eklendi

Terminalde gorulen `npm audit fix` mesaji ne demek?

- Bu bir hata degil, bilgilendirme mesajidir
- npm bazi paketlerde guvenlik uyarisi gordugunde bunu yazabilir
- `npm audit fix` otomatik duzeltme denemesi yapar
- `npm audit fix --force` ise daha sert degisiklik yapabilir ve bazi paket surumlerini bozabilir

Biz neden simdilik bunu calistirmadik?

- Cunku odevde bizden istenen sey once dokumantasyon altyapisini kurmak
- Su anda gereksiz paket degisikligi yapmak yeni sorunlar cikarabilir
- Once odevi dogru sekilde kurariz, sonra gerekirse audit konusuna doneriz

---

## Adim 2.2 - package.json Scriptlerini Ekleme

Bizden ne istendi?

- `package.json` icindeki `scripts` bolumune dokuman olusturma ve onizleme komutlari eklemek

Ne yazdik?

- Bir sonraki mikro adimda `scripts` alanina su komutlari ekleyecegiz:

```json
"build": "npm run build-docs",
"build-docs": "redocly bundle --ext json -o docs/swagger.json",
"preview-docs": "redocly preview-docs"
```

Neden yazdik?

- `build`: genel build komutunu dokuman uretimine baglamak icin
- `build-docs`: `openapi.yaml` dosyasindan `docs/swagger.json` dosyasi olusturmak icin
- `preview-docs`: yazdigimiz dokumani tarayicida onizlemek icin

Bu adimdan sonra ne degisti?

- `package.json` icindeki `scripts` alani genisledi
- Artik proje dokumani uretebilecek ve onizleyebilecek komutlara sahip oldu

Komutlarin tek tek gorevi:

- `npm run build`: genel build komutunu calistirir
- `npm run build-docs`: `docs/openapi.yaml` dosyasini okuyup `docs/swagger.json` dosyasi uretir
- `npm run preview-docs`: yazilan OpenAPI dokumanini yerel ortamda gorsel olarak acip kontrol etmemizi saglar

---

## Adim 2.3 - redocly.yaml Dosyasini Olusturma

Bizden ne istendi?

- Proje kokunde `redocly.yaml` adinda bir ayar dosyasi olusturmak

Ne yazdik?

- Bir sonraki mikro adimda `redocly.yaml` dosyasini olusturacagiz
- Bu dosyanin icine ReDocly ayarlari yazilacak

Neden yazdik?

- ReDocly'nin hangi OpenAPI dosyasini kullanacagini bilmesi gerekir
- Tema ayarlari, kural ayarlari ve HTML sablonu bu dosyadan okunur
- Yani bu dosya, dokuman aracinin "nereden oku, nasil olustur" rehberidir

Bu dosyadaki bolumler ne ise yarar?

- `apis`: hangi API tanimini kullanacagimizi soyler
- `root: docs/openapi.yaml`: ana OpenAPI dosyamizin yerini gosterir
- `extends: recommended`: ReDocly'nin onerdigi temel kurallari acar
- `rules`: dokuman yazarken hangi kalite kurallarini uygulayacagimizi belirler
- `theme`: gorunum ve HTML sablon ayarlarini tutar
- `htmlTemplate: ./docs/index.html`: dokumanin hangi HTML sablonu ile gosterilecegini belirtir
- `generateCodeSamples`: ornek istek kodlari uretilmesini saglar

Bu adimdan sonra ne oldu?

- ReDocly artik projede hangi OpenAPI dosyasini okuyacagini biliyor
- Dokumantasyonun temel ayar dosyasi hazirlandi

---

## Adim 2.4 - docs Klasoru ve index.html Dosyasi

Bizden ne istendi?

- Proje kokunde `docs` adinda klasor olusturmak
- Bu klasorun icinde `index.html` dosyasi olusturmak

Ne yazdik?

- Bir sonraki mikro adimda once `docs` klasorunu acacagiz
- Sonra icine verilen HTML sablonunu yazacagiz

Neden yazdik?

- ReDocly, dokumani gostermek icin bir HTML sablonuna ihtiyac duyar
- `index.html` dosyasi bu sablon gorevini gorur
- Yani OpenAPI verisini alip kullanicinin gorecegi sayfaya donusturen temel kabuktur

Bu dosyadaki ozel alanlar ne demek?

- `{{{redocHead}}}`: ReDocly'nin sayfa icin gerekli ek baslik icerigini yerlestirdigi alandir
- `{{{redocHTML}}}`: Asil API dokumantasyonunun sayfaya basildigi alandir

---

## Adim 2.5 - openapi.yaml Temel Iskeleti

Bizden ne istendi?

- `docs/openapi.yaml` dosyasini olusturmak
- Bu dosyada API'nin temel kimligini tanimlamak

Ne yazdik?

- `openapi` surumunu yazdik
- `info` altinda API adi, surum, lisans ve aciklama ekledik
- `tags` altinda `Contacts` etiketi ekledik
- `servers` altinda local ve deploy adreslerini yazdik
- `components.securitySchemes` altinda `bearerAuth` tanimladik

Neden yazdik?

- `openapi`: kullanilan dokuman standardini belirtir
- `info`: API'nin kimlik karti gibidir
- `tags`: endpointleri gruplamak icin kullanilir
- `servers`: bu API hangi adreslerde calisiyor, onu soyler
- `securitySchemes.bearerAuth`: token ile korunan endpointleri dokumanda gostermek icin gerekir

Bu adimda dikkat edilmesi gerekenler:

- Ornek olarak verilen `< ... >` yer tutucularini oldugu gibi birakmiyoruz
- Gercek degerleri yaziyoruz
- URL yazarken acili kapanli parantez kullanmiyoruz
- Dosyayi UTF-8 uyumlu kaydetmek okunabilirlik icin daha sagliklidir

---

## Adim 3 - swagger Klasor Yapisi

Bizden ne istendi?

- Proje kokunde `swagger` klasoru olusturmak
- Bunun icinde `components` ve `paths` klasorlerini acmak

Ne yazdik?

- `swagger/components`
- `swagger/paths`

Neden yazdik?

- Swagger dokumanini tek dosyada buyutmek yerine parcalara ayirmak daha duzenlidir
- `components` tekrar kullanilan yapi ve cevaplari saklamak icin kullanilir
- `paths` ise her endpointin kendi dokuman dosyasini saklamak icin kullanilir

---

## Adim 4.1 - GET /contacts/:contactId Icin Dosya Yapisini Kurma

Bizden ne istendi?

- `GET /contacts/:contactId` endpointi icin ayri bir dokuman dosyasi olusturmak

Ne yazdik?

- `swagger/paths/contacts/{contactId}/get.yaml` dosyasini olusturduk

Neden yazdik?

- Swagger tarafinda URL parametreleri `:contactId` yerine `{contactId}` seklinde yazilir
- `get.yaml` dosyasi bu endpointin sadece `GET` islemini anlatir
- Boylece her endpoint kendi dosyasinda daha okunabilir olur

---

## Adim 4.2 - GET /contacts/:contactId Dokumanini Yazma

Bizden ne istendi?

- `GET /contacts/:contactId` endpointi icin gerekli dokuman alanlarini yazmak

Ne yazdik?

- `tags`
- `summary`
- `operationId`
- `description`
- `security`
- `parameters`
- `responses`

Neden yazdik?

- `tags`: endpointi ilgili gruba koymak icin
- `summary`: kisa aciklama vermek icin
- `operationId`: bu islemi tekil bir isimle tanimlamak icin
- `description`: endpointin ne yaptigini daha acik anlatmak icin
- `security`: bu rotanin Bearer token istedigini gostermek icin
- `parameters`: `contactId` bilgisinin URL icinden geldigini belirtmek icin
- `responses`: endpoint hangi durumlarda ne cevap verir, bunu gostermek icin

Bu endpointte neden `bearerAuth` kullandik?

- Cunku router tarafinda bu rotada `authenticate` middleware var
- Yani kullanici giris yapmadan bu endpointe erisemez

Bu endpointte neden `contactId` path parametresi var?

- Cunku route yapisi `/:contactId`
- Yani hangi contact kaydini istedigimizi URL icindeki id belirler

Bu endpointi ana dosyaya neden bagladik?

- Cunku `docs/openapi.yaml` ana giris dosyasidir
- ReDocly once bu dosyayi okur
- Buradan da ilgili endpoint dosyalarina gider

---

## Adim 5.1 - GET /contacts Dokuman Dosyasi

Bizden ne istendi?

- `GET /contacts` endpointi icin dokuman yazmak

Ne yazdik?

- `swagger/paths/contacts/get.yaml` dosyasini olusturduk
- Bu dosyada query parametreleri, security ve response tanimlari yazdik

Neden yazdik?

- `GET /contacts` liste donen bir endpointtir
- Bu endpointte sayfalama, siralama ve filtreleme parametreleri vardir
- O yuzden `parameters` bolumu bu endpointte daha onemlidir

Bu endpointte neden query parametreleri yazdik?

- Cunku kodda `req.query` icinden su alanlar alinıyor:
- `page`
- `perPage`
- `sortBy`
- `sortOrder`
- `type`
- `isFavourite`

Swagger'da bunlari yazmazsak API'yi kullanan kisi hangi filtrelerin var oldugunu anlayamaz

Bu endpointte neden yine `bearerAuth` kullandik?

- Cunku router tarafinda `GET /contacts` rotasi da `authenticate` middleware'inden geciyor
- Yani kullanici token olmadan contact listesine ulasamaz

---

## Adim 5.2 - GET /contacts Yolu Ana Dosyaya Baglama

Bizden ne istendi?

- `GET /contacts` endpointini `docs/openapi.yaml` icindeki `paths` bolumune eklemek

Ne yazdik?

- `/contacts` yolu altinda `get` metodu icin `$ref` tanimladik

Neden yazdik?

- Ana OpenAPI dosyasi, tum endpointlerin merkez listesidir
- `get.yaml` dosyasi tek basina yetmez
- Bu dosyanin ana dokumana baglanmasi gerekir ki ReDocly onu gorebilsin

Bu adimda neden `../swagger/...` kullandik?

- Cunku `openapi.yaml` dosyasi `docs` klasorunun icinde
- `swagger` klasoru ise proje kokunde
- Yani bir klasor yukari cikmamiz gerekir

---

## Adim 5.3 - POST /contacts Dokuman Dosyasi

Bizden ne istendi?

- `POST /contacts` endpointi icin dokuman yazmak

Ne yazdik?

- `swagger/paths/contacts/post.yaml` dosyasini olusturduk
- Bu dosyada `security`, `requestBody` ve `201` response tanimini yazdik

Neden yazdik?

- `POST /contacts` yeni bir contact olusturur
- Bu yuzden bu endpoint body almak zorundadir
- Kodda `upload.single('photo')` oldugu icin body tipini `multipart/form-data` olarak yazdik
- `createContactSchema` icindeki zorunlu alanlari `required` listesine ekledik

Bu endpointte neden `multipart/form-data` kullandik?

- Cunku normal JSON ile dosya gonderemeyiz
- Bu projede `photo` alani dosya olarak gelebiliyor
- Bu nedenle Swagger'da da form-data mantigini gostermemiz gerekir

---

## Adim 5.4 - POST /contacts Yolu Ana Dosyaya Baglama

Bizden ne istendi?

- `POST /contacts` endpointini ana OpenAPI dosyasina eklemek

Ne yazdik?

- `docs/openapi.yaml` icinde `/contacts` altina `post` metodu ekledik
- Bu metodu `../swagger/paths/contacts/post.yaml` dosyasina bagladik

Neden yazdik?

- Ayni URL farkli HTTP metodlariyla farkli isler yapabilir
- `/contacts` altinda `get` listelemeyi, `post` ise yeni kayit olusturmayi temsil eder

---

## Adim 5.5 - PATCH /contacts/:contactId Dokuman Dosyasi

Bizden ne istendi?

- `PATCH /contacts/:contactId` endpointi icin dokuman yazmak

Ne yazdik?

- `swagger/paths/contacts/{contactId}/patch.yaml` dosyasini olusturduk
- Bu dosyada `contactId` path parametresi, `requestBody`, `200` ve `404` response alanlarini yazdik

Neden yazdik?

- `PATCH` mevcut bir contact kaydini gunceller
- Hangi kaydin guncellenecegini `contactId` belirler
- Kodda yine dosya yukleme oldugu icin `multipart/form-data` kullandik
- Update schema'da tum alanlar zorunlu olmadigi icin burada alanlari opsiyonel gosterdik

---

## Adim 5.6 - DELETE /contacts/:contactId Dokuman Dosyasi

Bizden ne istendi?

- `DELETE /contacts/:contactId` endpointi icin dokuman yazmak

Ne yazdik?

- `swagger/paths/contacts/{contactId}/delete.yaml` dosyasini olusturduk
- Bu dosyada `security`, `contactId` parametresi, `200` ve `404` response alanlarini yazdik

Neden yazdik?

- Bu endpoint bir kaydi siler
- Hangi kaydin silinecegi URL icindeki `contactId` ile belirlenir
- Silme isteginde body gondermedigimiz icin `requestBody` yazmadik

---

## Adim 5.7 - Tekil Contact Yollarini Ana Dosyaya Baglama

Bizden ne istendi?

- `GET`, `PATCH` ve `DELETE` icin `/contacts/{contactId}` yolunu ana OpenAPI dosyasinda tamamlamak

Ne yazdik?

- `docs/openapi.yaml` icinde `/contacts/{contactId}` altina su metodlari ekledik:
- `get`
- `patch`
- `delete`

Neden yazdik?

- Tek bir contact kaydi uzerinde yapilan islemler ayni yol altinda toplanir
- Fark olusturan sey HTTP metodudur
- Bu yapi Swagger dokumanini daha okunur ve duzenli yapar

---

## Adim 5.8 - Ilk Build Hatasini Anlama

Bizden ne istendi?

- `npm run build-docs` komutuyla dokumanin derlenmesi

Ne oldu?

- Komut calisti ama ReDocly yardim ekrani acildi
- Yani bundle islemi tamamlanmadi

Neden oldu?

- `build-docs` scriptinde giris dosyasi eksikti
- Yani ReDocly'ye "hangi OpenAPI dosyasindan baslayacaksin?" bilgisini vermemistik

Ne yazdik?

- `package.json` icindeki scripti su hale getirdik:

```json
"build-docs": "redocly bundle docs/openapi.yaml --ext json -o docs/swagger.json"
```

Neden boyle yazdik?

- `docs/openapi.yaml`: ana dokuman giris dosyasidir
- `--ext json`: ciktiyi JSON olarak uretir
- `-o docs/swagger.json`: olusan dosyayi bu yola kaydeder

Bu adimdan ne ogrendik?

- Bazi araclar sadece "ne yap" komutunu degil, "hangi dosyada yap" bilgisini de ister
- Yardim ekrani acilmasi bazen tam hata degil, eksik arguman oldugunun isaretidir

---

## Adim 5.9 - Dokumani Basariyla Uretme

Bizden ne istendi?

- Swagger dokumanini komut ile uretmek

Ne yazdik?

- Terminalde su komutu calistirdik:

```bash
npm.cmd run build-docs
```

Neden yazdik?

- Bu komut `package.json` icindeki `build-docs` scriptini calistirir
- Script de `docs/openapi.yaml` dosyasini okuyup tek bir `swagger.json` dosyasi uretir

Bu adimda once ne sorun cikti?

- `redocly.yaml` icindeki `theme` alani uyari uretti

Biz ne yaptik?

- Once uyariyi anlamaya calistik
- Sonra `theme` blogunu gecici olarak kaldirdik
- Boylece temel dokuman yapisinin temiz sekilde uretildiginden emin olduk

Son durumda ne oldu?

- `docs/swagger.json` dosyasi basariyla olustu
- Build komutu warningsiz ve temiz sekilde calisti

Bu adimdan ne ogrendik?

- Once sistemi calisan hale getirmek daha onemlidir
- Ek gorunum ayarlari sorun cikariyorsa once temel yapinin calistigini dogrulamak gerekir
- `swagger.json`, OpenAPI taniminin uretilmis cikti halidir

---

## Adim 7.1 - swagger-ui-express Paketini Kurma

Bizden ne istendi?

- `/api-docs` rotasinda dokumani gostermek icin `swagger-ui-express` paketini eklemek

Ne yazdik?

- Terminalde su komutu calistirdik:

```bash
npm install swagger-ui-express
```

Neden yazdik?

- ReDocly ile dokumani uretiyoruz
- Ama bu dokumani uygulama icinde gostermek icin bir arayuze ihtiyacimiz var
- `swagger-ui-express`, Express uygulamasi icinde Swagger arayuzu gostermeyi saglar

Bu paket neden `dependencies` altina girdi?

- Cunku bu paket sadece gelistirme araci degil
- Uygulama calisirken `/api-docs` rotasinda gercekten kullanilacak

---

## Adim 7.2 - /api-docs Rotasini Ekleme

Bizden ne istendi?

- Uygulamada `/api-docs` adinda ayri bir rota acmak
- Bu rotada Swagger UI ile dokumani gostermek

Ne yazdik?

- `src/server.js` dosyasina `swagger-ui-express`, `fs` ve `path` importlarini ekledik
- `docs/swagger.json` dosyasini okuyup parse ettik
- Sonra `app.use('/api-docs', ...)` ile yeni bir rota ekledik

Neden yazdik?

- `swagger-ui-express`, Swagger dokumanini tarayicida gorsel olarak gosterir
- `docs/swagger.json` bizim uretilmis dokuman dosyamizdir
- Express bu dosyayi okuyup `/api-docs` adresinde kullaniciya gosterebilir

Bu adimda neden middleware sirasi onemliydi?

- Express'te route ve middleware sirasi yukaridan asagiya dogru calisir
- `notFoundHandler` ve `errorHandler` genelde en sonda olmalidir
- Bu yuzden `/api-docs` rotasini bu handler'larin ustune koyduk

---

## Adim 7.3 - /api-docs Sayfasini Dogrulama

Bizden ne istendi?

- Ekledigimiz Swagger UI rotasinin gercekten calistigini kontrol etmek

Ne yazdik?

- Uygulamayi calistirdik
- Tarayicida `http://localhost:3000/api-docs` adresini actik

Neden yazdik?

- Sadece kod yazmak yetmez
- Yazdigimiz rotanin gercekten acildigini gormemiz gerekir
- Swagger UI ekrani acildiginda `GET`, `POST`, `PATCH` ve `DELETE` endpointlerinin listelendigini gorduk

Bu adimdan ne ogrendik?

- `docs/swagger.json` dosyasi dogru uretilince Swagger UI onu okuyabiliyor
- `/api-docs` rotasi calisiyorsa dokumantasyon zinciri dogru kurulmus demektir
