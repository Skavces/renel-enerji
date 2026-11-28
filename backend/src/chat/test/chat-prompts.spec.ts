import { PRICING_EXTRACTION_PROMPT, SYSTEM_PROMPT } from '../chat-prompts'

describe('chat-prompts — trafo işletme sorumluluğu', () => {
  it('teaches the bot the service and keeps it out of the topic restriction', () => {
    expect(SYSTEM_PROMPT).toContain('trafo işletme sorumluluğu')
    expect(SYSTEM_PROMPT).toContain('ELEKTRİK & YÜKSEK GERİLİM')
    expect(SYSTEM_PROMPT).toContain('bu kısıtlamanın dışındadır')
  })

  it('never names a specific distribution company', () => {
    expect(SYSTEM_PROMPT).not.toMatch(/gediz|gdz/i)
    expect(PRICING_EXTRACTION_PROMPT).not.toMatch(/gediz|gdz/i)
  })

  it('forbids inventing prices or legal figures and lists the service as having no price range', () => {
    expect(SYSTEM_PROMPT).toContain('ASLA kendin rakam üretme')
    expect(SYSTEM_PROMPT).toContain('trafo işletme sorumluluğu ve danışmanlık talepleri için fiyat aralığı YOKTUR')
    expect(SYSTEM_PROMPT).toContain('ASLA sayı, eşik veya ceza tutarı uydurma')
  })

  it('excludes the service from pricing categories in the pricing extraction prompt', () => {
    expect(PRICING_EXTRACTION_PROMPT).toMatch(/trafo işletme sorumluluğu, danışmanlık vb\.\)[\s\S]*"yok" yaz/)
  })
})
