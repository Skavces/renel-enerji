import { describe, expect, it } from 'vitest'
import { buildServiceJsonLd } from './serviceJsonLd'

const base = {
  slug: 'ornek-hizmet',
  title: 'Örnek Hizmet',
  description: 'Örnek açıklama',
  photo: '/ornek.webp',
}

type Node = { '@type': string; [key: string]: unknown }

function nodes(json: ReturnType<typeof buildServiceJsonLd>): Node[] {
  return json['@graph'] as Node[]
}

describe('buildServiceJsonLd', () => {
  it('tek @graph içinde Service ve BreadcrumbList üretir', () => {
    const json = buildServiceJsonLd(base)
    expect(json['@context']).toBe('https://schema.org')
    expect(nodes(json).map((n) => n['@type'])).toEqual(['Service', 'BreadcrumbList'])
  })

  it('Service alanlarını korur', () => {
    const service = nodes(buildServiceJsonLd(base))[0]
    expect(service.name).toBe('Örnek Hizmet')
    expect(service.description).toBe('Örnek açıklama')
    expect(service.serviceType).toBe('Örnek Hizmet')
    expect(service.image).toBe('https://renelenerji.com/ornek.webp')
    expect(service.url).toBe('https://renelenerji.com/hizmetler/ornek-hizmet')
    expect(service.provider).toMatchObject({ '@type': 'Organization', name: 'RenEl Enerji Mühendislik' })
    expect(service.areaServed).toMatchObject({ '@type': 'Place', name: 'Soma, Manisa, Türkiye' })
  })

  it('faq yoksa veya boşsa FAQPage eklemez', () => {
    for (const faq of [undefined, []]) {
      const types = nodes(buildServiceJsonLd({ ...base, faq })).map((n) => n['@type'])
      expect(types).not.toContain('FAQPage')
    }
  })

  it('faq doluysa Question/acceptedAnswer ile FAQPage ekler', () => {
    const json = buildServiceJsonLd({ ...base, faq: [{ q: 'Soru 1?', a: 'Cevap 1' }, { q: 'Soru 2?', a: 'Cevap 2' }] })
    const faqPage = nodes(json).find((n) => n['@type'] === 'FAQPage')
    expect(faqPage?.mainEntity).toEqual([
      { '@type': 'Question', name: 'Soru 1?', acceptedAnswer: { '@type': 'Answer', text: 'Cevap 1' } },
      { '@type': 'Question', name: 'Soru 2?', acceptedAnswer: { '@type': 'Answer', text: 'Cevap 2' } },
    ])
  })

  it('breadcrumb sırası Ana Sayfa > Hizmetler > hizmet başlığıdır', () => {
    const crumb = nodes(buildServiceJsonLd(base)).find((n) => n['@type'] === 'BreadcrumbList')
    const items = crumb?.itemListElement as { position: number; name: string; item: string }[]
    expect(items.map((i) => [i.position, i.name])).toEqual([
      [1, 'Ana Sayfa'],
      [2, 'Hizmetler'],
      [3, 'Örnek Hizmet'],
    ])
    expect(items[2].item).toBe('https://renelenerji.com/hizmetler/ornek-hizmet')
  })

  it('tüm URL\'ler www\'suz kanonik alan adını kullanır', () => {
    const json = buildServiceJsonLd({ ...base, faq: [{ q: 'S?', a: 'C' }] })
    const urls = JSON.stringify(json['@graph']).match(/https?:\/\/[^"]+/g) ?? []
    expect(urls.length).toBeGreaterThan(0)
    for (const u of urls) {
      expect(u.startsWith('https://renelenerji.com')).toBe(true)
      expect(u).not.toContain('www.')
    }
  })
})
