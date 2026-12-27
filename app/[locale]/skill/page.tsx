import { getTranslations, setRequestLocale } from 'next-intl/server';
import skillJson from '@/data/skill/skill.json';
import SkillContent from './SkillContent';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function SkillPage({ params }: Readonly<PageProps>) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('skill');

  // 在 Server Component 預先解析翻譯，避免 Client 端需要 useTranslations
  const items = skillJson.map((item) => ({
    ...item,
    translatedTitle: item.title === 'Japanese' ? t('japanese') : item.title,
    translatedDesc: t(item.description as Parameters<typeof t>[0]) || '...',
  }));

  const categoryLabels: Record<string, string> = {
    frontend: t('categoryFrontend'),
    backend: t('categoryBackend'),
    mobile: t('categoryMobile'),
    other: t('categoryOther'),
  };

  return <SkillContent categoryLabels={categoryLabels} items={items} />;
}
