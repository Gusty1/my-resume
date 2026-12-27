import { getTranslations, setRequestLocale } from 'next-intl/server';
import AnimatedWrapper from '@/components/AnimatedWrapper';
import portfolioJson from '@/data/portfolio/portfolio.json';
import PortfolioList from './PortfolioList';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function PortfolioPage({ params }: Readonly<PageProps>) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('portfolio');

  // 在 Server Component 預先解析翻譯與描述，避免 Client 端需要 useTranslations
  const items = portfolioJson.map((item) => ({
    ...item,
    description: t(item.description as Parameters<typeof t>[0]) || '...',
    altText: t(item.altText as Parameters<typeof t>[0]) || item.title,
  }));

  return (
    <AnimatedWrapper>
      <PortfolioList items={items} linkLabel={t('link')} />
    </AnimatedWrapper>
  );
}
