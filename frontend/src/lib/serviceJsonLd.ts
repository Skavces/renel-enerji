const SITE_URL = 'https://renelenerji.com'

export interface ServiceJsonLdInput {
  slug: string
  title: string
  description: string
  photo: string
  faq?: { q: string; a: string }[]
}

/**
 * Hizmet detay sayfası için tek @graph: Service + BreadcrumbList
 * (+ faq doluysa FAQPage). Çıktı SEO bileşeni üzerinden serializeJsonLd ile
 * script'e gömülür. FAQPage yalnızca sayfada görünür olan SSS için üretilir.
 */
export function buildServiceJsonLd(service: ServiceJsonLdInput) {
  const url = `${SITE_URL}/hizmetler/${service.slug}`

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Service',
      name: service.title,
      serviceType: service.title,
      description: service.description,
      image: `${SITE_URL}${service.photo}`,
      url,
      provider: { '@type': 'Organization', name: 'RenEl Enerji Mühendislik', url: SITE_URL },
      areaServed: { '@type': 'Place', name: 'Soma, Manisa, Türkiye' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Hizmetler', item: `${SITE_URL}/hizmetler` },
        { '@type': 'ListItem', position: 3, name: service.title, item: url },
      ],
    },
  ]

  if (service.faq && service.faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: service.faq.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}
