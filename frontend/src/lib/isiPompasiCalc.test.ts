import { describe, expect, it } from 'vitest'
import {
  calculateAlan,
  calculateKapasite,
  ILCE_NOTLARI,
  ILLER,
  parseDigits,
  wattPerM2,
} from './isiPompasiCalc'

describe('ısı pompası katsayıları', () => {
  it('bölge ve bina durumuna göre katsayı seçer', () => {
    expect(wattPerM2(1, 'yeni', 1)).toBe(60)
    expect(wattPerM2(5, 'eski', 2)).toBe(130)
  })

  it('81 ili Türkçe alfabetik sırayla ve doğru bölge adetleriyle listeler', () => {
    const names = ILLER.map(({ name }) => name)
    expect(names).toHaveLength(81)
    expect(new Set(names).size).toBe(81)
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, 'tr')))
    expect(ILLER.every(({ zone }) => [1, 2, 3, 4, 5].includes(zone))).toBe(true)
    expect([1, 2, 3, 4, 5].map(zone => ILLER.filter(il => il.zone === zone).length))
      .toEqual([5, 34, 27, 11, 4])
  })

  it('ilçe notlarını ilgili 14 ile bağlar', () => {
    const provinces = [
      'Muğla', 'Artvin', 'Kastamonu', 'Adana', 'Antalya', 'Amasya', 'Balıkesir',
      'Bartın', 'Bursa', 'Giresun', 'Bingöl', 'Tunceli', 'Kahramanmaraş', 'Ordu',
    ]
    expect(Object.keys(ILCE_NOTLARI).sort()).toEqual(provinces.sort())
    expect(provinces.every(name => ILLER.some(il => il.name === name))).toBe(true)
  })
})

describe('ısı pompası ön hesabı', () => {
  it('alanı watt ve kilowata dönüştürür', () => {
    expect(calculateKapasite('İstanbul', 'eski', 2, 120)).toEqual({
      zone: 2, wattPerM2: 90, watt: 10800, kw: 10.8,
    })
  })

  it('kapasiteyi en yakın tam metrekareye yuvarlar', () => {
    expect(calculateAlan('İstanbul', 'yeni', 1, 10)).toEqual({ zone: 2, wattPerM2: 70, alan: 143 })
    expect(calculateAlan('İstanbul', 'eski', 3, 10)).toEqual({ zone: 2, wattPerM2: 100, alan: 100 })
  })

  it('geçersiz il veya yalıtım seçimiyle hesap yapmaz', () => {
    expect(calculateKapasite('Atlantis', 'eski', 2, 120)).toBeNull()
    expect(calculateKapasite('İstanbul', 'eski', 5, 120)).toBeNull()
    expect(calculateKapasite('İstanbul', 'eski', 1.5, 120)).toBeNull()
    expect(calculateAlan('İstanbul', 'yeni', -1, 10)).toBeNull()
  })

  it.each([0, -5, NaN, Infinity, 10000])('geçersiz alan için null döner (%s)', alan => {
    expect(calculateKapasite('İstanbul', 'eski', 2, alan)).toBeNull()
  })

  it.each([0, -5, NaN, Infinity, 1000])('geçersiz kapasite için null döner (%s)', kw => {
    expect(calculateAlan('İstanbul', 'yeni', 1, kw)).toBeNull()
  })
})

describe('parseDigits', () => {
  it('rakamları ayıklar ve üst sınırla kırpar', () => {
    expect(parseDigits('1.250 m²', 9999)).toBe('1250')
    expect(parseDigits('', 9999)).toBe('')
    expect(parseDigits('99999', 9999)).toBe('9999')
  })
})
