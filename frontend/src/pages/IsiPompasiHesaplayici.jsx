import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronDown, MapPin, MessageCircle, Ruler, Thermometer, Zap } from 'lucide-react'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import {
  calculateAlan,
  calculateKapasite,
  ILCE_NOTLARI,
  ILLER,
  parseDigits,
  wattPerM2,
  YALITIM_LEVELS,
} from '../lib/isiPompasiCalc'

const DESCRIPTION = 'İliniz, bina durumunuz ve yalıtımınıza göre yaklaşık ısı pompası kapasitesini veya ısıtılabilecek alanı hesaplayın.'
const formatNumber = value => value.toLocaleString('tr-TR')
const formatKw = value => value.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

const FAQS = [
  {
    question: '100 m² ev için kaç kW gerekir?',
    answer: 'Örneğin 2. bölgede, iyi yalıtımlı yeni bir ev için yaklaşık 7 kW, kötü yalıtımlı eski bir ev için yaklaşık 10 kW gerekir.',
  },
  {
    question: '10 kW ısı pompası kaç m² ısıtır?',
    answer: 'Ön hesaba göre 2. bölgede, iyi yalıtımlı yeni bir evde yaklaşık 143 m², kötü yalıtımlı eski bir evde yaklaşık 100 m² ısıtabilir.',
  },
  {
    question: 'Sonuç kesin mi?',
    answer: 'Sonuç bir ön tahmindir. Kesin kapasite, binanın özelliklerini ve yerel iklim koşullarını dikkate alan ısı kaybı hesabıyla belirlenir.',
  },
  {
    question: 'Yalıtımım zayıfsa ne yapmalıyım?',
    answer: 'Cihaz seçmeden önce çatı, duvar ve pencerelerdeki ısı kayıplarını inceletin. Uygun yalıtım iyileştirmeleri binanın ısı ihtiyacını azaltabilir.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'Isı Pompası Kapasite Hesaplayıcı',
      url: 'https://renelenerji.com/isi-pompasi-hesaplayici',
      description: DESCRIPTION,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web',
      provider: { '@type': 'Organization', name: 'RenEl Enerji Mühendislik', url: 'https://renelenerji.com' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
}

const fieldClass = 'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#448834]'

const exampleArea = 120
const example = calculateKapasite('İstanbul', 'eski', 2, exampleArea)
const climateExamples = [
  { zone: 1, provinces: 'Antalya, İzmir' },
  { zone: 2, provinces: 'İstanbul, Bursa' },
  { zone: 3, provinces: 'Ankara, Bolu' },
  { zone: 4, provinces: 'Sivas, Kayseri' },
  { zone: 5, provinces: 'Erzurum, Kars' },
]
const areaExamples = [6, 8, 10, 12, 14, 16].map(kw => ({
  kw,
  newBuilding: Math.round(kw * 1000 / wattPerM2(2, 'yeni', 1)),
  oldBuildingMin: Math.round(kw * 1000 / wattPerM2(2, 'eski', 4)),
  oldBuildingMax: Math.round(kw * 1000 / wattPerM2(2, 'eski', 2)),
}))

export default function IsiPompasiHesaplayici() {
  const [searchParams] = useSearchParams()
  const [mode, setMode] = useState('kapasite')
  const [il, setIl] = useState(() => ILLER.find(({ name }) => name === searchParams.get('il'))?.name ?? '')
  const [bina, setBina] = useState(() => {
    const value = searchParams.get('bina')
    return value === 'yeni' || value === 'eski' ? value : ''
  })
  const [yalitim, setYalitim] = useState(() => {
    const value = searchParams.get('yalitim') ?? ''
    return /^[0-4]$/.test(value) ? value : ''
  })
  const [alan, setAlan] = useState(() => {
    const value = searchParams.get('alan') ?? ''
    return /^\d+$/.test(value) && Number(value) > 0 && Number(value) <= 9999 ? parseDigits(value, 9999) : ''
  })
  const [kw, setKw] = useState('')

  const isKapasite = mode === 'kapasite'
  const value = isKapasite ? alan : kw
  const max = isKapasite ? 9999 : 999
  const numericValue = /^\d+$/.test(value) ? Number(value) : NaN
  const invalidValue = value !== '' && !(numericValue > 0 && numericValue <= max)
  const yalitimIdx = yalitim === '' ? -1 : Number(yalitim)
  const result = isKapasite
    ? calculateKapasite(il, bina, yalitimIdx, numericValue)
    : calculateAlan(il, bina, yalitimIdx, numericValue)
  const districtNote = ILCE_NOTLARI[il]

  const primaryValue = result && (isKapasite ? `${formatKw(result.kw)} kW` : `${formatNumber(result.alan)} m²`)
  const cards = result && [
    { icon: isKapasite ? Zap : Ruler, label: isKapasite ? 'Yaklaşık kapasite' : 'Yaklaşık ısıtılabilir alan', value: primaryValue },
    ...(isKapasite ? [{ icon: Zap, label: 'Watt cinsinden kapasite', value: `${formatNumber(result.watt)} W` }] : []),
    { icon: MapPin, label: 'İklim bölgesi', value: `${result.zone}. bölge` },
    { icon: Thermometer, label: 'Isı ihtiyacı katsayısı', value: `${result.wattPerM2} W/m²` },
  ]

  function handleValueChange(event) {
    const raw = event.target.value
    const invalid = /^\s*-/.test(raw) || Number(raw.replace(/\D/g, '')) > max
    const setValue = isKapasite ? setAlan : setKw
    setValue(invalid ? raw : parseDigits(raw, max))
  }

  function openChat() {
    const input = `${formatNumber(numericValue)} ${isKapasite ? 'm²' : 'kW'}`
    const building = bina === 'yeni' ? 'yeni bina' : 'eski bina'
    const prefill = `(Isı pompası ön hesabım: ${il}, ${building}, ${YALITIM_LEVELS[yalitimIdx].toLocaleLowerCase('tr-TR')} yalıtım, ${input} ile yaklaşık ${primaryValue}) Ücretsiz keşif ve teklif almak istiyorum.`
    window.dispatchEvent(new CustomEvent('open-chat', { detail: { prefill } }))
  }

  return (
    <>
      <SEO title="Isı Pompası Kapasite Hesaplayıcı" description={DESCRIPTION} jsonLd={jsonLd} />
      <PageHeader title="Isı Pompası Hesaplayıcı" />

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-14">
            <h2 className="mb-2 text-2xl font-bold text-gray-900 sm:text-3xl">Isı pompası ön hesabı</h2>
            <p className="mb-6 text-gray-600">Bina bilgilerinizi girerek yaklaşık kapasiteyi veya ısıtılabilir alanı bulun.</p>

            <div role="group" aria-label="Hesaplama türü" className="mb-6 grid gap-1 rounded-xl bg-gray-100 p-1 sm:grid-cols-2">
              {[
                { id: 'kapasite', label: 'Kaç kW gerekir?' },
                { id: 'alan', label: 'Bu cihaz kaç m² ısıtır?' },
              ].map(option => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={mode === option.id}
                  onClick={() => {
                    // Kapasite hesabı yapılmışsa m² moduna geçince kW hazır gelsin; sayfa "bir üst kapasite" önerdiği için yukarı yuvarlanır.
                    if (option.id === 'alan' && isKapasite && kw === '' && result && Math.ceil(result.kw) <= 999) setKw(String(Math.ceil(result.kw)))
                    setMode(option.id)
                  }}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${mode === option.id ? 'bg-[#357228] text-white' : 'text-gray-700 hover:bg-gray-200'}`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="grid items-start gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="isi-il" className="mb-2 block text-sm font-semibold text-gray-700">İl</label>
                <select id="isi-il" className={fieldClass} value={il} onChange={event => setIl(event.target.value)} aria-describedby={districtNote ? 'isi-ilce-notu' : undefined}>
                  <option value="">İl seçin</option>
                  {ILLER.map(({ name }) => <option key={name}>{name}</option>)}
                </select>
                {districtNote && <p id="isi-ilce-notu" className="mt-2 text-sm text-gray-600">Not: {districtNote}</p>}
              </div>

              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-gray-700">Bina durumu</legend>
                <div className="flex gap-2">
                  {[{ id: 'yeni', label: 'Yeni' }, { id: 'eski', label: 'Eski' }].map(option => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={bina === option.id}
                      onClick={() => setBina(option.id)}
                      className={`rounded-lg border px-5 py-3 text-sm font-semibold transition-colors ${bina === option.id ? 'border-[#357228] bg-[#357228] text-white' : 'border-gray-300 bg-gray-50 text-gray-700 hover:border-[#448834]'}`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <label className="block text-sm font-semibold text-gray-700">
                Yalıtım durumu
                <select className={`mt-2 ${fieldClass}`} value={yalitim} onChange={event => setYalitim(event.target.value)}>
                  <option value="">Yalıtım durumu</option>
                  {YALITIM_LEVELS.map((level, index) => <option key={level} value={index}>{level}</option>)}
                </select>
              </label>

              <div>
                <label htmlFor="isi-olcu" className="mb-2 block text-sm font-semibold text-gray-700">
                  {isKapasite ? 'Isıtılacak alan (m²)' : 'Cihaz kapasitesi (kW)'}
                </label>
                <input
                  id="isi-olcu"
                  type="text"
                  inputMode="numeric"
                  className={fieldClass}
                  value={value}
                  onChange={handleValueChange}
                  aria-invalid={invalidValue}
                  aria-describedby={invalidValue ? 'isi-olcu-hatasi' : undefined}
                />
                {invalidValue && (
                  <p id="isi-olcu-hatasi" className="mt-2 text-sm text-gray-700">
                    1 ile {formatNumber(max)} arasında bir tam sayı girin.
                  </p>
                )}
              </div>
            </div>

            <div aria-live="polite" className="mt-8">
              {cards ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {cards.map(card => (
                    <div key={card.label} className="flex items-center gap-4 rounded-xl bg-gray-50 p-5">
                      <card.icon size={28} aria-hidden="true" className="shrink-0 text-[#357228]" />
                      <div>
                        <p className="font-['Rajdhani'] text-3xl leading-tight font-bold text-gray-900">{card.value}</p>
                        <p className="text-sm text-gray-600">{card.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="py-4 text-center text-gray-600">Bilgileri girdiğinizde sonuç burada görünecek.</p>
              )}
            </div>

            {result && (
              <>
                <ul className="my-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-600">
                  <li>Bu bir ön hesaptır. Kesin kapasiteyi binanızın ısı kaybı hesabı belirler.</li>
                  <li>Cihaz seçerken bir üst kapasiteyi değerlendirin ve cihazın −7 °C’de sağlayabildiği ısıtma gücünü kontrol edin.</li>
                  <li>Radyatörlü bir evde, radyatörlerin evi ısıtmak için ihtiyaç duyduğu su sıcaklığını da hesaba katın.</li>
                </ul>
                <button
                  type="button"
                  onClick={openChat}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#357228] px-4 py-4 font-semibold text-white transition-colors hover:bg-[#2d6124]"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Ücretsiz Keşif ve Teklif Alın
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-4 text-2xl font-bold text-gray-900">Isı Pompası Kapasite Hesabı Nasıl Yapılır?</h2>
          <div className="space-y-4 leading-relaxed text-gray-600">
            <p>Her ev için geçerli tek bir metrekare başına kapasite kuralı yoktur. İklim bölgesi, binanın yeni ya da eski olması ve yalıtım düzeyi, gereken ısı pompası kapasitesini belirgin biçimde değiştirir.</p>

            <div className="space-y-2 border-l-4 border-[#448834] bg-gray-50 p-4">
              <p className="font-semibold text-gray-900">Isıtılacak alan (m²) × iklim bölgesi ve yalıtıma göre katsayı (W/m²) = ısı ihtiyacı (W)</p>
              <p>
                İstanbul’da ({example.zone}. bölge) orta yalıtımlı eski bir binada {formatNumber(exampleArea)} m² için
                {' '}{formatNumber(example.wattPerM2)} W/m² katsayısıyla {formatNumber(example.watt)} W, yani yaklaşık {formatKw(example.kw)} kW gerekir.
              </p>
            </div>

            <div className="space-y-3 pt-4">
              <h3 className="text-xl font-bold text-gray-900">İklim bölgesine göre katsayılar (W/m²)</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[32rem] text-sm text-left">
                  <caption className="sr-only">İklim bölgesi, bina durumu ve yalıtıma göre ısı ihtiyacı katsayıları (W/m²)</caption>
                  <thead className="bg-gray-50 text-gray-700 font-semibold">
                    <tr>
                      <th scope="col" className="border-b border-gray-100 px-4 py-3">Bölge ve örnek iller</th>
                      <th scope="col" className="border-b border-gray-100 px-4 py-3">Yeni bina, iyi yalıtım</th>
                      <th scope="col" className="border-b border-gray-100 px-4 py-3">Eski bina, orta yalıtım</th>
                      <th scope="col" className="border-b border-gray-100 px-4 py-3">Eski bina, çok kötü yalıtım</th>
                    </tr>
                  </thead>
                  <tbody>
                    {climateExamples.map(({ zone, provinces }) => (
                      <tr key={zone}>
                        <th scope="row" className="border-b border-gray-100 px-4 py-3 font-medium">{zone}. bölge ({provinces})</th>
                        <td className="border-b border-gray-100 px-4 py-3">{wattPerM2(zone, 'yeni', 1)}</td>
                        <td className="border-b border-gray-100 px-4 py-3">{wattPerM2(zone, 'eski', 2)}</td>
                        <td className="border-b border-gray-100 px-4 py-3">{wattPerM2(zone, 'eski', 4)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>Yukarıdaki araç hesapta beş yalıtım düzeyi kullanır ve ilinizde varsa farklı iklim bölgelerine giren ilçeleri ayrıca gösterir.</p>
            </div>

            <div className="space-y-3 pt-4">
              <h3 className="text-xl font-bold text-gray-900">6, 8, 10, 12, 14 ve 16 kW ısı pompası kaç m² ısıtır?</h3>
              <p>Isıtılabilecek alan bölgeye ve binaya göre değişir, tablodaki değerler ise İstanbul ve Bursa gibi 2. bölgedeki iller için geçerlidir.</p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[32rem] text-sm text-left">
                  <caption className="sr-only">2. bölgede cihaz kapasitesine göre ısıtılabilir alanlar (m²)</caption>
                  <thead className="bg-gray-50 text-gray-700 font-semibold">
                    <tr>
                      <th scope="col" className="border-b border-gray-100 px-4 py-3">Cihaz kapasitesi</th>
                      <th scope="col" className="border-b border-gray-100 px-4 py-3">Yeni bina, iyi yalıtım</th>
                      <th scope="col" className="border-b border-gray-100 px-4 py-3">Eski bina <span className="block font-normal">(çok kötüden orta yalıtıma)</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {areaExamples.map(({ kw, newBuilding, oldBuildingMin, oldBuildingMax }) => (
                      <tr key={kw}>
                        <th scope="row" className="border-b border-gray-100 px-4 py-3 font-medium">{kw} kW</th>
                        <td className="border-b border-gray-100 px-4 py-3">~{newBuilding} m²</td>
                        <td className="border-b border-gray-100 px-4 py-3">{oldBuildingMin}–{oldBuildingMax} m²</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>Daha soğuk olan 3., 4. ve 5. bölgelerde aynı cihaz daha az alan ısıtır. Kendi iliniz için yukarıdaki aracı kullanabilirsiniz.</p>
            </div>

            <div className="space-y-3 pt-4">
              <h3 className="text-xl font-bold text-gray-900">Kapasite seçerken dikkat edilecekler</h3>
              <ol className="list-decimal space-y-2 pl-5">
                <li><strong className="text-gray-900">Soğuk havadaki kapasiteye bakın.</strong> Dış hava soğudukça cihazın ısıtma kapasitesi düşer. Nominal katalog değerinin yanında cihazın −7 °C gibi düşük sıcaklıklarda sağlayabildiği kapasiteyi kontrol edin.</li>
                <li><strong className="text-gray-900">Yalıtımı zayıf evlerde kapasiteyi küçük seçmeyin.</strong> Ön hesap iki cihaz kapasitesi arasında kalıyorsa bir üst kapasiteyi değerlendirin.</li>
                <li><strong className="text-gray-900">Soğuk bölgelerde verimi yüksek cihazları tercih edin.</strong> Düşük dış hava sıcaklıklarındaki verimi COP, ısıtma sezonu genelindeki verimi ise SCOP değerlerine bakarak karşılaştırın.</li>
                <li><strong className="text-gray-900">Radyatörlerin ihtiyaç duyduğu su sıcaklığını kontrol edin.</strong> Radyatörler genellikle yerden ısıtmadan daha sıcak su ister. Cihazın soğuk havada bu sıcaklığa ulaşıp ulaşamadığına bakın.</li>
                <li><strong className="text-gray-900">Dış ünitenin yerini planlayın.</strong> Güçlü rüzgâra açık yerler ve hava akışının kısıtlandığı dar alanlar cihazın verimini düşürebilir.</li>
              </ol>
            </div>

            <p className="text-sm text-gray-600">Bu sonuçlar bir ön hesaptır. Kesin kapasite seçimini binanın ısı kaybı hesabı ve cihazın çalışma koşullarındaki gerçek kapasitesi belirler. Ücretsiz keşif için yukarıdaki butonu kullanabilirsiniz.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-16">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Sık sorulan sorular</h2>
          <div className="space-y-3">
            {FAQS.map(({ question, answer }) => (
              <details key={question} className="group rounded-2xl border border-gray-100 bg-white">
                <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-5 font-semibold text-gray-900">
                  <span className="flex-1">{question}</span>
                  <ChevronDown size={18} aria-hidden="true" className="shrink-0 text-[#357228] transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-6 pb-6 leading-relaxed text-gray-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
