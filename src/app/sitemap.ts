import type { MetadataRoute } from 'next';
import { getConfig } from '@/lib/config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const { site, navigation } = getConfig();
  return navigation
    .filter((item) => item.type === 'page')
    .map((item) => ({ url: new URL(item.href === '/' ? '/' : `${item.href}/`, site.url).href }));
}
