import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { ColorSchemeScript, createTheme, mantineHtmlProps, MantineProvider } from '@mantine/core';
import { SITE_NAME, SITE_URL } from '@/constants/site';
import { routing } from '@/i18n/routing';
import MobileNavbar from './MobileNavbar';

import '@mantine/core/styles.css';

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

interface MetadataProps {
  params: Promise<{ locale: string }>;
}

// build 時就產生所有頁面：SSR 錯誤會直接讓 build 失敗，不會等到訪客打開才出現
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));
// 不在 routing.locales 的網址（例如 /foo.txt）回 404
export const dynamicParams = false;

export async function generateMetadata({ params }: MetadataProps) {
  // 在函式內部 await params 來取得 locale
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    // 讓 opengraph-image 等相對路徑輸出成完整網址，社群平台才抓得到預覽圖
    metadataBase: new URL(SITE_URL),
    title: t('title') || 'Gray Resume',
    description: t('description') || 'Personal resume website.',
    openGraph: {
      title: t('title') || 'Gray Resume',
      description: t('description') || 'Personal resume website.',
      type: 'website',
      locale,
      url: `${SITE_URL}/${locale}`,
      siteName: SITE_NAME,
    },
  };
}

// 全域主題設定：統一圓角、主色調
const theme = createTheme({
  primaryColor: 'cyan',
  defaultRadius: 'md',
  // Mantine 9.8 起按鈕類元件的游標改由 cursorType 決定（預設 default），明確指定為手指
  cursorType: 'pointer',
  headings: {
    fontWeight: '600',
  },
});

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = await params; //最新版要用await的寫法
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
        <link rel="shortcut icon" href="/favicon.svg" />
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no"
        />
      </head>
      <body>
        <MantineProvider theme={theme}>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <MobileNavbar>{children}</MobileNavbar>
          </NextIntlClientProvider>
        </MantineProvider>
      </body>
    </html>
  );
}
