import { describe, expect, it } from 'vitest'
import { truncate } from './truncate'

describe('truncate', () => {
  it('kısa metni olduğu gibi döner', () => {
    expect(truncate('Kısa metin.')).toBe('Kısa metin.')
  })

  it('null/undefined girişte throw etmez', () => {
    expect(truncate(undefined)).toBe('')
    expect(truncate(null)).toBe('')
  })

  it('boşlukları sadeleştirir', () => {
    expect(truncate('a   b\n c')).toBe('a b c')
  })

  it('kelime sınırında keser ve … ekler, toplam <= 155', () => {
    const long = 'güneş '.repeat(60)
    const out = truncate(long)
    expect(out.length).toBeLessThanOrEqual(155)
    expect(out.endsWith('…')).toBe(true)
    expect(out.slice(0, -1).split(' ').every((w) => w === 'güneş')).toBe(true)
  })

  it('boşluksuz uzun metni de sınırlar', () => {
    const out = truncate('x'.repeat(300))
    expect(out.length).toBe(155)
    expect(out.endsWith('…')).toBe(true)
  })

  it('sondaki noktalama kesilmez ... biter', () => {
    const text = `${'kelime '.repeat(25)}uzun, devam eden cümle burada sürüyor ve bitmiyor, hâlâ sürüyor`
    expect(truncate(text)).not.toMatch(/[,;:.]…$/)
  })
})
