// Isı pompası ön hesap katsayıları (W/m²) yaklaşık değerlerdir.
export type Zone = 1 | 2 | 3 | 4 | 5
export type Bina = 'eski' | 'yeni'

export const YALITIM_LEVELS: string[] = ['Çok iyi', 'İyi', 'Orta', 'Kötü', 'Çok kötü']

const KATSAYILAR: Record<Zone, Record<Bina, number[]>> = {
  1: { eski: [60, 70, 80, 90, 100], yeni: [50, 60, 70, 80, 90] },
  2: { eski: [70, 80, 90, 100, 120], yeni: [60, 70, 80, 90, 110] },
  3: { eski: [90, 100, 110, 120, 130], yeni: [80, 90, 100, 110, 120] },
  4: { eski: [100, 110, 120, 130, 150], yeni: [90, 100, 110, 120, 130] },
  5: { eski: [110, 120, 130, 140, 150], yeni: [100, 110, 120, 130, 140] },
}

const BOLGELER: { zone: Zone; names: string[] }[] = [
  { zone: 1, names: ['Adana', 'Antalya', 'Hatay', 'İzmir', 'Mersin'] },
  {
    zone: 2,
    names: [
      'Adıyaman', 'Amasya', 'Aydın', 'Balıkesir', 'Bartın', 'Batman', 'Bursa',
      'Çanakkale', 'Denizli', 'Diyarbakır', 'Düzce', 'Edirne', 'Gaziantep', 'Giresun',
      'İstanbul', 'Kahramanmaraş', 'Kilis', 'Kocaeli', 'Manisa', 'Mardin', 'Muğla',
      'Ordu', 'Osmaniye', 'Rize', 'Sakarya', 'Samsun', 'Siirt', 'Sinop',
      'Şanlıurfa', 'Şırnak', 'Tekirdağ', 'Trabzon', 'Yalova', 'Zonguldak',
    ],
  },
  {
    zone: 3,
    names: [
      'Afyonkarahisar', 'Aksaray', 'Ankara', 'Artvin', 'Bilecik', 'Bingöl', 'Bolu',
      'Burdur', 'Çankırı', 'Çorum', 'Elazığ', 'Eskişehir', 'Isparta', 'Iğdır',
      'Karabük', 'Karaman', 'Kırklareli', 'Kırıkkale', 'Kırşehir', 'Konya', 'Kütahya',
      'Malatya', 'Nevşehir', 'Niğde', 'Tokat', 'Tunceli', 'Uşak',
    ],
  },
  {
    zone: 4,
    names: ['Bayburt', 'Bitlis', 'Erzincan', 'Gümüşhane', 'Hakkari', 'Kastamonu', 'Kayseri', 'Muş', 'Sivas', 'Van', 'Yozgat'],
  },
  { zone: 5, names: ['Ağrı', 'Ardahan', 'Erzurum', 'Kars'] },
]

export const ILLER: { name: string; zone: Zone }[] = BOLGELER
  .flatMap(({ zone, names }) => names.map(name => ({ name, zone })))
  .sort((a, b) => a.name.localeCompare(b.name, 'tr'))

export const ILCE_NOTLARI: Record<string, string> = {
  Muğla: 'Bodrum, Dalaman, Datça, Fethiye, Gökova, Köyceğiz, Marmaris ve Milas 1. bölgededir.',
  Artvin: 'Hopa ve Arhavi 2. bölgededir.',
  Kastamonu: 'Abana, Bozkurt, Çatalzeytin, Doğanyurt ve İnebolu 2. bölgededir. Tosya 3. bölgededir.',
  Adana: 'Pozantı 3. bölgededir.',
  Antalya: 'Korkuteli 3. bölgededir.',
  Amasya: 'Merzifon 3. bölgededir.',
  Balıkesir: 'Ayvalık 2. bölgededir. Dursunbey 3. bölgededir.',
  Bartın: 'Ulus 3. bölgededir.',
  Bursa: 'Keles ve Uludağ 4. bölgededir.',
  Giresun: 'Şebinkarahisar 4. bölgededir.',
  Bingöl: 'Kiğı ve Solhan 4. bölgededir.',
  Tunceli: 'Pülümür 4. bölgededir.',
  Kahramanmaraş: 'Afşin, Göksun ve Elbistan 4. bölgededir.',
  Ordu: 'Mesudiye 4. bölgededir.',
}

export function parseDigits(raw: string, max: number): string {
  const digits = raw.replace(/\D/g, '')
  return digits ? String(Math.min(Number(digits), max)) : ''
}

export function wattPerM2(zone: Zone, bina: Bina, yalitimIdx: number): number {
  return KATSAYILAR[zone][bina][yalitimIdx]
}

function getKatsayi(il: string, bina: Bina, yalitimIdx: number) {
  const province = ILLER.find(({ name }) => name === il)
  if (!province || (bina !== 'eski' && bina !== 'yeni')) return null
  if (!Number.isInteger(yalitimIdx) || yalitimIdx < 0 || yalitimIdx >= YALITIM_LEVELS.length) return null

  return { zone: province.zone, wattPerM2: wattPerM2(province.zone, bina, yalitimIdx) }
}

export interface KapasiteResult { zone: Zone; wattPerM2: number; watt: number; kw: number }

export function calculateKapasite(il: string, bina: Bina, yalitimIdx: number, alan: number): KapasiteResult | null {
  if (!Number.isFinite(alan) || alan <= 0 || alan > 9999) return null
  const katsayi = getKatsayi(il, bina, yalitimIdx)
  if (!katsayi) return null

  const watt = Math.round(alan * katsayi.wattPerM2)
  return { ...katsayi, watt, kw: watt / 1000 }
}

export interface AlanResult { zone: Zone; wattPerM2: number; alan: number }

export function calculateAlan(il: string, bina: Bina, yalitimIdx: number, kw: number): AlanResult | null {
  if (!Number.isFinite(kw) || kw <= 0 || kw > 999) return null
  const katsayi = getKatsayi(il, bina, yalitimIdx)
  if (!katsayi) return null

  return { ...katsayi, alan: Math.round(kw * 1000 / katsayi.wattPerM2) }
}
