import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { serializeJsonLd } from '../lib/jsonLd'
import { SITE_URL, SITE_NAME } from '../lib/site'

const DEFAULT_IMAGE = 'https://renelenerji.com/og-image.webp'
const DEFAULT_DESC =
  "Soma/Manisa'da güneş enerjisi mühendislik hizmetleri. GES kurulum, bakım onarım, elektrik altyapı bakımı, EV şarj istasyonu ve proje danışmanlığı."

export default function SEO({
  title,
  description = DEFAULT_DESC,
  image = DEFAULT_IMAGE,
  type = 'website',
  noindex = false,
  notFound = false,
  jsonLd,
}) {
  const { pathname } = useLocation()
  // küçük harf, çift slash tekleştir, sondaki slash at (kök hariç)
  const path = pathname.toLowerCase().replace(/\/{2,}/g, '/').replace(/(.)\/$/, '$1')
  const canonical = `${SITE_URL}${path}`
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `Soma GES Kurulumu | ${SITE_NAME}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}
      {notFound && <meta name="prerender-status-code" content="404" />}

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="tr_TR" />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {jsonLd && (
        <script type="application/ld+json">{serializeJsonLd(jsonLd)}</script>
      )}
    </Helmet>
  )
}
