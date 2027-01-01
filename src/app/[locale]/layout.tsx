import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/components/seo/JsonLd';
import "../globals.css"
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-jakarta',
  display: 'swap',
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://angelikakowalska.com';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isPl = locale === 'pl';

  return {
    metadataBase: new URL(SITE_URL),
    title: isPl
      ? 'Angelika Kowalska | Zarządzanie Rezydencjami, Housekeeping i Prywatny Catering'
      : 'Angelika Kowalska | Private Estate Management, Housekeeping & Catering',
    description: isPl
      ? 'Luksusowy housekeeping, opieka nad rezydencjami, sprzątanie pobudowlane i prywatny catering. Polska, Francja, Monako. Pełna dyskrecja (NDA).'
      : 'Luxury housekeeping, private estate management, post-construction care, and private catering across Poland, France, and Monaco. Strict NDA discretion.',
    alternates: {
      canonical: `/${locale}`,
      languages: {
        pl: '/pl',
        en: '/en',
      },
    },
  };
}


export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) {
    redirect(`/${routing.defaultLocale}`);
  }


  const messages = await getMessages();
  const tNav = await getTranslations('nav');

  return (
    <html lang={locale} className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-obsidian text-linen">
        <JsonLd/>
        <a
          href="#main-content"
          className="px-4 py-3 text-xs font-semibold tracking-widest uppercase sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded bg-chartreuse text-obsidian"
        >
          {tNav('skipToContent')}
        </a>

        <NextIntlClientProvider messages={messages}>
        <SmoothScrollProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer/>
        </SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
