import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { HOURS, ORG_ID, SERVICES, SITE_NAME, SITE_URL, orgRef } from './site'

const here = (rel: string) => fileURLToPath(new URL(rel, import.meta.url))

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = `${dir}/${e.name}`
    return e.isDirectory() ? sourceFiles(p) : [p]
  })
}

describe('SERVICES', () => {
  it('10 benzersiz hizmet içerir', () => {
    expect(SERVICES).toHaveLength(10)
    expect(new Set(SERVICES.map((s) => s.slug)).size).toBe(10)
  })

  it('backend sitemap STATIC_URLS içindeki hizmet slug\'larıyla birebir eşleşir', () => {
    const src = readFileSync(here('../../../backend/src/sitemap/sitemap.service.ts'), 'utf8')
    const sitemapSlugs = [...src.matchAll(/'\/hizmetler\/([a-z0-9-]+)'/g)].map((m) => m[1])
    expect([...sitemapSlugs].sort()).toEqual(SERVICES.map((s) => s.slug).sort())
  })
})

describe('orgRef', () => {
  it('ORG_ID ile aynı @id\'yi ve kanonik URL\'i verir', () => {
    expect(ORG_ID).toBe('https://renelenerji.com/#organization')
    expect(orgRef()).toEqual({ '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME, url: SITE_URL })
  })
})

describe('tek değer', () => {
  it('e-posta yalnızca site.ts\'te yazılır; başka @renelenerji.com adresi yoktur', () => {
    const offenders: string[] = []
    for (const file of sourceFiles(here('..'))) {
      if (!/\.(jsx?|tsx?)$/.test(file) || /site\.test\.ts$/.test(file)) continue
      const text = readFileSync(file, 'utf8')
      if (/[\w.+-]+@renelenerji\.com/.test(text) && !file.endsWith('/lib/site.ts')) offenders.push(file)
    }
    expect(offenders).toEqual([])
  })

  it('saat Pzt-Cmt 08:00-18:00\'dir', () => {
    expect(HOURS.days).toHaveLength(6)
    expect(HOURS.days).not.toContain('Sunday')
    expect([HOURS.opens, HOURS.closes]).toEqual(['08:00', '18:00'])
    expect(HOURS.text).toContain('08:00')
    expect(HOURS.text).toContain('18:00')
  })
})
