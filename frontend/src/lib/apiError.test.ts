import { describe, expect, it } from 'vitest'
import { isNotFound } from './apiError'

describe('isNotFound', () => {
  it('status 404 olan hatayı 404 sayar', () => {
    expect(isNotFound(Object.assign(new Error('x'), { status: 404 }))).toBe(true)
  })

  it('5xx ve diğer durumları 404 saymaz', () => {
    expect(isNotFound(Object.assign(new Error('x'), { status: 500 }))).toBe(false)
    expect(isNotFound(Object.assign(new Error('x'), { status: 503 }))).toBe(false)
  })

  it('ağ hatasını (status yok) 404 saymaz', () => {
    expect(isNotFound(new TypeError('Failed to fetch'))).toBe(false)
  })

  it('null/undefined/string güvenli', () => {
    expect(isNotFound(null)).toBe(false)
    expect(isNotFound(undefined)).toBe(false)
    expect(isNotFound('404')).toBe(false)
  })
})
