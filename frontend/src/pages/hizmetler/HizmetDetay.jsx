import { useEffect, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Droplets, Home, Battery, Car, ThermometerSun, ShieldCheck, Wrench, Zap, ClipboardList, FileBarChart, CheckCircle, ChevronRight, ChevronDown, ArrowRight } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import SEO from '../../components/SEO'
import NotFound from '../NotFound'
import { truncate } from '../../lib/truncate'
import { waLink } from '../../lib/whatsapp'
import { buildServiceJsonLd } from '../../lib/serviceJsonLd'

const services = [
  {
    slug: 'sulama',
    icon: Droplets,
    title: 'Akıllı Tarımsal Sulama GES',
    photo: '/tarimsal-sulama-sistemleri-gunes-enerjisi.webp',
    subtitle: 'Tarım arazinizin sulama ihtiyacını güneş enerjisiyle karşılayın, elektrik faturanızı sıfırlayın.',
    description:
      'Tarımsal sulamada en büyük gider kalemlerinden biri elektrik veya dizel pompa maliyetidir. RenEl olarak kurduğumuz güneş enerjili sulama sistemleri, dalgıç ve yüzey pompalarını doğrudan güneşten beslerken otomatik sulama kontrolü ile arazinizin verimini artırır. Özellikle Soma ve Manisa gibi tarımın yoğun olduğu bölgelerde bu sistemler kısa sürede kendini amorti eder.',
    description2:
      'Şebekenin olmadığı veya kesintili olduğu arazilerde tamamen off-grid çalışabilen sistemlerimiz, isteğe bağlı batarya desteğiyle gece sulamasına da imkân tanır. Tüm sistemler arazinizin büyüklüğüne ve su ihtiyacına göre özel olarak boyutlandırılır.',
    features: [
      'Dalgıç ve yüzey pompa sistemleri entegrasyonu',
      'Otomatik sulama kontrolü ve zamanlayıcı',
      'Uzaktan izleme ve mobil takip',
      'Şebeke bağımsız (off-grid) çalışma',
      'Batarya destekli gece sulama seçeneği',
      'Arazi büyüklüğüne özel sistem tasarımı',
    ],
    waMessage: 'Merhaba, tarımsal sulama GES sistemi hakkında teklif almak istiyorum. Arazim için güneş enerjili sulama sistemi kurulumu hakkında bilgi verir misiniz?',
  },
  {
    slug: 'cati-arazi',
    icon: Home,
    title: 'Arazi & Çatı Tipi GES',
    photo: '/arazi-cati-tipi-ges.webp',
    subtitle: 'Çatınıza veya arazinize kuracağımız sistemle kendi elektriğinizi üretin, fazlasını şebekeye satın.',
    description:
      'Konut çatılarından ticari işletmelere, küçük kurulumlardan büyük kapasiteli arazi tipi santrallere kadar her ölçekte güneş enerjisi sistemi kuruyoruz. Üretilen enerjiyi kendi tüketiminizde kullanabilir, ihtiyaç fazlasını şebekeye satarak yatırımınızı daha hızlı geri kazanabilirsiniz.',
    description2:
      'Kurulum öncesinde yapılan yıllık verim simülasyonu ve fizibilite çalışmasıyla beklenen üretim ve geri dönüş süresi netleştirilir; TC lisanslı elektrik projesi ve şebeke bağlantı işlemleri tarafımızca yürütülür.',
    features: [
      'Konut, tarımsal yapı ve ticari çatılar',
      'Büyük kapasiteli arazi tipi kurulumlar',
      'Şebeke entegrasyonu ve sayaç anlaşması',
      'Yıllık verim simülasyonu ve fizibilite raporu',
      'TC lisanslı elektrik mühendislik projesi',
      'Montaj sonrası garanti ve bakım desteği',
    ],
    waMessage: 'Merhaba, arazi/çatı tipi GES kurulumu için teklif almak istiyorum. Kurulum yeri ve kapasite hakkında bilgi almak istiyorum.',
  },
  {
    slug: 'bag-evi',
    icon: Battery,
    title: 'Bağ Evi Depolamalı GES',
    photo: '/bag-evi-ges.webp',
    subtitle: 'Şebekenin olmadığı bağ evleri ve tarla evleri için batarya destekli, tamamen bağımsız enerji çözümü.',
    description:
      'Şebekenin ulaşmadığı ya da sık sık kesildiği bağ evleri, tarla evleri ve yazlık konutlar için lityum (LiFePO4) batarya destekli off-grid ve hibrit güneş enerjisi sistemleri kuruyoruz. Güneşin olmadığı saatlerde depolanan enerjiyle kesintisiz elektrik kullanmaya devam edersiniz.',
    description2:
      'Akıllı batarya yönetim sistemi (BMS) ile sisteminiz sürekli izlenir, enerji kullanımı optimize edilir. Düşük bakım maliyeti ve uzun ömürlü bataryalarla yıllarca güvenle kullanabileceğiniz bir yatırım sunuyoruz.',
    features: [
      'Lityum (LiFePO4) batarya depolama',
      'Tam off-grid ve hibrit sistem seçenekleri',
      '7/24 kesintisiz enerji güvencesi',
      'Akıllı BMS (batarya yönetim sistemi)',
      'Şebekesiz bölgelere özel sistem tasarımı',
      'Uzun ömürlü, düşük bakım maliyeti',
    ],
    waMessage: 'Merhaba, bağ evi / off-grid GES sistemi için teklif almak istiyorum. Bataryalı güneş enerjisi sistemi hakkında bilgi alabilir miyim?',
  },
  {
    slug: 'ev-sarj',
    icon: Car,
    title: 'Elektrikli Araç Şarj İstasyonu',
    photo: '/elektrikli-arac-sarj-istasyonu.webp',
    subtitle: 'Güneş enerjisi destekli EV şarj istasyonuyla aracınızı temiz enerjiyle, akıllıca şarj edin.',
    description:
      'Elektrikli araç sahiplerinin artan ihtiyacına yönelik olarak, güneş paneli ve şebeke entegrasyonu ile çalışan akıllı şarj istasyonları kuruyoruz. Konut garajından ticari otoparka kadar her ölçekte, AC ve DC hızlı şarj seçenekleriyle ihtiyacınıza uygun çözümü tasarlıyoruz.',
    description2:
      'OCPP protokolü destekli akıllı yük yönetimi sayesinde şarj süreleri ve maliyetleri optimize edilir; tek istasyondan çok noktalı kurulumlara kadar ölçeklenebilir sistemler sunuyoruz.',
    features: [
      'AC (7-22 kW) ve DC hızlı şarj seçenekleri',
      'Güneş paneli + şebeke hibrit entegrasyonu',
      'Akıllı yük yönetimi ve zamanlama',
      'Tek veya çok noktalı şarj istasyonu kurulumu',
      'OCPP protokolü destekli akıllı şarj altyapısı',
      'Kurulum, sertifikasyon ve devreye alma',
    ],
    waMessage: 'Merhaba, elektrikli araç şarj istasyonu kurulumu için teklif almak istiyorum. Güneş enerjili EV şarj sistemi hakkında bilgi alabilir miyim?',
  },
  {
    slug: 'isi-pompasi',
    icon: ThermometerSun,
    title: 'Isı Pompası Sistemleri',
    seoTitle: 'Isı Pompası Kurulumu | Soma Manisa',
    seoDescription:
      "Soma ve Manisa'da hava kaynaklı ısı pompası kurulumu. GES ile entegre çözümle ısıtma, soğutma ve sıcak su elektriğini güneşten karşılayın.",
    photo: '/isi-pompasi.webp',
    photoAlt: 'Isı pompası - çatısında güneş panelleri bulunan evin yanında hava kaynaklı ısı pompası dış ünitesi',
    subtitle: 'Isıtma ve soğutma elektriğinizi güneşten karşılayın, hava kaynaklı ısı pompasıyla konforu düşük işletme maliyetiyle yaşayın.',
    description:
      'Isı pompası, havadaki ısı enerjisini kullanarak kışın evinizi ısıtan, yazın serinleten ve sıcak kullanım suyu üreten verimli bir sistemdir. RenEl olarak hava kaynaklı ısı pompalarını, binanızın ısı kaybı hesabına göre doğru kapasitede seçiyor; kurulum ve devreye almayı uçtan uca üstleniyoruz.',
    description2:
      'Isı pompası çalışırken elektrik tükettiği için en büyük avantajı GES ile birlikte ortaya çıkar: ısıtma ve soğutma için gereken elektriği çatınızdaki güneş enerjisi sisteminden karşılayarak işletme maliyetinizi en aza indirebilirsiniz. Mevcut GES\'inize ısı pompası ekleyebilir ya da ikisini birlikte tasarlayabiliriz.',
    features: [
      'Hava kaynaklı (havadan suya / havadan havaya) ısı pompası',
      'Isıtma, soğutma ve sıcak kullanım suyu',
      'GES ile entegre, düşük işletme maliyeti',
      'Yerden ısıtma, fan-coil ve radyatör uyumu',
      'Isı kaybı hesabı ve doğru kapasite seçimi',
      'Kurulum, devreye alma ve periyodik bakım',
    ],
    waMessage: 'Merhaba, ısı pompası sistemi hakkında bilgi almak istiyorum. Evim/işyerim için ısıtma-soğutma çözümü ve GES entegrasyonu konusunda teklif alabilir miyim?',
  },
  {
    slug: 'ges-bakim-onarim',
    icon: Wrench,
    title: 'GES Bakım & Onarım',
    photoAlt: 'Güneş paneli bakım onarım - teknisyen panel temizliği ve saha takibi yapıyor',
    photo: '/ges-bakim-onarim.webp',
    subtitle: 'GES sisteminizin maksimum verimde çalışması için periyodik bakım, arıza tespiti ve temizlik hizmetleri.',
    description:
      'Güneş enerji santrallerinizin yıllar içinde verim kaybı yaşamadan çalışmaya devam etmesi için düzenli bakım ve takip şarttır. RenEl olarak kurulu sistemlerin saha takibini yapıyor, arıza tespiti ve onarımını üstleniyor, panel ve saha temizliğini gerçekleştiriyoruz.',
    description2:
      'Periyodik bakım sözleşmelerimiz kapsamında sisteminiz düzenli aralıklarla kontrol edilir, verim düşüklükleri tespit edilip giderilir. Erken müdahale ile büyük arızaların önüne geçilir, yatırımınızın ömrü uzatılır.',
    features: [
      'Saha takibi ve performans analizi',
      'Arıza tespiti ve onarımı',
      'Panel temizliği',
      'Saha temizliği',
      'Periyodik bakım sözleşmesi',
      'Uzaktan izleme desteği',
    ],
    waMessage: 'Merhaba, GES bakım ve onarım hizmeti hakkında bilgi almak istiyorum. Sistemim için periyodik bakım teklifi alabilir miyim?',
  },
  {
    slug: 'elektrik-altyapi-bakimi',
    icon: Zap,
    title: 'Elektrik Altyapı Bakımı',
    photoAlt: 'Elektrik altyapı bakımı - trafo ve AG/OG pano bakım onarım',
    photo: '/elektrik-altyapi-bakimi.webp',
    subtitle: 'Trafo, pano ve dağıtım şebekesi bakım onarımıyla elektrik altyapınızın güvenli ve kesintisiz çalışmasını sağlıyoruz.',
    description:
      'Elektrik altyapısının güvenli ve verimli çalışması için trafo, AG/OG panoları ve dağıtım şebekesinin düzenli bakımı kritik önem taşır. RenEl olarak tüm bu bileşenlerin periyodik kontrolünü, bakımını ve onarımını uzman ekibimizle yürütüyoruz.',
    description2:
      'AG (alçak gerilim) ve OG (orta gerilim) sistemlerde standartlara uygun bakım ve onarım hizmeti sunan ekibimiz, planlı bakımlarla beklenmedik arızaların ve üretim kayıplarının önüne geçer.',
    features: [
      'Trafo bakım ve onarımı',
      'AG/OG pano bakım onarımı',
      'Dağıtım şebekesi kontrolü',
      'Periyodik test ve ölçümler',
      'Arıza tespiti ve onarımı',
      'Standartlara uygun mühendislik hizmeti',
    ],
    waMessage: 'Merhaba, trafo, pano ve elektrik altyapısı bakım onarım hizmeti hakkında bilgi almak istiyorum.',
    related: ['trafo-isletme-sorumlulugu'],
  },
  {
    slug: 'trafo-isletme-sorumlulugu',
    icon: ShieldCheck,
    title: 'Trafo İşletme Sorumluluğu',
    seoTitle: 'Trafo İşletme Sorumluluğu | Soma Manisa',
    seoDescription:
      "Soma ve Manisa'da OG/YG tesisleri için trafo işletme sorumluluğu. EMO belgeli elektrik mühendisiyle saha denetimi, manevra koordinasyonu ve raporlama.",
    photo: '/trafo-isletme-sorumlulugu.webp',
    photoAlt: 'Trafo işletme sorumluluğu - OG hücresi ve trafo merkezinde saha denetimi yapan elektrik mühendisi',
    subtitle: 'Trafo ve OG tesisinizin işletme sorumluluğunu EMO belgeli elektrik mühendisi üstlensin; güvenli işletme ve mevzuata uyum tek elden yürüsün.',
    description:
      'Kendi trafosu veya orta gerilim (OG) hücresi bulunan bir tesiste, işletme güvenliğinden ve enerji sağlayan kuruluşla teknik yazışmadan sorumlu bir elektrik mühendisi bulunması gerekir. Mevzuatta 1 kV üzeri tesisler yüksek gerilim (YG) olarak anılır; günlük dilde ise OG denir. RenEl olarak EMO belgeli elektrik mühendisimiz bu sorumluluğu EMO onaylı sözleşme çerçevesinde üstlenir; tesisinizi yönetmelikte tanımlanan görevler doğrultusunda denetler, manevra düzenini kurar ve durumu raporlar.',
    description2:
      'İşletme sorumluluğu bakım işinin kendisi değildir: bakım fiziksel müdahaleyi, işletme sorumluluğu ise mühendislik gözetimini, manevra düzenini ve kayıtları kapsar. Bakım ve onarım ihtiyacı doğarsa, bakım ekibinin tesisi izole ve topraklı teslim alması ile işi bitirdikten sonra normal işletmeye geçiş de işletme sorumlusunun koordinasyonunda yürür. Hizmet bölgemiz Soma ve Manisa\'dır.',
    features: [
      'Trafo ve OG hücreleri için işletme sorumluluğu',
      'Yönetmeliğe uygun periyodik saha denetimi',
      'Tek hat şeması ve manevra yönergeleri',
      'Topraklama testlerinin takibi ve koruma sistemi kontrolü',
      'Enerji sağlayan kuruluşla teknik muhatap olma',
      'Dönemsel durum raporu ve kayıt düzeni',
    ],
    waMessage: 'Merhaba, trafo işletme sorumluluğu hizmeti hakkında bilgi almak istiyorum. Tesisimde kendi trafom var; trafo gücü, ilçe ve mevcut sorumlu durumunu paylaşıp teklif alabilir miyim?',
    whoNeeds: [
      'Kendi trafosu olan OG aboneleri: sanayi ve imalat tesisleri',
      'Maden işletmeleri ve yardımcı tesisleri',
      'Organize sanayi bölgelerinde (OSB) kendi trafosu bulunan işletmeler',
      'Kendi trafosu veya OG hücresi bulunan GES santral işletmecileri',
      'Tarımsal işletmeler: sulama, seracılık, soğuk hava deposu ve çiftlik tesisleri',
      'Kendi trafosu olan okul, otel, hastane ve diğer kamu veya ticari yapılar',
    ],
    scope: [
      {
        title: 'İlk durum tespiti ve eksiklik raporu',
        text: 'Görevi üstlenmeden önce mevcut OG tesisi denetlenir; işletme yönünden kusur ve eksiklikler belirlenip işverene raporlanır.',
      },
      {
        title: 'Periyodik saha denetimi',
        text: 'OG hücreleri, trafo ve teçhizatın durumu düzenli aralıklarla izlenir; müdahale gerektiren bir bulgu yazılı olarak işverene bildirilir.',
      },
      {
        title: 'Tek hat şeması ve manevra yönergeleri',
        text: 'Tesise özgü tek hat şeması ve manevra yönergeleri hazırlanır; yönergeler imza karşılığı işletme personeline verilir ve OG hücre bölümüne asılır.',
      },
      {
        title: 'Manevra ve enerji kesme-verme koordinasyonu',
        text: 'Gereken manevralar sağlanır, arıza açmalarında değerlendirme yapılıp manevra talimatı verilir; enerji kesintisi ve yeniden enerji verme talepleri işveren adına enerji sağlayan kuruluşa iletilir.',
      },
      {
        title: 'Bakım koordinasyonu',
        text: 'Bakım gün ve saati planlanır; bakım ekibine teçhizat izole ve topraklı teslim edilir, iş bitince kontrol edilerek devralınır ve normal işletmeye alınır.',
      },
      {
        title: 'Topraklama ve güvenlik malzemesi takibi',
        text: 'Topraklama testlerinin düzenli aralıklarla veya gerektiğinde yaptırılması ile güvenlik malzemelerinin bakım, kontrol ve testlerinin takibi sağlanır.',
      },
      {
        title: 'Personel eğitimi',
        text: 'Belirlenen işletme personelinin, yanlış manevraya meydan vermeyecek şekilde bilgilendirilmesi ve eğitilmesi sağlanır.',
      },
      {
        title: 'Raporlama ve kayıt',
        text: 'Tesisin durumu, yapılacak işler, sorunlar ve çözüm önerileri dönemsel rapora dökülür; rapor enerji sağlayan kuruluşa, işverene ve ilgili EMO birimine iletilmek üzere hazırlanır.',
      },
    ],
    process: [
      {
        title: 'Ön görüşme',
        text: 'Tesis tipi, ilçe, trafo sayısı ve gücü, mevcut sorumlu durumu ve dağıtım şirketinden gelen yazışmalar birlikte değerlendirilir.',
      },
      {
        title: 'Keşif ve ilk durum tespiti',
        text: 'Sahada OG tesisi incelenir; eksiklikler ve iyileştirme önerileri yazılı olarak işverene raporlanır.',
      },
      {
        title: 'Sözleşme ve bildirim',
        text: 'İşletme sorumluluğu hizmet sözleşmesi hazırlanır ve EMO onay süreci yürütülür; işverenin enerji sağlayan kuruluşa yapacağı bildirim için gerekli belgelerde destek verilir.',
      },
      {
        title: 'Düzenli denetim ve manevra düzeni',
        text: 'Tek hat şeması, manevra yönergeleri ve eğitim tamamlanır; periyodik saha denetimleri ve manevra koordinasyonu başlar.',
      },
      {
        title: 'Raporlama ve yenileme takibi',
        text: 'Dönemsel raporlar hazırlanır; sözleşme yenileme ve dağıtım şirketine ibraz edilmesi gereken belgeler takvime bağlanır.',
      },
    ],
    faq: [
      {
        q: 'Trafo işletme sorumluluğu nedir?',
        a: 'Trafo işletme sorumluluğu, 1 kV üzerindeki (OG/YG) tesislerde işletme güvenliğinin, manevraların ve enerji sağlayan kuruluşla teknik ilişkinin EMO belgeli bir elektrik mühendisi tarafından yürütülmesidir. Mühendis tesisi denetler, manevra yönergelerini hazırlar, topraklama testlerinin yaptırılmasını sağlar ve durumu raporlar. Kapsam, EMO\'nun YG Tesisleri İşletme Sorumluluğu Yönetmeliği\'nde tanımlanmıştır.',
      },
      {
        q: 'Kendi trafom varsa işletme sorumlusu bulundurmak zorunlu mu?',
        a: 'Elektrik Kuvvetli Akım Tesisleri Yönetmeliği, tüm yüksek gerilimli kuvvetli akım tesislerinde teknik konulardan sorumlu bir elektrik mühendisi bulunmasını öngörür. Dağıtım şirketleri özel trafolu tesislerden işletme sorumlusunun kendilerine bildirilmesini isteyebilir; bildirilmemişse enerji kesme-verme ve arıza başvurularını işleme almayabilir. Tesisiniz için dağıtım şirketinizin güncel talebine bakmanızı öneririz.',
      },
      {
        q: 'İşletme sorumluluğu ile trafo bakımı aynı şey mi?',
        a: 'Hayır. Bakım, trafo ve OG hücrelerine fiziksel müdahaledir. İşletme sorumluluğu ise mühendislik gözetimi, manevra düzeni, kayıtlar ve enerji sağlayan kuruluşla koordinasyondur. İki hizmet birbirini tamamlar; bakım yapılırken teçhizatın izole ve topraklı teslimi işletme sorumlusunun koordinasyonunda gerçekleşir.',
      },
      {
        q: 'Bu hizmeti kim verebilir?',
        a: 'İşletme sorumluluğunu EMO tarafından belgelendirilmiş (YGTİS belgeli) elektrik mühendisleri üstlenebilir. Yönetmelikte esas olan, işletmede tam gün çalışan belgeli bir mühendisin bulunmasıdır. Böyle bir mühendis yoksa hizmet, SMM ve YGTİS belgesi olan bir mühendisle EMO onaylı sözleşme yapılarak dışarıdan alınabilir.',
      },
      {
        q: 'Mühendis ne sıklıkla tesise gelir, rapor ne zaman verilir?',
        a: 'Yönetmeliğe göre hizmet SMM tarafından üstlenildiğinde YG tesisi en az ayda bir kez denetlenir. Durum raporu ise gerek görüldüğünde ya da en fazla dört ayda bir düzenlenir; dağıtım şirketiniz sözleşme kapsamında daha sık rapor isteyebilir. Tesisinize özel denetim planı ön görüşmede netleştirilir.',
      },
      {
        q: 'İşletme sorumlusu bulundurmamanın cezası nedir?',
        a: 'Kesin bir ceza tutarı veremiyoruz; bu konuda yetkili kurumun güncel hükümlerine bakmak gerekir. Pratikte dağıtım şirketi, sorumlu mühendis bildirilmeyen tesislerin enerji kesme-verme ve arıza başvurularını işlemeyebilir. Ayrıca yönetmeliğe göre işletme sorumlusunun talimat ve uyarılarına uyulmamasından doğan kayıptan işveren sorumludur.',
      },
      {
        q: 'Reaktif enerji ve kompanzasyon takibi bu hizmete dahil mi?',
        a: 'Yönetmeliğe göre enerji tüketiminin izlenmesi ve kompanzasyon tesisinin denetimi, özel görev veya sözleşme olmadıkça işletme sorumluluğunun kapsamında değildir. Reaktif ceza riski ve fatura analizi için enerji danışmanlığı hizmetimiz ayrıca sunulmaktadır.',
      },
      {
        q: 'İşletme sorumluluğu, yıllık elektrik tesisatı periyodik kontrolünün yerine geçer mi?',
        a: 'Hayır, bunlar ayrı yükümlülüklerdir. İş sağlığı ve güvenliği mevzuatı, işçi çalıştıran işyerlerinde elektrik tesisatı, topraklama ve transformatör gibi ekipmanlar için yetkili kişilerce periyodik kontrol yapılmasını ister. İşletme sorumluluğu bu kontrolün yerine geçmez; sonuçlarını tesisin işletme kayıtlarıyla birlikte takip etmek işletme düzeninin parçasıdır.',
      },
    ],
    related: ['elektrik-altyapi-bakimi'],
  },
  {
    slug: 'proje-danismanlik',
    icon: ClipboardList,
    title: 'Proje Danışmanlığı',
    photoAlt: 'GES proje danışmanlığı - mühendisler fizibilite ve yatırım analizi yapıyor',
    photo: '/proje-danismanlik.webp',
    subtitle: 'GES yatırımınızı doğru planlamak için fizibilite, mühendislik tasarımı ve mevzuat danışmanlığı.',
    description:
      'Güneş enerjisi yatırımına karar vermeden önce doğru verilere ve bağımsız bir mühendislik görüşüne ihtiyaç duyulur. RenEl olarak yatırımcılara fizibilite analizi, yıllık üretim tahmini ve yatırım geri dönüş hesabı sunuyoruz.',
    description2:
      'Teşvik mekanizmaları, lisanssız üretim mevzuatı ve şebeke bağlantı süreçleri konularında da rehberlik ediyoruz. Projenizin her aşamasında yanınızda olarak doğru kararları almanıza destek sağlıyoruz.',
    features: [
      'Fizibilite analizi ve üretim tahmini',
      'Yatırım geri dönüş hesabı',
      'Proje tasarımı ve mühendislik',
      'Teşvik mekanizmaları danışmanlığı',
      'Lisanssız üretim mevzuatı',
      'Şebeke bağlantı süreci yönetimi',
    ],
    waMessage: 'Merhaba, GES proje danışmanlığı hakkında bilgi almak istiyorum. Fizibilite ve yatırım analizi için görüşme talep ediyorum.',
  },
  {
    slug: 'enerji-danismanlik',
    icon: FileBarChart,
    title: 'Enerji Danışmanlığı',
    photoAlt: 'Enerji danışmanlığı - elektrik faturası analizi ve reaktif enerji izleme',
    photo: '/enerji-danismanlik.webp',
    subtitle: 'Elektrik faturalarınızdan reaktif ceza risklerine kadar enerji giderlerinizi uzman gözüyle takip ediyoruz.',
    description:
      'İşletmenizin veya tesisinizin enerji giderlerini kontrol altında tutmak, gereksiz cezalardan kaçınmak ve doğru tarifeyi seçmek için uzman desteğine ihtiyaç vardır. RenEl olarak elektrik faturalarınızı düzenli olarak kontrol ediyor, reaktif enerji tüketiminizi izleyerek ceza riskini önceden tespit ediyoruz.',
    description2:
      'Fatura analiz ve raporlamanın yanı sıra elektrik abonelik işlemleri, perakende satış sözleşmelerinin takibi ve risk analizi konularında da danışmanlık veriyoruz. Gerektiğinde sahada keşif ve inceleme yaparak tespitlerimizi somut verilerle destekliyoruz.',
    features: [
      'Reaktif ceza kontrolü ve reaktif enerji izleme',
      'Elektrik faturalarının kontrolü',
      'Fatura analiz ve raporlama',
      'Elektrik abonelik işlemleri',
      'Perakende satış sözleşmelerinin takibi',
      'Risk analizi, keşif ve saha incelemeleri',
    ],
    waMessage: 'Merhaba, enerji danışmanlığı hizmetleriniz hakkında bilgi almak istiyorum. Elektrik faturası ve reaktif enerji kontrolü konusunda görüşmek istiyorum.',
  },
]

// Hero görselinin public/ altında <ad>-400w.webp ve <ad>-800w.webp varyantları var
function heroSrcSet(photo) {
  const base = photo.replace(/\.webp$/, '')
  return `${base}-400w.webp 400w, ${base}-800w.webp 800w, ${photo} 1168w`
}

export default function HizmetDetay() {
  const { slug } = useParams()
  const service = services.find((s) => s.slug === slug)

  const activeChipRef = useRef(null)
  const chipContainerRef = useRef(null)

  useEffect(() => {
    const container = chipContainerRef.current
    const chip = activeChipRef.current
    if (!container || !chip) return
    container.scrollLeft = chip.offsetLeft - container.offsetWidth / 2 + chip.offsetWidth / 2
  }, [slug])

  if (!service) return <NotFound />

  const Icon = service.icon

  const jsonLd = buildServiceJsonLd(service)

  return (
    <>
      <SEO
        title={service.seoTitle ?? service.title}
        description={service.seoDescription ?? truncate(`${service.subtitle} ${service.description}`)}
        image={`https://renelenerji.com${service.photo}`}
        jsonLd={jsonLd}
      />
      <PageHeader
        title={service.title}
        parent={{ to: '/hizmetler', label: 'Hizmetler' }}
      />

      {/* Mobile: yatay chip navigasyon */}
      <div className="lg:hidden bg-white border-b border-gray-100 sticky top-24 z-40">
        <div ref={chipContainerRef} className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-none">
          {services.map((s) => {
            const SIcon = s.icon
            const active = s.slug === slug
            return (
              <Link
                key={s.slug}
                ref={active ? activeChipRef : null}
                to={`/hizmetler/${s.slug}`}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#448834] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <SIcon size={12} />
                {s.title}
              </Link>
            )
          })}
        </div>
      </div>

      <section className="py-8 lg:py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-7 items-start">

            {/* Sidebar — sadece desktop */}
            <aside className="hidden lg:block w-64 shrink-0 sticky top-24">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="bg-[#448834] px-5 py-4">
                  <p className="text-white font-bold text-sm">Hizmetlerimiz</p>
                </div>
                <nav className="divide-y divide-gray-50">
                  {services.map((s) => {
                    const SIcon = s.icon
                    const active = s.slug === slug
                    return (
                      <Link
                        key={s.slug}
                        to={`/hizmetler/${s.slug}`}
                        className={`flex items-center gap-3 px-5 py-3.5 text-sm transition-colors group ${
                          active
                            ? 'bg-[#448834]/8 text-[#448834] font-semibold'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-[#448834]'
                        }`}
                      >
                        <SIcon size={15} className={active ? 'text-[#448834]' : 'text-gray-400 group-hover:text-[#448834]'} />
                        <span className="flex-1 leading-snug">{s.title}</span>
                        {active && <ChevronRight size={13} className="text-[#448834]" />}
                      </Link>
                    )
                  })}
                </nav>
              </div>

              {/* Sidebar CTA */}
              <div className="mt-4 bg-[#448834] rounded-2xl p-5 text-center">
                <p className="text-white font-bold text-sm mb-1">Ücretsiz Keşif</p>
                <p className="text-white/75 text-xs mb-4 leading-relaxed">Projeniz için saha analizi ve fizibilite ücretsizdir.</p>
                <a
                  href={waLink(service.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white text-[#448834] font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Teklif Al
                </a>
              </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 min-w-0">

              {/* Hero image */}
              <div className="relative rounded-2xl overflow-hidden h-56 sm:h-72 lg:h-96 mb-6 shadow-md">
                <img
                  src={service.photo}
                  alt={service.photoAlt ?? service.title}
                  srcSet={heroSrcSet(service.photo)}
                  sizes="(min-width: 1024px) 900px, 100vw"
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                  <span className="inline-flex items-center gap-1.5 bg-[#448834] text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                    <Icon size={11} />
                    HİZMETLERİMİZ
                  </span>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight">{service.subtitle}</p>
                </div>
              </div>

              {/* Text content */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-8 mb-4 sm:mb-6">
                <p className="text-[#448834] font-semibold text-xs uppercase tracking-widest mb-3">RenEl Enerji Mühendislik</p>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-5">{service.title}</h2>
                <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                <p className="text-gray-600 leading-relaxed">{service.description2}</p>
              </div>

              {/* Features */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-8 mb-4 sm:mb-6">
                <h3 className="font-bold text-gray-900 text-base mb-4 sm:mb-5">Öne Çıkan Özellikler</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.features.map((f) => (
                    <div key={f} className="flex items-start gap-3">
                      <CheckCircle size={16} className="text-[#448834] shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm leading-relaxed">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Kimler yükümlü */}
              {service.whoNeeds && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-8 mb-4 sm:mb-6">
                  <h3 className="font-bold text-gray-900 text-base mb-4 sm:mb-5">Kimler İçin Uygun?</h3>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {service.whoNeeds.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle size={16} className="text-[#448834] shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Hizmet kapsamı */}
              {service.scope && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-8 mb-4 sm:mb-6">
                  <h3 className="font-bold text-gray-900 text-base mb-4 sm:mb-5">Hizmet Kapsamı</h3>
                  <ul className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    {service.scope.map((item) => (
                      <li key={item.title} className="rounded-xl border border-gray-100 bg-gray-50/60 p-4">
                        <h4 className="font-semibold text-gray-900 text-sm mb-1.5">{item.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Süreç */}
              {service.process && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-8 mb-4 sm:mb-6">
                  <h3 className="font-bold text-gray-900 text-base mb-4 sm:mb-5">Nasıl Çalışırız?</h3>
                  <ol className="space-y-4">
                    {service.process.map((step, i) => (
                      <li key={step.title} className="flex items-start gap-4">
                        <span
                          aria-hidden="true"
                          className="shrink-0 w-8 h-8 rounded-full bg-[#448834] text-white text-sm font-bold flex items-center justify-center"
                        >
                          {i + 1}
                        </span>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-sm mb-1">{step.title}</h4>
                          <p className="text-gray-600 text-sm leading-relaxed">{step.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* SSS */}
              {service.faq && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-8 mb-4 sm:mb-6">
                  <h3 className="font-bold text-gray-900 text-base mb-4 sm:mb-5">Sıkça Sorulan Sorular</h3>
                  <div className="divide-y divide-gray-100">
                    {service.faq.map((item) => (
                      <details key={item.q} className="group py-3 first:pt-0 last:pb-0">
                        <summary className="flex items-start justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-semibold text-gray-900 text-sm leading-relaxed hover:text-[#448834] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#448834] rounded">
                          <span>{item.q}</span>
                          <ChevronDown size={16} aria-hidden="true" className="shrink-0 mt-1 text-gray-400 transition-transform group-open:rotate-180" />
                        </summary>
                        <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.a}</p>
                      </details>
                    ))}
                  </div>
                </div>
              )}

              {/* İlgili hizmetler */}
              {service.related && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-8 mb-4 sm:mb-6">
                  <h3 className="font-bold text-gray-900 text-base mb-4 sm:mb-5">İlgili Hizmetler</h3>
                  <ul className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    {service.related
                      .map((relatedSlug) => services.find((s) => s.slug === relatedSlug))
                      .filter(Boolean)
                      .map((rel) => {
                        const RelIcon = rel.icon
                        return (
                          <li key={rel.slug}>
                            <Link
                              to={`/hizmetler/${rel.slug}`}
                              className="group flex items-start gap-3 h-full rounded-xl border border-gray-100 p-4 transition-colors hover:border-[#448834]/40 hover:bg-gray-50"
                            >
                              <RelIcon size={18} aria-hidden="true" className="text-[#448834] shrink-0 mt-0.5" />
                              <span className="flex-1">
                                <span className="block font-semibold text-gray-900 text-sm group-hover:text-[#448834]">{rel.title}</span>
                                <span className="block text-gray-600 text-sm leading-relaxed mt-1">{rel.subtitle}</span>
                              </span>
                              <ArrowRight size={16} aria-hidden="true" className="text-gray-400 shrink-0 mt-0.5 group-hover:text-[#448834]" />
                            </Link>
                          </li>
                        )
                      })}
                  </ul>
                </div>
              )}

              {/* Mobile CTA */}
              <div className="lg:hidden bg-[#448834] rounded-2xl p-5 text-center mb-6">
                <p className="text-white font-bold text-sm mb-1">Ücretsiz Keşif</p>
                <p className="text-white/75 text-xs mb-4 leading-relaxed">Projeniz için saha analizi ve fizibilite ücretsizdir.</p>
                <a
                  href={waLink(service.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white text-[#448834] font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Teklif Al
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  )
}
