import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { BlogPost } from '../blog/entities/blog-post.entity'
import { Project } from '../projects/entities/project.entity'
import { PublicCacheService } from '../common/public-cache.service'

// priority/changefreq Google tarafından yok sayılıyor; statik URL'lere sahte lastmod da eklenmez
const STATIC_URLS = [
  '/',
  '/hizmetler',
  '/hizmetler/sulama',
  '/hizmetler/cati-arazi',
  '/hizmetler/bag-evi',
  '/hizmetler/ev-sarj',
  '/hizmetler/isi-pompasi',
  '/hizmetler/ges-bakim-onarim',
  '/hizmetler/elektrik-altyapi-bakimi',
  '/hizmetler/trafo-isletme-sorumlulugu',
  '/hizmetler/proje-danismanlik',
  '/hizmetler/enerji-danismanlik',
  '/kurumsal',
  '/projelerimiz',
  '/referanslar',
  '/blog',
  '/sss',
  '/tasarruf-hesaplayici',
  '/isi-pompasi-hesaplayici',
  '/iletisim',
  '/kvkk',
  '/neden-biz/muhendislik-altyapisi',
  '/neden-biz/anahtar-teslim-hizmet',
  '/neden-biz/surdurulebilir-enerji',
  '/neden-biz/verimlilik-odakli',
  '/neden-biz/yerel-ve-guvenilir',
  '/neden-biz/onayli-ekipmanlar',
]

function xmlEscape(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

@Injectable()
export class SitemapService {
  constructor(
    @InjectRepository(BlogPost) private blogRepo: Repository<BlogPost>,
    @InjectRepository(Project) private projectRepo: Repository<Project>,
    private config: ConfigService,
    private cache: PublicCacheService,
  ) {}

  private get site(): string {
    return this.config.get<string>('FRONTEND_URL', 'https://renelenerji.com').replace(/\/$/, '')
  }

  // Bot trafiği her seferinde iki sorgu atmasın; bust yok, ≤60sn bayatlık kabul
  generateXml(): Promise<string> {
    return this.cache.wrap('sitemap:xml', () => this.buildXml())
  }

  private async buildXml(): Promise<string> {
    const [posts, projects] = await Promise.all([
      this.blogRepo.find({
        where: { published: true },
        select: ['slug', 'updatedAt', 'publishedAt'],
        order: { publishedAt: 'DESC' },
      }),
      this.projectRepo.find({
        where: { published: true },
        select: ['slug', 'updatedAt'],
        order: { sortOrder: 'ASC' },
      }),
    ])

    const urlTag = (loc: string, lastmod?: Date) => {
      const lastmodTag = lastmod ? `\n    <lastmod>${lastmod.toISOString().split('T')[0]}</lastmod>` : ''
      return `  <url>\n    <loc>${this.site}${xmlEscape(loc)}</loc>${lastmodTag}\n  </url>`
    }

    const staticUrls = STATIC_URLS.map((loc) => urlTag(loc))

    const blogUrls = posts.map((p) => urlTag(`/blog/${p.slug}`, p.updatedAt || p.publishedAt))

    const projectUrls = projects.map((p) => urlTag(`/projelerimiz/${p.slug}`, p.updatedAt))

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticUrls, ...blogUrls, ...projectUrls].join('\n')}
</urlset>`
  }
}
