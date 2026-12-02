import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Services from '../components/Services'
import FeaturedProjects from '../components/FeaturedProjects'
import WhyUs from '../components/WhyUs'
import HowItWorks from '../components/HowItWorks'
import LogoMarquee from '../components/LogoMarquee'
import SEO from '../components/SEO'
import { ADDRESS, AREA_SERVED, EMAIL, GEO, HOURS, ORG_ID, PHONE, SERVICES, SITE_NAME, SITE_URL, SOCIAL } from '../lib/site'

const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: 'tr-TR',
      publisher: { '@id': ORG_ID },
    },
    {
      '@type': 'LocalBusiness',
      '@id': ORG_ID,
      name: SITE_NAME,
      description:
        "Soma/Manisa'da güneş enerjisi mühendislik hizmetleri. Tarımsal sulama GES, çatı ve arazi tipi GES, depolamalı GES, EV şarj istasyonu kurulum ve danışmanlık.",
      url: SITE_URL,
      telephone: PHONE,
      email: EMAIL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/renel-logo.svg`,
      },
      image: `${SITE_URL}/og-image.webp`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: ADDRESS.street,
        addressLocality: ADDRESS.locality,
        addressRegion: ADDRESS.region,
        postalCode: ADDRESS.postalCode,
        addressCountry: ADDRESS.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: GEO.latitude,
        longitude: GEO.longitude,
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: HOURS.days,
        opens: HOURS.opens,
        closes: HOURS.closes,
      },
      sameAs: Object.values(SOCIAL),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Güneş Enerjisi Hizmetleri',
        itemListElement: SERVICES.map(({ name }) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
      },
      areaServed: AREA_SERVED,
    },
  ],
}

export default function Home() {
  return (
    <>
      <SEO jsonLd={homeSchema} />
      <Hero />
      <Stats />
      <Services />
      <FeaturedProjects />
      <WhyUs />
      <HowItWorks />
      <LogoMarquee />
    </>
  )
}
