# YAZGI

## 2.0 · Tarayıcı alfası 02

[Tarayıcıda oyna](https://yazgi-foxbrink.vercel.app/)

Vercel, `2.0` dalındaki güncellemeleri aynı adreste yayımlar. Düzenleme için HTML, CSS ve JavaScript kaynaklarını kullan. Yerelde `index.html` dosyasını açabilir veya `node scripts/web.cjs` ile web sürümünü `dist` altında hazırlayabilirsin. Masaüstü paketleme ve Steam entegrasyonu oyun tamamlanana kadar bekliyor.

- **Dönem planı** yaşına ve koşullarına göre bakım, eğitim, çalışma, dinlenme veya gündelik yaşam sunar. **Karara kadar ilerle** önemli bir gelişmede ya da yılın sonunda durur. Hayat günlüğünde geçen ayları ve net değişimleri görebilirsin.
- **Tarayıcı kayıtları** aynı adres ve tarayıcı profiline bağlıdır. Başka bir sekme kaydı değiştirirse eski sekmenin otomatik kaydı durur. O sekmedeki ilerlemeyi korumak için önce ayrı bir yuvaya kaydet. Ardından otomatik kaydı yükle.
- **3 ay ilerle** mesleğin ve sağlığın elveriyorsa işi sürdürür. **Yılı tamamla** kalan aylarda dünyayı ilerletir. Doğum, sefer sonucu, kritik sağlık ve zamanı gelen kararlar otomatik ilerlemeyi kesebilir.
- **Kayıtlar** üç elle kayıt yuvası, otomatik kayıt, önceki kopya ve JSON taşıma sunar. Windows profili YAZGI.exe yanındaki YAZGI-data altında tutulur. Önceki web sürümünün kaydına yalnız aynı tarayıcı ve kökenden erişilir. Yeni ortam eski kaydı doğrudan göremez.
- **Harita** şematiktir. Göç maliyeti, yol riski ve yanına alacağın hane üyeleri seçime bağlıdır. [Tarihsel kapsam ve varsayımlar](docs/TAKVIM.md).
- **Olaylar** 4.218 tanım içerir. Numaralı varyasyonların aynı önermeyi tekrar etmesi engellenir. Özgün olay geçmişi soyla taşınır. Gündelik faaliyetlerin tekrarına izin verilir.
- **Masaüstü** F11, pencere seçenekleri ve yerel başarımları içerir. Steam adaptör noktası desktop/achievements.cjs içindedir. SDK, mağaza başvurusu, imzalama ve çevrimiçi eşitleme dahil değildir.
- **Teknik testler** için `node --test tests/*.test.cjs` çalıştır. Dönem planı ve kayıt kontrollerini ayrı çalıştırmak için `node --test tests/browser.test.cjs tests/life.test.cjs` yeterli. Alfa 02 için 69 hedefli test ve Chromium ile iki sekmede kayıt kontrolü geçti. Uzun oyun dengesi henüz doğrulanmadı.

### Açık işler

İngilizce menü ve ayarlar kısmi. Oyun metni Türkçe. Mekân ve karakter katmanlarının çeşitliliği ile sentezlenmiş seslerin miksajı geliştirilmeli. Olay paketleri yapısal denetimden geçti. Tek tek tüm seçeneklerin anlam denetimi, uzun nesiller boyunca bellek ve depolama ölçümü, ekonomi ve ölüm oranları için geniş kapsamlı denge çalışması sürüyor. Bu sürüm ticari yayına hazır değildir.

## Önceki sürümün geliştirme notları


İslamiyet öncesi Türk dünyasında geçen özgün PC yaşam simülasyonu.

## Şu an çalışan omurga
- 12 Hayvanlı Türk takvimi yıl döngüsü
- Her yaş/yıl için 12 aylık eylem hakkı
- Aile, kardeş, dost, rakip ve çocuk NPC'leri
- NPC yaşlanma, eş bulma, çocuk sahibi olma ve ölüm sistemi
- Yetişme: at biniciliği, okçuluk, demircilik, bitig, ozanlık
- Görev/kariyer yolları
- Sefer, yaralanma, ganimet, tutsaklık ve kaçış
- Evlilik ve soy devamı
- Varlıklar ve töre ihlalleri
- Yaşlılıkta aile meclisi, vasiyet hazırlığı ve son dilek
- Ölüm nedeni ve malvarlığı kaydı; eşit paylaşım veya ana varis
- Ölüm sonrası çocukla devam ve kardeşlerin mirasa uzun vadeli tepkileri
- Kalıcı görev çevresi: usta/amir, akran iş arkadaşları ve kıdem arttıkça çırak/yardımcı NPC’ler
- Görev itibarı, çevre uyumu, iş gerilimi, ortak proje, kefillik ve performansa bağlı iç kıdem/terfi sistemi
- İş arkadaşını dosta veya rakibe dönüştürme; iş değişince eski çalışma çevresinin kaybolmaması
- 50+ tecrübe çağı: yaşlılık artık yalnızca vasiyet ve ölümü beklemek değil; aile meclisi, yaşam amacı, söz ağırlığı ve aile desteği ayrı kalıcı değerlerdir
- Genç kuşağa doğrudan beceri aktarımı; yetiştirilen çocuk/akraba/çırak aynı kalıcı NPC olarak gelişir
- İleri yaşta eski hasımlarla barışma, yetişmiş çırak/yardımcıya aktif görevi devredip gerçek bir halef bırakma
- 60+ yaşta güvenilen yetişkin çocuğun yurduna taşınma; aile desteği yüksekse kırılganlık döneminde sağlık ve dirlik desteği, düşükse yalnızlık baskısı
- Yaşlılık kararları için yeni bağlamsal olaylar: yetişkin çocuğun öğüt istemesi, eski hasımla barış fırsatı, aileden bakım teklifi ve haleflik konuşması
- Ölüm kaydı artık aile büyüğü dönemindeki meclis, tecrübe aktarımı, barışma ve görev devri mirasını da saklar
- Yaşayan Dünya / NPC hayatları: yakınlar artık yalnızca yaşlanmaz; bağımsız hastalık, tutsaklık, sürgün ve göç olayları yaşayabilir
- NPC hayat durumu kalıcıdır ve ilişki kartında görünür; hastalık/tutsaklık/sürgündeki kişiyle normal dertleşme, çalışma veya armağan akışı kullanılamaz
- Duruma özel eylemler: hastanın başında kalma ve otacı getirme; tutsağa haber/fidye desteği; sürgündeki yakına haber, mal desteği ve dönüş için arabuluculuk
- Yardım sonuçları aynı NPC üzerinde birikir; fidye veya arabuluculuk gerçekten serbest kalma/dönüş sağlayabilir ve kişinin geçmişinde saklanır
- NPC olayları görev, evlilik, çocuk ve bağlamsal olay akışını geçici olarak etkiler; kişi düzelince aynı kimlik ve ilişkilerle hayatına devam eder
- Aile sekmesinde Yaşayan Dünya özeti aktif durumları ve son bağımsız NPC hayat olaylarını gösterir
- Yetişkin çocuklar artık 18 yaş sonrası ayrı bir soy kolu profiline sahiptir: bağımsızlık, aile kurma isteği, kariyer ivmesi, hane desteği ve ebeveyn etkisi kalıcı tutulur
- Yetişkin çocuğu mevcut dost/meslek/sefer çevrenden yaşayan bir NPC ile tanıştırabilirsin; tanışma otomatik evlilik değildir, çocuk kendi isteğine ve bağlarına göre kabul veya ret verebilir
- Aile ve meslek bağlantılarıyla çocuğa gerçek görev kapısı açılabilir; çocuk bunu kabul etmeyebilir ve kendi yolunda kalabilir
- Sürü, Demir Ocağı ve Kervan Payı gibi üretken aile işlerinin günlük sorumluluğu yetişkin çocuğa verilebilir; görev aynı NPC üzerinde kalıcı rol ve ekonomik katkıya dönüşür
- Büyük Yurt, sürü, Demir Ocağı ve Kervan Payı gibi belirli varlıklar ölümden önce adı seçilen çocuğa bırakılabilir; kalan miras mevcut eşit/ana-varis düzenine göre paylaştırılır
- Yetişkin çocuğun aile planı konuşulabilir ama çocuk sahibi olması zorlanmaz; kabul edilen plan yalnızca sonraki yıllardaki aile kurma ihtimalini etkiler
- Yetişkin çocukların eşleri kalıcı çocuk-eşi NPC’leridir; hastalık, tutsaklık, sürgün ve göç gibi Yaşayan Dünya durumları kendi aile kollarını gerçekten etkiler
- Torunlarla doğrudan vakit geçirme, beceri öğretme ve armağan verme eylemleri; ayrıca aile geçmişini merak eden torunlara özel bağlamsal olaylar eklendi
- Evlilik krizi sistemi: sadakat ihlali tamamen rastgele değildir; gerilim, uzun ihmal, düşük bağlılık/ahenk, uyumsuzluk, uzaklık ve eş kişiliğinden hesaplanan riskle açılır
- Sağlam ve sadık evliliklerde ihanet olayı kapalı kalır; kriz oluştuğunda üçüncü kişi gerçek kalıcı NPC olarak kaydedilir ve olay yalnız metin olarak kaybolmaz
- İhanet karşısında yüzleşme, bir şans daha verme veya ocağı ayırma seçenekleri; affedilen ihlal de ilişkinin kalıcı geçmişinde tutulur
- Evlilik bitişi artık tek düğmelik değildir: dostça ocak ayırma, töre önünde paylaşım ve ortaya çıkmış ihanet nedeniyle ayrılık farklı sonuçlar doğurur
- Ayrılıkta evlilik süresi, ortak emek ve ihlal durumu servet paylaşımını etkiler; uygun durumda bir varlık eski eşe geçebilir, önceden adı yazılmış çocuk mirası korunur
- Küçük çocuklar için senin ocağın, diğer ebeveynin ocağı veya iki ocakla ortak bağ düzeni kaydedilir; ayrı hane sonrası çocukların ilişki ve yerleşim durumu buna göre devam eder
- Çocuğun ana hanesi tek taraftaysa yıllık bakım payı işler; çocuklar ayrıca 1–2 yıl sonra ayrılık düzenine alışma olayları yaşayabilir
- Aile ekranında Ocak Güveni ve son ayrılık özeti sadakat, dayanak, paylaşım ve çocuk düzenini görünür gösterir
- NPC ölümü tek merkezden işlenir; yakınlık düzeyi ölümün ne kadar yas oluşturacağını belirler, düşük ilişkili/hasım ölümleri aynı ağırlıkta ceza vermez
- Yakın ölümünde sınırlı süreli cenaze kararı açılır; aynı bölgede ücretsiz, başka yerleşimde 2, başka devlette 4 servet yol masrafıyla cenazeye gidip geri dönülebilir
- Cenazeye gitmek oyuncuyu göç ettirmez; yalnızca yol masrafı ve bir aylık eylem kullanır. Yolculuk mümkün değilse uzaktan ağıt ve veda seçeneği bulunur
- Cenazeyi kaçırmak özellikle güçlü bağlarda yas süresini/yoğunluğunu artırır; cenazeye katılmak, yaşayan bir yakınla konuşmak ve hatıra günü düzenlemek yası farklı biçimde azaltır
- Yas tek anlık mutluluk cezası değildir: yoğunluk, kalan ay, kapanış ve cenaze durumu kalıcı olarak saklanır ve zamanla çözülür
- Bir ölüm aynı ailedeki bağlantılı NPC'lere de yas hatırası bırakır; böylece anne, ata, kardeş veya çocuk ölümü yaşayan aile üyelerinin geçmişinde iz bırakır
- Hasta yakınlar için ziyaretin yanında doğrudan bakım üstlenme, otacı getirme ve ağır durumda söylenmemiş sözleri konuşma seçenekleri vardır
- Uzun süre bakım vermek bakım yükü oluşturur; belirli seviyede oyuncunun sağlığı/dirliği ve aile içinde bakım paylaşımı hakkında özel olaylar açılır
- Hastalık sırasında bakım ve vedalaşma birikimi, kişi daha sonra ölürse ilk yas şiddetini azaltan gerçek bir kapanış etkisi sağlar
- Aile ekranında Yas, Cenaze ve Bakım bölümü açık cenazeleri, süren yasları, hatıraları ve bakım yükünü gösterir
- Boy meclisi artık yalnız dört sayaçtan ibaret değildir: oyuncu gerçek teklif açar, üç kalıcı meclis NPC'sinin tavrını görür, tek tek görüşür ve oylamaya götürür
- Mecliste Boy İleri Geleni, Rakip İleri Gelen ve Boy Büyüğü ayrı tutum taşır; güven, ilişki, kişilik, amaç ve teklif türü başlangıç tavrını değiştirir
- Özel görüşmeyle bir meclis üyesini ikna etmek mümkündür; aynı teklif için aynı kişiyle yalnız bir kez özel görüşme yapılabilir ve başarısız baskı ters tepebilir
- Oylama sonucu gizli rastgele zar değildir: üç NPC oyu ile meclis havası ve oba havasından gelen iki ortak oy sayılır; en az üç destek gerekir
- Kabul ve retler teklif geçmişinde oy dağılımı, tarafların tavrı ve görüşülen kişilerle birlikte kalıcı tutulur; reddedilen başlık hemen tekrar spamlenemez
- Beş meclis düzeni vardır: Kışlık Erzak Paylaşımı, Kervan Yolu Koruması, Usta ve Ocak Desteği, Boylar Arası Barış Sözü ve Sefer Hazırlık Düzeni
- Kabul edilen kararlar yıllarca yürürlükte kalır ve oyun sistemini değiştirir: erzak baskısı/kaç kıtlık dönemi, ticaret ve zanaat talebi, aktif husumetlerin ısısı, rakip baskısı ve sefer risk eşikleri etkilenir
- Kervan ve zanaat kararları yalnız özet sayısını değil ilgili varlıkların gerçek dönem getiri/risk hesabını da etkiler; sefer hazırlığı yaralanma/tutsaklık eşiklerini düşürür
- Yürürlük süresi biten meclis düzenleri otomatik kalkar ve siyasi karar geçmişine kaydedilir; devlet görevindeki eski kayıtlar v26'da meclis çevresini otomatik tamamlar
- NPC serveti artık tek sayı değildir; önemli NPC'ler At, Sürü, Büyük Yurt, Demir Ocağı ve Kervan Payı gibi kendi kalıcı mallarına sahip olabilir
- NPC malları yaş, servet, meslek ve amaçla oluşur; varlıklı tüccar/kervancı, çoban veya zanaatkâr zamanla yeni mal edinebilir, çok fakir kalan NPC malını elden çıkarabilir
- Aile kartlarında NPC'nin kendi serveti ve fiziksel malları görünür; ayrılıkta eski eşe geçen mal da v24'teki geçici settlement kaydı yerine gerçek NPC mal listesine yazılır
- NPC ölümü miras sistemine bağlıdır: para ve mallar eş, çocuk, torun ve uygun yakınlar arasında gerçek hak sahiplerine aktarılır; oyuncu doğrudan çocuk veya torunsa kendi payını alabilir
- Oyuncunun zaten sahip olduğu bir fiziksel mal tekrar miras kalırsa envanterde kopyalanmaz; malın karşılığı servete çevrilir
- Büyük ve çok hak sahipli miraslar otomatik kaybolmak yerine kalıcı miras çekişmesi açabilir; toplam değer, gerilim, mallar ve hak sahipleri aile ekranında görünür
- Miras çekişmesinde Uzlaşmayı dene, Daha büyük pay iste, Payından feragat et veya Töre önüne götür seçenekleri vardır; her biri gerçek servet/mal dağılımını ve aile ilişkilerini değiştirir
- Daha büyük pay istemek oyuncunun payını büyütebilir ama kardeş/akraba güvenini düşürüp kin oluşturur; feragat etmek oyuncunun payını azaltırken aile bağlarını güçlendirir
- Sonuçlanan NPC mirasları, oyuncunun aldığı servet ve fiziksel mallarla birlikte kalıcı geçmişte tutulur; aynı ölümün mirası ikinci kez işlenmez
- Kalıcı sağlık durumları artık geçici rahatsızlıklardan ayrıdır; ağır yaralar ve bazı ileri yaş etkileri hareket, kol/el kullanımı, görme, işitme veya dayanma kapasitesinde uzun süreli değişiklik bırakabilir
- Kalıcı durum sağlık puanını tek başına düşüren bir etiket değildir; işlev kapasitesi ağır talim, av, askerlik, meslek performansı ve göç riskine doğrudan bağlanır
- Şiddetli hareket kısıtlılığında yalnız uzun göç ve sefer zorlaşabilir; hareket desteği, at/yol düzeni veya yakınlarla yolculuk bu kısıtı azaltabilir
- Kol/el işlev kısıtlılığı ağır silah ve iş yükünü zorlaştırabilir; uyarlanmış araç düzeni bu kapasiteyi yükseltir ve bazı görevleri yeniden erişilebilir kılar
- Süregelen sağlık durumu otomatik olarak 'iyileşip silinmez'; otacı, dinlenme ve bakım yönetim seviyesini yükseltir, kötü yönetimde geçici alevlenmeler oluşabilir
- Uyum seçenekleri arasında hareket desteği, uyarlanmış araçlar, görme desteği, el işareti/dikkat düzeni, yurt düzenlemesi, görev düzenlemesi, yakın desteği ve uzun süreli otacı planı bulunur
- Görev düzenlemesi kalıcı durumu yok etmez; sağlık kaynaklı iş performansı cezasını düşürür. Böylece oyuncu ağır bir durumdan sonra tamamen oyundan dışlanmak yerine farklı bir çalışma düzenine geçebilir
- Yakın desteği ilişkileri de etkiler; aile üyeleri günlük yükün bir bölümünü paylaşabilir ve bu destek kalıcı sağlık yönetimini artırır
- Süregelen durumların düşük yönetiminde özel sağlık olayları ve alevlenmeler açılır; dinlenmek veya aynı tempoyu sürdürmek farklı sonuçlar verir
- Sağlık ekranında kalıcı durumların derecesi, yönetimi, alevlenme sayısı ve hareket/kol-görme-işitme-dayanma kapasiteleri ayrı gösterilir
- Prestij artık toplumsal itibar yerine geçmez: prestij ne kadar tanındığını, yeni Sözün ve Adın sistemi ise insanların davranışların hakkında ne düşündüğünü tutar
- Toplumsal itibar dört eksende yaşar: onur, sözüne güven, cömertlik ve çekince/korku; bunlardan türeyen iyi ad değeri meslek, evlilik, meclis ve töre sonuçlarını etkiler
- Söylentiler gerçek kalıcı kayıtlar olarak kaynak NPC, doğruluk durumu, ağırlık, çıkış yeri, duyduğu NPC kimlikleri ve yayılım geçmişiyle saklanır
- Bir söylenti tüm dünyaya sihirli biçimde yayılmaz: ilk mağdur/tanık/kaynak kişiden başlar ve yer, sosyal bağ ve duymuş kişiler üzerinden yeni kalıcı NPC'lere yayılır
- Her NPC aynı sözü aynı şekilde karşılamaz; sadık yakınlar olumsuz söze daha dirençli olabilirken kuşkucu veya kinci kişiler kötü sözü daha ağır değerlendirebilir
- Tanıksız ve açığa çıkmamış töre dışı eylem otomatik kötü ün üretmez; gerçek mağdur veya tanık varsa o kişilerden başlayan dava bağlantılı kötü söz oluşur
- Suç/töre söylentisi ilgili dava kimliğiyle bağlıdır; tazminat ve uzlaşma aynı söylentinin ağırlığını azaltır ve sorumluluk almak onur/güveni kısmen geri getirir
- Hakkındaki doğrulanmamış veya olumsuz söze açıkça cevap verebilir, kaynağıyla yüzleşebilir veya gerçek bir zararsa telafi yapabilirsin; başarısız cevap söylentiyi büyütebilir
- Yardım, armağan, görevde güvenilirlik, seferden dönüş ve mecliste başarılı karar gibi davranışlar iyi söz oluşturabilir; mirasta daha büyük pay istemek veya paydan feragat etmek ters yönlü toplumsal hafıza yaratır
- Meclis üyeleri yalnız global sayıdan etkilenmez; o kalıcı NPC'nin senin hakkında bizzat duyduğu söz ve kişisel kanaati teklif tavrını değiştirebilir
- İyi veya kötü ad meslek kabul şansına ve ocak kurma ihtimaline gerçek bonus/ceza verir; kötü söz baskısı töre meclisindeki sosyal basıncı da artırabilir
- Göçte eski çevrenin sözü tamamen kaybolmaz ama uzaklıkla etkisi zayıflar; yeni yerleşimde başlangıç yerel bağında iyi adın küçük bir payı hissedilir
- Karakter öldüğünde toplumsal ün özeti ölüm kaydına yazılır; varise kişisel söylentiler aktarılmaz, fakat aile adı onur/güven/cömertlik/çekince eksenlerinde zayıflatılmış bir miras bırakır
- Soy ekranındaki Sözün ve Adın bölümü aktif iyi/kötü sözleri, kaç kişinin duyduğunu, kaynağı, söylenti baskısını ve müdahale seçeneklerini gösterir
- Derin dostluk ve sosyal çevre: çocukluk dostu, yakın dost, sırdaş, uzaklaşmış dost ve kalıcı yeniden buluşma geçmişi
- 3+ güçlü dostla arkadaş çevresi, grup uyumu/gerilimi, ortak buluşmalar ve NPC-NPC dostluk bağları
- Dost aracılığıyla görev çevresine giriş, eş adayı tanıştırması ve askerî dostun sefer yoldaşına dönüşmesi
- Yetimlik ve akraba himayesi: çocuk yaşta iki ebeveyn de ölürse önce uygun yetişkin akraba, yoksa oba koruyucusu bakım üstlenir
- Koruyucu bakım kalitesi/istikrarı, aynı yurtta kalan veya ayrılan kardeşler, himaye yoldaşları, koruyucu değişimi ve 18 yaşında himayenin sona ermesi
- Derin ebeveynlik ve çocuk yetiştirme: her çocuk için sıcaklık, disiplin, özgürlük, beklenti, ilgi, iyi oluş ve ihmal geçmişi
- 5/8/12/16/18 yaş dönümlerinde ebeveynlik tarzının kişilik, güven, beceri, hedef ve yetişkin mesleğine yansıması; kardeş rekabeti ve arabuluculuk
- Yaşayan geniş aile sistemi: dede/nine, amca-dayı/hala-teyze, kuzen, yeğen, torun ve kayın aile kolları
- Eş adayının ebeveyn/kardeşleri gerçek NPC olur; ayrılıkta silinmez, nesil değişince oyuncuya göre dede/nine ve amca-dayı/hala-teyze rollerine dönüşür
- Büyük aile buluşmaları, akraba desteği, küçük geniş-aile mirasları ve uzun legacy kayıtlarında kontrollü aile dalı büyümesi
- Gerçek hane ve barınma düzeni: ana-baba ocağı, kendi yurdu, aileden kalan yurt, yakın yanında kalma ve geçici barınma
- Hane kapasitesi, kalabalık baskısı, yurt rahatlığı/durumu, yetişkin yaşta ayrı ocak baskısı, yurt genişletme ve göç sonrası barınma sonuçları
- Derin töre ve suç sonuçları: kalıcı mağdur/tanık NPC’leri, iz-dayanak, şüphe, kötü şöhret ve açık töre vakaları
- Arabuluculuk, tazminat, töre meclisi, mağdur ailesi husumeti ve yıllar sonra aynı vakadan geri dönen sonuçlar
- Derin ilişki ve evlilik hayatı: ahenk, bağlılık, aile onayı, gerilim, kıskançlık, ortak geçmiş ve uyum
- Eş adayıyla ortak gelecek, ailelerle görüşme, birlikte iş yapma, gerilim çözme; ayrılıkta eski eş/eş adayı kaydı ve yeniden barışma yolu
- Katmanlı karakter portresi: yüz yapısı, ten tonu, saç, saç rengi, sakal/bıyık ve başlık seçimi
- Yaşla kademeli ağarma ve yüz çizgileri; sağlık/kırılganlık, tutsaklık ve kalıcı yara izlerinin portreye yansıması; bakım geçmişi
- Kalıcı yetişme yolları: atlı yetişme, okçuluk, güreş, demircilik, bitig, söz/destan ve takas-kervan öğretimi
- Her yetişme yolunda gerçek usta ve akran NPC'leri, 6/18/36/60 aylık basamaklar, sınanmalar ve ileride görev kabulüne küçük eğitim avantajı
- Planlı göç ve yerleşim: aynı siyasi çevrede bölge değiştirme, uygun tarihte başka siyasi çevreye geçme, yalnız/ocakla/yakınlarla taşınma
- Yol masrafı ve riski, yeni yerde yerel bağ kurma, geride kalan yakınlarla uzaklık sonuçları ve göç geçmişi
- Yıllık amaçlar ve mevsimlik faaliyetler: her yıl farklı odak, ay/mevsime göre değişen uğraşlar
- Faaliyet geçmişi ve tekrar farkındalığı: farklı eylemler ödüllendirilir, aynı uğraşı art arda spamlamak cazibesini kaybeder
- Tutsaklıkta kamp düzeni: erzak, gözetim, kaçış hazırlığı, fidye desteği ve kalıcı tutsak yoldaşları
- Sürgünde barınak, erzak güveni, yerel bağlar ve arabuluculukla geri dönüş
- Mevsime ve kıtlığa göre değişen takas/pazar fiyatları
- Hane geçimi, varlık bakımı, sürü–demir ocağı–kervan için riskli üretim ve zarar
- Servet sınıfı ve son ekonomik hareketleri gösteren ekonomi özeti
- LocalStorage kayıt sistemi

## Çalıştırma
`index.html` doğrudan tarayıcıda açılabilir.

Bu repo artık YAZGI'nın ana deposudur.


## Event Motoru
- Yaş, durum, servet, itibar, aile, askerî geçmiş, sürgün ve tutsaklığa göre bağlamsal olay seçimi
- Ağırlıklı rastgele seçim, cooldown ve tek-seferlik olay desteği
- Çocukluk, yetişme, oba, sağlık, aile, ticaret, töre, devlet, sefer, tutsaklık ve yaşlılık olay havuzları
- Event seçimi aynı ayın içinde gerçekleşir; oyuncudan fazladan ay hakkı yemez

## APK araştırması ve YAZGI kuralları

[Tam sistem haritası ve tarihsel uyarlamalar](docs/SISTEM-HARITASI.md), [referans meslek koşulları](docs/REFERANS-MESLEKLER.md) ve [doğrulama raporu](docs/DOGRULAMA.md) repoda bulunur. Referans APK’lerin kodu, hikâyeleri, görselleri, sesleri veya arayüzleri oyuna alınmamıştır. Statik incelemede doğrulanamayan koşullar raporda açıkça ayrılır.

- **0–4 yaş:** aile/bakıcı kararları. **5–17:** yaşa uygun gözetimli yetişme. Evlilik, çocuk, sefer, suç ve bağımsız yatırım **18+**; mesleklerin ayrıca uzmanlık/tecrübe koşulları vardır.
- Her eylem **bir ay** harcar. Karar kartı aynı ayda çözülür; çözülmeden başka eylem yapılamaz. 12 karar tamamlanınca yeni yaşa geçilir.
- Kararlar sola/sağa sürüklenir; dokunma, ok tuşları ve yön düğmeleri desteklenir. Üçüncü seçenek kaybolmaz: sağ yön ile diğer alternatiflere geçilir.
- Sağlık/dinlenme, süreli rahatsızlık, görev tecrübesi, üretim, mülk takası, dost/rakip etkileşimi ve mal paylaşımı eklenmiştir.
- Kayıt bekleyen kartı, ayı ve hedef NPC’yi korur. Eski `yazgi_full_v1` kayıtları güncel sürüm 37’ye taşınır; sürüm değişiminde önce `yazgi_before_v37` yedeği alınır. Soy devamında gerçek aile, takvim yılı ve kalan aylar korunur.


### v30 — Aile İçi Taraflaşma, Hısım Gerilimi ve Kalıcı Aile Meseleleri

- Geniş aile artık yalnızca akraba listesi değildir: iki gerçek NPC arasında **miras/paylaşım, bakım yükü, kayın aile sınırları, ocak sorumluluğu veya söz/itibar** kaynaklı kalıcı anlaşmazlık başlayabilir.
- Her mesele taraf NPC kimliklerini, nedeni, **0–100 gerilim seviyesini**, başlangıç/çözülme yılını, oyuncunun tarafını ve müdahale geçmişini kayıtta tutar.
- Gerilim NPC–NPC `socialLinks` bağına gerçek hasar verir: güven düşebilir, kin birikebilir ve uzun süren kavga zamanla daha da sertleşebilir. Affedici/kinci kişilikler yıllık seyri değiştirir.
- Oyuncu **arabuluculuk**, iki taraftan birini destekleme, **3 servetlik barış sofrası** kurma veya tarafsız kalma seçeneklerine sahiptir. Açık taraf tutmak bir ilişkiyi güçlendirirken diğerini ve aile bütünlüğünü bozabilir.
- Ağır ve oyuncunun açıkça taraf olduğu aile kavgaları v29’daki dedikodu/itibar ağına taşabilir; böylece aile dramı sosyal sonuç doğurur.
- Büyük aile buluşmaları açık çatışmaları gerçekten etkiler: uygun koşulda gerilimi düşürür, kötü koşulda eski meseleyi yeniden alevlendirebilir.
- Yıllık simülasyon açık meseleleri kendi kendine ilerletir; taraflardan biri ölürse mesele kapanır, düşük gerilimde zamanla barışabilir, uygun baskı oluşursa yeni bir mesele doğabilir.
- Soy devamında iki taraf da yeni kuşağın aile ağında kaldığı sürece anlaşmazlık kaybolmaz. Tercihli miras sonrası yaşayan aile üyeleri arasında ayrıca gerçek bir miras gerilimi doğabilir.
- Açık aile kavgası günlük hayat olaylarına hedefli iki-NPC kartı olarak da yansır; olay metni gerçek tarafları ve gerçek anlaşmazlık nedenini kullanır.
- Kendiliğinden sönen bir aile meselesi oyuncuya bedava itibar yazmaz; toplumsal kazanç yalnızca oyuncunun gerçekten müdahale ettiği çözümde oluşur.


### v31 — Çocuk Yetişimi, Eğitici NPC ve Gerçek İlerleme

- Ebeveynlikteki eski “yön seç” sistemi artık tek başına sonuç üretmez; çocuk için ayrı bir **yetişme kaydı** tutulur.
- Döneme uygun altı yol vardır: **ocak/oba terbiyesi, alp talimi, usta yanında zanaat, bitig ve söz, takas/kervan, ozan/anlatı**. Modern özel okul/kolej kopyalanmadı.
- Her çocukta seçili yol, 0–100 ilerleme, 0–100 performans, eğitim ayı, ebeveyn desteği, yol değişiklikleri, tamamlanan yollar ve yıllık değerlendirmeler kalıcı saklanır.
- Zanaat, alp, bitig, kervan ve ozan yollarında aynı kimlikle yaşayan gerçek bir **eğitici/usta NPC** oluşur. Eğiticiyle ilişkinin güveni çocuğun yıllık değerlendirmesine katkı verir.
- “Çalışmasına destek ol” ve “Eğiticiyle görüş” bir ay harcar; çocuğun gerçek becerilerini, ilerlemesini, iyi oluşunu ve ilişkilerini değiştirir.
- Çocuk kendi başına da aylar geçtikçe öğrenir. İyi oluş, ilgi, çalışkan kişilik ve ebeveyn katılımı ilerlemeyi hızlandırır; uzun ihmal performansı yavaşlatır.
- Her yıl görünür bir değerlendirme puanı oluşur. Çok iyi sonuç ek ilerleme/beceri getirir; ciddi zorlanma çocuğun iyi oluşuna ve güvenine yansır.
- Bir yol tamamlandığında yeterlilik çocuğun üzerinde kalır. Yetişkinliğe geçerken tamamlanmış veya ileri seviyedeki yetişim, rastgele ilgisiz meslek yerine **uygun başlangıç rolünü** etkiler.
- Yol değiştirilebilir; eski yolun ne kadar ilerlediği silinmez, geçmişe kaydedilir.
- Yeni bağlamsal değerlendirme olayı, ebeveyne eksikleri birlikte kapatma, daha sıkı çalışma isteme veya çocuğun kendi fikrini dinleme seçenekleri verir; sonuç aynı çocuğun kalıcı eğitim profiline yazılır.


### v32 — At Ocağı, Atların Hayatı ve Soy Kütüğü

- Eski horse varlığı bir kez yaşayan at kimliğine çevrilir; eski kayıtlar korunur. Ayrı atlar alınabilir, en fazla sekiz at beslenir.
- Atın adı, yaşı, cinsiyeti, sağlık/kondisyonu, hızı, dayanıklılığı, mizacı, sahibiyle bağı, eğitimi ve yarış geçmişi kalıcıdır.
- Bakım, talim, toy yarışı ve takas birer aylık eylemdir. Antrenman fayda sağlarken kondisyon tüketir, yarışın giriş masrafı, ödül olasılığı ve en az üç aylık dinlenme aralığı vardır.
- Uygun kısrak ve aygırlar eşleştirilebilir. Yakın akraba atlar eşleştirilemez; dışarıdan ücretli aygır getirilebilir. Yaklaşık on bir ay sonra tay doğar.
- Tayın anne/baba kimlikleri ve kuşağı tutulur; hız ve dayanıklılık özellikleri ebeveynlerden kalıtılır. Toy başarıları ve soya ilişkin kayıtlar ölümden sonra da korunur.
- Çok sayıda atın ek yem/bakım maliyeti üç aylık hane bütçesini etkiler. Bakımsızlık at sağlığını düşürür.
- Atlar yaşlanır ve ölebilir. Satış/ölüm kayıtları soy arşivine girer; at varlığı miras olarak yeni kuşağa kalırsa canlı hayvan kayıtları da devredilir.
- Sağlığı düşen bir at için otacı, dinlenme veya ilgilenmeme kararı bağlamsal olay olarak açılır.


### v33 — Ömürlük Ülküler ve Kalıcı Yaşam Hedefleri

- TC Sim oyuncularının “oyunun bir amacı yok, tekrara düşüyor” eleştirisine karşı, yıllık hedeflerden tamamen ayrı **oyuncunun seçtiği uzun vadeli ülkü** eklendi.
- **Alplık, Ustalık, Kervan ve Refah, Soyu Yaşatma, Bilgelik ve Söz, Barış ve Töre** olmak üzere altı tarihsel yol bulunuyor.
- Her yolun üç kilometre taşı var. Bunlar yalnızca görev sayacı değil; gerçek beceri, meslek, sefer, servet, malvarlığı, aile durumu, vasiyet, meclis, toplum itibarı ve çözülen aile meselelerini kontrol ediyor.
- Yalnızca ülkü seçildikten sonra gerçekten yapılan ilgili eylemler sayılıyor. Bir yılda en fazla bir aşama tamamlanıyor. Böylece tek yıl içinde 16 eylem sayarak bütün hedefleri bitirmek mümkün değil.
- Oyuncu ülkeyi değil kendi **ülküsünü** değiştirir: bırakılan yol geçmişte kaçıncı aşamada kalındığıyla saklanır. Aynı yıl tekrar tekrar ülkü seçip ödül almak mümkün değildir. Tamamlanmış ülkü tekrar ödüllendirilemez.
- Üç yıl yeni aşama gelmezse kararlılık azalır; ilgili yaşam olayı devam etme, yol gösterimi isteme veya vazgeçme seçeneklerini açar.
- Aşamalar mutluluk/itibar kazanımı verir; tamamlanmış ülküler mevcut aile, meslek, siyasi nüfuz ve toplumsal güven sistemleri üzerinde sınırlı kalıcı etki bırakır.
- Ölümde tamamlanmış ve yarım kalmış ülküler ölüm kaydına ve soy hatırasına yazılır. Yeni kuşak kendi yolunu seçer; eskisinin puanlarını devralıp bedelsiz ilerlemez.


### v34 — NPC'lerin Kendi Ülküsü ve Bağımsız Yaşam Mücadelesi

- Yakın NPC'lerin mevcut kişilik ve amaçları gerçek bir **kişisel yaşam yoluna** bağlandı. Çocuklar, kardeşler, ebeveynler, arkadaşlar ve aile çevresi 12 yaşından itibaren kendi ülküsü için yıllar boyunca emek verir.
- **Savaş, zanaat, refah, obada söz sahibi olma, bilgelik, aile ve barış** olmak üzere yedi NPC hedefi var; her birinin üç özgün dönüm noktası ve 0–100 emek düzeyi bulunuyor.
- NPC sağlık durumu, kişiliği, kendi özgür iradesi, oyuncudan gördüğü destek veya aile baskısı ilerlemeyi etkiliyor. Hastalık, sürgün ve tutsaklıkta normal ilerleme durur.
- Her dönüm noktası gerçek sonuç üretir: becerileri, serveti, itibarı, güveni ve bazı hedeflerde gerçek NPC mesleği değişir. Kendi emeğiyle elde ettiği rol yıllık rastgele meslek değişiminde kaybolmaz.
- NPC'ler hedeflerinden kendi başına vazgeçip başka bir yola dönebilir. Bu ve başarıları yıl, kişi kimliği ve açıklamasıyla yaşayan dünya/kişisel hatıralara kaydedilir.
- Aile/ilişki kartlarında ilgili kişinin **aşaması, emeği, kararlılığı, özgür iradesi, aile baskısı ve son dönüm noktası** görünür.
- Oyuncu bir ayını ayırarak **dinleyebilir, 3 servetle destek olabilir, baskı kurabilir veya geri çekilebilir**. Destek ve baskının etkileri gerçek NPC istatistiklerine, bağlarına ve sonraki yıllardaki performansına yansır.
- Çocukla soy devamına geçince çocuğun önceki bağımsız çabaları soy hatırası olarak saklanır; yeni karakter oyuncunun kendi ömürlük ülküsünü seçmeye devam eder.
- Eski kayıtlar otomatik v34'e taşınır, önce `yazgi_before_v34` yedeği alınır.


### v35 — Emanet, Borç ve Söz: Gerçek Ekonomik Risk

- TC Sim oyuncularının “para çok kolay” eleştirisi ve BitLife için talep edilen işletme/sermaye kredilerinden esinlenerek, dönemsel **Oba Emaneti, Kervan Sermayesi ve Yakınından Emanet** sözleşmeleri eklendi.
- **Oba Emaneti** 16 servet verir, 12 aylık sözde 20 geri ödeme ister. **Kervan Sermayesi** 30 verir, 24 ayda 38 ödenir; sürü, demir ocağı veya kervan payı **rehin** gerekir. **Yakınından Emanet** güvenilen ve malı olan gerçek NPC’den 12 servet alır, ek pay istemez.
- Aynı anda en fazla iki borç; güvenilirlik, beceri, itibar ve önceki temerrüt koşulları kontrol edilir. Her borç kimlik, veren kişi, miktar, başlangıç, süre, kalan borç, ödeme ve aksama geçmişiyle saklanır.
- İlk borç alımını izleyen aydan itibaren gerçek aylık ödeme, mevcut servetten otomatik yapılır; her ay ikinci kez işlem yapılamaz. Oyuncu isterse 5 servet veya tamamına kadar **erken ödeme** yapar; bir kez 2 servet görüşme payı ve 3 servet ek borçla altı ay vade uzatabilir.
- **Üç ardışık aksama** temerrüt sayılır. Toplumda güven ve nam zarar görür; yakından alınan emanette gerçek NPC ilişkisi bozulur. Rehinli mal elden alınarak değeri borçtan mahsup edilir. Sözleşmenin açık bakiyesi takipte kalır; ödeyince kapanır, gizlice silinmez.
- Yakından alınan emanet doğrudan o NPC’nin servetinden çıkar; taksit ve erken ödemeler tekrar aynı kişiye yazılır. Zamanında kapatma güveni, saygınlığı ve ilişkinin hatırasını güçlendirir.
- Borçlu ölürse, varislere mal dağıtılmadan önce ölen kişinin **nakit mirasından** alacaklar ödenir; gerektiğinde rehinli mal değerlendirilir. Karşılanamayan alacak ölüm/miras hatırasında görünür, ancak yeni kuşağa gizli sınırsız kişisel borç dayatılmaz.
- Ekonomi ve Varlıklar ekranında açık sözleşmeler, ödeme seçenekleri, teminat, güven cezası, kalan borç ve geçmiş görülebilir. Eski kayıtlar v35’e taşınır, `yazgi_before_v35` yedeği alınır.


### v36 — Toy Turnuvaları ve Çok Aşamalı Müsabakalar

- Geleneksel **Okçuluk Toyu, Güreş Toyu ve Ozanlar Toyu** eklendi. 12+ yaşta, farklı aylar içinde düzenlenir; at yarışlarıyla çakışmaz ve v32'nin at ocağına dokunmaz.
- Her müsabakada **eleme, yarı final, final** olmak üzere üç ayrı ay / birer eylem vardır. Başlamak için iki servet katılım payı gerekir; sezonun sonuna kadar yetişilemeyecek geç başvuru yasaktır.
- Rakipler oyuncunun mevcut dostları, rakipleri, aile çevresi ve meslek tanıdıkları arasından çıkar; yeterli kişi yoksa kimliği, kişiliği, becerileri ve rolü kalıcı olan yeni **toy rakibi NPC** oluşturulur. Her turda farklı rakiple karşılaşılır.
- Kazanma hesabında oynanan alandaki gerçek oyuncu/NPC becerisi, ikinci beceri, sağlık, itibar, kişilik ve sınırlı şans etkilidir. İleri aşamalarda rakibin gücü de artabilir; sonuç garanti değildir.
- Sonuçlar **rakip kimliği, adı, skorlar, yıl ve aşama** ile kaydedilir. Başarılı müsabakalar ilgili becerileri, itibarı ve bazı kariyer deneyimlerini artırır; güreşte hafif sakatlık riski bulunur. Rakipler de mücadeleyi ilişkilerinde hatırlar.
- Üç galibiyetle **toy birincisi** olursun; servet ve ün ödülü, yıl/yol bazında kalıcı unvan arşivi kazanırsın. Mağlubiyet veya sezonun bitmesi eleme yolunu kapatır. Aynı yarışa aynı yıl tekrar girilemez.
- Müsabaka geçmişi Faaliyetler ekranında; birincilikler, soy devamında ataların hatırası olarak görüntülenir. Oyun kayıtları v36'ya geçer ve `yazgi_before_v36` yedeği alınır.


### v37 — Demir Ocağı: Gerçek Atölye ve Siparişler

- Oyuncu isteği ve BitLife işletme geri bildirimleri doğrultusunda, mevcut `smithy` Demir Ocağı artık yalnız rastgele “ocakta üret” tuşundan ibaret değil: **kalıcı malzeme stoğu, gerçek NPC müşteriler, ürün kalitesi, zamanlı sözleşmeler ve çırak yetiştirme** var.
- Demir cevheri, ocak kömürü ve deri/kayış ayrı ayrı ve ücretli alınır. At nalı takımı, mızrak ucu, kılıç ve kabza ürünlerinin **ayrı reçeteleri, kalite sınırları, teslim fiyatları** vardır.
- En fazla iki açık sipariş alınabilir. Sözleşme **müşteri kimliği**, ürün, ön ödeme, 6 aylık teslim süresi ve üretim asgari kalitesiyle kaydedilir. Üretim gerçek stoktan malzeme tüketir; beceri, ocak durumu ve çırağın yardımı kaliteyi etkiler.
- Düşük kalite kusurlu ürün sayılır. Ek demir/kömürle **yeniden dövme**, veya ürünü kabul edilecek kaliteye ulaştırarak teslim seçeneği bulunur. Ürün teslimi müşterinin güvenini ve demirci itibarını etkiler. **Süre geçerse** sipariş açık kalıp sonsuz para kazandırmaz; kapanır, mümkünse ön ödeme iade edilir, müşteri ilişkisi ve itibar zarar görür.
- Aileden ve yakın çevreden **kimlikli NPC çırak** alınabilir. Üç ayda bir ücret ödenir, aylık zanaat bilgisi birikir; yeterli ay ve beceriyi tamamlayınca gerçek Demirci olur. Ücret ödenmezse ayrılır, ilişki zedelenir.
- Sipariş veya çırak varken Demir Ocağı satılamaz; satılan boş atölyenin kullanılmayan malzemeleri yeni satın almada bedelsiz geri gelmez. Diğer varlıklar, kredi rehni ve Demirci kariyeri bozulmadan çalışır.
- Oyuncu öldüğünde atölyenin teslim/aksama geçmişi kayda girer. Demir Ocağı gerçek miras olarak çocuğa bırakılırsa **malzeme, açık müşteri siparişleri ve atölye kayıtları korunur**; çırak otomatik sahiplenilmez. Diğer varislere ücretsiz atölye kopyalanmaz.
- v36 kayıtları v37'ye yükseltilir ve `yazgi_before_v37` adlı önceki sürüm yedeği korunur.

### v38 — Kervan Ticareti ve Canlı Pazar

- **Kervan Payı** sahibi yetişkin oyuncu artık ayrı bir ticaret yükü yönetir. Tuz, yün, demir eşya ve ipek gerçekten servet ödenerek alınır; her malın maliyeti, adet sayısı ve taşıma ağırlığı kalıcıdır. Yük kapasitesi 8 birimdir.
- **Irmak Pazarı (2 ay), Dağ Geçidi Pazarı (3 ay) ve Bozkır Toy Pazarı (1 ay)** farklı geçiş bedelleri, riskleri ve mal fiyatları sunar. Satış fiyatı sefere çıkarken sabitlenir; sefer ortasında ekonomiyi değiştirerek ücretsiz fiyat avantajı elde edilmez.
- Normal sefer ile 4 servet fazladan ödenen **muhafızlı sefer** seçilebilir. Yolda kaybedilen mallar gerçek stoktan silinir; malın alış maliyeti zarar kaydında görünür. Meclisin kervan koruması kararı ve ticaret becerisi kayıp riskini azaltır.
- Yük yalnız **varış pazarında** satılır ve aynı mal ikinci kez satılamaz. Satış gelirleri, NPC tüccarla gerçek ilişki, sefer giderleri, net kazanç ve kayıplar günlüğe işlenir. Satılmayan mallar dönüşten sonra aynı maliyetle elde kalır.
- Kervan yoldayken veya yük hâlâ araçtayken **Kervan Payı satılamaz**. Eski tek tıklamalı rastgele kervan geliri üretim düğmesinin yerini gerçek ticaret ekranı alır; kervan yolculuğu sürerken çeyreklik pasif kervan getirisi işlemez.
- Kervan ticareti durumu, fiyatları ve yarım kalmış yolculukları **kaydet/yükle** sonrasında korunur. Mirasçılardan Kervan Payı'nı alan, mevcut yük ve sefer geçmişini de devralır; almayan varise kopya mallar verilmez. Ölüm kaydı sefer hesabını saklar.
- v37 ve daha eski kayıtlar v38'e taşınır. İlk göçte `yazgi_before_v38` yedeği alınır; mevcut `yazgi_before_v37` silinmez.

### v39 — Tüccar Ortaklıkları ve Ticaret Rekabeti

- Kervan Payı sahibi 18 yaş üstü oyuncu, meslek çevresindeki gerçek bir tüccarla güven temelli ortaklık kurabilir. Tek aktif anlaşma mümkündür; yeni sözleşme ve ayrılık yalnız oba dönüşünde yapılır.
- Ortakla sefere çıkıldığında satış fiyatları iyileşir, yol riski biraz azalır; satış gerçekten kârlıysa yük maliyeti ve geçiş ücretinden sonra kalan kârın %25'i aynı NPC'nin servetine aktarılır. Zarar edilen satıştan ortak payı çıkmaz.
- Her ticaret yolu ilk kullanıldığında kalıcı kimlikli ayrı bir rakip tüccar oluşturur. Rakibin baskısı o yolun satış fiyatlarını etkiler; rekabet ve sonuçlar kayıtlıdır.
- Rakiple 3 servet karşılığında görüşülerek rekabet baskısı azaltılır, 12 aylık uzlaşma sağlanır. Aynı rakiple görüşme bir yıl dolmadan tekrar edilemez.
- Sefer başında fiyat, ortak kimliği ve rakip etkisi sabitlenir; sonradan fiyatı değiştirerek açık seferden haksız kazanç elde edilemez.
- Ortaklık ve rakip kayıtları oyun kaydında korunur. Kervan Payı miras kaldığında yük ve ticari geçmiş korunur, fakat yeni kuşak ortaklığı yeniden kurmak zorundadır. Ölüm kaydı ticari ilişki özetini saklar.
- v38 kayıtları v39'a geçerken `yazgi_before_v39` yedeği alınır; eski yedekler silinmez.

### v40 — Bağımsız Tüccarlar ve Canlı Pazar

- Her açılan ticaret yolunda kalıcı kimlikli rakip tüccar, kendi gerçek serveti ve ambarındaki mallarla ticaret yapar. Her üç ayda bir dönemsel satış ve yeni alım gerçekleştirir; gerçek nakit harcamadan yeni mal edinemez.
- Rakibin mal cinsi, alış maliyeti, stok miktarı, nakdi, yaptığı alımlar/satışlar, gerçekleşen kârı ve durgun geçen dönemleri ayrı ayrı saklanır. Aynı çeyrek iki defa hesaplanmaz.
- Rakibin pazardaki gerçek satışları sonraki seferler için fiyat baskısı oluşturur; oyuncunun aynı pazara yaptığı satışlar da rakibin gelecek dönemde bulabileceği müşterileri azaltır.
- Oyuncu ulaştığı pazarda rakibin nakdi ve depo kapasitesi elverdiği sürece yükünü tek tek toptan satabilir. Ödeme gerçek NPC servetinden düşer, kervan stoğu eksilir; aynı malın iki kez satılması engellenir.
- v39 ortaklık kâr payları bu satışlarda da uygulanır. Eski seferin kilitli satış fiyatları sefer sırasında geriye dönük değiştirilmez.
- Ticaret rakiplerinin stokları ve kimlikleri kayıtta korunur. Kervan Payı miras kalan kuşağa rakip NPC kayıtları da taşınır. v39 dosyası güncellenirken `yazgi_before_v40` yedeği oluşturulur.
- v40 için 13 yeni senaryo eklenmiştir; tüm test paketi 453 senaryodur.

### v41 — Bölgesel Arz, Talep ve Pazar Krizleri

- Irmak, Dağ Geçidi ve Bozkır pazarlarının her birinde tuz, yün, demir eşya ve ipek için ayrı arz, talep ve işlem kaydı tutulur. Bölgesel piyasa fiyatı pazarın kendi arz/talebinden etkilenir.
- Gerçek oyuncu satışı ve rakip tüccarın satışları bölgesel arzı yükseltir. Rakip tüccarın çeyreklik mal alımı arzı azaltır. Oyuncudan rakibe yapılan toptan transfer, mal perakende pazarda satılana kadar arzı yapay olarak artırmaz.
- Seyrek rastlantısal kıtlık ve bolluk oluşur. Kıtlık stok azaltıp talebi artırır; bolluk tersini yapar. Etkiler üç çeyrek aktif kalır; pazarın arzı ve talebi her çeyrekte normal seviyelere yaklaşır.
- Bir pazarda devam eden kriz üst üste uygulanamaz, aynı çeyreğin hesabı ikinci kez işlenmez. Her bir mal için arz/talep 0–24 aralığında, fiyat çarpanı 0,65–1,55 aralığında tutulur.
- Fiyatlar kervanın kalkışında sabitlenir; yoldayken değişen bölgesel koşullar mevcut seferin fiyatını geriye dönük değiştirmez, sonraki seferleri etkiler.
- Oyunun kervan varlığına sahip kişiler için bölgesel pazar panosu arz/talep ve güncel krizleri gösterir. Pazar durumu ve işlem geçmişi kayıtta, kervan mirasında da korunur.
- v40 kayıtları ilk yüklemede `yazgi_before_v41` ile yedeklenir; mevcut eski yedeklere dokunulmaz. 18 yeni regresyon testi eklendi; tüm paket 471 testten oluşur.

### v42 — Ticaret Sözleşmeleri ve Teslimat Görevleri

- 18 yaşını geçmiş Kervan Payı sahibi, obada gerçek NPC tüccarlardan (her pazarın yerleşik rakibinden) finansmanı olan teslimat teklifleri alabilir. Her teklif gerçek mal cinsi, miktarı, varış pazarı, ödül, teklif süresi ve alıcı NPC kimliği içerir.
- Teklif aramak bir ay sürer ve en fazla altı ayda bir yinelenir. Oyuncu aynı anda tek sözleşme kabul edebilir. Tüccar ödülün tamamını kabul anında kendi servetinden emanete ayırır; oyuncuya mal veya para peşinen oluşturulmaz.
- Oyuncu gerçek kervan yükünü satın alıp belirtilen pazara ulaştığında, yük miktarı yeterliyse bir aylık eylemle teslimatı tamamlar. Mal kervandan FIFO maliyet sırasıyla eksilir, aynı NPC'nin gerçek ambarına eklenir, ayrılmış ödül oyuncuya aktarılır. Mevcut ticaret ortaklığı komisyonu kâr üzerinden uygulanır.
- Alıcı NPC sözleşme için ambar kapasitesi ayırır; diğer toptan ve otonom ticari alımları bu yeri dolduramaz. Aynı yükün veya sözleşmenin iki defa satılması engellenir.
- Son tarih geçince tek defalık başarısızlık ve itibar etkisi işlenir; emanet para alıcıya geri döner. Alıcının ölmesi durumunda sözleşme oyuncuya ceza uygulanmadan kapanır.
- Kervan payı açık sözleşme sürerken satılamaz. Oyuncunun ölümünde açık taahhüt cezasız kapanır; yeni kuşak yalnız geçmiş kayıtlara ve kendi yeni sözleşmelerine sahip olabilir.
- Sözleşme geçmişi ve deadline kayıtlıdır. v41 kayıtları ilk yüklemede `yazgi_before_v42` yedeğiyle korunur. v42 için 20 yeni regresyon testi eklendi; toplam 491 test vardır.

### v43 — Tüccar İtibarı ve Bölgesel Loncalar

- Her gerçek teslimat sözleşmesi başarıyla sonuçlandığında tüccar itibarı 12 puan artar; süresi geçen sözleşmede 18 puan düşer. İtibar 0–100 arasında tutulur ve aynı sözleşmeden tekrar puan üretilemez. Alıcı ölümünde cezasız kapanan anlaşma itibarı değiştirmez.
- İtibar unvanları: 0–23 Çırak Tüccar, 24–59 Güvenilir Tüccar, 60–100 Usta Tüccar. Ünvanlar gerçek tamamlanmış sözleşmelerle ilerler.
- Kervan Payı bulunan 18 yaş üzeri karakter, en az iki başarılı teslimat ve 24 itibar kazandıktan sonra Irmak, Dağ Geçidi veya Bozkır pazarındaki loncaya katılabilir. Aynı anda yalnız bir lonca üyeliği vardır.
- Üyelik için 8 servet doğrudan o pazardaki yaşayan tüccar NPC temsilcisinin mal varlığına aktarılır. Yetersiz nakit, ölü temsilci veya düşük güven üyeliğe engeldir; mükerrer üyelik ücreti alınmaz.
- Aktif loncanın kendi bölgesinde sefer geçiş ücreti 1 servet azalır, risk 0,02 düşer. O bölgedeki sözleşmeler için daha yüksek yük miktarı ve itibar düzeyine göre ödül primi denenir; teklifler yalnız gerçek alıcı NPC'nin ödeyebileceği tutarda oluşur. Farklı pazarlar ve yolda önceden sabitlenen fiyatlar etkilenmez.
- Loncadan ayrılmak için obada bir aylık eylem gerekir; eski üyelik kaydı ve kişisel itibar korunur, ancak üyelik bedeli iade edilmez. Üyelik ve temsilci NPC kimliği kayıt sisteminde kalır.
- Kervan payı miras kalırsa ticari geçmiş korunur fakat yeni kuşak eski karakterin lonca üyeliği ve kişisel itibarını otomatik devralamaz.
- Eski v42 kayıtları `yazgi_before_v43` ile yedeklenir. 22 yeni regresyon testi eklendi; tüm test paketi 513 senaryodan oluşur.

### v44 — Lonca Rekabeti ve Bölgesel Ticaret Meclisleri

- Irmak, Dağ Geçidi ve Bozkır pazarlarında ayrı ve kalıcı siyasi nüfuz kayıtları vardır. Her pazarın oyuncu nüfuzu (0–100), rakip tüccar ağırlığı (0–100), karar tarihi ve geçmişi ayrıdır.
- Sadece o pazara ait loncanın üyesi, yaşayan gerçek NPC lonca temsilcisi eşliğinde meclis kararlarına katılabilir. Görüşmeler obada ve 18 yaş üzeri Kervan Payı sahiplerine açıktır.
- **Tüccar desteği topla:** 4 servet oyuncudan gerçek NPC temsilcisine aktarılır, 15 nüfuz kazanılır; aynı temsilcilikte tekrar görüşmek için 6 ay geçmelidir.
- Rakip tüccarın dönemsel ticaret faaliyetleri yerel siyasi ağırlığını güçlendirir. Oyuncunun nüfuzu bölge loncasında zamanla azalır, bu yüzden uzun vadeli nüfuz birikimi maliyetlidir. Her çeyreğin hesabı yalnız bir defa yapılır.
- **Bölgesel meclis kararı:** 36 ticaret itibarı, en az 20 nüfuz, rakibin meclis ağırlığını aşma ve 8 servet gerektirir. Bedel NPC temsilcisine aktarılır; 20 nüfuz harcanır ve 12 aylık karar yürürlüğe girer. Aynı anda ikinci karar çıkartılamaz.
- İki alternatif karar vardır: **Geçiş kolaylığı** o bölgedeki sefer yol bedelini ilaveten 1 azaltır; **Adil pazar nizamı** aynı bölgede sadece yeni seferlerin tekliflerine %6 fiyat avantajı sağlar. Üyelik sona erince veya temsilci ölünce siyasi ayrıcalık uygulanmaz. Mevcut seferlerin kilitlenmiş fiyatları değişmez.
- Siyasi nüfuz ve kararlar kayıtta korunur; mirasla siyasi yetki, nüfuz veya aktif karar yeni karaktere geçmez. Eski v43 kaydı `yazgi_before_v44` anahtarıyla ayrıca yedeklenir.
- v44 için 21 yeni test yazıldı; tüm bağımsız regresyon paketi 534 senaryodur.

### v45 — Lonca İttifakları, Ticaret Anlaşmazlıkları ve Taraf Tutma

- Irmak, Dağ Geçidi ve Bozkır loncalarının olası üç ikili ilişkisi ayrı birer kalıcı kayıttır. Her ilişki için gerçek iki NPC tüccar, aktif durum, süre, anlaşmazlık sayısı, ittifak sayısı, desteklenen taraf ve en son 30 karar saklanır.
- Karşılıklı ilişkileri yeterli ve fiilen ticaret yapmış yaşayan NPC tüccarlar düşük olasılıkla **oyuncunun talimatı olmadan** iki lonca arasında 18 aylık ittifak kurabilir. Oyuncu da üye olduğu loncadan başka bir loncayla görüşebilir: 48 itibar, 30 bölgesel nüfuz ve 6 servet gerekir. Oyuncunun ödediği 6 servet iki gerçek NPC'ye üçer servet aktarılır ve 30 nüfuz düşülür.
- İttifaklar, oyuncunun taraflardan birine üye olması koşuluyla iki pazarda geçiş ücretine 1 servet indirim ve yeni sefer satış tekliflerine %5 iyileşme sağlar. Diğer bölge etkilenmez ve yolculuk başında kilitlenmiş fiyatlar sonradan değişmez.
- İki NPC'nin piyasa rekabeti canlıyken ittifak 9 ay süren bir **anlaşmazlığa** dönüşebilir. Anlaşmazlık iki ilişkili bölgedeki yeni satış tekliflerini %7 baskılar ve geçiş ücretini 1 artırır; temsilcilerin ilişkileri ve bölgesel rakip ağırlığı da olumsuz etkilenir.
- Oyuncu, anlaşmazlıkta 10 nüfuz ve 5 servet kullanarak arabuluculuk yapabilir. Bu para gerçek iki NPC'ye (kendi temsilcisine 2, karşı tarafa 3) aktarılır; anlaşmazlık çözülür, ilişkiler toparlanır ve 9 aylık yeniden anlaşma bekleme süresi başlar.
- Alternatif olarak oyuncu, bir anlaşmazlıkta **yalnızca bir kere** taraf tutabilir: 3 servet seçtiği gerçek NPC'ye aktarılır; o NPC'nin güveni ve dostluğu güçlenir, diğer NPC ile ilişkiler kötüleşir ve iki tarafın siyasi ağırlığı farklı yönde değişir.
- İttifak ve anlaşmazlık süresi dolduğunda veya imzacı NPC ölünce ayrıcalıklar sona erer. Çeyreklik diplomasi akışı aynı dönem içinde iki kez çalışmaz. Lonca üyeliği olmayan oyuncu üyelik ayrıcalığından yararlanamaz; NPC anlaşmaları yine kendi aralarında sürebilir.
- Kervan payı mirasında iki loncanın geçmişte yaptığı anlaşmalar görünmeye devam eder ancak yeni karakter eski oyuncunun aktif anlaşma veya taraf seçimi yetkisini devralmaz. v44 kayıtları `yazgi_before_v45` olarak yedeklenir.
- 26 yeni v45 testi eklendi. Toplam regresyon paketi 560 senaryodur.

### v46 — Loncalar Arası Ortak Kervan Sevkiyatları

- İttifak kurmuş iki bölgenin gerçek tüccar NPC'leri, bir mal birimini kendi ambarlarından birbirine sevk edebilir. Oyuncu en az 48 ticaret itibarı ve kendi loncasında 5 siyasi nüfuzla aracı olur; aynı anda yalnız tek sevkiyat düzenler, yeni sevkiyatlar arasında altı aylık süre bulunur.
- Gönderen NPC'nin gerçek stokundan **bir birim düşülür**, alıcı NPC bedelin tamamını kendi servetinden emanete ayırır. Stok, ücret, iki NPC kimliği ve teslim ayı sevkiyat başladığında kilitlenir. Ürün yoksa, alıcı iflas etmişse, iki NPC yaşamıyorsa veya geçerli lonca ittifakı bulunmuyorsa taşıma yapılamaz.
- Teslim süresi varış bölgesinin yol süresine göre en az iki aydır. Varış gerçekleştiğinde gerçek ürün alıcı ambarına geçer; emanet bedelin aracılık komisyonu oyuncuya, kalanı satıcı NPC'ye ödenir. Toplam paranın korunması ve aynı malın iki kez teslim edilmemesi güvence altındadır. Oyuncu ayrıca iki siyasi nüfuz puanı kazanır.
- Taşıma sürerken alıcı ambarında teslimata yer, gönderen ambarda olası iade için yer ayrılır. NPC tüccarlarının otomatik alımları, diğer toptan satışlar ve teslimat sözleşmeleri bu ayrılan ambar yerini kullanamaz. Depoların 8 birimlik sınırı korunur.
- Anlaşmazlık yolda başlasa bile imzalanmış ve bedeli ayrılmış sevkiyatın fiyatı değişmez. Tüccar ölürse veya oyuncu hayatını kaybederse sevkiyat iptal edilir: alıcının emanet parası iade edilir, mümkünse ürün gönderen NPC'nin gerçek stoğuna döner.
- Sevkiyat girişimleri, teslimatları, iptalleri, gerçek NPC para değişimleri ve aracılık kazançları kayıt altına alınır. Başka bir kuşağa geçen kervanda önceki sevkiyat geçmişi korunur, ancak aktif aracılık yükümlülüğü miras kalmaz.
- v45 ve önceki kayıtlar korunur; eski kayıt v46 geçişinde `yazgi_before_v46` olarak ayrıca yedeklenir. 26 yeni test eklenmiştir; toplam 586 bağımsız regresyon testi bulunur.

### v47 — Ortak Kervan Sigortası ve Gerçek Yol Kayıpları

- v46'nın NPC'den NPC'ye gerçek yük ve para hareketi korunur. Ortak lonca sevkiyatları hedef yolun riski ve ittifakın anlaşmazlık durumuna bağlı düşük bir aylık olasılıkla yolda kaybolabilir. Aynı oyun ayı için risk hesabı tekrar çalıştırılmaz.
- Standart sevkiyatta kayıp olursa bir adet gerçek stok geri gelmez; alıcıya önceden ayırdığı emanet bedeli geri ödenir, aracıya veya satıcıya satış kazancı yazılmaz. Kayıplar ve nedenleri kalıcı geçmişe işlenir.
- **Sigortalı sevkiyat** için oyuncu 2 servet prim öder. İlk iki ticaret bölgesinden farklı üçüncü pazardaki yaşayan bir NPC sigortacı, malın gerçek alış maliyetine eşit teminatı kendi cüzdanından ayırır. NPC teminatı karşılayamıyorsa veya üçüncü pazarda yaşayan tüccar yoksa sevkiyat başlatılamaz.
- Başarılı teslimatta teminat aynı NPC'ye aynen geri verilir ve sigortacı oyuncunun ödediği primi gelir olarak tutar. Yolda kayıp olduğunda alıcı emanet bedelini geri alır, sigortacının ayrılmış gerçek teminatı satıcıya aktarılır; yok olan mal yeniden oluşturulmaz.
- Cezasız iptalde satıcı malını, alıcı emanetini, sigortacı teminatını geri alır. Kayba bağlı tazminat bir defadan fazla ödenemez. Oyuncu/NPC para toplamının hem kayıp hem de teslim senaryolarında korunduğu test edilir.
- Sigorta kimliği, teminat, prim ve son risk dönemi kayıt/yükleme sonrasında devam eder. Yeni kuşağa aktif sigorta taahhüdü aktarılmaz; olay geçmişi korunur. Önceki v46 kaydı `yazgi_before_v47` ile ayrıca yedeklenir.
- v47'de 21 yeni test eklendi; toplam regresyon paketi 607 testten oluşur.

### v48 — Ücretli Kervan Muhafızları ve Kayıp Riskini Azaltma

- İttifak loncasından gönderilen NPC ortak sevkiyatları artık dört seçeneğe sahiptir: standart, sigortalı (2 servet), muhafızlı (3 servet), hem sigortalı hem muhafızlı (toplam 5 servet).
- Yol muhafızlığını iki ticaret ortağından bağımsız üçüncü pazardaki yaşayan tüccar düzenler. Üç servet oyuncunun gerçek parasından bu NPC'nin cüzdanına aktarılır; işlem tek defadır ve teslimatta, kayıpta veya iptalde geri alınmaz.
- Koruma etkisi aylık yol kaybı riskini yüzde 55 azaltır, ancak risk sıfırlanmaz. Muhafız hizmetini düzenleyen NPC ölürse henüz sonuçlanmamış yolculuk korumasını kaybeder; ödenmiş hizmet bedeli geri verilmez.
- Sigorta ve koruma bir arada seçildiğinde oyun toplam beş servetin baştan bulunmasını kontrol eder. Sigorta teminatı önceki sürümde olduğu gibi gerçekten bloke edilir; koruma primiyle ya da alıcı emanet parasıyla karıştırılmaz.
- Aktif sevkiyat ekranında muhafız NPC adı, geçerli aylık kayıp olasılığı ve korunmuş gönderi sayısı görülür. Sonuç geçmişi ve muhafız sözleşmesi kayıtta devam eder; aktif sevkiyat mirasçıya geçmez.
- v47 kaydı geçiş öncesinde `yazgi_before_v48` anahtarıyla ayrıca korunur. 18 yeni otomatik test eklendi; regresyon paketi 625 test içerir.

### v49 — Kervan Seferine Müdahale: Acele Haberci ve Muhafız Takviyesi

- Aktif lonca sevkiyatında artık birer aylık eylem hakkı kullanarak iki farklı karar alınır. **Acele haberci** (4 servet) kervanın varışını bir ay öne çeker; sonraki yol aylarında aylık kayıp olasılığı %2,5 puan artar. Bu seçenek yalnız varışa en az iki ay kala, sevkiyat başına bir kez kullanılabilir.
- **Muhafız takviyesi** (3 servet) korumasız gönderiye yol muhafızı ekler veya yol muhafızı ölen kervana yenisini sağlar. Çalışan mevcut muhafız varken kullanılamaz. Takviye bir seferde en çok bir kez alınabilir.
- Her iki bedel oyuncunun gerçek servetinden bağımsız üçüncü pazar tüccarının cüzdanına aktarılır; ücret teslimatta veya iptalde geri dönmez. Sevkiyatın sabit alıcı emanet bedeli, sigorta teminatı ve fiziksel mal stoku değişmez.
- Varış tarihi, acele haberci sözleşmesi ve muhafız takviyesi kalıcı kayıtla korunur. Eski v48 kayıtları `yazgi_before_v49` anahtarıyla yedeklenerek yükseltilir; aktif sözleşmeler mirasçıya devredilmez.
- Eski sürümde geçersiz teslimat son anda iptal edilirken sigortacı teminatının iki kez iade edilmesine yol açabilen hata giderildi. 20 yeni test eklendi; hedef regresyon paketi 645 testtir.

### v50 — Kervan Yol Kesme Olayları ve Gerçek NPC Seçimleri

- Aktif ortak kervanın aylık yol riskinde artık iki ayrı sonuç bulunur: **doğrudan fiziksel yük kaybı** veya daha düşük olasılıkla **yol kesiciyle karşılaşma**. Karşılaşmada yalnız metin değil, adı, serveti ve kalıcı NPC kimliği olan gerçek bir rakip ortaya çıkar.
- Karşılaşma sırasında sevkiyatın ilerlemesi durur. Oyuncu 4 servetlik **geçiş bedelini** kendi cüzdanından yol kesicinin NPC servetine aktarabilir veya **direnmeyi** emredebilir. Muhafız hayattaysa direnişin başarı olasılığı %77, yoksa %33'tür. Kayıp gerçekleşirse önceki sigorta ve alıcı emanet hükümleri aynen çalışır.
- Yol kesme talebi bir sonraki oyun ayına kadar çözülebilir; sonra iki ayı aşan beklemede gerçek yük kaybı meydana gelir. Etkin karşılaşma bitmeden yeni haberci veya muhafız takviyesi satın alınamaz.
- Bir sevkiyatta en fazla bir karşılaşma açılabilir; karar tekrar uygulanıp ikinci ücret alınamaz. Muhafız, sigorta, acele haberci, aylık risk ve alıcı/satıcı cüzdanları korunur. Yeni tüccar/NPC kimliği kayıttan yüklenir; açık sevkiyatın yükümlülüğü mirasçıya geçmez.
- Eski v49 kayıtları `yazgi_before_v50` yedeğiyle taşınır. 21 yeni test eklendi; tam regresyon paketi 666 testi hedefler.

### v51 — Yol Kesici Ganimeti ve Çalınan Yüklerin Geri Alınması

- v50'deki yol kesme olayında başarısız direniş veya karar süresinin aşılması durumunda gerçek birim mal yok olmaz; **yol kesici NPC'nin tuttuğu tekil ganimet** olarak kaydedilir. Rastgele diğer kervan kayıpları ganimet oluşturmaz.
- Her çalınan malda gerçek yol kesici kimliği, mal cinsi, ilk maliyet, kayıp zamanı ve iade edileceği tüccar kayıtlıdır. Çifte ödeme ve yinelenen kazanımlar önlenir.
- Oyuncu **3 servetlik gerçek fidye** ödeyerek yükü doğrudan yol kesiciden alabilir veya **iz sürme** eylemiyle becerilerine bağlı ihtimalle ücretsiz geri almaya çalışabilir. İz sürme başarısızsa malın izi kaybolur ve oyuncunun sağlığı 3 azalır. İki yöntem de aylık eylem hakkı harcar ve yük için yalnızca bir kez sonuç üretir.
- Sigortasız mal geri gelirse satıcı tüccarın gerçek ambarına, sigorta tazminatı ödenmişse **sigortacı tüccarın ambarına** geçer. Sigorta tazminatı ve alıcı emaneti ikinci kez ödenmez. Ambar doluysa veya hak sahibi ölmüşse geri alma işlemi engellenir.
- Malın izi en çok 12 ay takip edilebilir. NPC ölümü, talebin bitişi, kayıt/yükleme, soy mirası ve eski kayıt göçleri güvence altına alındı. Mirasçı kapanmış ganimet geçmişini görür; önceki kişinin canlı kurtarma talebini devralmaz.
- v50 kayıtları `yazgi_before_v51` anahtarıyla yedeklenir. **23 yeni otomatik test** eklendi; toplam 689 regresyon testi vardır.

### v52 — Kervan Loncasında Yol Kesici Soruşturması

- v51 çalınan yükü için oyuncu, bağımsız üçüncü pazar tüccarını 2 servet karşılığı soruşturmacı olarak görevlendirebilir. Gerçek para oyuncudan bu NPC'nin servetine aktarılır; aynı hırsızlık için tekrar başvuru yapılamaz.
- Soruşturmanın başarısı lonca ticaret itibarı ve rastlantısal olasılığa bağlıdır. Başarılı soruşturmada adı belli gerçek yol kesici 12 ay aranan kişi olarak kaydedilir; hedef ticaret yoluna 12 aylık NPC devriyesi atanır.
- Yaşayan görevlisi bulunan etkin devriye aylık yol kaybı olasılığını azaltır; süre bittiğinde veya görevlisi öldüğünde avantaj kalmaz. Devriye yalnız ilgili pazarı korur; ücret başarısız incelemede de geri ödenmez.
- Şikâyet sırasında çalınan mal üretilmez, sigorta bir kez daha ödenmez. Oyuncu ayrı fidye veya iz sürme kararını eskisi gibi kullanabilir; hak sahibinin stok kuralları değişmez.
- v51 ganimetleri geçerli sevkiyat geçmişinden rota bilgisiyle yükseltilir. Geri dönük koruma için `yazgi_before_v52` yedeği alınır; bozuk veya sahte devriye kayıtları normalize edilir. **24 yeni test, toplam 713 regresyon testi.**

### v53 — Lonca Devriyesiyle Aranan Yol Kesiciyi Yakalama

- v52'de lonca soruşturması başarıya ulaşarak etkin yol devriyesi kurulmuşsa oyuncu **3 servet** karşılığında gerçek NPC devriye görevlisini aranan yol kesiciyi yakalamaya gönderebilir. Para NPC görevlisinin servetine eklenir, oyuncudan düşülür; başarısız girişim de ücretlidir.
- Başarı ihtimali oyuncunun savaş becerisinden etkilenir; başarı hâlinde tam olarak ismi ve kimliği bilinen NPC **6 oyun ayı tutulur**. Aynı devriye yalnız bir yakalama denemesi yapabilir.
- Yakalanmış NPC çalınan yük için fidye talep edemez. Mevcut ücretsiz **iz sür** seçeneği bu süre içinde kesin başarıyla gerçek malı hak sahibinin ambarına teslim eder. Böylece başarılı soruşturma → yakalama → fidyesiz yükü geri alma şeklinde oyun içi sonuç zinciri vardır.
- Yakalama doğrudan para, eşya, sigorta tazminatı veya satıcı stoku yaratmaz; her kurtarılacak mal için ayrı bir işlem yapılır. Ambar sınırı, NPC ölümü, önceki tazminat ve tekil kurtarma hakkı korunur.
- Eski v52 devriyeleri geriye uyumlu yüklenir; yakalama sonucu, süre ve NPC kimliği kaydedilir. `yazgi_before_v53` güvenlik yedeği ve **24 yeni otomatik test (toplam 737 test)** bulunur.

### v54 — Töre Yargısı, Mal Bedeli Tazminatı ve Yol Sürgünü

- Başarılı bir lonca yakalamasından sonra, alıkonulan **gerçek NPC yol kesicisi** için iki ayrı **Töre kararı** verilebilir. Karar vermek bir aylık eylem hakkını kullanır; aynı yakalamada yalnızca bir hüküm verilir.
- **Mal bedelini tahsil et:** Dava açık ve suçlunun serveti yeterliyse çalınan tek bir malın bedeli suçlunun gerçek cüzdanından çıkar, asıl hak sahibinin cüzdanına geçer. Mal kurtarılabilir durumdan "tazmin edilmiş" durumuna döner; ikinci kez mal stoğu, sigorta parası veya oyuncu ödülü yaratılmaz. Sigortalı yükte hak sahibi, tazminatı önceden ödemiş sigortacı tüccardır.
- **Ticaret yolundan sür:** Yol kesici 12 ay sürgün edilir, alıkonulması sona erer. Sürgüne bağlı yol güvenliği etkisi ilgili pazarda geçerlidir ve devriye görevlisi ölse veya devriye süresi dolsa bile sürgün süresince devam eder. Süre bitince etkisi kaldırılır.
- Sürgünde de tazminatta da oyuncunun kervan ittifakları ve önceki olay geçmişi korunur. Karar için yakalanmış, hayatta bir suçlu ve yaşayan görevli gerekir. İki yargı seçeneği gerçek NPC kimlikleriyle görünür.
- v53 oyun kayıtları `yazgi_before_v54` yedeğiyle taşınır. **31 yeni test** eklendi; tüm otomatik regresyon paketi **768 test** içerir.

### v55 — Töre Borcu ve Sonradan Tahsil Edilen Gerçek Tazminat

- v54 Töre davasında yakalanan yol kesicinin tüm mal bedelini ödeyecek serveti yoksa **Töre borcu hükmü** verilebilir. Mevcut gerçek serveti hemen hak sahibi NPC'ye aktarılır, kalan bedel kaydedilir. Suçlunun yeterli parası varsa tam tazminat hükmü kullanılmaya devam eder.
- **Töre borçlarını tahsil et** eylemi, sonraki 36 oyun ayı içinde suçlunun elde ettiği gerçek servetinden yalnız ödenmemiş miktarı gerçek hak sahibine aktarır; her tahsilat bir aylık oyun eylemidir. Para yoksa işlem engellenir ve eylem hakkı harcanmaz.
- Sigortasız çalıntıda satıcı, sigorta önceden bedel ödemişse sigortacı hak sahibidir. Borç açılması çalınan mal dosyasını kapatır; aynı maldan tekrar fidye, fiziksel stok ya da ikinci sigorta kazancı sağlanamaz. Borç tamamen ödenirse kapalı tazminat kaydı korunur.
- NPC ölümü, alacaklı ölümü, süre aşımı, ödenmiş dosyada çift tahsilat, sahte borç kaydı, soy mirası, eski v54 kayıtları ve kayıt/yükleme için regresyon kontrolleri vardır. `yazgi_before_v55` güvenli eski sürüm yedeğidir.
- **34 yeni test, toplam 802 otomatik regresyon testi.**

### v56 — Lonca Tahsildarıyla Aylık Otomatik Töre Borcu Ödemeleri

- v55 Töre borcu olan NPC yol kesicinin borcunu oyuncu artık gerçek tüccar NPC'yi **2 servet karşılığında lonca tahsildarı olarak görevlendirerek** otomatik takip edebilir.
- Görevlendirmeden sonraki oyun aylarında tahsildar gerçek borçlunun mevcut servetinden **ayda en fazla 2 serveti** gerçek alacaklı NPC'ye aktarır. Borçlu para kazanmamışsa ödeme yapılmaz. Devreye sokulan görevlendirme, ay içinde birden çok kez işlem üretmez.
- Sigortalı yükte alacaklı tazminatı ödeyen sigortacı, aksi durumda yükü çalınan tüccardır. **Oyuncuya karşılıksız para, yeni mal veya ikinci sigorta tazminatı yaratılmaz.**
- Borç tamamen ödenirse görev sona erer. Tahsildar/borçlu/alacaklı NPC ölümü veya 36 aylık takip süresinin bitişi de yeni tahsilatı durdurur. Oyuncu tek seferliğine görevliyi geri çağırabilir; aynı dosyada tekrar görevlendirme ücreti alınamaz.
- Görevli kimliği, alınan ücret, yapılan ödemeler, son işlem ayı ve görevlendirme durumu oyunun kayıtlarında tutulur. v55'ten yükseltme için `yazgi_before_v56` yedeği kullanılır.
- **32 yeni v56 testi; toplam 834 otomatik regresyon testi.**

### v57 — Yaşlanan Ebeveynlere Yetişkin Çocukların Kendi Kararıyla Desteği

- Yetişkin çocuklar artık yalnızca ebeveynden mal ve kariyer yardımı almaz: yaşlanan veya ağır hastalanan ebeveyn **düzenli hane desteği isteyebilir**. 60 yaş üstü (veya sağlığı 55 ve altı), serveti en fazla 15 olan ebeveyn için çocuğun en az 6 serveti ve en az 55 güveni olmalıdır.
- Çocuğun kendi kararı, aile bağı, güveni, bağımsızlığı ve kişiliğine bağlı olasılıkla kabul veya ret edilir. Kabulde **12 aylık destek planı** açılır; her uygun ayda gerçek yetişkin çocuk NPC'nin servetinden 1 birim ebeveyne geçer. Çocuğun kaynağı azaldığında veya ebeveynin serveti yeterliyken ödeme yapılmaz. Aynı ay ödeme tekrarlanamaz. Planı gönüllü olarak sonlandırabilirsin.
- 55 yaş üstü veya sağlığı düşmüş ebeveyn, **yaşlılık bakımına çağır** seçeneğini kullanabilir. Çocuk kabul ederse ebeveynin sağlığı +7, mutluluğu +3 gelişir; reddederse sağlık sahte biçimde artmaz. Aynı çocuktan bir yılda tek bakım isteği yapılabilir.
- Yetişkin çocuklar ve soy kolları ekranında destek kararları, ebeveyne toplam katkı, bakım ziyaretleri ve kalan destek ayları gösterilir. NPC kimliği ve kişisel karar hakkı korunur. 12 aylık süre, aylık eylem hakları ve erişim kontrolü eski sistemlerle uyumludur.
- v56 kayıtları güvenle yükseltilir, `yazgi_before_v57` yedeği oluşturulur. **37 yeni otomatik test, toplam 871 regresyon testi.**

### v58 — Kardeşler Arası Gönüllü Bakım Nöbeti

- v57'deki tek tek yaşlılık bakımından ayrı, en az iki yetişkin çocuğun katıldığı **aile bakım toplantısı** oluşturulabilir. Ebeveyn en az 55 yaşında veya sağlık bakımına muhtaç olmalı; sağlığı çok iyiyse plan açılamaz.
- Yalnız yaşayan, 18 yaş üstü, sağlığı yeterli, yakında bulunan ve en az 55 güvene sahip yetişkin çocuklar adaydır. Her çocuğun **kabul/ret kararı bağımsız olarak** ilişkilerinden, güveninden, özerkliğinden ve kişiliğinden etkilenir. En az ikisi kabul etmezse görev zorla başlatılmaz. Aynı yılda yalnızca bir toplantı yapılır.
- Kabul edilen gönüllü çocukların isimleriyle **12 aylık dönüşümlü bakım nöbeti** başlar. Her üç oyun ayında sıradaki uygun kardeş gelir; ebeveynin sağlığı +3, mutluluğu +1 artar. Görevi üstlenen çocuğun sağlığı 1 azalır ve aile bağı güçlenir. Hastalanan veya uzaklaşan kardeş bakım için zorlanmaz; diğer gönüllü kardeş devreye girebilir. İki gönüllü kardeşten biri ölürse ortak nöbet kapanır.
- Her ay aynı ziyaretin tekrarlanması, süresi dolmuş nöbetin devamı, sağlıklı ebeveyne gereksiz bakım ve plan sırasında para üretimi önlenir. v57'den kalan **maddi hane desteği bağımsız** işlemeye devam eder; oyuncu ortak bakım nöbetini isteyerek bitirebilir.
- Soy kolları ekranında gönüllü katılımcılar, kalan süre ve her çocuğun bakım nöbeti sayısı görünür. Kayıt/yükleme, eski v57 kaydı göçü ve `yazgi_before_v58` güvenlik yedeği desteklenir.
- **40 yeni v58 regresyon testi, toplam 911 otomatik kontrol.**

### v59 — Bakım Yükü, Kardeş Gerilimi ve Aile Uzlaşması

- Gönüllü ortak bakım nöbetlerinin her çocuğa düşen görev sayısı ayrı saklanır; geçmiş ziyaretler, çocuk kimlikleri ve süreli rıza korunur.
- Üç aylık bakım ziyaretleri bakım veren çocuğun **yorgunluğunu** artırır. Dinlenme zamanla yorgunluğu azaltır; çok yorulan veya hastalanan çocuk zorla nöbete çağrılmaz.
- Bir kardeş diğerlerinden en az iki fazla nöbet üstlenirse ilişkilerine yansıyan aile gerilimi oluşabilir; bu gerilim NPC-NPC sosyal bağında ve aile geçmişinde kalıcıdır.
- Oyuncu bir ay ayırarak kardeşleri **arabuluculukla uzlaştırabilir** veya kendi servetinden üç birim harcayarak seçtiği bakım veren çocuğa **dinlenme desteği** sağlayabilir. Eylemler sınırlandırılmıştır, bedava servet ve sınırsız iyileşme üretmez.
- Soy kolları görünümünde her çocuğun nöbet sayısı ve yorgunluğu, uzlaşma/dinlenme seçenekleri görünür. Eski v58 kayıtları yükseltilirken `yazgi_before_v59` yedeği oluşturulur.

### v60 — Bakım Emeğinin Uzun Vadeli Aile Hatırası

- Biten ortak bakım nöbetlerinin kimlikli katılımcıları, kişi başına görev sayıları, bitiş yılı ve gerilim durumu son 12 kayıt boyunca saklanır. Bir nöbet iki defa kapanamaz.
- v59'da çözülmeyen, en az iki görevlik dengesizlik taşıyan bakım kırgınlıkları sonraki üç yılda **kardeşlerin gerçek sosyal bağına** az ama kalıcı sonuç uygular. Daha sonra kırgınlık geçmişte kalır fakat kaydı ve görüşme olanağı korunur; sınırsız yıllık ceza yoktur.
- Yetişkin çocuklar aynı bölgede, sağlıklı ve görüşmeye razı olmaya elverişli ise oyuncu **eski bakım kırgınlığını konuşabilir**. İki kardeş de kendi kişiliği/güveni üzerinden bağımsız kabul veya ret verebilir; ret tek bir yıllık görüşme hakkını kullanır ama otomatik barışma yaratmaz.
- Vasiyet kararı bakım katkılarını artık hesaba katar: eşit miras, daha çok bakım veren çocuğu seçmek veya onu dışarıda bırakmak aile uyumunu ve gerçek NPC tepkilerini farklı etkiler. **Nakit, mal veya vasiyet tercihi gizlice değiştirilmez.** Aynı yıl aynı geçmiş dosyadan tekrar tekrar etki alınamaz.
- Ölüm kaydı bakım emeği arşivini içerir; çocukla soyu devam ettirince bu arşiv son miras kaydında görülebilir. v59 ve eski kayıtlar v60'a yükseltilir, `yazgi_before_v60` yedeği oluşturulur.

### v61 — Kardeşlerin Bağımsız Yaşamı ve Kuşaklar Arası Bakım Hatıraları

- Aynı bölgede yaşayan, 18 yaş üstü iki kardeş yılda en fazla bir kez kendi özellikleri, ilişkileri, aralarındaki güven ve eski bakım kırgınlıklarına göre **dayanışma veya anlaşmazlık** yaşayabilir. Sonuçlar gerçek NPC-NPC sosyal bağını etkiler; bir yılda en fazla altı çift işlenir.
- Kardeş bağları; katılan kişilerin kimliği, yaşanan dayanışma/sürtüşme sayısı, son durum ve yıl bazlı sınırla kaydedilir. Uzakta yaşayan, ölen veya etkileşime uygun olmayan NPC'ler zorla bir araya getirilmez.
- v60'ta ölüm kaydına geçen bakım emeği arşivi, sonraki kuşakta çocukla devam edildiğinde **atalardan gelen hikâyelere** dönüşür. Oyuncunun sekiz yaş üstü çocukları, aynı yerdeki amca/dayı/hala/teyze üzerinden bu hikâyeyi bir kere öğrenebilir; gerçek kişiyle sosyal bağı bakım emeğinin geçmişine göre küçük ölçüde değişir.
- Hiçbir yeni eşya, servet, miras payı veya kişi üretilmez. Anıların yeniden tekrar edilerek puan toplanması engellenir. Aile ekranında kardeş bağları ve sonraki kuşağa anlatılan hikâye sayısı görünür.
- Eski kayıtlar v61'e yükseltilir, `yazgi_before_v61` güvenli yedeği oluşturulur.

### v62 — Kardeşlerin Hane Ekonomisi ve Gönüllü Dayanışma

- Yaşayan, 18 yaş üstü ve aynı yerdeki yetişkin kardeşlerden serveti üç veya altında olan biri, başka bir kardeşten **gönüllü yardım** isteyebilir. Verici en az 12 servete sahip olmalı; verdiği en fazla üç servet gerçek NPC malından çıkıp alıcının gerçek servetine geçer. Kimsenin malı kopyalanmaz.
- Kardeşlerin sosyal güveni ve kişiliği destek kararını etkiler. Yardım reddedilirse servet hareketi olmaz. Çok yoksul bir kardeşe merhametli bir kardeşin yaptığı yardım karşılıksız olabilir; aksi halde gerçek, kimlikli **aile borcu** yazılır.
- Borç alan kardeş gelecek oyun yıllarında, kendi hanesinde en az iki servet bırakarak yılda en fazla iki servet geri öder. Her ödeme gerçek borçludan gerçek alacaklıya geçer. Süresi geçip uzun süre ödenmeyen borç aile bağını zedeler. Ölen kişiden tahsilat yapılmaz.
- Oyuncu yeterli servete sahipse yetişkin çocuklarının açık borcunu **kendi parasından gerçek alacaklı çocuğa ödeyerek** tek aylık eylemle kapatabilir. Bu, otomatik bağış değildir ve aynı borç tekrar tahsil edilemez.
- İşlemler yılda en fazla bir yeni talep, sınırlı sayıda geçmiş kaydı ve v62 kayıt göçüyle korunur. Soy kolları ekranı karşılıksız yardım, borç, ödeme ve kefalet geçmişini gösterir; `yazgi_before_v62` güvenlik yedeği oluşturulur.

### v63 — Yetişkin Çocuklarda İş Kaybı ve Hane Krizleri

- Yetişkin çocuklar kendi hanelerinde **iş kaybı** ya da **geçim darlığı** yaşayabilir. Kriz kimlik, tür, başlangıç yılı, eski görev, baskı, toparlanma ve desteğiyle sınırlı kayıt altında tutulur. Aynı kişi üst üste her yıl aynı krize düşmez.
- Kriz başladığında sınırlı, NPC'nin gerçekten sahip olduğu servetten harcama olur; oyuncunun serveti gizlice değişmez. İşini kaybeden çocuğun görevi geçici olarak **İşsiz** olur ve otomatik meslek değişikliğiyle kriz atlanmaz.
- Aile yılları geçtikçe kriz, özellikler, güven, zaman ve sağlanan desteğe göre sona erebilir; toparlanınca eski görev geri gelir (iş değiştirmişse zorla değiştirilmez). Uzayan sıkıntılar aile güvenini yavaşça zayıflatabilir.
- Oyuncu bir aylık hakkını kullanarak ve gerçek **3 servet ödeyerek** yardım yapabilir veya işini kaybeden çocuğa **yeni görev bağlantısı** sunabilir. Tek bir çocuğa aynı yıl her iki destek art arda verilerek puan veya para üretilemez; uzaktaki veya ölü NPC'ye yardım edilemez.
- v62 aile borcu sürerken krizdeki borçlunun **4 servet** geçim payı korunur. Yıllık NPC yardım/borç kuralları işlemeye devam eder; yeni kriz eski borçların kimliğini veya miktarını değiştirmez.
- Aile ekranında açık krizler, destek seçenekleri ve geçmiş görüntülenir. v62 dahil eski kayıtlar v63'e yükseltilirken `yazgi_before_v63` yedeği alınır.

### v64 — Evlilik, Küçük Çocuklar ve Hane Bütçesi

- 18 yaşını geçen çocukların kurduğu kendi hanede eşin ve 18 yaşından küçük çocuklarının masrafları **her oyun yılında** değerlendirilir. Evli bir hanenin taban gideri 1, her iki küçük çocuk için 1 ilave gider vardır; 6 serveti geçmez. Eşi olmayan ama küçük çocuğa bakan hanelerin de çocuk gideri devam eder.
- Çalışan çocukların meslekleri ve kariyer ivmesine göre **1–3 servetlik yıllık emeği** gerçek NPC servetine eklenir; işsiz veya krizdeki çocuğa sahte maaş yazılmaz. Gerçek masraf önce çocuğun servetinden düşer; yetmezse eş kendi servetinden **en fazla iki**, kendi hanesinde **en az dört** servet bırakarak katkı sağlar. Eşin birden fazla kayıt temsilinde para iki kez alınmaz; aynı yıl ikinci kez ödeme yoktur.
- Gider karşılanamazsa yalnız eksik miktar raporlanır ve v63'teki gerçek **geçim krizi** derinleşir veya yeni bir geçim krizi başlar. Mal varlığı eksiye inmez, ebeveynin parası gizlice kullanılmaz.
- Oyuncu yetişkin çocukla aynı bölgede, güveni yeterliyse **bir aylık eylem** harcayarak gönüllü hane bütçesi görüşmesi yapabilir. Kabul edilirse en fazla iki yıl yıllık masrafta 1 servetlik tasarruf sağlanır; reddi ve görüşme yılı kaydedilir. Aynı yıl görüşmeyi tekrar etmek veya sınırsız puan toplamak mümkün değildir.
- Hane ekranı evlilik, küçük çocuk sayısı, son yıl geliri, gideri, eş katkısı, açık ve bütçe geçmişini gösterir. Eski kayıtlar v64'e yükseltilirken `yazgi_before_v64` yedeği oluşturulur.

### v65 — Torunların Eğitimi ve Gönüllü Çocuk Bakımı

- Yetişkin çocukların 5–17 yaşındaki yaşayan çocukları her oyun yılında, aile içindeki yetişme yoluna göre **binicilik, zanaat veya bitig okuma** becerisi kazanır. Kazanım torunun gerçek NPC beceri kaydına ve sınırlı eğitim geçmişine yazılır; aynı yıl iki kez ilerlemez.
- Oyuncu torunuyla aynı yerdeyse **bir aylık eylemle** üç alandan birini öğretebilir. İleri seviye eğitim torunun gerçek becerisini ve öğrenme ilerlemesini yükseltir; aynı toruna aynı yıl sınırsız ders verilemez. 5 yaşından küçükler veya 18 yaşını tamamlayanlar bu programa katılmaz.
- En az iki yaşayan yetişkin çocuğu olan ailede kardeşlerden biri, diğer kardeşin 18 yaşından küçük çocuğunun bakımı için **gönüllü davet** alabilir. Güven, yakınlık, yer ve kişilik kabul olasılığını etkiler. Ret de kaydedilir; 1 aylık eylem hakkı harcanır.
- Onaylanan görev **gelecek oyun yılı** için bir bakımı paylaşır; yardımcı o yılda yaşıyor, uygun ve aynı yerdeyse v64 hane bütçesindeki giderden **yalnızca 1 servet** düşer. Hane gideri eksiye inmez, aynı yardımcı birden çok haneye aynı yıl söz veremez. Katkı, çocuk 5–17 yaşındaysa aile bağı ve öğrenme becerisini de geliştirir.
- Görev gerçek para transferi değildir: yardım eden akraba zaman ayırır ve bakım gideri oluşmadığı için harcama gerçekleşmez. v63 geçim sıkıntısı ve v62 kardeş borçlarıyla birlikte işler.
- Eğitim, ders, kabul/ret ve akraba bakımı geçmişi aile ekranında görünür. Eski kayıtlar v65'e yükseltilirken `yazgi_before_v65` güvenlik kopyası oluşturulur.

### Dosyalar ve çalıştırma

`index.html` ile `systems.js` aynı klasörde bulunmalıdır. `index.html` tarayıcıda doğrudan açılır; paket kurulumu gerekmez. Veri/görünüm ve özgün olay zincirleri `index.html`, merkezi kurallar ve kayıt göçü `systems.js` içindedir. `docs/` altındaki referans inceleme dosyaları oyunun çalışma zamanı verisi değildir.

Testler Node.js'in yerleşik test çalıştırıcısını kullanır:

```sh
node --test tests/systems.test.cjs
```

Yeni eylemler `performAction` / `accessIssue` üzerinden çalışmalı; olaylar açık yaş ve koşul tanımı taşımalıdır. Meslek koşulları `CAREER_RULES` ile tek yerde tutulur. Bilinmeyen olay koşulları erişim vermez.


### v66 — Torunların Gönüllü Çıraklık Yolu

- 12–17 yaşındaki torunlar, aynı yurtta yaşayan **ebeveyni dışındaki yetişkin aile üyelerinden** uygun ve güvenilir biriyle gönüllü çıraklık görüşmesi yapabilir. Büyük ebeveynin bu görüşmesi **bir aylık hakkı** kullanır.
- Çırak ve aile ustasının çalışılacak alanda (**binicilik, zanaat ya da okuryazarlık**) en az 8 gerçek beceri puanı olmalıdır. Alan torunun mevcut öğrenim kaydından alınır; önceki özel eğitimlerle yönü değiştirilebilir.
- Davet kabul veya reddedilebilir. Her torunun tek etkin ustası, her ustanın da en fazla bir etkin çırağı olabilir. Aynı yıl reddi tekrar tekrar deneyerek istismar etmek mümkün değildir.
- Kabul edilen çıraklık **sonraki yıldan itibaren** her uygun yıl gerçek torun NPC becerisine +4, öğrenme ilerlemesine +4 ekler. Torun/usta bağı gelişir. Taşınan, ölen, uzak veya görüşmeye kapalı ustanın adına sahte ders yazılmaz.
- 18 yaşına ulaşınca gerçekleşen dersler kaybolmaz; uygun çıraklık tamamlanmış olarak arşivlenir. Rıza dışı meslek ataması ve sahte para üretimi yapılmaz.
- Eski kayıtlar güvenle v66'ya yükseltilir; yazgi_before_v66 yedeği alınır. 30 yeni otomatik senaryo ile giriş koşulları, NPC devamlılığı, kayıt ve istismar önlemleri doğrulanır.

### v67 — Çıraklıktan Bağımsız Mesleğe

- Çıraklık yapan torun, ebeveyn ve büyük ebeveyniyle bir aylık görüşmede eğitimi **gönüllü bırakabilir**. Önceden kazanılan beceriler ve kayıtlar silinmez.
- Başka bir aile ustasına geçiş, aynı alanda yetkin ve yakınında bulunan **yetişkin NPC'nin kabulüne** bağlıdır. Ret halinde eski düzen sürer; yılda tek görüşme yapılır, kazanılmış dersler korunur. Usta değişimi isim ve yıl geçmişiyle kaydedilir.
- Ustanın ölümü çıraklığı kapatır; erişilemeyen/yurttan uzak ustanın arka arkaya iki yıllık eğitim aksaması çıraklığı sona erdirir. Tek yıllık kesintiden sonra aynı usta dönerse eğitim kaldığı yerden devam eder.
- 18 yaşında en az iki gerçek mentorluk yılı ve 18 beceri seviyesi bulunan torun **bağımsız seçim** yapabilir: binicilik → At Bakıcısı, zanaat → Demirci, okuryazarlık → Bitigçi. Kabul/ret otomatik zorunlu atama değildir; doğrudan gerçek NPC rolü, meslek geçmişi ve aile eğitim arşivi güncellenir. Korunmuş özel meslekler ezilmez.
- Aile ekranında devam eden eğitim, usta değişimi, yarıda kalma ve mezuniyet sonrası meslek sonucu görünür. v66 kayıtları v67'ye geçerken `yazgi_before_v67` yedeği oluşturulur.
- 37 yeni regresyon testi ve tüm önceki testler birleştirmeden önce çalıştırılır.

### v68 — Yetişkin Torunların Bağımsız Mesleği ve Geçimi

- 18 yaşına ulaşan torunların kendi **NPC serveti, mesleği ve yıllık geçim hesabı** tutulur. Bu hesap ne oyuncunun servetine ne de ebeveynin ayrı hane bütçesine sahte para yazar.
- Çalışan torunların yıllık gerçek iş kazancı ile barınma/geçim gideri ayrı izlenir. Eş ve küçük çocuk sorumluluğu masrafı artırabilir. Yetersiz servet negatif bakiyeye değil, gerçek geçim açığına yazılır.
- Mesleki tecrübe ve beceriyle **Demirci → Usta Demirci**, **At Bakıcısı → Baş Seyis**, **Bitigçi → Baş Bitigçi** terfileri mümkündür. Terfi NPC rolüne ve meslek geçmişine gerçekten işlenir; aynı yıl işten çıkarma gerçekleşmez.
- Kıdemli çalışan işini kaybedebilir; sonraki yıllarda eski rolüne geri dönebilir. İşsizken ücret üretilmez, birikiminden geçinir; işe döndüğü ilk yılda kısmi ücret kazanır. Özel görev/korunan kariyerler rastgele işsizliğe çevrilmez.
- Büyük ebeveyn yakınındaki yetişkin torununa kendi gerçek servetinden **3 birim mal desteği** aktarabilir veya işsiz torunu için gelecek yılın iş arama olasılığını yükselten **gönüllü iş bağlantısı** kurabilir. Her görüşme bir aylık haktır ve aynı yıl tekrarlanamaz.
- Aile panelinde gerçek iş, terfi, kazanç, gider, geçim açığı, iş kaybı ve yardım geçmişi gösterilir. Yeni kayıtlar `grandchildCareers` altında tutulur; v67 ve öncesi kayıtların v68 göçünde `yazgi_before_v68` yedeği korunur.
- 45 yeni regresyon testi ile yetişkin torun ekonomisi, yardım transferi, kariyer, erişim, tekrar işlem ve kayıt güvenliği doğrulanır.

### v69 — Yetişkin Torunların Ayrı Haneleri, Dördüncü Kuşak ve Gerçek Miras Aktarımı

- Yetişkin torunlar kendi istekleriyle aile yurdundan ayrı **kiralık hane** kurabilir, kirayı kendi gerçek kazançlarından öder; uygun şartlarda tekrar aile yurduna dönebilirler. Aynı yıl yalnız bir hane kararı görüşülebilir.
- Kendi bütçelerinde 12 servet biriktiren kiracı torunlar **yurt satın alabilir**. 12 servet gerçek NPC varlığından düşer, yurt mevcut NPC mülk/miras sistemindeki gerçek `estate.assets` listesine geçer. Kiradaki yıllık ek gider sona erer.
- Torunun eş ve çocukları, mevcut NPC evlenme/doğum sistemiyle oluşturulmaya devam eder; yeni çocuklar ikinci kez üretilmez. Doğan **dördüncü kuşak** üyesinin gerçek NPC kimliğiyle hanedeki bağı ve doğum kaydı tutulur.
- Oyuncu torununa sağlığında **5 gerçek servetlik miras payı** aktarabilir; bu para oyuncudan çıkar, toruna girer ve torunun NPC mülk kökeni kaydına geçer. Her torun için yaşam boyu 3, yılda 1 hak; bu aktarım ölüm sonrası vasiyete ek bir sahte ödeme yaratmaz.
- Hane kararı, mülkiyet, miras geçmişi ve dördüncü kuşak istatistiği yetişkin torunlar ekranında görünür. v68 kayıtları v69'a yükseltilirken `yazgi_before_v69` güvenlik yedeği alınır.
- 46 yeni regresyon testi, önceki sürümler ve tam oyun test paketiyle doğrulanır.

### v70 — Dördüncü Kuşağın Yaşamı, Öğrenimi ve Soy Ağacı

- Dördüncü kuşak çocukları, gerçek `s.children[].descendants[].descendants[]` soy bağları üzerinden takip edilir. Mevcut NPC kimliği, doğum yılı, ebeveyni, özellikleri ve yaş alma akışı korunur; ikinci bir çocuk yaratılmaz.
- 5–17 yaş arasında ebeveyniyle aynı yerde ve görüşmeye uygun çocuklar yılda bir kez gerçek `riding`, `craft` veya `literacy` becerisi geliştirir. Eğitim yılı, ilerleme ve ebeveyn bağları kalıcı olarak kaydedilir; 5 ve 12 yaş dönüm noktaları tekrarlanmaz.
- Aile büyüğü, bir aylık eylem hakkıyla yılda bir kez **dördüncü kuşak çocuğuna özel ders** verebilir. Ders gerçek NPC becerisini, aile bağını ve kayıtlı ilerlemeyi değiştirir. Uzak yerde, hasta, ölmüş veya yaş sınırının dışındaki çocuğa yapılamaz.
- 18 yaşında mevcut NPC yetişkinlik mesleği korunur; yeterli tecrübe ve becerisi olan genç, bu eğitimi kendi meslek seçimine dönüştürebilir. Çıkan meslek gerçek NPC rolüne ve geçmişine yazılır. Otomatik ilişki/eş/çocuk ilerleyişi mevcut NPC simülasyonundan devam eder.
- **Soy ağacı** torunun çocuğunu gerçek torun dalının altında ayrı “4. Kuşak” olarak gösterir; ana oyuncu turkuaz vurgulu kalır. Aile ekranında 4. kuşak eğitimi, yetişkinliği ve gerçek eş/meslek durumu yer alır.
- v69'dan geçişte `yazgi_before_v70` güvenlik yedeği. 48 yeni test, önceki sürüm testleri ve tüm oyun regresyonu ana sürüme birleşmeden önce çalıştırılır.

### v71 — Kuşaklar Arası Kırgınlık, Yakınlık ve Barışma

- Gerçek ebeveyn–çocuk bağları (`çocuk → torun`, `torun → dördüncü kuşak`) mevcut NPC kimlikleri ve sosyal ağ üzerinden ayrı ayrı izlenir. Yeni karakter yaratılmaz.
- Aile bağlarının **sıcaklığı** ve **gerilimi**, NPC güven/kırgınlığı, aynı yerde yaşama ve uzaklaşma üzerinden yılda bir kez değişir. Yeni kırgınlık, yakınlaşma ve yatışma, yaşayan ilişki kayıtlarına ve aile anılarına yazılır; aynı yılda tekrar etmez.
- Oyuncu, iki gerçek aile üyesinin de rızası ve uygun koşullarla **aile buluşması** ya da gerçekten kırgın bir bağ için **arabuluculuk** yapabilir. Kabul/ret olasılığı gerçek güven, gerilim ve oyuncunun hitabetine bağlıdır. Her görüşme **1 ay**, aynı bağda **yılda en fazla 1 kez** yapılır; başarısızlık bedelsiz değildir.
- Uzlaşma olduğunda gerçek NPC güveni ve kırgınlığı ile iki kişilik sosyal bağ düzelir; zorla barışma veya yapay servet üretilmez. Ölü, uzak, hasta veya olmayan aile üyeleri için işlem reddedilir.
- Yetişkin torun ile kendi ebeveyni arasındaki **yakın aile bağı**, dördüncü kuşağın yıllık öğrenim ilerlemesine +1; ciddi ve devam eden **gerilim** −1 etkiler. Normal durumda v70 ilerlemesi korunur. Bu etki gerçek becerileri veya çocukları silmez.
- Aile ekranında kuşakların sıcaklık/gerilim durumu ve geçmiş görüşmeler görünür. v70 kayıtları v71'e taşınırken `yazgi_before_v71` güvenlik yedeği oluşturulur.
- 49 yeni regresyon testi, önceki sürüm test geçitleri ve tüm oyun test paketiyle kontrol edilir.

### v72 — Üç Yıllık Gönüllü Aile Meclisi

- Yaşlılık bakım nöbetinden **ayrı**, üç yıllık bir aile dayanışması anlaşması. En az iki yetişkin çocuğun aynı yerde yaşaması ve **gönüllü kabulü** gerekir; kabul etmeyen NPC zorlanmaz. Teklif bir aylık haktır, ret sonrası aynı yıl yeniden denenmez.
- Meclis şu üç gündemden birini seçer: **Kuşakların Eğitimi**, **Haneler Arası Dayanışma**, **Ailede Uzlaşma**. Kabul eden gerçek yetişkin çocuklar üç yıl boyunca her yıl sırayla bir görev üstlenir. İlgili çocuk/yardım ihtiyacı yoksa görev yerine getirilmiş sayılmaz, aksama kaydedilir.
- **Eğitim:** Yakın yerdeki gerçek torun veya dördüncü kuşak NPC'si yıllık ek dersle beceri +2 alır; var olan eğitim ilerleme kayıtları güncellenir. Karakter, para veya sahte öğrenme yılı yaratılmaz.
- **Dayanışma:** Varlıklı çocuk 6 servetlik gerçek hane yedeği korunacak şekilde başka bir yetişkin kardeşinin ihtiyaç sahibi hanesine en fazla **2 gerçek servet** aktarabilir. Her iki gerçek NPC'nin cüzdanı değişir, oyuncunun malı veya hazine yoktan artmaz.
- **Uzlaşma:** Meclis üyesi ile genç kuşaktan yakınının v71'de kayıtlı gerçek kırgınlığı varsa, **karşılıklı rızaya bağlı** olarak gerilim azaltılabilir. Toplumsal bağ ve güven gerçekten güncellenir; mevcut bir kırgınlık yoksa sahte barışma sayılmaz.
- Meclis en fazla **3 yıllık** görev süresini tamamlayınca otomatik biter; üyelerin ölümü düzeni sona erdirebilir, oyuncu dilerse bir ay harcayarak sonlandırabilir. Tek yıllık işlemin tekrarlanması engellenir. Meclis kararları aile ekranında tarihçeyle görünür.
- `familyCouncil` kaydı v71'den güvenle taşınır ve `yazgi_before_v72` yedeği oluşturulur. 45 yeni test ile eski sürümlerin tüm regresyonları birleştirme öncesi çalıştırılır.


### v73 — Aile Meclisinde Yıllık Gündem Görüşmesi ve Gerçek Görev Takibi

- Üç yıllık aile meclisinde ilk kuruluş yılından sonra, yılda bir kez **gündem değiştirme görüşmesi** yapılabilir. Eğitim, haneler arası yardım ve uzlaşma gündemleri arasında geçiş, yaşayan ve ulaşılabilen bütün imzacıların **oybirliğini** gerektirir. Üyeler kabul etmezse önceki gündem devam eder.
- Görüşme kabul veya reddedilse de **1 aylık eylem hakkı** harcanır. Aynı yılda tekrar teklif verilemez. Gündem değişikliği üye listesini, üç yıllık takvimi ve sonraki görev sahibini sıfırlamaz; ilave görev, ödül, para veya NPC yaratmaz.
- Sırası gelen üye oyuncunun bulunduğu bölgeden ayrılmışsa, çalışmaya elverişli değilse veya artık yaşamıyorsa yokluğunda öğretim/para transferi gerçekleştirmiş sayılmaz. O yılın görev aksaması bir kez işlenir.
- Aile ekranında sıradaki sorumlu ve gündem görüşmesi seçenekleri görünür. Yeni sayaçlar, retler ve onaylar kayıtlı aile meclisi arşivinde kalır; v72 kaydı v73'e geçerken `yazgi_before_v73` yedeği korunur.
- 29 hedefli v73 testi, önceki tüm regresyonlarla birlikte çalıştırılır.


### v74 — Aile Meclisi Kararlarının İki Yıllık Gerçek Etkisi

- **Yalnızca gerçekten yapılmış** yıllık aile meclisi görevleri, yaşayan gerçek NPC kimlikleriyle bir `familyCouncilLegacy` izine dönüşür. Kuruluş, boş sorumluluk, reddedilmiş görüşme veya başarısız arabuluculuk kendiliğinden olumlu iz yaratmaz.
- **Kuşak eğitimi:** Önceki eğitimi veren yakın ve 5–17 yaş arasındaki çocuk bir arada kalırsa, mevcut öğrenim kaydındaki ilerleme sonraki en fazla iki yılda yılda **+1** güçlenebilir. Yeni öğrenci veya doğrudan sahte beceri yaratılmaz.
- **Gerçek hane yardımı:** Yapılan para aktarımının ardından iki yetişkinin güveni, aynı yerde kalıp husumet çıkarmadıkları sürece yılda küçük ölçekte güçlenebilir. Para yalnız hizmet yılı içinde aktarılır; gelecek yıllarda asla ikinci kez üretilmez.
- **Uzlaşma:** Başarılmış ve sonradan korunmuş barış görüşmesi, gerçek ebeveyn–çocuk bağında en fazla iki kez gerilimi **−2** azaltabilir. Yeni husumet varsa veya kişilerden biri kaybolmuşsa geçmişteki meclis kararı kimseyi zorla barıştırmaz.
- Başlangıçtan itibaren en fazla **iki sonraki yıl** etkili olabilen izler, oyuncu meclisi iptal etmiş veya meclis normal süresini tamamlamış olsa da gerçek insanlara bağlı kalır. Ölüm, uzaklaşma veya geçersiz bağ sürdürmeyi bitirir; yıllar atlandığında geçmiş hizmetler sonradan toplu halde yazılmaz.
- Aile ekranında gerçek katılımcıların isimleri, tamamlanan ve sönen izler görünür. v73'ten v74'e geçerken `yazgi_before_v74` yedeği alınır. 34 özel regresyon testi ve tüm eski testler CI tarafından korunur.


### v75 — Meclis Kararlarının Kardeşlik, Miras ve Gençlerin Yoluna Etkisi

- **Gerçek yardım hatırası:** v74'te kaydedilen kardeşler arasındaki gerçek servet aktarımı, güven sürüyor ve açık husumet yoksa sonraki üç takvim yılı boyunca kendi kararlarıyla dayanışmayı seçme olasılıklarına en çok **+%11** katkıda bulunabilir. Otomatik barış, yeni mal veya sınırsız ilişki puanı yoktur.
- **Vasiyetin aileye yansıması:** Gerçekten yardımlaşmış, yaşayan, birlikte bulunan iki yetişkin çocuğun eski katkıları vasiyet görüşmesinde hatırlanır. Eşit paylaşım aile uyumuna **+2** etki edebilir; bunlardan yalnız birinin seçilmesi diğerinde hafif kırgınlık yaratabilir. Diğer varislere otomatik pay, ödeme veya geçersiz vasiyet yüklenmez. Bu tepki aynı yılda en fazla bir kez işlenir ve 12 yıl sonra artık tetiklenmez.
- **Gençlerin özerk meslek seçimi:** v74'te kayda geçmiş gerçek meclis dersleri, dördüncü kuşak gencinin 18 yaşında kendi uygun mesleğini seçme olasılığına en fazla **+%8** katkıda bulunabilir. Asgari eğitim, beceri ve korunmuş meslek koşulları geçerlidir. Meclis çocuğa otomatik meslek dayatmaz ve etki on iki yıldan sonra sona erer.
- Aile ekranında miras görüşmelerinin kaydı ve gerçek kararların etkileri görünür; v74'ten v75'e geçişte `yazgi_before_v75` kaydı oluşturulur. 33 özel regresyon testi, önceki sürümlerle birlikte koşulur.


### v76 — Kardeş Rekabetinin Meslek, Hane ve Dördüncü Kuşağa Etkisi

- Kardeşler arasındaki mevcut **gerçek ve son iki takvim yılına ait** ilişki kayıtları; yaşayan, aynı yerde bulunan yetişkin kardeşlerin karşılıklı güvenine ve husumetine göre `−1 / 0 / +1` aile ortamı göstergesi oluşturur. Yeni karakter veya hayalî ilişki kaydı oluşturulmaz. Uzaklık, ölüm, eski kayıt veya artık güvenilmeyen bağlar etkisiz kalır.
- **Yetişkin torunların mesleği:** Yakın/gergin aile ortamı işe geri dönme ve terfi olasılığını en fazla **±%4,5**, iş kaybı riskini **±%0,8** değiştirir. Asıl beceri, tecrübe, iş yeri uygunluğu ve korunmuş meslek kararları geçerlidir. Otomatik terfi veya işsizlik dayatılmaz.
- **Bağımsız hane:** Torunun kendi kararıyla ayrı eve çıkma veya ortak haneye dönme olasılığında aile ortamının etkisi en fazla **±%6** olur. Kira koşulları, gerçek varlık yeterliliği ve karar başına yıllık sınır korunur; bedelsiz mülk veya gelir üretilmez.
- **Dördüncü kuşağın öğrenimi:** Aynı evren içindeki mevcut öğrenim ilerlemesi, gerçek ebeveynle ders gerçekleşiyorsa aile içi dayanışmaya göre yıllık **+1**, gerçek çatışmaya göre **−1** etkilenir. Var olan beceriler geri alınmaz ve yeni öğrenci yaratılmaz.
- Yalnız gerçekleşmiş sonuçların `siblingRipples` aile kaydı oluşturulur; yıllık tekrarlar engellenir. Yetişkin Çocuklar ekranında katılan gerçek kişilerin isimleri ve sonuçlar görünür. v75 kayıtları `yazgi_before_v76` adıyla yedeklenir. Yeni 34 regresyon testi önceki testlerle birlikte çalıştırılır.


### v77 — Kardeşler Arasında Gönüllü, İki Aşamalı Güven Onarımı

- **İlk görüşme:** Gerçek, daha önce gözlemlenmiş ve açık gerilim taşıyan iki yetişkin kardeş aynı yerde buluşabildiğinde, oyuncu bir aylık hakkını kullanarak aralarını konuşabilir. İki kişinin de **ayrı ayrı kabul etmesi** şarttır. Ret de bir ay harcar; aynı yıl teklif yenilenemez ve ilişkileri zorla iyileştirmez.
- **Bir sonraki yıl:** İlk konuşma kabul edilse bile kardeşler hemen barışmış sayılmaz. En erken sonraki takvim yılında, aynı kişiler sağ ve görüşmeye uygunsa ikinci kez ikisinin de gönüllü onayı alınır. İkinci görüşme kabul edilirse kardeşlerin **mevcut gerçek sosyal bağı** adım adım iyileşir; sosyal bağ, gözlemlenen ilişki durumu ve kişisel hatıralar güncellenir. Yeniden anlaşmazlık çıkabilmesi engellenmez.
- **Gerçekçi sınırlar:** İkinci görüşmenin üç yıl içinde yapılması gerekir. Göç, ölüm, ret veya süren husumet nedeniyle tamamlama gerçekleşmeyebilir. Hiçbir aşama otomatik barışma, miras değişimi, para, eşya veya yeni NPC üretmez.
- **Sonraki kuşaklara doğal etki:** İki görüşmeden sonra gerçekten yakın hâle gelen kardeşler, v76'daki yaşayan aile ortamı sistemini etkileyebilir. Torunların mesleği, hanesi veya dördüncü kuşağın öğrenimi üzerindeki sınırlı değişimler yalnız gerçek güncel bağlarla oluşur.
- Yeni `siblingHealing` arşivi görüşme ve retleri yıllık olarak kaydeder; aile ekranından erişilir. v76'dan v77'ye geçişte `yazgi_before_v77` yedeği oluşturulur. 42 yeni regresyon testi ve eski testler çalıştırılır.


### v78 — Onarılmış Kardeşlik, Vasiyet ve Sonraki Kuşağın Aile Hafızası

- **Vasiyette geçmişi hatırlamak:** Yalnız iki ayrı yılda, tarafların rızasıyla tamamlanmış gerçek kardeş uzlaşmaları; iki yetişkin kardeş hayatta, aynı yerde ve görüşmeye uygun olduğunda mal paylaşımı konuşulurken hatırlanır. Aynı takvim yılında **bir kez** tetiklenir; on iki yıldan sonra eski barışma sonsuz miras baskısı oluşturmaz.
- **Gerçek mevcut ilişki belirleyici:** Uzlaşma sürüyorsa eşit paylaşım aile uyumunu küçük ölçekte yükseltir; yalnız bir kardeşin seçilmesi diğerinin güvenini azaltabilir. Sonradan gerçek husumet yeniden yükseldiyse geçmişteki barışma otomatik dostluk oluşturmaz. Görüşmeler hiçbir zaman oyuncunun vasiyetini, mal paylarını, envanteri veya NPC servetini değiştirmez.
- **Oyuncu ölünce aile tarihi aktarılır:** Ölüm anında gerçekten gözlenmiş, doğrudan öz çocuklar arasında gerçekleşmiş ve sosyal bağ tarafından doğrulanmış **barışma veya açık kırgınlık** kayıtları, ölüm kaydına sınırlı bir `siblingHeritage` özeti olarak girer. Oyuncu çocuklarından biriyle devam ederse yalnız **o varisi doğrudan ilgilendiren** ilişki kaydı bir sonraki yaşamına geçer.
- **Sekiz yaşından itibaren aile hikâyeleri:** Yeni yaşamda çocuklar, gerçekten yaşayan ve aynı bölgede bulunan teyze/hala/dayı/amca ile geçmişi yılda en fazla bir kez, çocuk başına toplam **bir kez** konuşabilir. Geçmişteki uzlaşma hâlâ mevcut bağla destekleniyorsa küçük bir yakınlık güçlenebilir. Eski kavga çocuklara otomatik düşmanlık, kin, mal yükümlülüğü veya kader olarak aktarılmaz.
- Aile soy ekranında görüşme geçmişi, miras tepkileri ve kimlere aktarıldığı izlenir. v77 kayıtları için `yazgi_before_v78` güvenlik yedeği alınır. 42 odaklı regresyon testi ve önceki sürümler için tüm kontrol kapıları çalıştırılır.


### v79 — Eski Aile Hatıralarından Gerçek Kuşak Olayları

- v78'den **gerçekten aktarılmış** ve yaşayan çocuğa anlatılmış bir kardeşlik hikâyesi, ancak çocuk **12 yaşına** geldikten, aynı bölgede yaşayan gerçek amca/dayı/hala/teyze ile temas kurulabildiğinde ve hikâyenin anlatılmasının üzerinden en az bir yıl geçtikten sonra **oynanabilir bir aile olayı** olabilir.
- Oyuncunun aile ekranında üç **anlamlı kararı** vardır: **Çocuğumla açıkça konuş** (ebeveyn-çocuk bağına küçük destek), **Akrabasıyla görüştür** (gerçek yaşayan akraba reddedebilir; yalnız kabul ederse mevcut çocuk-akraba bağı güçlenir) veya **Bu kez karışma** (hiçbir aile bağı zorla değiştirilmez).
- Bütün seçeneklerde **bir ay** harcanır. Aynı çocuk-akraba hikâyesinden tek olay çıkar; görüşülmezse iki yıl sonra olay **kin veya zorlama üretmeden** kapanır. Ölüm, uzaklaşma, uygun olmayan yaş, sahte NPC ve geçersiz aile belleği kontrol edilir.
- Olayın kişi ID'leri, sonucu, gerçek buluşma veya ret ve kapanma gerekçesi `familyEcho` arşivinde tutulur. Mevcut yaşanmış miras payları, servet, mülk ve soy ağacı değişmez.
- Kayıt yükseltmesinde `yazgi_before_v79` güvenlik yedeği oluşturulur. 40 yeni bağımsız test eski sürüm regresyonlarıyla birlikte çalıştırılır.


### v80 — Aile Buluşmalarının Yıllar Sonraki Gönüllü Devamı

- Yalnız v79'da karşılıklı kabul edilmiş, kayıtlı aile buluşmasından **en erken sonraki yıl** ve çocuk en az **14 yaşındayken** tek bir takip olayı oluşabilir. Önceki ret ikinci görüşme oluşturmaz.
- Oyuncu yeniden buluşma önerebilir, çocuğu dinleyebilir veya kararı onlara bırakabilir. **İki tarafın ayrı rızası** gerekir; reddedilirse bağ zorla değişmez.
- Her seçenek bir ay harcar. Altı yıllık geçmiş sınırı, açık olay için iki yıllık süre, gerçek kimlik/ölüm/bölge ve tekrar kontrolleri vardır.
- Aile ekranında gerçek buluşmalar, retler ve dinleme sonuçları gösterilir. Yapay NPC, servet veya mülk üretilmez. Eski v79 kayıtları ayrı yazgi_before_v80 yedeğiyle korunur.


### v81 — Gençlerin Kendi Akrabalık Bağlarını Kurması

- Yalnız v79'da gerçekten kabul edilmiş, yaşayan çocuk–amca/dayı/hala/teyze buluşmasından sonra 14 yaşına erişen gençler en erken **sonraki yıldan itibaren** kendi bağlarını sürdürebilir. Aynı yıl ikinci otomatik temas yoktur.
- v80'de **karar bekleyen ikinci buluşma** çözülmeden bağımsız ilerleme olmaz. Taraflardan birinin kayda geçmiş açık reddi, otomatik yakınlaştırmayı durdurur.
- Her yıl iki tarafın **ayrı tercihleri** hesaplanır. İki taraf da isterse küçük ve gerçek sosyal bağ güçlenmesi; istemezlerse zoraki kin olmadan sessizlik; üst üste üç sessiz yılda en fazla bir puan yakınlık azalması. Ölüm, farklı bölge, tutsaklık ve görüşmeye engel yaşam durumları korunur.
- Başlangıçtaki kabul tarihinden on yıl sonra otomatik yakınlaşma kapanır. Kimseye servet, eşya, rızasız meslek, yapay akraba veya ücretsiz hak üretilmez; oyuncunun yıllık 12 hakkı harcanmaz.
- Aile ekranında durum, iki gerçek isim, bağımsız görüşme sayısı ve yakın tarihçe görünür. Kayıtlar sınırlı `familyEcho.kinPaths` arşivinde tutulur; eski v80 kayıtları için `yazgi_before_v81` yedeği oluşturulur. 30 yeni test ve tam regresyon paketi ile sınanır.

### İleride EXE ve pixel art portre planı

YAZGI'nın HTML/CSS/JavaScript oyun mekaniği korunacak; Godot'a yeniden yazmak yerine Windows için Electron paketleme değerlendirilecek. Kadın ve erkek karakterler, mesleğe göre kıyafet, başlık, zırh, silah ve iş aletleri; savaş/av/çalışma/hastalık durumlarına göre ayrı poz katmanlarıyla gösterilecek. Bu görseller henüz v81'de üretilmiş ya da oyuna entegre edilmiş değildir.


### v82 — Sahip Olunan Eşyaların Kuşanılması ve Görünüş Hazırlığı

- Mevcut gerçek `s.assets` **kılıç, yay ve zırh** varlıkları kuşanma sistemine bağlandı: iki kez satın alınmaz ve varlık satıldığında kuşanma otomatik kaldırılır. Eşya henüz edinilmediyse oyun kendiliğinden üretmez.
- Silah, diğer el, zırh, başlık, iş aleti ve aksesuar için altı ayrı kuşanma yuvası vardır. Kalkan, mızrak, bıçak, orak, demirci çekici, çoban değneği, kopuz, bitig takımı, yular, terazi, börk, miğfer ve heybe gibi **13 yeni, ücretli fiziksel eşya** pazarda açılır.
- Yeni eşya satın alma veya satma **bir ay** harcar; yaş ve servet kontrolünden geçer. Kuşanmak/çıkarmak ay hakkı tüketmez, fakat esaret, karar kartı, ölüm, yaş ve sahiplik kuralları uygulanır. İki elli yayla kalkan birlikte kuşanılamaz.
- Karakterin rolü, yaşı, cinsiyeti, mevcut işi, savaşta/tutsak/hasta olma durumu ve **gerçekte kuşanılmış eşyaları** tek bir `characterVisualLoadout()` görünüş arayüzünden okunabilir; gerçek pixel art çizimleri ve yeni meslek modelleri **bu sürümün kapsamı dışındadır**.
- Mevcut CSS portrede kuşanılmış silah/kalkan için geçici küçük simgeler ve kuşanılmış başlık gösterilir. Varlıklar ekranındaki çanta, pazar ve eşyalar bölümünden yönetim yapılır.
- Kayıtlar `s.equipment` içinde saklanır; eski v81 kaydını ilk kez yüklerken `yazgi_before_v82` yedeği oluşturulur. 44 yeni v82 testi ve eski tüm testler çalıştırılır.


### v83 — Meslek Aletlerinin Gerçek İş Sonuçları ve Durumsal Pozlar

- **14 mevcut meslek** için gerçek kuşanılmış ilgili iş aleti tanımlandı; diğer meslek aletleri iş başarısını etkilemez. Yalnızca gerçekten sahip olunan, yaşa uygun ve doğru yuvaya kuşanılmış araç **+%3,5 iş başarı olasılığı** sağlar. Boş çanta, başka mesleğin aleti ve bakımsız yay/kılıç avantaj vermez. Temel kariyer yaş, beceri, sağlık ve tecrübe kontrolleri korunur.
- **Demirci çekici**, ocakta gerçekten kuşanılmışsa sipariş dövme kalitesine **+4** verir; hem malzeme hem de ocak gereksinimleri aynı kalır. Çekiç sahibi olmak tek başına yetmez.
- **Yay**, yaz avı başarı olasılığına **+%6**; kuşanılmış **yular** at bakımında, **çoban değneği** sürü işinde, **orak** kışlık hazırlığında **+1 ilgili beceri** kazandırabilir. Eşyalar bedava mal, hazine veya iş sonucu üretmez.
- **Sefer sonu:** Kuşanılmış kalkanın tutsaklık eşiği **-%1,5**, bakımlı zırhın yaralanma eşiği **-%4** kadar düşebilir (mevcut asgari risk ve meclis politikaları korunur). Sadece satın alma koruma vermez.
- **Görsel altyapı:** `characterVisualLoadout()` içinde demir dövme, at bakımı, sürü işi, av, yolculuk, savaş, hastalık, ölüm ve esaret gibi ayrı durum pozları bulunur. Bu adlar ilerideki kadın–erkek pixel art sprite katmanlarına bağlanabilecek; henüz yeni karakter çizimleri üretilmedi.
- Oyuncunun görev sayfasında kuşanılmış işe uygun ekipman ve etkin bonusu görünür. Eski v82 kayıtları `yazgi_before_v83` adıyla ilk yüklemede yedeklenir. **43 yeni odaklı test** ve önceki regresyon kontrol kapıları çalıştırılır.


### v84 — Kadın-Erkek Meslek Kıyafetleri ve Duruma Göre Portre Katmanları

- Var olan **14 meslek + sivil yaşam** için iki cinsiyete göre ayrı kıyafet kimlikleri, görünüm biçimleri, renkler ve meslek ortamları hazırlandı. Rol değiştirince kostüm de otomatik değişir. Bebeklikte sivil kıyafet gösterilir.
- Portrede CSS ile çizilen iş önlüğü, kaftan, seyis giysisi, avcı derisi, çoban yeleği ve yol kıyafeti görünür. Bunlar **gerçek pixel art dosyası değil**, sprite üretimine kadar bekleme görselleridir.
- Rol ile varsayılan çevre (oba, bozkır, avlak, atlık, pazar, demir ocağı, yol) eşleştirilir. Anlık savaş, dövme, av, hastalık, tutsaklık ve ölüm pozları çevreyi öncelikli olarak değiştirir.
- **Sahiplik gerçeği korunur:** Meslek kıyafeti ücretsiz savaş zırhına dönüşmez. Zırh yalnız elde edilip kuşanıldıysa, miğfer yalnız gerçekten kuşanıldıysa görünür. Silahlar, kalkan, çalışma araçları ve aksesuarlar gerçek kuşanma yuvasından okunur. Tutsakken veya ölümden sonra teçhizat görüntüsü gizlenir, asıl kayıt keyfi biçimde silinmez.
- Gelecekteki kadın/erkek pixel art çizimleri için `characterVisualLoadout().spriteKeys` içinde gövde, kostüm, poz, arka plan, zırh, başlık, silah, kalkan, iş aleti ve aksesuar katmanlarının **dosya kimlikleri** üretilir. Bunlar henüz gerçek görsel URL'si veya mevcut dosya değildir.
- Mevcut HTML/JavaScript sürer. `yazgi_before_v84` eski kayıt yedeği ve **43 yeni v84 testi** eklendi. Gerçek sprite üretimi, daha fazla meslek ve Electron Windows EXE paketlemesi gelecek aşamalardır.


### v85 — Eyleme Göre Kollar, Duruşlar ve Elde Gerçek Eşya

- Mevcut avatar artık oyuncunun **gerçek son eylemini** yorumlar: hızlı eylemlerde avlanma, ok talimi, binicilik ve toy; mevsimlik işlerde yay avı, sürü, kışlık toplama, kervan; askerî talim, atölye dövme, ozanlık, bitig yazımı, ticaret ve dinlenme. Yeni pozlar meslek kostümlerini veya para/servet kurallarını değiştirmez.
- **Savaşta** gerçekten kuşanılan kılıç + kalkan birlikte bir savaşçı duruşu, mızrak mızrakçı duruşu, yay okçu duruşu verir. **Demircide** elde çekiç yalnız takılı ve kullanılabilir durumda görünür. **Avda** takılı yay aktif tutulur; çoban değneği, orak ve yular da yalnız gerçekten kuşanılmışsa ilgili işte görünür.
- CSS geçici portrede sağ/sol kol açısı, elde tutulan eşyanın yeri ve aktif duruş farklılaşır. Bir eşyaya sadece sahip olmak onu eline koymaz. Bakımsız varlıkların aktif iş pozu oluşmaz; envanterdeki kayıt yine durur. Silah simgesi hem eski yerinde hem yeni elde iki kez çizilmez.
- Ölü, tutsak ve ciddi yaralı görünüşlerinin önceliği devam eder. Erkek/kadın ve yaşlara uygun `actionSpriteKey` eklendi. `spriteKeys` içindeki v84 on katman geriye dönük uyumlu; bunlar **gerçek görsel dosyaları değil**, sonraki pixel art çalışmasının kimlikleridir.
- Eşya ekranı ve görünüş ekranı duruş açıklamasını gösterir. Eski sürümlerden geçişte `yazgi_before_v85` ham kayıt yedeği oluşturulur; **46 yeni v85 testi** ve tüm eski sürüm kontrolleri çalıştırılır.


### v86 — Sefer, Meslek ve Yol için Eşya Dizilimleri

- Kuşanma ekranına üç **oyuncu tarafından kaydedilen** dizilim eklendi: Sefer, Meslek ve Yol. Altı kuşanma yuvasındaki gerçek eşyalar anlık görüntü olarak saklanır; düzeni kuşanmak/yeniden kaydetmek aylık eylem hakkı tüketmez.
- Kayıtlı düzende bulunan eşya daha sonra satılmış veya kaybolmuşsa dizilimi kuşanma **tümüyle reddedilir**, diğer takılı eşyalar da değiştirilmez. Henüz sahip olunmayan eşya oluşturulmaz, yaş kısıtı aşılmaz ve yay-kalkan gibi iki el çakışmaları reddedilir.
- Tutsaklıkta, ölümde ve çözülmemiş karar kartı varken dizilim değiştirilemez. Yeni dizilimlerin kaydı eski eşyaları korur, eski v85 kayıtları `yazgi_before_v86` yedeğinden göç ettirilir.
- Görünüş ve elde tutulan eşya katmanı yeni kuşanma dizilimine göre hemen güncellenir. Eski v82–v85 ekipman, portre ve olay kuralları korunur; v86 için ayrıca 18 otomatik regresyon testi eklendi.


### v87 — Kuşanılmış Eşyanın Yıpranması ve Onarımı

- Oyuncunun **gerçekten taktığı** bıçak, mızrak, kalkan, iş aleti ve diğer satın alınan eşyalar 0–100 dayanıklılık tutar. Eski v86 kayıtlarında eldeki eşyalar varsayılan 100 ile başlar; yıpranma kayda yazılır. Silah/yay/zırh gibi varlıklarda mevcut `assetState.condition` kullanılır, aynı eşya için ikinci bir kondisyon çetelesi tutulmaz.
- Bir ay sıradan beklemek eşyayı yıpratmaz. Sadece gerçekten takılı ekipman, yaptığı işe göre yıpranır: avcılık ve okçulukta yay; demir ocağında çekiç; sürüde değnek; kışlık toplamada orak; meslek çalışmasında uygun alet; seferde gerçek kuşanma silahı, kalkanı, zırhı ve miğferi.
- Dayanıklılık 20'nin altına düşen ekipmanın **mevcut iş/koruma avantajı ve aktif elde tutulan poz görünümü devre dışı kalır**. Eşya çantadan silinmez, dizilimlere geri dönebilir ve bakımla yeniden kullanılabilir.
- Satın alınan eşyalar için **Bakım yap** komutu bir ay ve dayanıklılığa/ürün bedeline göre servet tüketir; her seferinde +45 dayanıklılık sağlar, 100'ü aşamaz. Parası olmayan, karar kartı bekleyen, tutsak veya seferdeki oyuncu bakım yapamaz. Mevcut varlıklar çift ücretlenmez; onların bakımı mevcut varlık bölümündedir.
- Satılan eşyanın kondisyonu temizlenir, yeniden alınan ürün tam durumda gelir. v86→v87 geçişte `yazgi_before_v87` yedeği oluşturulur. 30 yeni v87 testi, önceki regresyon kapıları ve tam test paketi eklenmiştir.


### v88 — Malzeme Kalitesi, Ustalık ve Sipariş Değeri

- Demir ocağına gerçek stok ve satın alma bedeli olan **Arıtılmış Demir** ile **İşlenmiş Deri** eklendi. Var olan demir, kömür ve deri tarifleri korunur; yeni malzemeler yalnız oyuncu satın alırsa kullanılır.
- Aynı müşterinin gerçek siparişi için üç dövme yöntemi bulunur: **Standart** (mevcut tarif), **Arıtılmış** (zanaat ≥35, 2 arıtılmış demir; +12 kalite) ve **Usta İşi** (zanaat ≥65, demircilik ustalığı ≥30; 2 arıtılmış demir + 1 işlenmiş deri; +18 kalite). İşçilik için temel tarif malzemeleri de gerekir.
- Üretim sonucunda 0–100 kalite değeri ve **Ham iş / Sağlam / Nitelikli / Usta işi** sınıfı kalıcı kaydedilir. Düzeltme işleminden sonra ürünün sınıfı güncellenir. Gerçek ustalık, zanaat becerisi, atölye durumu, varsa çırak katkısı ve kuşanılmış çekiç mevcut kalite hesabına katılmaya devam eder.
- Kalitesi müşterinin şartlarını geçen arıtılmış ve usta işi siparişler teslimde sırasıyla sipariş bedelinin %30 ve %55'i kadar ek ödeme alır (önceki 80+ kalite ödülü korunur). Başarısız ve teslim edilmemiş siparişler ödeme kazandırmaz. Üretilen yöntemin adı, kalite ve teslim bedeli sipariş defterinde kalıcıdır.
- v87 kayıtlarının ürünleri kaybolmadan standart üretim yöntemiyle okunur; `yazgi_before_v88` ham kayıt yedeği oluşturulur. **22 yeni v88 testi** ile eski sürüm kapıları ve tam regresyon paketi çalıştırılır. Bu aşama müşteri siparişleri içindir; üretilen ürünlerin kişisel kuşanma sistemine aktarılması ayrıca geliştirilecektir.


### v89 — Kişisel Demircilik, Kılıç ve Mızrak Envanteri

- Demir ocağının **Kendin İçin Silah Döv** bölümünde müşteri siparişi açmadan kişisel **Demir Kılıç** veya **Mızrak** üretilebilir. Üretim demir, kömür, deri ve seçilen standart/arıtılmış/usta yöntemin özel malzemelerini stoktan gerçekten tüketir; bir ay sürer. Mızrağın sapı için ek deri gerekir. Atölye yıpranır ve zanaat becerisi gelişir.
- Kalite, mevcut atölye durumu, zanaat, ustalık, çırak ve kuşanılmış çekiç etkilerini kullanan v88 üretim formülüyle hesaplanır. Tarifin minimum kalitesi tutmazsa üretim başarısız olur ve malzemeler harcanır; hayalî silah yaratılmaz. Kılıç için mevcut `s.assets.sword` varlık kimliği, mızrak için `s.equipment.owned` kullanılır; kuşanma, üç hazır dizilim, görünüş ve bakım mekanikleri aynen çalışır.
- Her silah türünden şimdilik **bir adet** taşınabilir. Aynı tür mevcutken yeniden dövülüp sınırsız silah elde edilemez; kılıç veya mızrak satın alınıp sahip olunmuşsa kişisel üretim yolu kapalıdır. Müşteriye ait sipariş malı hiçbir zaman kişisel envantere çekilmez.
- Oyuncunun kendi yaptığı silahın yöntemi ve kalitesi `s.equipment.crafted` içinde saklanır. **70+ kaliteli** silah aktif kuşanıldığında seferde daha yavaş yıpranır; 70/85+ kalite çok küçük, üst sınırlandırılmış yaralanma koruması sağlar. Sadece envanterde bulunması bu avantajları vermez. Satışla üretim kökeni silinir.
- v88→v89 kayıt yükseltmesinde `yazgi_before_v89` yedeği oluşturulur. **26 yeni test**, önceki regresyon testleri ve tam oyun test paketiyle izlenir.


### v90 — Dövme Silah Değeri ve Aile Yadigârları

- Kendi dövdüğün **mızrak ve kılıcın** satış fiyatı yalnızca gerçekten sahip olduğun silahın **kalitesi ve mevcut dayanıklılığına** göre hesaplanır. Normal satın alınmış eşyaların önceki fiyatı değişmez. Mızrak satış değeri ürünün mağaza bedelini geçemez; kılıçta varlık ekonomisi ve aşınma hesaba katılır. Satılan silahtan tekrar kalite primi alınamaz.
- **Kuşanma ve Eşya Çantası → Aile Yadigârları** bölümünden yaşayan bir çocuğa dövdüğün kılıç veya mızrağı vasiyet edebilir ya da belirlediğin varisi kaldırabilirsin. Bu seçim ay hakkı tüketmez; esaret, ölüm ve açık karar kartları sırasında değiştirilemez.
- Miras yalnız **bir varise tek silah** olarak geçer. Kılıç, mevcut varlık paylaştırma kurallarına entegredir; belirlenen çocuğa bırakılmışsa diğer çocuklara kopyalanmaz. Mızrak için ayrı seçilen varis önceliklidir, seçim yoksa ana vasiyet sahibi (eşit paylaşımda ilk yaşayan çocuk) alır. Müşteri siparişleri, varlıklar ve başka envanter eşyaları yeniden yaratılmaz.
- Aktarılan silah orijinal **usta adı, dövüm yılı, kalite, kalan kondisyon ve nesil sayısını** korur; eski oyun kayıtlarında eksik alanlar güvenli varsayılanlarla tamamlanır. Ölüm kaydı ve son miras özetinde gerçek yadigârlar belirtilir. Satılan veya kaybolan silahın varis ataması bir sonraki kontrolde temizlenir.
- v89→v90 geçişinde `yazgi_before_v90` ham kayıt yedeği oluşturulur. **30 yeni v90 testi**; satış, miras paylaşımı, nesil devri, yedekleme ve envanter bütünlüğünü sınar.


### v91 — Aile Yadigârının Kuşak Belleği ve Anma

- Gerçekten sahip olunan ve kuşanılan **kişisel dövme kılıç/mızrak**, kullanıldığında hizmet geçmişi tutar: etkin sefer ayları ve talim/nöbet ayları ayrı sayılır. Çantada bekleyen, kullanılmayan veya kondisyonu 20 altındaki silah için sahte hizmet yazılmaz; aynı ayın aynı eylemi ikinci defa puan getirmez.
- **Sahipler silsilesi**, ilk demirciden yeni varise doğru korunur. Kayıt 12 ada kadar gösterilir; usta kimliği, orijinal dövüm yılı, kalite, kondisyon ve toplam kuşak sayısı eski kurallarla aynen korunur.
- En az ikinci kuşağa gerçekten miras kalmış bir silah için yılda **bir kez Ataları An** kararı verilebilir. Anma 1 ay ve **2 servet** gerektirir; mutluluk +3, prestij +1 ve aile uyumu +3 sağlar. Tutsaklık, sürgün, açık karar, düşük kondisyon veya yetersiz para bunu engeller.
- Satılan veya envanterden çıkan dövme silahın aile belleği silinerek başka eşyaya taşınamaz. Yeni yaşamda olmayan, eski v90 kayıtları için eksik geçmiş güvenle tamamlanır ve `yazgi_before_v91` yedeği alınır.
- Test iş akışı **v91 odak testleri + tüm regresyon paketini** çalıştırır; önceki sürümlerin tekrar tekrar ayrı ayrı çalıştırılması yerine tüm testler bir kez kontrol edilir.


### v92 — Bağlama Göre Olaylar, Yıl Dönümü ve Önemli Yaşam Kartları

- Aylık kartların bağlamı kesinleştirildi: bir eylem seçildiyse kart o etkinliğin kendi eylem + alt etkinlik eşleşmesiyle veya güvenli, etkinliğe özel yedek kartla gelir. Eylem alanı olmayan yüzlerce eski olay artık her etkinliğe karışmaz.
- At biniciliği, okçuluk, güreş ve pazar için ayrı talim/takas kartları; sürü bakımı için sürü kartları; sağlık ve NPC görüşmesi için kendi kartları eklendi.
- NPC görüşmesinde özel bir kişinin olayı başka arkadaş/ebeveyne rastgele aktarılmaz; eğitimde mentor/yoldaş da seçilen eğitim yoluna göre eşleşir.
- Kendiliğinden gelişen dünya/aile/soy/husumet olayları yılda bir kez yeni yıl havuzundan seçilir. 1 Yıl Geçir kullanılmayan ayları aylık dünya ilerlemesiyle atlar; ardından yıllık kart aşamasına girer. 18, 50 ve 65 yaş dönümleri için özel kartlar eklendi. Sefer çağrısı gibi açık zorunlu kararlar önceliklidir.
- Yaş/kariyer/hastalık/hedef kişi/tutsaklık/sefer/sürgün kontrolleri korunur; eski v91 kayıtları yazgi_before_v92 ham yedeğiyle tutulur.
- 11 yeni odaklı otomatik test ve tam regresyon kapısı eklendi.


### v93 — Başarı Olasılığı, Net Karar Kartları ve Aile Yaş Sınırı

- Seçenek kartları baştan **tam okunaklı ve opak**: sol kum/sarı, sağ mavi-gri. Renkler iyi/kötü cevap anlamı taşımaz. Seçilen tarafa doğru kaydırdıkça yalnız o taraftaki kart ölçülü biçimde büyür; sürükleme bırakılınca eski boyutuna döner.
- Her seçenekte ekranda gerçek sonuç olasılığı gösterilir. Belirsiz beceri denemelerinde (v92 binicilik, okçuluk, güreş, pazar ve sürü alt olayları) yaşanan başarı/başarısızlık, seçimin gösterdiği aynı yüzdeyle hesaplanır; yetenek arttıkça şans artar ve 10–95 arasında sınırlanır. Başarısızlık halinde başarı ödülü verilmez, ayrıca varsa negatif sonuç uygulanır. Olay arşivi şansı ve sonucu kaydeder.
- Oyuncunun zaten kesin karar verdiği büyük aile, miras ve zorunlu hikâye düğümleri rastgele bozulmaz: bu tercihler %100 kesin olarak gösterilir. Diğer alanlara yapay rastgelelik yayılmaz; riskleri sonraki kapsamlı olay dengelemesinde tek tek açacağız.
- **Büyük aile buluşması** gerçek katılımcı koşuluna ek olarak **18 yaş** ister; 9 yaşında aile toplantısı düzenleme hatası giderildi. Eski sıradan akraba görüşmeleri yaşa uygun şekilde korunur.
- Sefer sırasında aile kartları açılmaz. Birlikten döndükten sonra uygun ve yaşayan aile/soy/ilişki meseleleri öncelikle gösterilir; tutsak veya sürgünken bu öncelik bekler.
- Eski v92 kayıtları `yazgi_before_v93` yedeği alınarak korunur. Risk yüzdesi, sonuç kaydı, UI ve aile kısıtları için yeni testler eklendi.


### v94 — Gerçekçi Bebeklik, Yaşamın İlk Anları, Soy Ağacı ve Kart Renkleri

- **0–4 yaş:** Bakım, yemek ve gerektiğinde yetişkinlerin olağan ilgisi karakterin yetişkin kararı değil; her ay zorunlu 'ailen baksın' kartı kaldırıldı. Aylar aynı sayıda ilerler ancak yalnız yaşa uygun özel gelişim/gözlem olayları açılır.
- **Gelişim anları:** 0 yaş göz ve ses takibi, ağlama, çimlere dokunma; 1 yaş heceleme, oyuncağı keşfetme, ilk kelimeler, ilk adımlar; 2 yaş kısa cümle ve hareket; 3–4 yaş merak, oyun, küçük yardımlar. Gelişim kartları ebeveynin stratejik kararları gibi adlandırılmaz. İlk kelimeler ve ilk adımlar özel turkuaz dönüm noktası kartıdır. Acil bakım yalnız gerçekten sağlık gerekirse yıl olayından çıkabilir.
- **Soy ağacı:** Düzgün kronoloji artık üstten alta 'anne/baba tarafından büyükanne-büyükbaba -> anne/baba -> sen'; anne ve baba soyları ayrı dallarda görülür; senin turkuaz kartın korunur.
- **Kartların görünümü:** Sol seçenek mor-gri/lavanta, sağ açık mavi-gri, ortadaki anlatım parşömen. Yan kartlar %75 opaklıkla başlar; seçilen yöne yaklaştıkça büyür ve tam görünür olur.
- Eski v93 kayıtları `yazgi_before_v94` yedeğiyle korunur. Bebeklik davranışları ve kuşak sıralaması için regresyon testleri eklendi. Genel 195+ olay havuzunun yeniden yazımı bu sürüme dahil değildir.
