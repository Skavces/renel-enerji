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
    seoTitle: 'Tarımsal Sulama GES | Soma Manisa',
    seoDescription:
      "Soma ve Manisa'da güneş enerjili tarımsal sulama sistemleri. Dalgıç ve yüzey pompa entegrasyonu, off-grid ve hibrit çözümler, ücretsiz keşif.",
    photo: '/tarimsal-sulama-sistemleri-gunes-enerjisi.webp',
    photoAlt: 'Tarımsal sulama GES - sebze tarlasında güneş paneli ve sulama pompasından akan su',
    subtitle: 'Sulama pompanızı güneş enerjisiyle çalıştırın; sistem arazinizin su ve güç ihtiyacına göre tasarlanır.',
    description:
      'Tarımsal sulamada en büyük işletme giderlerinden biri pompanın enerjisidir. RenEl olarak kurduğumuz güneş enerjili sulama sistemleri, dalgıç ve yüzey pompalarını güneş panellerinden beslerken otomatik sulama kontrolü ve uzaktan izleme sunar. Sistemin temelinde üç bileşen vardır: gün ışığını elektriğe çeviren güneş panelleri, pompanın ihtiyaç duyduğu akımı ayarlayan pompa sürücüsü (inverter veya VFD) ve suyu kaynaktan tarlaya ileten derin kuyu ya da yüzey pompası.',
    description2:
      'Yaz aylarında sulama talebi ve güneş üretimi birlikte artar; bu uyum, pompanın çoğu durumda bataryaya gerek kalmadan çalışmasını mümkün kılar. Şebekenin olmadığı veya kesintili olduğu arazilerde sistem tamamen off-grid kurulabilir; gece ya da bulutlu havada da sulama isteyenler için hibrit (şebekeli) veya bataryalı çözüm tasarlarız. Her sistem pompa gücüne, kuyu derinliğine, su debisine ve tarla büyüklüğüne göre ayrı hesaplanır; hazır bir paket yoktur.',
    features: [
      'Dalgıç ve yüzey pompa sistemleri entegrasyonu',
      'Otomatik sulama kontrolü ve zamanlayıcı',
      'Uzaktan izleme ve mobil takip',
      'Şebeke bağımsız (off-grid) çalışma',
      'Batarya destekli gece sulama seçeneği',
      'Arazi büyüklüğüne özel sistem tasarımı',
    ],
    waMessage: 'Merhaba, tarımsal sulama GES sistemi hakkında teklif almak istiyorum. Arazim için güneş enerjili sulama sistemi kurulumu hakkında bilgi verir misiniz?',
    whoNeeds: [
      'Şebeke bağlantısı olmayan ya da elektriği sık kesilen tarla ve bağ sahipleri',
      'Derin kuyu veya yüzey pompasıyla sulama yapan çiftçiler',
      'Bağ, zeytin, tahıl ve sebze üreticileri',
      'Havuzdan damlama sulama yapan küçük ölçekli araziler',
      'Mevcut GES\'i dalgıç pompayı verimli çalıştıramayan işletmeler',
      'Sulama pompasını güneşle çalıştırmak isteyen çiftlik ve tarım işletmeleri',
    ],
    scope: [
      {
        title: 'Pompa ve sulama ihtiyacı analizi',
        text: 'Mevcut pompanın gücü ve markası, kuyu derinliği ve su seviyesi, günlük sulama süresi ve tarla büyüklüğü birlikte değerlendirilir. Sistem bu verilere göre boyutlandırılır.',
      },
      {
        title: 'Dalgıç ve yüzey pompa entegrasyonu',
        text: 'Derin kuyu dalgıç pompaları ve yüzey pompaları için panel grubu ve pompa sürücüsü birlikte tasarlanır. DC pompa kullanılan küçük sistemlerde inverter bulunmadığı için DC-AC dönüşüm adımı da ortadan kalkar.',
      },
      {
        title: 'Pompa sürücüsü (VFD) ve kalkış akımı',
        text: "Mevcut bir GES dalgıç pompayı çalıştırmakta zorlanıyorsa sürücü (VFD) eklentisiyle kalkış akımı sorunu giderilebilir. 5 kW'lık bir çiftlik GES'inde bu çözümü uyguladık.",
      },
      {
        title: 'Otomatik sulama kontrolü ve uzaktan izleme',
        text: 'Zamanlayıcıyla otomatik sulama ve telefondan uzaktan kontrol sağlanır. Ahmetli\'deki bağ sulama sistemimizde çiftçi sulamayı telefonundan tek tıkla yönetiyor.',
      },
      {
        title: 'Off-grid, hibrit ve bataryalı seçenekler',
        text: 'Şebekesiz arazide tamamen bağımsız sistem kurulabilir. Gece ya da bulutlu günde de sulamak isteyenler için hibrit veya batarya destekli seçenekler vardır; farkları aşağıdaki soru-cevap bölümünde.',
      },
      {
        title: 'Kurulum, devreye alma ve bakım',
        text: 'Panel konstrüksiyonu, kablolama, sürücü ve pompa bağlantıları tarafımızca yapılır; sistem devreye alınır. Kurulum sonrası periyodik bakım için GES bakım ve onarım hizmetimizden yararlanabilirsiniz.',
      },
    ],
    process: [
      {
        title: 'Pompa ve arazi bilgisi',
        text: 'Sulama yeri (ilçe veya köy), pompa gücü (HP), kuyu derinliği, şebeke bağlantısı olup olmadığı ve sulama düzeniniz konuşulur. Pompa gücünü tam bilmiyorsanız yaklaşık bir değer yeterlidir.',
      },
      {
        title: 'Sahada ölçü ve tasarım',
        text: 'Ücretsiz keşifte sahada kuyu, pompa, panel yerleşim alanı ve varsa elektrik bağlantısı incelenir; sistem pompa ve arazi verilerine göre boyutlandırılır.',
      },
      {
        title: 'Teklif ve destek programları',
        text: 'Sistem tasarımı ve ekipman kapsamı teklifle netleştirilir. Destek programları için ekibimizle görüşebilirsiniz.',
      },
      {
        title: 'Montaj ve devreye alma',
        text: 'Panel, sürücü, pompa bağlantısı ve kablolama kurulur; sistem sahada devreye alınır. Süre, sistem büyüklüğüne ve şebekeli sistemlerde dağıtım şirketi onayına bağlıdır; keşifte netleşir.',
      },
      {
        title: 'Uzaktan kontrol ve bakım',
        text: 'Telefondan kontrol ve izleme ayarlanır. Sistemin yıllar içinde sorunsuz çalışması için periyodik bakım sözleşmesi yapılabilir.',
      },
    ],
    faq: [
      {
        q: 'Güneş enerjili sulama sistemi nasıl çalışır?',
        a: 'Güneş panelleri gün ışığını elektriğe dönüştürür. Pompa sürücüsü (inverter veya VFD) bu elektriği pompanın ihtiyaç duyduğu akıma çevirir; pompa da suyu kuyudan ya da havuzdan tarlaya iletir. Yaz aylarında sulama talebi arttığında güneş üretimi de arttığı için sistem çoğu durumda bataryaya gerek duymadan çalışabilir.',
      },
      {
        q: 'Sistemin boyutunu ne belirler?',
        a: 'Panel sayısı ve sistem tasarımı pompa gücüne, kuyunun derinliğine, su debisine, tarla büyüklüğüne ve sulama saatlerine göre mühendislik hesabıyla belirlenir. Standart bir çözüm yoktur; her arazi için ayrı analiz yapılır. Sulama pompası için kesin boyutlandırma keşifte yapılır.',
      },
      {
        q: 'Şebekenin olmadığı tarlada sulama yapılabilir mi?',
        a: "Evet. Şebekenin olmadığı arazilerde sistem tamamen şebekeden bağımsız (off-grid) kurulabilir. Soma'da 2 panel, DC dalgıç pompa ve DC yüzey pompasıyla kurduğumuz şebekesiz sulama sistemi ile Alaşehir'de kurduğumuz, şebekeden bağımsız çalışan iki sulama sistemi bu tür uygulamalara örnektir.",
      },
      {
        q: 'Gece veya bulutlu havada sulama yapılabilir mi?',
        a: 'Bulutlu havada sistem çalışmaya devam eder ancak üretim düşer; gece ise panel üretmez. Bu saatlerde de sulama isteyenler için iki seçenek vardır: güneşin öncelikli kullanıldığı, yetmediğinde şebekenin devreye girdiği hibrit sistem veya batarya destekli sistem. Hangisinin uygun olduğu arazinin şebeke durumuna ve sulama saatlerine bağlıdır.',
      },
      {
        q: 'Mevcut GES\'im dalgıç pompayı çalıştırmıyor, ne yapılabilir?',
        a: "Dalgıç pompa çalışmaya başlarken yüksek akım çekebilir ve mevcut sistem bunu karşılayamayabilir. 5 kWp'lik bir GES ile 1,5 HP dalgıç pompa kullanan bir çiftlikte bu sorunu sürücü (VFD) eklentisiyle giderdik. Sisteminizde ne yapılabileceğine keşifte bakılır.",
      },
      {
        q: 'Hibe veya destek alabilir miyim?',
        a: 'Tarımsal sulama yatırımları için hibe ve destek programları bulunabilir; uygunluk başvuru sahibine ve programın güncel şartlarına bağlıdır. Oran ve şartlar için ilgili programın güncel duyurusuna bakmanızı öneririz; destek programları için ekibimizle görüşebilirsiniz.',
      },
    ],
    related: ['proje-danismanlik', 'ges-bakim-onarim'],
    links: [
      {
        to: '/projelerimiz/34-adet-panel-alasehir-tarimsal-sulama-projesi',
        label: 'Alaşehir tarımsal sulama projesi (34 panel)',
        text: "Alaşehir'de 34 adet 600W panel ve 7,5 HP ile 10 HP solar sürücü altyapısıyla kurulan, şebekeden bağımsız iki sulama sistemi.",
      },
      {
        to: '/projelerimiz/1-1-kwp-tarimsal-sulama-projesi',
        label: 'Şebekesiz DC pompalı sulama örneği (Soma)',
        text: "Soma'da 2 panel, 0,8 HP DC dalgıç pompa ve 1 HP DC yüzey pompasıyla kurulan şebekesiz sulama sistemi.",
      },
      {
        to: '/projelerimiz/11-25-kwp-bag-evi-ges-sistemi',
        label: 'Ahmetli bağ sulama sistemi (11,25 kWp)',
        text: "Ahmetli'de bağ alanına 28 panel, 12,5 HP dalgıç pompa ve uzaktan kontrol sistemiyle kurulan sulama sistemi.",
      },
      {
        to: '/projelerimiz/5-kw-ciftlik-ges-sistemi',
        label: 'Sürücü eklentisiyle pompa sorununun çözüldüğü çiftlik projesi',
        text: 'Mevcut GES\'in dalgıç pompayı çalıştırma sorununun sürücü (VFD) eklentisiyle giderildiği proje.',
      },
    ],
  },
  {
    slug: 'cati-arazi',
    icon: Home,
    title: 'Arazi & Çatı Tipi GES',
    seoTitle: 'Çatı ve Arazi GES | Soma Manisa',
    seoDescription:
      "Soma ve Manisa'da çatı ve arazi tipi GES kurulumu. Ücretsiz keşif, verim simülasyonu, elektrik projesi ve şebeke bağlantı işlemleri tek elden.",
    photo: '/arazi-cati-tipi-ges.webp',
    photoAlt: 'Arazi ve çatı tipi GES - geniş bir çatıya sıralanmış güneş panelleri',
    subtitle: 'Çatınıza veya arazinize kuracağımız sistemle kendi elektriğinizi üretin; keşiften devreye almaya süreci tek elden yürütelim.',
    description:
      'Konut çatılarından tarımsal yapılara ve ticari işletmelere, küçük kurulumlardan büyük kapasiteli arazi tipi santrallere kadar farklı ölçeklerde güneş enerjisi sistemi kuruyoruz. Ürettiğiniz enerjiyi kendi tüketiminizde kullanabilirsiniz. İhtiyaç fazlasının şebekeye verilmesi ise lisanssız üretim mevzuatına ve dağıtım şirketinin koşullarına bağlıdır; bu kurallar zaman içinde değişebildiği için güncel durumu fizibilite aşamasında birlikte netleştiriyoruz.',
    description2:
      'Kurulum öncesinde yıllık verim simülasyonu ve fizibilite çalışması yapılır; TC lisanslı elektrik projesi ve şebeke bağlantı işlemleri tarafımızca yürütülür. Çatı mı arazi mi sorusunun cevabı tüketimin yapıldığı yere, kullanılabilir alana ve şebeke bağlantı noktasına bağlıdır; bunu keşifte birlikte belirliyoruz.',
    features: [
      'Konut, tarımsal yapı ve ticari çatılar',
      'Büyük kapasiteli arazi tipi kurulumlar',
      'Şebeke entegrasyonu ve sayaç anlaşması',
      'Yıllık verim simülasyonu ve fizibilite raporu',
      'TC lisanslı elektrik mühendislik projesi',
      'Montaj sonrası bakım ve izleme desteği',
    ],
    waMessage: 'Merhaba, arazi/çatı tipi GES kurulumu için teklif almak istiyorum. Kurulum yeri ve kapasite hakkında bilgi almak istiyorum.',
    whoNeeds: [
      'Elektrik faturası yüksek olan konut ve iş yeri sahipleri (çatı tipi)',
      'Market gibi ticari işletmeler',
      'Çatısı uygun çiftlik ve tarımsal yapı sahipleri',
      'Büyük kapasiteli arazi tipi santral planlayan yatırımcılar',
      'Elektrik kesintisinden etkilenmek istemeyen, bataryalı çözüm arayan tesisler',
      'Şebeke bağlantısı ve sayaç süreçlerini tek elden yürütmek isteyen yatırımcılar',
    ],
    scope: [
      {
        title: 'Konut ve ticari çatı sistemleri',
        text: 'Konut, tarımsal yapı ve ticari çatılara, çatı yapısına ve tüketim profiline uygun GES kurulur. Çatının yönü, eğimi ve gölgelenme durumu sonucu değiştirdiği için keşifte ayrıca değerlendirilir.',
      },
      {
        title: 'Arazi tipi sistemler',
        text: 'Büyük kapasiteli kurulumlar için arazi tipi santraller tasarlanır. Arazi koşulları, şebeke bağlantı noktası ve hedef kapasite birlikte ele alınır.',
      },
      {
        title: 'Verim simülasyonu ve fizibilite',
        text: 'Kurulum öncesinde yıllık verim simülasyonu ve fizibilite raporu hazırlanır. Beklenen üretim, sahanın ve tüketiminizin verilerine göre değerlendirilir; simülasyon ve yerinde analiz birlikte kullanılarak sistemin gücü ve yerleşimi belirlenir.',
      },
      {
        title: 'Elektrik mühendislik projesi',
        text: 'TC lisanslı elektrik mühendislik projesi hazırlanır; sistem bu proje çerçevesinde kurulur.',
      },
      {
        title: 'Şebeke entegrasyonu ve sayaç anlaşması',
        text: 'Şebeke bağlantı işlemleri ve sayaç anlaşması tarafımızca yürütülür. Bağlantı onayı dağıtım şirketinin sürecine tabidir ve toplam takvimi etkiler.',
      },
      {
        title: 'Bataryalı (hibrit) seçenek',
        text: "Kesintiden etkilenmek istemeyen tesislere batarya eklenebilir. Balıkesir'deki 11,25 kWp'lik bir market sistemini 15 kWh, bir hayvan çiftliği sistemini ise 5 kWh LiFePO4 bataryayla kurduk.",
      },
    ],
    process: [
      {
        title: 'Tüketim ve yer bilgisi',
        text: 'Kurulum yeri (konut çatısı, ticari çatı, tarla vb.), aylık elektrik faturanız ya da tahmini tüketiminiz ve şebeke bağlantı durumunuz konuşulur.',
      },
      {
        title: 'Saha keşfi',
        text: 'Keşif ücretsizdir. Sahada çatı veya arazi, gölgelenme durumu ve bağlantı noktası incelenir; kurulabilecek kapasite belirlenir. Elektrik kesintisinden etkileniyorsanız batarya ihtiyacı da bu aşamada değerlendirilir.',
      },
      {
        title: 'Fizibilite ve proje',
        text: 'Yıllık verim simülasyonu ve fizibilite raporu hazırlanır, ardından elektrik mühendislik projesi çizilir.',
      },
      {
        title: 'Şebeke başvurusu ve kurulum',
        text: 'Şebeke bağlantı ve sayaç anlaşması işlemleri yürütülür; panel, invertör ve kablolama montajı yapılır. Süre, sistem büyüklüğüne ve dağıtım şirketinin onayına bağlıdır; keşifte netleşir.',
      },
      {
        title: 'Devreye alma ve takip',
        text: 'Sistem devreye alınır. Sonrasında bakım, arıza ve izleme ihtiyaçları için GES bakım ve onarım hizmetimizden yararlanabilirsiniz.',
      },
    ],
    faq: [
      {
        q: 'Çatı tipi mi arazi tipi mi tercih etmeliyim?',
        a: 'Seçim; tüketimin yapıldığı yere, kullanılabilir çatı veya arazi alanına ve şebeke bağlantı noktasına bağlıdır. Çatı sistemleri konut, tarımsal yapı ve ticari binalar için; arazi tipi sistemler büyük kapasiteli kurulumlar için uygundur. Keşifte alanı ve tüketiminizi birlikte değerlendirip size uygun olanı öneririz. Kendi trafosu olan büyük santrallerde işletme sorumluluğu ayrıca gündeme gelir; bunun için Trafo İşletme Sorumluluğu hizmetimiz bulunur.',
      },
      {
        q: 'Kurulacak sistemin gücünü ne belirler?',
        a: 'Aylık elektrik tüketiminiz ve fatura tutarınız, kullanılabilir çatı ya da arazi alanı ve şebeke bağlantı durumunuz belirleyicidir. Faturanıza göre yaklaşık sistem gücü, panel sayısı ve gerekli çatı alanı için Tasarruf Hesaplayıcı\'dan ön fikir edinebilirsiniz; hesaplayıcı Ege bölgesi ortalama güneşlenme değerlerini ve güncel ortalama tarife fiyatlarını (mesken, ticarethane, sanayi) kullanır, yani tahmin üretir. Çatınızın yönü, eğimi, gölgelenme durumu ve gerçek tüketim profiliniz sonucu değiştirebilir; kesin sistem gücü keşifte belirlenir.',
      },
      {
        q: 'Fazla üretilen elektrik şebekeye verilebilir mi?',
        a: 'Şebekeye bağlı sistemlerde ihtiyaç fazlası enerjinin şebekeye verilmesi mümkündür; ancak lisanssız üretim mevzuatındaki mahsuplaşma ve satış kuralları değişebildiği için güncel kuralları ve sisteminize etkisini fizibilite aşamasında birlikte değerlendiriyoruz. Bu yüzden tüketiminizle uyumlu boyutlandırılmış bir sistem, fazla üretimin şebekeye verilmesine daha az bağımlı olur.',
      },
      {
        q: 'Kurulum ve devreye alma ne kadar sürer?',
        a: 'Süre; sistemin büyüklüğüne, çatı veya arazi koşullarına ve şebeke bağlantısı için dağıtım şirketinin onayına bağlıdır. Onay süreci kurulum takviminden ayrı ilerler; tahmini süreyi keşifte, sisteminiz netleştikten sonra paylaşırız.',
      },
      {
        q: 'Elektrik kesintisinde sistem çalışmaya devam eder mi?',
        a: 'Yalnızca şebekeye bağlı, bataryasız sistemler kesinti sırasında yedek enerji sağlamaz. Kesintiden etkilenmek istemeyen tesislerde batarya eklenir; kapasitesi, kesintide hangi yüklerin çalışmaya devam etmesini istediğinize göre keşifte belirlenir.',
      },
      {
        q: 'Şebeke bağlantı işlemlerini siz mi yürütüyorsunuz?',
        a: 'Evet. Elektrik mühendislik projesi, şebeke bağlantı işlemleri ve sayaç anlaşması tarafımızca yürütülür. Bağlantı onayı dağıtım şirketinin sürecine bağlı olduğu için takvimi kurulum süresinden ayrı planlamak gerekir.',
      },
    ],
    related: ['isi-pompasi', 'ev-sarj'],
    links: [
      {
        to: '/projelerimiz/4-6-kw-cati-tipi-ges-sistemi',
        label: '4,6 kW Çatı Tipi GES Sistemi',
        text: 'Hayvan çiftliği çatısına, 5 kWh LiFePO4 bataryayla süt sağım makineleri, havalandırma, aydınlatma ve su motorları için kurulan sistem.',
      },
      {
        to: '/projelerimiz/11-25-kwp-market-ges-sistemi',
        label: 'Balıkesir market GES projesi',
        text: 'Marketin enerjisini kendi üreten 11,25 kWp sistem; 15 kWh LiFePO4 batarya ile kesintilerde de çalışmaya devam ediyor.',
      },
      {
        to: '/tasarruf-hesaplayici',
        label: 'Güneş enerjisi tasarruf hesaplayıcı',
        text: 'Aylık fatura tutarınızdan yaklaşık sistem gücü, panel sayısı ve çatı alanı için ön hesap.',
      },
    ],
  },
  {
    slug: 'bag-evi',
    icon: Battery,
    title: 'Bağ Evi Depolamalı GES',
    seoTitle: 'Bağ Evi Bataryalı GES | Soma Manisa',
    seoDescription:
      "Soma ve Manisa'da bağ evi ve tarla evleri için bataryalı GES. Off-grid ve hibrit sistemler, LiFePO4 batarya ve BMS ile kesintisiz enerji.",
    photo: '/bag-evi-ges.webp',
    photoAlt: 'Bağ evi GES - taş bir bağ evinin çatısında güneş panelleri',
    subtitle: 'Şebekenin olmadığı ya da sık kesildiği bağ evleri ve tarla evleri için bataryalı, şebekeden bağımsız veya hibrit enerji çözümü.',
    description:
      'Şebekenin ulaşmadığı ya da sık sık kesildiği bağ evleri, tarla evleri ve yazlık konutlar için lityum (LiFePO4) batarya destekli off-grid ve hibrit güneş enerjisi sistemleri kuruyoruz. Güneşin olmadığı saatlerde depolanan enerjiyle elektrik kullanmaya devam edersiniz.',
    description2:
      'Akıllı batarya yönetim sistemi (BMS) ile sisteminiz sürekli izlenir ve enerji kullanımı optimize edilir. Panel, invertör ve batarya kapasitesi, bağ evinde kullanacağınız cihazlara göre birlikte boyutlandırılır. Aşağıda off-grid, hibrit ve şebekeye bağlı sistemler arasındaki farkı ve hangi durumda hangisinin uygun olduğunu bulabilirsiniz.',
    features: [
      'Lityum (LiFePO4) batarya depolama',
      'Tam off-grid ve hibrit sistem seçenekleri',
      'Gece ve bulutlu havada enerji sürekliliği',
      'Akıllı BMS (batarya yönetim sistemi)',
      'Şebekesiz bölgelere özel sistem tasarımı',
      'Uzun ömürlü, düşük bakım maliyeti',
    ],
    waMessage: 'Merhaba, bağ evi / off-grid GES sistemi için teklif almak istiyorum. Bataryalı güneş enerjisi sistemi hakkında bilgi alabilir miyim?',
    whoNeeds: [
      'Şebeke elektriğinin ulaşmadığı bağ evi ve tarla evi sahipleri',
      'Şebeke bağlantısı olup sık sık elektrik kesintisi yaşayan konutlar',
      'Yazlık ve hafta sonu evi kullanıcıları',
      'Küçük ölçekli sulama ve aydınlatma ihtiyacı olan bağ ve bahçe sahipleri',
      'Süt sağımı, havalandırma ve su motorlarının kesintisiz çalışmasını isteyen çiftlikler',
      'Jeneratör yakıtı veya şebeke bağlantı bedeli yerine güneşle çalışan çözüm arayanlar',
    ],
    scope: [
      {
        title: 'Off-grid (şebekeden bağımsız) sistem',
        text: 'Şebeke bağlantısı olmayan evler için panel, invertör ve bataryadan oluşan tamamen bağımsız sistem. Enerji güneşten üretilir, bataryada depolanır. 4 kWp\'lik bir bağ evi sistemimiz 5 kWh LiFePO4 batarya ve 6 kW hibrit invertörle şebekeden tamamen bağımsız çalışıyor.',
      },
      {
        title: 'Hibrit sistem (batarya + şebeke)',
        text: "Güneş enerjisi öncelikli kullanılır; yetmediğinde şebeke devreye girer ve kaynaklar arasındaki geçişi sistem otomatik yönetir. Şebeke bağlantısı olan ama kesintiden etkilenmek istemeyen yapılara uygundur. 10,2 kW'lık hibrit sistemimizde 15,3 kWh LiFePO4 batarya kullanıldı.",
      },
      {
        title: 'Şebekeye bağlı (on-grid) sistem',
        text: 'Bataryasız on-grid sistemde panel üretimi doğrudan kullanılır ve şebekeyle birlikte çalışılır. Batarya maliyeti olmaz, ancak kesinti anında yedek enerji de sağlanmaz. Kesintiden etkilenmek istemiyorsanız off-grid ya da hibrit gerekir.',
      },
      {
        title: 'LiFePO4 batarya ve BMS',
        text: 'Depolamada ağırlıklı olarak lityum demir fosfat (LiFePO4) batarya kullanıyoruz; akıllı batarya yönetim sistemi (BMS) bataryayı sürekli izler.',
      },
      {
        title: 'Güç ve depolama boyutlandırma',
        text: 'Sistem gücü ve batarya kapasitesi, kullanacağınız cihazların listesine göre belirlenir: hangi cihazların aynı anda çalışacağı invertör gücünü, geceye kadar ne kadar enerji gerekeceği ise batarya kapasitesini etkiler. Örnek güç aralıkları aşağıdaki soru-cevap bölümünde.',
      },
      {
        title: 'Pompa, aydınlatma ve çiftlik yükleri',
        text: "2,3 kWp'lik bir bağ evi sistemimiz tarımsal sulama ve aydınlatmada kesintisiz enerji sağlıyor. Çiftlik uygulamamızda ise süt sağım makineleri, havalandırma, aydınlatma ve su motorları besleniyor. Pompa gibi motorlu yükler başlangıçta yüksek akım çekebildiği için boyutlandırmada ayrıca değerlendirilir.",
      },
    ],
    process: [
      {
        title: 'Cihaz listesi ve ihtiyaç',
        text: 'Kurulum yeri (bağ evi, tarla evi vb.), kullanılacak cihazlar, tahmini güç ihtiyacı ve şebeke bağlantısı olup olmadığı konuşulur.',
      },
      {
        title: 'Sistem tipinin seçimi',
        text: 'Ücretsiz keşifte panel yerleşim alanı ve enerji ihtiyacı değerlendirilir; off-grid, hibrit veya şebekeli seçeneklerden uygun olanı belirlenir.',
      },
      {
        title: 'Boyutlandırma ve teklif',
        text: 'Panel, invertör ve batarya kapasitesi cihaz listenize göre belirlenir ve teklifle sunulur.',
      },
      {
        title: 'Montaj',
        text: 'Panel konstrüksiyonu, invertör, batarya ve kablolama kurulur; sistem devreye alınır.',
      },
      {
        title: 'Kullanım ve takip',
        text: 'BMS ile batarya ve enerji kullanımı izlenir. Periyodik bakım ve arıza durumunda GES bakım ve onarım hizmetimizden yararlanabilirsiniz.',
      },
    ],
    faq: [
      {
        q: 'Şebekesiz bağ evine güneş enerjisi sistemi kurulabilir mi?',
        a: "Evet. Şebeke bağlantısı olmayan yapılar için off-grid sistemler tam olarak bu amaçla tasarlanır: batarya depolama sayesinde gece ve bulutlu havalarda da enerji sağlanır. Gerekli olan, kullanacağınız cihazlara göre doğru boyutlandırılmış bir panel, invertör ve batarya grubudur.",
      },
      {
        q: 'Off-grid, hibrit ve on-grid sistem arasındaki fark nedir?',
        a: 'Off-grid sistem şebekeden tamamen bağımsızdır; enerji panellerden gelir ve bataryada depolanır. Hibrit sistem batarya ile şebekeyi birlikte kullanır, on-grid sistem bataryasızdır ve kesintide yedek vermez. Ayrıntıları yukarıdaki kapsam kartlarında bulabilirsiniz. Seçim kısaca şöyledir: şebeke yoksa off-grid, şebeke var ama kesintiden etkilenmek istemiyorsanız hibrit, kesinti sizin için sorun değilse on-grid.',
      },
      {
        q: 'Bağ evim için kaç kW\'lık sistem gerekir?',
        a: 'Güç ihtiyacı kullanacağınız cihazlara bağlıdır. Ön fikir için: yalnızca aydınlatma ve buzdolabı için yaklaşık 1-2 kW, televizyon ve su pompası eklenince 2-4 kW, klima gibi cihazlarla 4-7 kW düzeyi yeterli olabilir. Kesin değeri cihaz listenize göre keşifte belirleriz.',
      },
      {
        q: 'Bulutlu havada ve geceleri elektrik kesilir mi?',
        a: 'Bulutlu havada paneller üretmeye devam eder ancak üretim düşer. Gece ve üretimin yetersiz kaldığı saatlerde bataryada depolanan enerji kullanılır. Bataryanın yetmeyebileceği durumlar için şebeke bağlantınız varsa hibrit sistem, yoksa daha büyük depolama seçenekleri değerlendirilir.',
      },
      {
        q: 'Jel akü de kullanıyor musunuz?',
        a: 'Evet. 2,3 kWp\'lik bir bağ evi sistemimizde 12V 200Ah jel akü kullandık; diğer projelerimizde ağırlıklı olarak LiFePO4 batarya var. Hangisinin uygun olduğu güç ihtiyacınıza ve kullanım şeklinize göre keşifte belirlenir.',
      },
      {
        q: 'Keşif ücretli mi, kurulum ne kadar sürer?',
        a: 'Keşif ücretsizdir. Kurulum süresi sistemin büyüklüğüne bağlıdır; şebeke bağlantılı hibrit sistemlerde ayrıca dağıtım şirketinin onayı gerekebilir. Süreyi keşifte, sistem netleştikten sonra paylaşırız.',
      },
    ],
    related: ['sulama', 'cati-arazi'],
    links: [
      {
        to: '/projelerimiz/4-kwp-bag-evi-ges-sistemi',
        label: 'Şebekeden bağımsız 4 kWp bağ evi',
        text: '5 kWh LiFePO4 batarya ve 6 kW hibrit invertörle tüm enerji ihtiyacını güneşten karşılayan bağ evi.',
      },
      {
        to: '/projelerimiz/6-kwp-off-grid-ges-sistemi',
        label: '6 kWp Off-Grid GES Sistemi',
        text: '6 kW invertör ve 5 kWh lityum bataryayla şebeke bağlantısına ihtiyaç duymayan off-grid sistem.',
      },
      {
        to: '/projelerimiz/4-kw-off-grid-ges-sistemi',
        label: '4 kW off-grid sistem örneği',
        text: '6 adet 625W TOPCon panel, 4 kW invertör ve 2 adet 12V 100Ah LiFePO4 batarya ile kurulan sistem.',
      },
      {
        to: '/projelerimiz/2-3-kwp-bag-evi-ges-sistemi',
        label: 'Jel akülü 2,3 kWp bağ evi',
        text: '3,5 kW hibrit invertör ve 2 adet 12V 200Ah jel akü ile sulama ve aydınlatmada kesintisiz enerji sağlayan kompakt sistem.',
      },
      {
        to: '/projelerimiz/10-2-kw-hibrit-ges-sistemi',
        label: '10,2 kW hibrit GES örneği',
        text: '16 panel, 10,2 kW hibrit invertör ve 15,3 kWh LiFePO4 batarya ile kurulan depolamalı sistem.',
      },
      {
        to: '/projelerimiz/4-6-kw-cati-tipi-ges-sistemi',
        label: 'Bataryalı çiftlik çatı sistemi',
        text: 'Süt sağım makineleri, havalandırma, aydınlatma ve su motorları için 5 kWh LiFePO4 batarya destekli çatı sistemi.',
      },
    ],
  },
  {
    slug: 'ev-sarj',
    icon: Car,
    title: 'Elektrikli Araç Şarj İstasyonu',
    seoTitle: 'EV Şarj İstasyonu | Soma Manisa',
    seoDescription:
      "Soma ve Manisa'da elektrikli araç şarj istasyonu kurulumu. Ev tipi AC, ticari ve DC hızlı şarj, OCPP destekli yük yönetimi, GES entegrasyonu.",
    photo: '/elektrikli-arac-sarj-istasyonu.webp',
    photoAlt: 'Elektrikli araç şarj istasyonu - otoparkta sıralanmış şarj üniteleri',
    subtitle: 'Konutunuza ya da işletmenize uygun şarj istasyonunu kuruyoruz; çatıda GES varsa şarj elektriğini güneşle desteklemek de mümkün.',
    description:
      'Elektrikli araç sahiplerinin artan ihtiyacına yönelik olarak, güneş paneli ve şebeke entegrasyonu ile çalışan akıllı şarj istasyonları kuruyoruz. Konut garajından ticari otoparka kadar her ölçekte, AC ve DC hızlı şarj seçenekleriyle ihtiyacınıza uygun çözümü tasarlıyoruz.',
    description2:
      'Şarj istasyonu yalnızca bir cihaz değil, binanın elektrik altyapısıyla birlikte çalışan bir devredir. Bu yüzden önce mevcut pano, hat ve bağlantı gücünü inceliyor; ardından OCPP protokolü destekli yük yönetimiyle tek istasyondan çok noktalı kurulumlara kadar ölçeklenebilen bir çözüm kuruyoruz.',
    features: [
      'AC (7-22 kW) ve DC hızlı şarj seçenekleri',
      'Güneş paneli + şebeke hibrit entegrasyonu',
      'Akıllı yük yönetimi ve zamanlama',
      'Tek veya çok noktalı şarj istasyonu kurulumu',
      'OCPP protokolü destekli akıllı şarj altyapısı',
      'Kurulum, sertifikasyon ve devreye alma',
    ],
    waMessage: 'Merhaba, elektrikli araç şarj istasyonu kurulumu için teklif almak istiyorum. Güneş enerjili EV şarj sistemi hakkında bilgi alabilir miyim?',
    whoNeeds: [
      'Müstakil evinin garajına ya da bahçesine şarj noktası kurmak isteyen elektrikli araç sahipleri',
      'Çatısında GES bulunan ve aracını gündüz kendi ürettiği elektrikle şarj etmek isteyen konutlar',
      'Müşterisine ya da personeline şarj imkânı sunmak isteyen işletme, otel ve mağaza sahipleri',
      'Filo araçlarını kendi otoparkında şarj etmek isteyen şirketler',
      'Apartman ve sitelerde ortak otoparka şarj noktası planlayan yönetimler',
      'Çok noktalı kurulum için yük yönetimine ihtiyaç duyan tesisler',
    ],
    scope: [
      {
        title: 'Ev tipi AC şarj (monofaze ve trifaze)',
        text: 'Ev tipi AC şarj noktaları monofaze 7,4 kW ya da trifaze 11-22 kW olarak kurulabilir. Aracın AC şarjda çekebileceği güç aracın kendi şarj cihazıyla sınırlıdır; bu yüzden istasyon gücü, aracınızın kapasitesi ve binanın bağlantı gücü birlikte değerlendirilir.',
      },
      {
        title: 'Ticari AC şarj noktaları',
        text: 'İşletme otoparklarında 22 kW AC şarj noktaları kurulabilir. Şarj hizmetini üçüncü kişilere ücretle sunmayı düşünüyorsanız bunun mevzuat açısından ayrıca değerlendirilmesi gerekir.',
      },
      {
        title: 'DC hızlı şarj',
        text: 'DC hızlı şarj yüksek güçle çalıştığı için bağlantı gücü ve trafo kapasitesi ayrıca incelenir. Kendi trafosu olan tesislerde trafo tarafı için Elektrik Altyapı Bakımı ve Trafo İşletme Sorumluluğu hizmetlerimiz de gündeme gelebilir.',
      },
      {
        title: 'Elektrik altyapısı incelemesi',
        text: 'Mevcut pano, kablo kesiti, şarj noktasına olan mesafe, topraklama ve koruma elemanları şarj yükünü taşıyacak durumda mı diye kontrol edilir. Şarj noktası için ayrı hat ve uygun koruma gerekebilir; eksikler kurulumdan önce raporlanır.',
      },
      {
        title: 'Akıllı yük yönetimi ve OCPP',
        text: 'Yük yönetimi, şarj gücünü binanın diğer tüketimlerine göre sınırlayarak bağlantı gücünün aşılmasını önler; çok noktalı kurulumlarda şarj gücü araçlar arasında paylaştırılır. OCPP, şarj noktalarının merkezi bir yönetim yazılımıyla haberleşmesini sağlayan açık protokoldür.',
      },
      {
        title: 'GES ile birlikte şarj',
        text: 'Şarj istasyonu çatıdaki GES ile birlikte planlanabilir. Araç gündüz park halindeyse üretim doğrudan şarja gider; gece şarj ediliyorsa elektrik şebekeden ya da bataryalı bir sistemden gelir. Kurulum, kullanım saatlerinize göre kurgulanır.',
      },
    ],
    process: [
      {
        title: 'Araç ve kullanım bilgisi',
        text: 'Şarj noktasının ev tipi (monofaze veya trifaze) mi yoksa ticari tip mi olacağı, aracınızın modeli ve günlük kullanım düzeniniz konuşulur. Sahada GES olup olmadığı da bu aşamada sorulur.',
      },
      {
        title: 'Altyapı keşfi',
        text: 'Sahada elektrik panosu, bağlantı gücü, şarj noktasının konumu ve kablo güzergâhı incelenir. Gerekli altyapı iyileştirmeleri belirlenir.',
      },
      {
        title: 'Sistem tasarımı',
        text: 'Şarj gücü, nokta sayısı, yük yönetimi ve varsa GES entegrasyonu netleştirilir. Çok noktalı kurulumlarda OCPP uyumlu çözüm planlanır.',
      },
      {
        title: 'Teklif',
        text: 'İşin kapsamı teklifle netleştirilir. Fiyat; şarj tipine, kablo mesafesine ve mevcut altyapıya göre belirlendiği için keşifte netleşir.',
      },
      {
        title: 'Kurulum ve devreye alma',
        text: 'Hat, koruma elemanları ve şarj ünitesi kurulur; sistem devreye alınır. Takvim, işin kapsamı belli olduktan sonra keşifte paylaşılır.',
      },
    ],
    faq: [
      {
        q: 'Evime şarj istasyonu kurmak için ne gerekir?',
        a: 'Önce binanın bağlantısının monofaze mi trifaze mi olduğuna ve mevcut gücün şarj yükünü taşıyıp taşımadığına bakılır. Pano ile şarj noktası arasında ayrı bir hat çekilmesi ve uygun koruma elemanları gerekebilir. Bunların hepsi keşifte kontrol edilir; yalnızca şarj ünitesini takmakla yetinilmez.',
      },
      {
        q: 'Monofaze mi trifaze mi tercih etmeliyim?',
        a: 'Monofaze ev tipi şarj noktası 7,4 kW, trifaze ev tipi 11-22 kW aralığındadır. Trifaze bağlantınız yoksa ya da aracınızın AC şarj kapasitesi düşükse trifaze bir istasyonun avantajı sınırlı kalır. Aracınızın kapasitesini ve bina bağlantınızı birlikte değerlendirip size uygun olanı öneririz.',
      },
      {
        q: 'AC ve DC hızlı şarj arasındaki fark nedir?',
        a: 'AC şarjda araç, kendi dahili şarj cihazı üzerinden dolar; ev ve işletme otoparkları için yaygın çözümdür. DC hızlı şarjda dönüşüm istasyonda yapılır ve çok daha yüksek güç gerekir, bu da bağlantı gücü ve trafo tarafının ayrıca incelenmesi demektir. Çoğu konut ve küçük işletme için AC şarj yeterlidir; DC ihtiyacı varsa keşifte konuşulur.',
      },
      {
        q: 'Güneş enerjisiyle araç şarj edilebilir mi?',
        a: 'Evet, çatıdaki GES üretimi şarj için kullanılabilir. Üretim gündüz olduğu için aracın gündüz park halinde olması durumunda güneş elektriği doğrudan şarja gider. Aracınızı geceleri şarj ediyorsanız gereken elektrik şebekeden ya da bataryadan gelir. Şarjın ne kadarının güneşten karşılanacağı kullanım saatlerinize ve sistem büyüklüğüne bağlıdır.',
      },
      {
        q: 'Akıllı yük yönetimi ve OCPP ne işe yarar?',
        a: 'Yük yönetimi, binanın diğer cihazları çalışırken şarj gücünü bağlantı gücünün aşılmayacağı şekilde ayarlar ve birden fazla nokta olduğunda gücü araçlar arasında paylaştırır. OCPP ise şarj noktalarının merkezi bir yazılımla izlenmesine ve yönetilmesine imkân veren protokoldür. İkisi de özellikle işletme ve çok noktalı kurulumlarda anlamlıdır.',
      },
      {
        q: 'Kurulum ne kadar sürer, kaça mal olur?',
        a: 'Süre ve fiyat; şarj tipine, pano ile şarj noktası arasındaki mesafeye ve mevcut altyapının durumuna bağlıdır. Hazır bir fiyat vermiyoruz; keşifte altyapı incelenir ve süre ile fiyat sistem kapsamı netleştikten sonra paylaşılır.',
      },
    ],
    related: ['cati-arazi', 'isi-pompasi', 'elektrik-altyapi-bakimi'],
  },
  {
    slug: 'isi-pompasi',
    icon: ThermometerSun,
    title: 'Isı Pompası Sistemleri',
    seoTitle: 'Isı Pompası Kurulumu | Soma Manisa',
    seoDescription:
      "Soma ve Manisa'da hava kaynaklı ısı pompası kurulumu. Isı kaybı hesabı, doğru kapasite seçimi ve GES entegrasyonu için ücretsiz keşif.",
    photo: '/isi-pompasi.webp',
    photoAlt: 'Isı pompası - çatısında güneş panelleri bulunan evin yanında hava kaynaklı ısı pompası dış ünitesi',
    subtitle: 'Hava kaynaklı ısı pompasıyla evinizi ısıtın, soğutun ve sıcak su üretin; çalışma elektriğini çatınızdaki GES ile desteklemek de mümkün.',
    description:
      'Isı pompası, havadaki ısı enerjisini kullanarak kışın evinizi ısıtan, yazın serinleten ve sıcak kullanım suyu üreten verimli bir sistemdir. RenEl olarak hava kaynaklı ısı pompalarını, binanızın ısı kaybı hesabına göre doğru kapasitede seçiyor; kurulum ve devreye almayı uçtan uca üstleniyoruz.',
    description2:
      "Isı pompası çalışırken elektrik tükettiği için GES ile birlikte düşünülmesi anlamlıdır: ısıtma ve soğutma için gereken elektriğin bir bölümünü çatınızdaki güneş enerjisi sisteminden karşılayabilirsiniz. Güneş üretimi ile ısıtma ihtiyacı aynı saatlerde ve aynı mevsimde yoğunlaşmadığı için bu oran binaya ve sisteme göre değişir; mevcut GES'inize ısı pompası eklemeyi ya da ikisini birlikte tasarlamayı keşifte konuşuruz.",
    features: [
      'Hava kaynaklı (havadan suya / havadan havaya) ısı pompası',
      'Isıtma, soğutma ve sıcak kullanım suyu',
      'GES ile entegre, düşük işletme maliyeti',
      'Yerden ısıtma, fan-coil ve radyatör uyumu',
      'Isı kaybı hesabı ve doğru kapasite seçimi',
      'Kurulum, devreye alma ve periyodik bakım',
    ],
    waMessage: 'Merhaba, ısı pompası sistemi hakkında bilgi almak istiyorum. Evim/işyerim için ısıtma-soğutma çözümü ve GES entegrasyonu konusunda teklif alabilir miyim?',
    whoNeeds: [
      'Kömür, odun veya elektrikli ısıtıcı kullanan ve ısıtma sistemini yenilemek isteyen konut sahipleri',
      'Doğalgaz kombisine alternatif araştıran müstakil ev ve villa sahipleri',
      'Isıtma ve soğutmayı tek sistemden yönetmek isteyen konut ve küçük işyeri sahipleri',
      'Çatısında GES bulunan ve ısıtma-soğutma elektriğini kendi üretimiyle desteklemek isteyenler',
      'Yeni yapı yaptıran ve ısıtma sistemini proje aşamasında seçmek isteyenler',
      'Kapasite seçimini ısı kaybı hesabına dayandırmak isteyen ofis ve küçük ticari mekanlar',
    ],
    scope: [
      {
        title: 'Isı kaybı hesabı ve kapasite seçimi',
        text: 'Binanın ısı kaybı; yalıtım durumu, pencere ve duvar yapısı, ısıtılacak alan ve kat yüksekliği gibi verilerle hesaplanır. Cihaz kapasitesi bu hesaba göre seçilir; olması gerekenden büyük ya da küçük seçilen bir cihaz hem konforu hem verimi olumsuz etkiler.',
      },
      {
        title: 'Havadan suya ve havadan havaya sistemler',
        text: 'Havadan suya sistem ısıyı su devresine aktarır; yerden ısıtma, fan-coil veya radyatörle ısıtma ve sıcak kullanım suyu üretimi için uygundur. Havadan havaya sistem ise iç ünitelerle ısıtma ve soğutmayı doğrudan hava üzerinden yapar. Hangisinin uygun olduğu binanın mevcut tesisatına ve beklentinize bağlıdır.',
      },
      {
        title: 'Isıtma dağıtımı ile uyum',
        text: 'Isı pompaları düşük su sıcaklıklarında daha verimli çalışır; bu yüzden yerden ısıtma ve fan-coil ile iyi uyum sağlar. Radyatörlü mevcut tesisatlarda radyatör yüzeyinin yeterli olup olmadığı ısı kaybı hesabıyla kontrol edilir.',
      },
      {
        title: 'Sıcak kullanım suyu',
        text: 'Havadan suya sistemlerde sıcak kullanım suyu için depo (boyler) tasarıma eklenir. Depo hacmi, evde yaşayan kişi sayısına ve su kullanım alışkanlığına göre belirlenir.',
      },
      {
        title: 'GES entegrasyonu',
        text: "Isı pompasının çalışma elektriği çatıdaki GES ile birlikte planlanır. Mevcut GES'iniz varsa üretim ve tüketim saatleri incelenerek ısı pompasının eklenip eklenemeyeceği değerlendirilir; ikisini birlikte kuracaksanız panel sayısı ısı pompasının elektrik tüketimi de hesaba katılarak belirlenir.",
      },
      {
        title: 'Dış ünite yerleşimi, kurulum ve bakım',
        text: 'Dış ünitenin konumu hava akışı, gürültü ve boru ile kablo mesafesi gözetilerek seçilir. Kurulumun ardından sistem devreye alınır; periyodik bakım ihtiyacı cihaz tipine göre keşifte konuşulur.',
      },
    ],
    process: [
      {
        title: 'Bina ve mevcut ısıtma bilgisi',
        text: 'Bina tipi, ısıtılacak ve soğutulacak yaklaşık alan (m²) ile mevcut ısıtma yönteminiz (doğalgaz, kömür veya odun, klima, elektrikli ısıtıcı vb.) konuşulur. Alanı tam bilmiyorsanız yaklaşık değer yeterlidir.',
      },
      {
        title: 'Sahada inceleme',
        text: 'Binanın yalıtım durumu, mevcut ısıtma tesisatı (yerden ısıtma, radyatör, fan-coil) ve dış ünite için uygun yer incelenir. Çatıda GES varsa ya da planlanıyorsa o da değerlendirilir.',
      },
      {
        title: 'Isı kaybı hesabı ve sistem seçimi',
        text: 'Hesaba göre sistem tipi ve cihaz kapasitesi belirlenir. GES entegrasyonu isteniyorsa ısı pompasının elektrik tüketimi panel planına eklenir.',
      },
      {
        title: 'Teklif',
        text: 'Ekipman ve işin kapsamı teklifle netleştirilir. Isı pompası için hazır bir fiyat yoktur; keşif sonrası projeye göre belirlenir.',
      },
      {
        title: 'Kurulum ve devreye alma',
        text: 'Cihaz, tesisat bağlantıları ve elektrik hattı kurulur; sistem sahada devreye alınır. Süre sistem kapsamına bağlıdır, keşifte netleşir.',
      },
    ],
    faq: [
      {
        q: 'Isı pompası nasıl çalışır, klimadan farkı nedir?',
        a: 'Isı pompası ısıyı üretmek yerine dış havadan alıp binaya taşır; bu yüzden harcadığı elektriğe kıyasla daha fazla ısı sağlayabilir. Havadan havaya ısı pompası, çalışma prensibi bakımından ısıtma yapabilen bir klimaya benzer. Havadan suya sistemde ise ısı suya aktarılır ve yerden ısıtma, fan-coil, radyatör ile sıcak kullanım suyunda kullanılabilir.',
      },
      {
        q: 'Soğuk havalarda ısı pompası yeterli olur mu?',
        a: 'Dış hava soğudukça ısı pompasının verimi düşer. Bu yüzden kapasite seçiminde yalnızca binanın ısı kaybı değil, bölgenin kış koşulları da dikkate alınır. Cihazın hangi dış sıcaklıklara kadar çalıştığı modelin teknik verisine bağlıdır; sizin binanız için uygun seçim keşifte yapılır.',
      },
      {
        q: 'Mevcut radyatörlerimle çalışır mı?',
        a: 'Isı pompası düşük su sıcaklığıyla daha verimli çalıştığı için radyatörlerin yüzey alanı belirleyici olur. Mevcut radyatörlerin binanın ısı kaybını bu sıcaklıkta karşılayıp karşılamadığı keşifte hesaplanır. Yetmiyorsa radyatör yüzeyini artırmak ya da fan-coil veya yerden ısıtma gibi seçenekler değerlendirilir.',
      },
      {
        q: 'Isıtma elektriğinin tamamını GES karşılar mı?',
        a: 'Bunu önceden vaat etmiyoruz. Isıtma ihtiyacı en çok kışın ve akşam-gece saatlerinde artarken güneş üretimi bu dönemlerde düşüktür; yazın soğutmada ise üretim ve tüketim daha çok örtüşür. GES, ısı pompasının elektriğinin bir bölümünü karşılar; oran binaya, panel sayısına ve şebeke bağlantı düzenine göre değişir ve keşifte birlikte değerlendirilir.',
      },
      {
        q: 'Isı pompası güneş enerjili su ısıtıcı (kollektör, termosifon) ile aynı şey mi?',
        a: 'Hayır. Isı pompası havadaki ısıyı elektrik yardımıyla bina için kullanılır hale getirir. Güneş kollektörü veya termosifon ise suyu doğrudan güneşin ısısıyla ısıtır. Bu sayfadaki hizmet, hava kaynaklı ısı pompası kurulumu ve istenirse bunu besleyen GES entegrasyonudur.',
      },
      {
        q: 'Kurulum ne kadar sürer ve fiyat nasıl belirlenir?',
        a: 'Süre sistem kapsamına bağlıdır ve keşifte netleşir. Fiyat için hazır bir aralık yoktur; cihaz kapasitesi, tesisat durumu ve GES entegrasyonunun olup olmaması gibi etkenlere göre keşif sonrası projeye özel belirlenir.',
      },
    ],
    related: ['cati-arazi', 'ev-sarj'],
    links: [
      {
        to: '/isi-pompasi-hesaplayici',
        label: 'Isı pompası kapasite hesaplayıcı',
        text: 'İl, bina durumu, yalıtım ve alanınıza göre ön kapasite (kW) hesabı.',
      },
    ],
  },
  {
    slug: 'ges-bakim-onarim',
    icon: Wrench,
    title: 'GES Bakım & Onarım',
    seoTitle: 'GES Bakım ve Onarım | Soma Manisa',
    seoDescription:
      "Soma ve Manisa'da GES bakım ve onarım: saha takibi, performans analizi, arıza tespiti, panel ve saha temizliği, periyodik bakım sözleşmesi.",
    photoAlt: 'Güneş paneli bakım onarım - teknisyen panel temizliği ve saha takibi yapıyor',
    photo: '/ges-bakim-onarim.webp',
    subtitle: 'GES sisteminizin maksimum verimde çalışması için periyodik bakım, arıza tespiti ve temizlik hizmetleri.',
    description:
      'Güneş enerji sistemi kurulduktan sonra da düzenli takip ve bakım gerektirir: kirlenme, gölgelenme, gevşeyen bağlantılar ya da invertör ve sürücü arızaları üretimi sessizce düşürebilir. RenEl olarak kurulu sistemlerin saha takibini yapıyor, arıza tespiti ve onarımını üstleniyor, panel ve saha temizliğini gerçekleştiriyoruz.',
    description2:
      'Periyodik bakım sözleşmemiz kapsamında sisteminiz düzenli aralıklarla kontrol edilir, üretim verisi izlenir, verim düşüklükleri tespit edilip giderilir. Erken müdahale ile küçük sorunların büyük arızaya dönüşmesi önlenir. Ekibimizde GES projeleri ve fotovoltaik modül üretim denetimi alanında saha kontrol mühendisliği tecrübesi bulunuyor. Halen toplam 10 MW gücündeki üç GES\'in izleme, arıza tespiti ve onarım hizmetlerini yürütüyoruz. Soma/Manisa merkezli ekibimizle kurulum sonrası bakım, arıza ve izleme desteğini yakından veriyoruz.',
    features: [
      'Saha takibi ve performans analizi',
      'Arıza tespiti ve onarımı',
      'Panel temizliği',
      'Saha temizliği',
      'Periyodik bakım sözleşmesi',
      'Uzaktan izleme desteği',
    ],
    waMessage: 'Merhaba, GES bakım ve onarım hizmeti hakkında bilgi almak istiyorum. Sistemim için periyodik bakım teklifi alabilir miyim?',
    whoNeeds: [
      'Çatı tipi veya arazi tipi GES işletmecileri',
      'Üretim verisi beklentinin altında kalan sistem sahipleri',
      'Sulama sezonunda pompa ve sürücünün sorunsuz çalışmasını isteyen tarımsal GES sahipleri',
      'Bataryalı (off-grid veya hibrit) sistem kullanıcıları',
      'Birden fazla santrali olan yatırımcı ve işletmeler',
      'Sahaya sürekli gitmeden üretimi uzaktan izlemek isteyen sistem sahipleri',
    ],
    scope: [
      {
        title: 'Saha takibi ve performans analizi',
        text: 'Sistemin üretimi izlenir, beklenen ve gerçekleşen üretim karşılaştırılır; performansı düşen bölümler belirlenir ve sorunun panelde, bağlantıda ya da invertörde olup olmadığı ayrıştırılır.',
      },
      {
        title: 'Arıza tespiti ve onarım',
        text: 'Panel, kablolama, bağlantı, invertör ve pompa sürücüsü gibi bileşenlerdeki arızalar tespit edilir ve giderilir.',
      },
      {
        title: 'Panel temizliği',
        text: 'Panel yüzeyindeki toz ve kir temizlenir. Kirlenme, panellerin üretimini düşüren etkenlerden biridir.',
      },
      {
        title: 'Saha temizliği',
        text: 'Panellerin çevresindeki bitki örtüsü ve atıklar temizlenir; gölgelenmenin ve bakım erişimini zorlaştıran engellerin önüne geçilir.',
      },
      {
        title: 'Periyodik bakım sözleşmesi',
        text: 'Sisteminiz düzenli aralıklarla kontrol edilir. Bakım aralığı ve kapsamı, sistemin büyüklüğüne ve konumuna göre ön görüşmede belirlenir.',
      },
      {
        title: 'Uzaktan izleme desteği',
        text: 'Üretim verisi uzaktan takip edilir; bir sorun, sahaya gitmeden önce veriden fark edilebilir.',
      },
    ],
    process: [
      {
        title: 'Talep ve sistem bilgisi',
        text: 'Panel sayısı ya da tahmini kapasite (kW), konum (ilçe veya köy) ile karşılaştığınız sorun ya da talebiniz konuşulur.',
      },
      {
        title: 'Saha incelemesi ve durum tespiti',
        text: 'Sistem sahada ve izleme verisi üzerinden incelenir; arıza, kirlenme ve performans düşüklükleri belirlenir.',
      },
      {
        title: 'Kapsam ve bakım planı',
        text: 'Tek seferlik onarım veya temizlik ile periyodik bakım sözleşmesi arasından ihtiyacınıza uygun olan belirlenir.',
      },
      {
        title: 'Temizlik, bakım ve onarım',
        text: 'Panel ve saha temizliği, bağlantı kontrolleri ve arıza giderme işlemleri yapılır.',
      },
      {
        title: 'Takip',
        text: 'Bakım sonrasında üretim izlenmeye devam eder; yapılan işler ve bulgular size bildirilir.',
      },
    ],
    faq: [
      {
        q: 'GES bakımı neden gerekli?',
        a: "Güneş enerji sistemleri kurulduktan sonra da izlenmesi gereken sistemlerdir. Toz ve kirlenme, gölgelenme, gevşeyen bağlantılar ya da invertör ve sürücü arızaları üretimi düşürebilir. Düzenli takip ve bakımla küçük sorunlar büyük arızaya dönüşmeden yakalanır. Sulama amaçlı GES'lerde panel ve invertörün yanı sıra pompa ve pompa sürücüsü de kontrol kapsamındadır.",
      },
      {
        q: 'Sistemimin veriminin düştüğünü nasıl anlarım?',
        a: 'Şu belirtilere dikkat edin: üretimin benzer koşullardaki önceki dönemlere göre belirgin biçimde azalması, izleme sisteminde ya da invertör ekranında uyarı veya hata göstergesi, sistemin bir bölümünün hiç üretmemesi, panel yüzeyinde kir, toz veya yeni oluşmuş bir gölge ve sulama sistemlerinde pompanın beklenenden zayıf çalışması. Böyle bir belirti görürseniz üretim verinizle birlikte bize ulaşın; saha ve veri üzerinden inceleriz. İzleme sisteminiz yoksa ya da çalışmıyorsa durum sahada incelenir.',
      },
      {
        q: 'Periyodik bakım sözleşmesi neleri kapsar?',
        a: 'Saha takibi ve performans analizi, panel ve saha temizliği, arıza tespiti ve onarım ile uzaktan izleme desteğini kapsar. Bakım aralığı ve kapsam, sistemin büyüklüğüne ve konumuna göre ön görüşmede belirlenir. Sözleşmesiz, tek seferlik arıza onarımı ya da temizlik talep etmek de mümkündür; kapsam ihtiyacınıza göre belirlenir.',
      },
      {
        q: 'Panel temizliği ne sıklıkla gerekir?',
        a: 'Herkes için geçerli tek bir aralık veremiyoruz. Gereken sıklık sistemin konumuna, çevredeki toz ve kirlenme durumuna ve üretim verisindeki değişime bağlıdır; temizlik takvimi bakım planında buna göre belirlenir. Panel temizliği ile saha temizliği ayrı iş kalemleridir: ilki panel yüzeyini, ikincisi panellerin çevresini kapsar.',
      },
      {
        q: 'GES bakımı ile trafo işletme sorumluluğu aynı şey mi?',
        a: 'Hayır. GES bakımı panel, invertör, kablolama ve saha tarafını kapsar. Kendi trafosu veya OG hücresi olan santrallerde işletme güvenliği, manevra düzeni ve kayıtlar EMO belgeli bir elektrik mühendisinin yürüttüğü trafo işletme sorumluluğu kapsamındadır. Trafo ve AG/OG pano bakımı ise elektrik altyapı bakımı hizmetimizin konusudur.',
      },
      {
        q: 'Bakım talebi için hangi bilgileri paylaşmalıyım?',
        a: 'Panel sayısı ya da tahmini kapasite (kW), sistemin konumu (ilçe veya köy) ve yaşadığınız sorun yeterlidir: düşen üretim, hata uyarısı, kirlenme gibi. Varsa izleme sistemi bilgisini de paylaşın. Eksik kalan bilgiyi ön görüşmede birlikte tamamlarız.',
      },
    ],
    related: ['trafo-isletme-sorumlulugu', 'elektrik-altyapi-bakimi'],
    links: [
      {
        to: '/projelerimiz/5-kw-ciftlik-ges-sistemi',
        label: "Mevcut GES'te arıza giderme örneği: 5 kW çiftlik sistemi",
        text: "Dalgıç pompayı çalıştıramayan bir GES'in sürücü (VFD) eklentisiyle sorununun giderildiği proje.",
      },
    ],
  },
  {
    slug: 'elektrik-altyapi-bakimi',
    icon: Zap,
    title: 'Elektrik Altyapı Bakımı',
    seoTitle: 'Trafo ve Pano Bakımı | Soma Manisa',
    seoDescription:
      "Soma ve Manisa'da trafo, AG/OG pano ve dağıtım şebekesi bakım onarımı: bakım planı, test ve ölçüm, arıza tespiti ve onarım.",
    photoAlt: 'Elektrik altyapı bakımı - trafo ve AG/OG pano bakım onarım',
    photo: '/elektrik-altyapi-bakimi.webp',
    subtitle: 'Trafo, pano ve dağıtım şebekesi bakım onarımıyla elektrik altyapınızın güvenli ve kesintisiz çalışmasını sağlıyoruz.',
    description:
      'Elektrik altyapısının güvenli ve verimli çalışması için trafo, AG/OG panoları ve dağıtım şebekesinin düzenli bakımı kritik önem taşır. RenEl olarak tüm bu bileşenlerin bakımını ve onarımını uzman ekibimizle yürütüyoruz.',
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
    whoNeeds: [
      'Kendi trafosu veya OG hücresi bulunan sanayi, maden ve imalat tesisleri',
      'Trafo ve AG/OG panosu bulunan GES santral işletmecileri',
      'Sulama, soğuk hava deposu ve çiftlik gibi trafolu tarımsal işletmeler',
      'Panolarında sık sık şalter atması, ısınma ya da arıza yaşayan işletmeler',
      'Bakım kaydı olmayan ya da bakımı uzun süredir yapılmamış tesislerin sahipleri',
      'Planlı bakımla beklenmedik kesinti ve üretim kaybını azaltmak isteyen işletmeler',
    ],
    scope: [
      {
        title: 'Trafo bakım ve onarımı',
        text: 'Trafonun genel durumu, bağlantı noktaları, koruma ve gösterge elemanları kontrol edilir; tespit edilen arızalar giderilir. Kapsam trafonun tipine, gücüne ve mevcut durumuna göre keşifte belirlenir.',
      },
      {
        title: 'OG pano ve hücre bakımı',
        text: 'Orta gerilim hücrelerinin ve koruma düzeninin kontrolü, bakımı ve gerektiğinde onarımı yapılır. OG tesiste çalışma için enerji kesintisi gerekir; bakım tarihi işletmenizin üretim programına göre planlanır.',
      },
      {
        title: 'AG pano bakım onarımı',
        text: 'Alçak gerilim panolarında bağlantı sıkılığı, ısınma izleri, koruma elemanları ve pano içi düzen kontrol edilir; arızalı ya da yıpranmış elemanlar onarılır veya değiştirilir.',
      },
      {
        title: 'Dağıtım şebekesi kontrolü',
        text: 'Tesis içi dağıtım hatları, kablo güzergâhları ve bağlantı noktaları gözle ve ölçümle kontrol edilir; bakım gerektiren bölümler listelenir.',
      },
      {
        title: 'Periyodik test ve ölçümler',
        text: 'Bakım sırasında ve periyodik olarak yapılan ölçümlerle tesisin elektriksel durumu kayıt altına alınır. Hangi testlerin yapılacağı tesisin yapısına göre belirlenir.',
      },
      {
        title: 'Arıza tespiti ve onarım',
        text: 'Beklenmedik bir arıza ya da kesinti olduğunda sorunun trafoda, panoda ya da dağıtım hattında olup olmadığı ayrıştırılır; onarım ve devreye alma yapılır.',
      },
    ],
    process: [
      {
        title: 'Tesis ve talep bilgisi',
        text: 'Tesis türü, ilçe, trafo sayısı ve gücü, daha önce yapılmış bakım ve karşılaştığınız sorun konuşulur. Trafo gücünü bilmiyorsanız tesis türü ve ilçe yeterlidir.',
      },
      {
        title: 'Sahada durum tespiti',
        text: 'Trafo, panolar ve dağıtım hattı yerinde incelenir; bakım ya da onarım gerektiren noktalar belirlenir.',
      },
      {
        title: 'Bakım planı ve kesinti koordinasyonu',
        text: 'Yapılacak işler ve gerekli enerji kesintisi işletmenizin programına göre planlanır. Bu tür durumlarda enerji sağlayan kuruluşla koordinasyon gerekebilir.',
      },
      {
        title: 'Bakım ve onarım',
        text: 'Çalışma, tesis enerjisiz ve güvenlik önlemleri alınmış durumdayken yapılır; ölçümler alınır, arızalar giderilir, sistem tekrar devreye alınır.',
      },
      {
        title: 'Bulguların bildirilmesi ve takip',
        text: 'Yapılan işler ve bulgular size bildirilir; bir sonraki bakım zamanı tesisin durumuna göre birlikte belirlenir.',
      },
    ],
    faq: [
      {
        q: 'Trafo ve pano bakımı neden gerekli?',
        a: 'Trafo, OG hücreleri ve panolar yıllarca kesintisiz çalışsa da bağlantılar gevşeyebilir, toz ve nem birikebilir, koruma elemanları yıpranabilir. Bunlar çoğu zaman belirti vermeden ilerler ve bir gün plansız bir kesintiye dönüşür. Planlı bakım, sorunu üretim durmadan önce yakalamayı amaçlar.',
      },
      {
        q: 'Bakım sırasında elektrik kesilir mi?',
        a: 'Orta gerilim tarafında çalışmak için genellikle tesisin enerjisiz hale getirilmesi gerekir. Bu nedenle bakım tarihi ve süresi, üretim ya da işletme programınızı en az aksatacak şekilde planlanır. Kesintinin ne kadar süreceği işin kapsamına bağlıdır ve keşifte netleşir.',
      },
      {
        q: 'Elektrik altyapı bakımı ile trafo işletme sorumluluğu aynı şey mi?',
        a: 'Hayır. Elektrik altyapı bakımı fiziksel kontrol, bakım, onarım ve arıza müdahalesidir. Trafo işletme sorumluluğu ise EMO belgeli bir elektrik mühendisinin yürüttüğü mühendislik gözetimi, manevra düzeni ve kayıt işidir. Bakım yapılırken teçhizatın güvenli teslimi de işletme sorumlusunun koordinasyonuyla yürür. İki hizmet birbirini tamamlar ama ayrı ayrı alınır.',
      },
      {
        q: 'Hangi belirtilerde bakım yaptırmalıyım?',
        a: 'Şalter ya da sigortaların sık atması, pano veya kablolarda ısınma ve renk değişimi, anormal ses ya da koku, trafoda sızıntı veya normalden farklı gürültü gibi belirtiler bakım gerektirebilir. Ancak belirti vermeyen sorunlar da olur; bu yüzden uzun süredir bakım görmemiş tesislerde belirti beklemeden kontrol yaptırmak daha sağlıklıdır.',
      },
      {
        q: 'GES santralimizin trafo ve panoları da bu kapsamda mı?',
        a: 'Evet. GES bakımı panel, invertör, kablolama ve saha tarafını kapsar; santralin trafo ile AG/OG pano tarafı ise elektrik altyapı bakımı hizmetimizin konusudur. Santraliniz için iki bakımı birlikte planlayabiliriz.',
      },
      {
        q: 'Bu bakım, elektrik tesisatı periyodik kontrolünün yerine geçer mi?',
        a: 'Hayır. İş sağlığı ve güvenliği mevzuatı kapsamındaki periyodik kontroller ayrı bir yükümlülüktür ve yetkili kişilerce yapılması gerekir. Bakım hizmeti bunun yerine geçmez; ancak bakımda tespit edilen bulgular kontrol sürecinize girdi olabilir. Tesisiniz için hangi kontrollerin gerektiğini ilgili yetkili kuruluşlardan teyit etmenizi öneririz.',
      },
    ],
    related: ['trafo-isletme-sorumlulugu', 'ges-bakim-onarim', 'enerji-danismanlik'],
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
    seoTitle: 'GES Danışmanlığı | Soma Manisa',
    seoDescription:
      "Soma ve Manisa'da GES proje danışmanlığı: fizibilite, yıllık üretim tahmini, mühendislik tasarımı, lisanssız üretim ve şebeke bağlantı süreci.",
    photoAlt: 'GES proje danışmanlığı - mühendisler fizibilite ve yatırım analizi yapıyor',
    photo: '/proje-danismanlik.webp',
    subtitle: 'GES yatırımınızı doğru planlamak için fizibilite, mühendislik tasarımı ve mevzuat danışmanlığı.',
    description:
      'Güneş enerjisi yatırımına karar vermeden önce sahaya, tüketime ve mevzuata dair doğru verilere ihtiyaç duyulur. RenEl olarak yatırımcılara fizibilite analizi, yıllık üretim tahmini ve yatırım geri dönüş hesabı hazırlıyoruz; hesapların hangi varsayımlara dayandığını da açıkça belirtiyoruz.',
    description2:
      'Danışmanlık yalnızca hesaptan ibaret değildir: proje tasarımı ve mühendislik, lisanssız üretim mevzuatı, şebeke bağlantı süreci ve destek programlarına dair genel çerçeve de kapsamdadır. Ekibimiz elektrik piyasası mevzuatı, resmi kurum süreçleri ve bağlantı anlaşmaları alanlarında deneyime sahiptir; bu birikimi yatırım kararınızın teknik ve idari tarafına taşıyoruz.',
    features: [
      'Fizibilite analizi ve üretim tahmini',
      'Yatırım geri dönüş hesabı',
      'Proje tasarımı ve mühendislik',
      'Teşvik mekanizmaları danışmanlığı',
      'Lisanssız üretim mevzuatı',
      'Şebeke bağlantı süreci yönetimi',
    ],
    waMessage: 'Merhaba, GES proje danışmanlığı hakkında bilgi almak istiyorum. Fizibilite ve yatırım analizi için görüşme talep ediyorum.',
    whoNeeds: [
      'Arazi ya da çatı tipi GES yatırımına karar vermeden önce teknik ve mali tablo görmek isteyen yatırımcılar',
      'Birden fazla çatı veya arsa arasında hangisinin uygun olduğunu karşılaştırmak isteyen mülk sahipleri',
      'Mevcut tesislerine GES eklemeyi planlayan sanayi, tarım ve ticari işletmeler',
      'Şebeke bağlantısı, lisanssız üretim ve resmi süreçlerin nasıl işlediğini öğrenmek isteyenler',
      'Tarımsal sulama GES için destek programlarını genel çerçevede anlamak isteyen çiftçiler',
      'Kendi adlarına yürütülen bir GES projesinde teknik denetim ve kalite kontrol arayan işverenler',
    ],
    scope: [
      {
        title: 'Fizibilite ve yıllık üretim tahmini',
        text: 'Arazi ya da çatının yönü, eğimi, gölgelenmesi ve şebeke bağlantı noktası incelenir; yıllık üretim bu verilere göre tahmin edilir. Tahmin, sahaya özgü koşullara bağlı olduğundan kesin bir garanti değil, mühendislik hesabıdır.',
      },
      {
        title: 'Yatırım geri dönüş hesabı',
        text: 'Hesap; tüketim, tahmini üretim ve elektrik tarifelerine dayanır. Tarifeler periyodik olarak değiştiği için hesabın hangi varsayımlarla yapıldığı açıkça belirtilir ve varsayımlar değiştiğinde sonucun nasıl etkileneceği birlikte değerlendirilir.',
      },
      {
        title: 'Proje tasarımı ve mühendislik',
        text: 'Sistem gücü, panel yerleşimi, invertör ve bağlantı çözümü belirlenir; TC lisanslı elektrik mühendislik projesi hazırlanır. Tasarım, yatırımın amacına göre (öz tüketim, depolama, sulama vb.) şekillenir.',
      },
      {
        title: 'Lisanssız üretim ve şebeke bağlantı süreci',
        text: 'Lisanssız üretim mevzuatının ve şebeke bağlantı sürecinin hangi aşamada ne gerektirdiği anlatılır ve süreç yönetilir. Kurallar zaman içinde değiştiği için güncel durum keşifte netleştirilir; bağlantı onayı dağıtım şirketinin sürecine tabidir.',
      },
      {
        title: 'Destek programlarına genel çerçeve',
        text: 'Destek ve hibe programlarının uygunluğu başvuru sahibine ve programın güncel şartlarına bağlıdır. Hangi programın size uyabileceğini genel çerçevede konuşuruz; kesin şartları ilgili kurumun güncel duyurusundan teyit etmenizi öneririz.',
      },
      {
        title: 'İşveren mühendisliği ve kalite kontrol',
        text: 'Enerji projelerinde işveren adına teknik denetim ve kalite kontrol çalışması yapıyoruz. Kapsam, projenin büyüklüğüne ve talebe göre belirlenir.',
      },
    ],
    process: [
      {
        title: 'Hedef ve temel bilgiler',
        text: 'İlgilendiğiniz GES türü, arazi veya çatı büyüklüğü ya da hedef kapasite ve yatırımdan beklentiniz konuşulur. Bilgi eksikse yaklaşık değerlerle başlanır.',
      },
      {
        title: 'Veri toplama',
        text: 'Elektrik faturaları ve tüketim bilgisi, arazi ya da çatı bilgisi ve varsa şebeke bağlantı durumu toplanır.',
      },
      {
        title: 'Saha incelemesi',
        text: 'Sahada alan, gölgelenme ve bağlantı noktası incelenir; hesabın dayanacağı veriler netleştirilir.',
      },
      {
        title: 'Fizibilite ve hesapların sunulması',
        text: 'Üretim tahmini ve geri dönüş hesabı, varsayımlarıyla birlikte size sunulur. Seçenekler (kapasite, çatı veya arazi, depolama) birlikte karşılaştırılır.',
      },
      {
        title: 'Tasarım, başvuru ve uygulama takibi',
        text: 'Karar sonrası mühendislik projesi hazırlanır, şebeke bağlantı süreci yürütülür. Kurulumu bizimle yapmanız halinde süreç kurulum hizmetiyle devam eder.',
      },
    ],
    faq: [
      {
        q: 'GES yatırımına karar vermeden önce neler incelenmeli?',
        a: 'Elektrik tüketiminiz ve faturanız, kullanılabilir çatı veya arazi alanı, gölgelenme, şebeke bağlantı noktası ve yatırımın amacı (kendi tüketiminiz, sulama, depolama vb.) birlikte incelenmelidir. Sadece panel sayısına bakmak eksik bir resim verir. Danışmanlıkta bu verilerin tamamı toplanır ve karar için karşılaştırılabilir hale getirilir.',
      },
      {
        q: 'Fizibilite çalışması ne içerir?',
        a: 'Sahanın yönü, eğimi ve gölgelenmesine göre yıllık üretim tahmini, tüketimle ilişkisi, sistemin büyüklük seçenekleri ve geri dönüş hesabı yer alır. Kapsam yatırımın büyüklüğüne göre genişler. Hesabın varsayımları açıkça yazılır; çünkü tarifeler ve tüketim değiştiğinde sonuç da değişir.',
      },
      {
        q: 'Geri dönüş süresini önceden söyleyebilir misiniz?',
        a: 'Sayı vermiyoruz; çünkü geri dönüş süresi tarifeye, tüketim profiline, sistem büyüklüğüne ve ödeme koşullarına göre değişir. Danışmanlıkta sizin verilerinizle hesap yapılır ve hangi varsayımın sonucu ne kadar etkilediği gösterilir. Bu, genel bir rakamdan daha güvenilir bir karar zemini sağlar.',
      },
      {
        q: 'Lisanssız üretim ve şebeke bağlantı sürecinde ne yapıyorsunuz?',
        a: 'Sürecin hangi aşamada ne gerektirdiğini, hangi belgelerin hazırlanacağını ve dağıtım şirketiyle hangi adımların atılacağını netleştiriyor, süreci yönetiyoruz. Mevzuat zaman içinde değişebildiği için güncel kuralları keşif aşamasında birlikte değerlendiriyoruz. Bağlantı onayı dağıtım şirketinin sürecine bağlı olduğundan takvimi kurulum süresinden ayrı planlamak gerekir.',
      },
      {
        q: 'Hibe veya destek programlarından yararlanabilir miyim?',
        a: 'Uygunluk; başvuru sahibine, yatırımın türüne ve programın güncel şartlarına bağlıdır. Program adı, oran ya da tarih bilgisi veremiyoruz; güncel şartları ilgili kurumun duyurusundan teyit etmenizi öneririz. Yatırımınızın bu çerçevede nasıl değerlendirilebileceğini ekibimizle görüşebilirsiniz.',
      },
      {
        q: 'İşveren mühendisliği ve teknik denetim hizmeti veriyor musunuz?',
        a: "Evet. Enerji projelerinde işveren adına teknik denetim ve kalite kontrol çalışmaları yürütüyoruz. Bu çalışmalardan biri Manisa'da 34,5 kV, 30 km uzunluğundaki bir enerji nakil hattının drone destekli denetimidir; ayrıntısı proje sayfasındadır.",
      },
    ],
    related: ['cati-arazi', 'sulama', 'enerji-danismanlik'],
    links: [
      {
        to: '/projelerimiz/13-5-mw-enerji-nakil-hatti-denetimi',
        label: 'Enerji nakil hattı teknik denetimi (13,5 MW)',
        text: "Manisa'da 126 direk ve 30 km hat uzunluğundaki 34,5 kV hattın drone destekli, adım adım kalite denetimi.",
      },
    ],
  },
  {
    slug: 'enerji-danismanlik',
    icon: FileBarChart,
    title: 'Enerji Danışmanlığı',
    seoTitle: 'Enerji Danışmanlığı | Soma Manisa',
    seoDescription:
      "Soma ve Manisa'da elektrik faturası analizi, reaktif ceza kontrolü, abonelik işlemleri ve perakende satış sözleşmesi takibi için enerji danışmanlığı.",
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
    whoNeeds: [
      'Faturasında reaktif enerji bedeli görünen sanayi ve ticari işletmeler',
      'Motor, pompa, asansör veya trafo gibi endüktif yükleri fazla olan tesisler',
      'Abonelik açılışı, tarife grubu ya da sözleşme gücü konusunda emin olmayan işletmeler',
      'Perakende satış sözleşmesinin süresini, fiyat koşullarını ve yenileme tarihini takip etmek isteyenler',
      'Birden fazla sayaç veya aboneliği olan ve faturaları düzenli kontrol ettirmek isteyen işletmeler',
      'GES yatırımından önce mevcut elektrik tüketim ve fatura yapısını anlamak isteyenler',
    ],
    scope: [
      {
        title: 'Elektrik faturası kontrolü ve analizi',
        text: 'Faturalar kalem kalem incelenir: tüketim, tarife grubu, dağıtım ve enerji bedelleri, ek ücretler. Anormal artışlar ve tutarsız kalemler belirlenir, bulgular rapor halinde sunulur.',
      },
      {
        title: 'Reaktif enerji izleme ve ceza kontrolü',
        text: 'Reaktif enerji tüketimi izlenir ve ceza sınırına yaklaşan ya da sınırı aşan dönemler tespit edilir. Reaktif enerji bedeli ve ceza riski faturaya göre değerlendirilir.',
      },
      {
        title: 'Abonelik işlemleri',
        text: 'Elektrik abonelik işlemleri danışmanlık kapsamındadır. İşlemler resmi kurum ve dağıtım şirketi süreçlerine tabidir.',
      },
      {
        title: 'Perakende satış sözleşmelerinin takibi',
        text: 'Sözleşmenin süresi, yenileme tarihi, fiyat koşulları ve erken sonlandırma koşulları takip edilir.',
      },
      {
        title: 'Risk analizi',
        text: 'Fatura ve sözleşme kaynaklı mali riskler (reaktif ceza, yanlış tarife grubu, sözleşme gücü uyumsuzluğu, süresi geçen sözleşme) listelenir ve öncelik sırasına konur.',
      },
      {
        title: 'Keşif ve saha incelemesi',
        text: 'Gerektiğinde sahada keşif ve inceleme yapılır; tespitler somut verilerle desteklenir.',
      },
    ],
    process: [
      {
        title: 'Tesis ve sorun bilgisi',
        text: 'İşletme ya da tesis türü, yaklaşık aylık elektrik faturası tutarı ve reaktif ceza, abonelik veya sözleşmeyle ilgili özel bir sorun olup olmadığı konuşulur.',
      },
      {
        title: 'Belgelerin toplanması',
        text: 'Son dönem faturaları, varsa perakende satış sözleşmesi ve abonelik bilgileri paylaşılır. Eksik belge ön görüşmede birlikte tamamlanır.',
      },
      {
        title: 'Analiz',
        text: 'Faturalar ve sözleşme koşulları incelenir; reaktif enerji durumu, tarife grubu ve sözleşme gücü değerlendirilir.',
      },
      {
        title: 'Sahada inceleme',
        text: 'Analiz sahada netleşmesi gereken bir noktaya işaret ediyorsa yerinde inceleme yapılır.',
      },
      {
        title: 'Rapor ve takip',
        text: 'Bulgular, riskler ve öneriler fatura analizi ve raporlama kapsamında sizinle paylaşılır.',
      },
    ],
    faq: [
      {
        q: 'Reaktif enerji cezası nedir, neden gelir?',
        a: 'Motor, pompa ve trafo gibi yükler aktif enerjinin yanında reaktif enerji de çeker. Reaktif enerji tüketimi mevzuatta belirlenen sınırları aştığında fatura ilave bir bedel içerir. Sınır değerleri ve hesaplama yöntemi mevzuata göre değiştiğinden güncel şartlar için faturanıza ve ilgili düzenlemeye bakmak gerekir; analizde faturanızdaki durum bu çerçevede değerlendirilir.',
      },
      {
        q: 'Faturamda reaktif bedel çıkıyorsa ne yapmalıyım?',
        a: 'Önce bedelin hangi dönemlerde ve ne büyüklükte geldiği incelenir. Sonra nedenin yük yapısından mı, kompanzasyondan mı kaynaklandığına bakılır. Gerekirse sahada keşif ve inceleme yapılır.',
      },
      {
        q: 'Fatura analizi için hangi belgeler gerekir?',
        a: 'Son dönem elektrik faturaları yeterli bir başlangıçtır. Perakende satış sözleşmeniz varsa onu da paylaşın; abonelik bilgisi ve sayaç numarası da işe yarar. Başka bir belge gerekirse ön görüşmede söyleriz.',
      },
      {
        q: 'Abonelik işlemlerinde nasıl destek veriyorsunuz?',
        a: 'Abonelik işlemleri, danışmanlık kapsamındaki konulardan biridir. İşlemlerin kendisi resmi kurum ve dağıtım şirketi süreçlerine tabi olduğundan gereklilikler duruma göre değişir; talebinizi ön görüşmede netleştiririz.',
      },
      {
        q: 'Enerji danışmanlığı ile trafo işletme sorumluluğu aynı şey mi?',
        a: 'Hayır. Trafo işletme sorumluluğu OG tesisin işletme güvenliğini, manevra düzenini ve kayıtlarını kapsar; enerji tüketiminin izlenmesi ve kompanzasyon denetimi bu sorumluluğun doğal parçası değildir. Reaktif ceza riski, fatura analizi ve sözleşme takibi enerji danışmanlığının konusudur.',
      },
      {
        q: 'Fatura analizi tasarruf sağlar mı, GES ile ilişkisi nedir?',
        a: 'Tasarruf garantisi vermiyoruz; ancak yanlış tarife grubu, gereksiz reaktif bedel ya da uygunsuz sözleşme gücü gibi kalemler analizde görünür hale gelir. Fatura yapınızı gördükten sonra GES değerlendirmesi isterseniz, tüketiminize göre yaklaşık sistem gücü için Tasarruf Hesaplayıcı\'yı kullanabilir ya da keşif için bizimle görüşebilirsiniz.',
      },
    ],
    related: ['proje-danismanlik', 'elektrik-altyapi-bakimi', 'cati-arazi'],
    links: [
      {
        to: '/tasarruf-hesaplayici',
        label: 'Fatura tutarından GES ön hesabı',
        text: 'Aylık fatura tutarınızdan yaklaşık sistem gücü, panel sayısı ve gereken alan için ön fikir; sonuç tahmindir, kesin değer keşifte belirlenir.',
      },
    ],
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
                <h2 className="font-bold text-gray-900 text-base mb-4 sm:mb-5">Öne Çıkan Özellikler</h2>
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
                  <h2 className="font-bold text-gray-900 text-base mb-4 sm:mb-5">Kimler İçin Uygun?</h2>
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
                  <h2 className="font-bold text-gray-900 text-base mb-4 sm:mb-5">Hizmet Kapsamı</h2>
                  <ul className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    {service.scope.map((item) => (
                      <li key={item.title} className="rounded-xl border border-gray-100 bg-gray-50/60 p-4">
                        <h3 className="font-semibold text-gray-900 text-sm mb-1.5">{item.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Süreç */}
              {service.process && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-8 mb-4 sm:mb-6">
                  <h2 className="font-bold text-gray-900 text-base mb-4 sm:mb-5">Nasıl Çalışırız?</h2>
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
                          <h3 className="font-semibold text-gray-900 text-sm mb-1">{step.title}</h3>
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
                  <h2 className="font-bold text-gray-900 text-base mb-4 sm:mb-5">Sıkça Sorulan Sorular</h2>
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
                  <h2 className="font-bold text-gray-900 text-base mb-4 sm:mb-5">İlgili Hizmetler</h2>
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

              {/* İlgili projeler ve yazılar */}
              {service.links && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-8 mb-4 sm:mb-6">
                  <h2 className="font-bold text-gray-900 text-base mb-4 sm:mb-5">İlgili Projeler ve Yazılar</h2>
                  <ul className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    {service.links.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          className="group flex items-start gap-3 h-full rounded-xl border border-gray-100 p-4 transition-colors hover:border-[#448834]/40 hover:bg-gray-50"
                        >
                          <span className="flex-1">
                            <span className="block font-semibold text-gray-900 text-sm group-hover:text-[#448834]">{item.label}</span>
                            <span className="block text-gray-600 text-sm leading-relaxed mt-1">{item.text}</span>
                          </span>
                          <ArrowRight size={16} aria-hidden="true" className="text-gray-400 shrink-0 mt-0.5 group-hover:text-[#448834]" />
                        </Link>
                      </li>
                    ))}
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
