// Yalnızca API'nin 404 yanıtı "içerik yok" demektir; ağ hatası/5xx değildir.
// Backend kesintisinde sayfa 404 gösterilmemeli (Google sayfaları düşürmesin).
export function isNotFound(err: unknown): boolean {
  return typeof err === 'object' && err !== null && (err as { status?: unknown }).status === 404
}
