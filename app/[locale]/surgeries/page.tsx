import React from 'react';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { SurgeriesSection } from '@/components/sections/SurgeriesSection';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { BookingCTA } from '@/components/layout/BookingCTA';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title:
      locale === 'hi'
        ? 'सर्जिकल प्रक्रियाएं एवं जोड़ प्रत्यारोपण | डॉ. गौरव शर्मा'
        : 'Surgical Procedures & Reconstructive Joint Surgery Catalog',
    description:
      locale === 'hi'
        ? 'डॉ. गौरव शर्मा द्वारा ऑर्थोपेडिक सर्जरी: टोटल नी रिप्लेसमेंट (TKR), पार्शियल नी रिप्लेसमेंट, टोटल हिप रिप्लेसमेंट (THR), एसीएल पुनर्निर्माण एवं फ्रैक्चर फिक्सेशन।'
        : 'Detailed catalogue of orthopaedic surgeries by Dr. Gaurav Sharma in Agra: Total Knee Replacement (TKR), Partial UKA, Total Hip Replacement (THR), ACL reconstruction, arthroscopy, and trauma fracture fixation.',
    path: '/surgeries',
    locale: locale as 'en' | 'hi',
  });
}

export default async function SurgeriesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isHi = locale === 'hi';

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            {
              label: isHi ? 'सर्जिकल प्रक्रियाएं' : 'Surgical Procedures',
              href: `/${locale}/surgeries`,
              active: true,
            },
          ]}
        />
      </div>

      <div className="pt-4 pb-2">
        <SurgeriesSection asH1 />
      </div>

      {/* All-Agra & 150km Surgical Catchment AEO Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="rounded-3xl bg-white border border-[#E2DBD0] p-6 sm:p-8 shadow-xs space-y-3">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2744]">
            {isHi
              ? 'संपूर्ण आगरा व आसपास के जिलों हेतु जोड़ प्रत्यारोपण एवं ऑर्थोपेडिक सर्जरी'
              : 'Orthopaedic & Joint Replacement Surgery Across All of Agra & Nearby Districts'}
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            {isHi
              ? 'सिकंदरा, दयालबाग, कमला नगर, खंदारी, संजय प्लेस, ताजगंज, फतेहाबाद रोड, शाहगंज व आगरा कैंट के साथ मथुरा, फिरोजाबाद, हाथरस, अलीगढ़, भरतपुर व धौलपुर से आने वाले मरीजों के लिए डॉ. गौरव शर्मा (MS ऑर्थोपेडिक्स) टोटल नी रिप्लेसमेंट (TKR), पार्शियल नी रिप्लेसमेंट (UKA), टोटल हिप रिप्लेसमेंट (THR), रिवीजन जॉइंट सर्जरी, आर्थ्रोस्कोपी व जटिल फ्रैक्चर सर्जरी (आयुष्मान भारत PM-JAY व कैशलेस TPA सुविधा सहित) करते हैं।'
              : 'Serving patients from Sikandra, Dayalbagh, Kamla Nagar, Khandari, Sanjay Place, Tajganj, Fatehabad Road, Shahganj, Agra Cantt, and nearby districts (Mathura, Firozabad, Hathras, Aligarh, Bharatpur, Dholpur), Dr. Gaurav Sharma performs Total Knee Replacement (TKR), Partial Knee Replacement (UKA), Total Hip Replacement (THR), Revision Arthroplasty, ACL/Shoulder Arthroscopy, and ORIF Trauma Surgery with Day-1 mobilization and Ayushman Bharat (PM-JAY) / cashless TPA support.'}
          </p>
        </div>
      </section>

      <BookingCTA
        concern="surgical-evaluation"
        title={
          isHi
            ? 'सर्जिकल मूल्यांकन अथवा दूसरी निष्पक्ष राय (Second Opinion) लें'
            : 'Request a Surgical Evaluation or Second Opinion'
        }
        subtitle={
          isHi
            ? 'अपनी पुरानी एक्स-रे, सीटी स्कैन या एमआरआई फिल्में सत्यम कॉम्प्लेक्स, सिकंदरा क्लिनिक में निष्पक्ष क्लिनिकल जांच हेतु लाएं।'
            : 'Bring your existing physical X-rays, CT scans, or MRI films to Satyam Complex, Sikandra for an objective, unbiased clinical review.'
        }
      />
    </div>
  );
}
