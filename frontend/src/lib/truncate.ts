// Meta description için kelime sınırında kes; sonuç ("…" dahil) max karakteri aşmaz.
export function truncate(text: string | null | undefined, max = 155): string {
  const t = (text ?? '').replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  const lastSpace = cut.lastIndexOf(' ')
  const base = lastSpace > 0 ? cut.slice(0, lastSpace) : cut
  return `${base.replace(/[\s,;:.\-–]+$/, '')}…`
}
