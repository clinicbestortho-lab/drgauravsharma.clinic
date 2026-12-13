import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { buildMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ClinicLocation } from '@/components/sections/ClinicLocation';
import { BookingCTA } from '@/components/layout/BookingCTA';
import { Badge } from '@/components/ui/Badge';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title:
      locale === 'hi'
        ? 'क्लिनिक का पता व ओपीडी समय | डॉ. गौरव शर्मा'
        : 'Clinic Location & OPD Hours | Dr. Gaurav Sharma',
    description:
      locale === 'hi'
        ? 'सत्यम कॉम्प्लेक्स, सेक्टर 12, 100 फीट रोड, सिकंदरा, आगरा। सोम–रवि 9:30 AM – 9:30 PM। दिशा-निर्देश व संपर्क: +91 97602 30687।'
        : 'Satyam Complex, Sector 12, 100 Feet Road, Sikandra, Agra. Open Mon–Sun, 9:30 AM – 9:30 PM. Call +91 97602 30687 for directions & OPD visit.',
    path: '/clinic',
    locale: locale as 'en' | 'hi',
  });
}

export default async function ClinicPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isHi = locale === 'hi';

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            {
              label: isHi ? 'क्लिनिक स्थान एवं ओपीडी समय' : 'Clinic & OPD Timings',
              href: `${locale === 'en' ? '' : `/${locale}`}/clinic`,
              active: true,
            },
          ]}
        />
      </div>

      <header className="py-12 bg-white border-b border-[#EAE4D9]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge variant="teal" size="sm" className="mb-3">
            {isHi ? 'ओपीडी सुविधाएं एवं समय-सारिणी' : 'Outpatient Facilities & Schedule'}
          </Badge>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F2744] tracking-tight">
            {isHi ? 'क्लिनिक का पता एवं परामर्श समय' : 'Clinic Location & Consultation Hours'}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#475569] leading-relaxed max-w-3xl">
            {isHi
              ? 'सत्यम कॉम्प्लेक्स, सेक्टर 12, 100 फीट रोड, सिकंदरा, आगरा में डॉ. गौरव शर्मा ऑर्थोपेडिक क्लिनिक में परामर्श हेतु आवश्यक सभी दिशा-निर्देश।'
              : 'Everything you need to plan your visit to Dr. Gaurav Sharma Orthopaedic Clinic at Satyam Complex, Sector 12, 100 Feet Road, Sikandra, Agra.'}
          </p>
        </div>
      </header>

      <div className="py-4">
        <ClinicLocation />
      </div>

      <BookingCTA />
    </div>
  );
}
