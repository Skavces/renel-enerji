import { WA_NUMBER } from './whatsapp'

// İşletme verisinin tek kaynağı: şema (JSON-LD) ve görünen metinler buradan beslenir.
export const SITE_URL = 'https://renelenerji.com'
export const ORG_ID = `${SITE_URL}/#organization`
export const SITE_NAME = 'RenEl Enerji Mühendislik'

export const PHONE = `+${WA_NUMBER}`
export const EMAIL = 'mertcan.yilmaz@renelenerji.com'

export const ADDRESS = {
  street: 'Kurtuluş, İnkılap Sk. no:4 D:J',
  locality: 'Soma',
  region: 'Manisa',
  postalCode: '45500',
  country: 'TR',
}

export const GEO = { latitude: 39.188, longitude: 27.613 }

export const HOURS = {
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  opens: '08:00',
  closes: '18:00',
  text: 'Pzt – Cmt: 08:00 – 18:00',
  sundayText: 'Pazar: Randevuya göre',
}

export const SOCIAL = {
  instagram: 'https://www.instagram.com/renelenerjimuhendislik/',
  facebook: 'https://www.facebook.com/p/RenEl-Enerji-M%C3%BChendislik-61578891790441/',
}

export const AREA_SERVED = ['Manisa', 'İzmir', 'Balıkesir']

// shortcut: slug/ad listesi Hizmetler.jsx, HizmetDetay.jsx ve Services.jsx ile elle senkron;
// site.test.ts yalnızca sitemap ile tutarlılığı yakalar. Tek kaynağa taşıma ayrı iş.
export const SERVICES = [
  { slug: 'sulama', name: 'Akıllı Tarımsal Sulama GES' },
  { slug: 'cati-arazi', name: 'Arazi & Çatı Tipi GES' },
  { slug: 'bag-evi', name: 'Bağ Evi Depolamalı GES' },
  { slug: 'ev-sarj', name: 'Elektrikli Araç Şarj İstasyonu' },
  { slug: 'isi-pompasi', name: 'Isı Pompası Sistemleri' },
  { slug: 'ges-bakim-onarim', name: 'GES Bakım & Onarım' },
  { slug: 'elektrik-altyapi-bakimi', name: 'Elektrik Altyapı Bakımı' },
  { slug: 'trafo-isletme-sorumlulugu', name: 'Trafo İşletme Sorumluluğu' },
  { slug: 'proje-danismanlik', name: 'Proje Danışmanlığı' },
  { slug: 'enerji-danismanlik', name: 'Enerji Danışmanlığı' },
]

export function orgRef() {
  return { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME, url: SITE_URL }
}
