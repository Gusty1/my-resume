import { MetadataRoute } from 'next';
import { SITE_URL } from '@/constants/site';
import { routing } from '@/i18n/routing';

// sitemap 在 build 時產生，所以這就是部署日期
const lastModified = new Date();

/**
 * 自動產生 sitemap.xml，涵蓋所有語言版本的主要頁面
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/skill', '/portfolio'] as const;

  return routing.locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${SITE_URL}/${locale}${page}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: page === '' ? 1.0 : 0.8,
    }))
  );
}
