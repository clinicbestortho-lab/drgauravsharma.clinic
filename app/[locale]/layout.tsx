import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing, Locale } from '@/i18n/routing';
import { fontPlayfair, fontJakarta, fontDevanagari } from '@/lib/fonts';
import { buildMetadata, getClinicJsonLd, getPhysicianJsonLd, getWebSiteJsonLd } from '@/lib/seo';
import { TopUtilityStrip } from '@/components/layout/TopUtilityStrip';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileStickyBar } from '@/components/layout/MobileStickyBar';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '@/app/globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isHi = locale === 'hi';

  return buildMetadata({
    title: isHi
      ? 'डॉ. गौरव शर्मा ऑर्थोपेडिक क्लिनिक | सिकंदरा, आगरा'
      : 'Orthopaedic Clinic Sikandra, Agra | Dr. Gaurav Sharma',
    description: isHi
      ? 'सिकंदरा, आगरा में डॉ. गौरव शर्मा (MBBS 2003, MS ऑर्थोपेडिक्स 2008; पंजी. 48757) द्वारा हड्डी, घुटना, कूल्हा, आर्थ्रोस्कोपी व फ्रैक्चर परामर्श।'
      : 'Dr. Gaurav Sharma (MBBS 2003, MS Orthopaedics 2008; Reg. 48757) in Sikandra, Agra. Knee, hip, arthroscopy, spine & fracture consultation Mon–Sun.',
    locale: locale as 'en' | 'hi',
  });
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const isHi = locale === 'hi';
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${fontPlayfair.variable} ${fontJakarta.variable} ${fontDevanagari.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        {/* Global WebSite, Clinic & Physician Structured Data (JSON-LD @id linked) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getWebSiteJsonLd()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getClinicJsonLd()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getPhysicianJsonLd()),
          }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col justify-between selection:bg-[#0D7E8A] selection:text-white">
        <a href="#main-content" className="skip-link">
          {isHi ? 'मुख्य सामग्री पर जाएं' : 'Skip to main clinical content'}
        </a>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <div className="flex flex-col min-h-screen">
            <TopUtilityStrip />
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <MobileStickyBar />
          </div>
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
