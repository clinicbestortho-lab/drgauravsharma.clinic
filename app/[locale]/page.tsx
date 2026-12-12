import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata, localePath } from '@/lib/seo';
import { HeroSection } from '@/components/sections/HeroSection';
import { LazySymptomNavigator } from '@/components/sections/LazySymptomNavigator';
import { MeetDoctor } from '@/components/sections/MeetDoctor';
import { DoctorPhilosophy } from '@/components/sections/DoctorPhilosophy';
import { CredentialsStrip } from '@/components/sections/CredentialsStrip';
import { AreasOfCare } from '@/components/sections/AreasOfCare';
import { SurgeriesSection } from '@/components/sections/SurgeriesSection';
import { VideoGuidance } from '@/components/sections/VideoGuidance';
import { PatientJourney } from '@/components/sections/PatientJourney';
import { PatientStories } from '@/components/sections/PatientStories';
import { ClinicLocation } from '@/components/sections/ClinicLocation';
import { FaqSection } from '@/components/sections/FaqSection';
import { BookingCTA } from '@/components/layout/BookingCTA';
import { QuickCallbackForm } from '@/components/booking/QuickCallbackForm';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title:
      locale === 'hi'
        ? 'हड्डी व जोड़ प्रत्यारोपण सर्जन आगरा | डॉ. गौरव शर्मा'
        : 'Orthopaedic & Joint Replacement Surgeon Agra | Dr. Gaurav Sharma',
    description:
      locale === 'hi'
        ? 'सिकंदरा, आगरा में डॉ. गौरव शर्मा (MS ऑर्थो, UPMC 48757) से परामर्श। घुटना (TKR), कूल्हा (THR), ACL व फ्रैक्चर सर्जरी। OPD ₹500 • उसी दिन एक्स-रे जांच • आयुष्मान व TPA।'
        : 'Consult Dr. Gaurav Sharma (MS Orthopaedics, UPMC 48757) in Sikandra, Agra. TKR, THR, ACL & Fracture Surgery. OPD ₹500 • Same-Day X-Ray Review • Ayushman PM-JAY & TPA.',
    locale: locale as 'en' | 'hi',
    path: '/',
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Symptom Navigator ("Where Does It Hurt?") */}
      <LazySymptomNavigator />

      {/* 3. Meet the Doctor */}
      <MeetDoctor />

      {/* 4. Philosophy ("How We Structure Your Care") */}
      <DoctorPhilosophy />

      {/* 5. Verified Credentials Strip */}
      <CredentialsStrip />

      {/* 6. Areas of Care (Bento Grid) */}
      <AreasOfCare />

      {/* 7. Surgical Procedures (Featured Preview on Home) */}
      <SurgeriesSection limit={6} />

      {/* 7b. Instant Surgical Callback Capture */}
      <section className="py-10 bg-[#FAF8F4] border-b border-[#EAE4D9]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuickCallbackForm
            concern="Joint Replacement / Orthopaedic Surgery"
            hindiConcern="जोड़ प्रत्यारोपण / ऑर्थोपेडिक सर्जरी"
            locale={locale as 'en' | 'hi'}
          />
        </div>
      </section>

      {/* 8. Video Guidance (Hindi Lite-Embed) */}
      <VideoGuidance />

      {/* 9. Patient Care Journey (3 Steps + Conservative Callout) */}
      <PatientJourney />

      {/* 10. Patient Stories (NMC Restricted - Feature Flagged) */}
      <PatientStories />

      {/* 11. Clinic Location & Hours (Click-to-Load Map & Agra Travel Guide) */}
      <ClinicLocation />

      {/* 11b. AEO/GEO Direct Clinical Answers (Agra & 150 km Corridor) */}
      <section className="py-12 bg-white border-b border-[#EAE4D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0D7E8A] mb-2">
              {locale === 'hi' ? 'त्वरित क्लिनिकल मार्गदर्शन • आगरा एवं 150 किमी क्षेत्र' : 'Clinical Quick Reference • Agra & 150 km Corridor'}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2744]">
              {locale === 'hi'
                ? 'सर्जरी, आयुष्मान व एक ही दिन जांच के प्रमुख उत्तर'
                : 'Direct Answers on Joint Surgery, Ayushman & Same-Day Review'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                qEn: 'How soon can patients walk after Total Knee Replacement (TKR) in Agra?',
                qHi: 'आगरा में टोटल नी रिप्लेसमेंट (TKR) के बाद मरीज कितने समय में चलना शुरू करता है?',
                aEn: 'With tissue-sparing subvastus exposure and nerve-block pain protocols, most TKR patients stand and take assisted steps with a walker within 24 hours of surgery, climb stairs by week 3–4, and walk unassisted by week 6–8.',
                aHi: 'टिशू-स्पेयरिंग सबवास्टस तकनीक व आधुनिक दर्द नियंत्रण के साथ अधिकांश TKR मरीज सर्जरी के 24 घंटे के भीतर वॉकर से खड़े होकर चलते हैं, 3–4 सप्ताह में सीढ़ियां चढ़ते हैं और 6–8 सप्ताह में बिना सहारे चलते हैं।',
                href: '/surgeries/total-knee-replacement',
                ctaEn: 'Read TKR Timeline',
                ctaHi: 'TKR रिकवरी समय देखें',
              },
              {
                qEn: 'Total vs Partial Knee Replacement (UKA): Which do you need?',
                qHi: 'पूर्ण (TKR) और आंशिक (पार्शियल UKA) घुटना प्रत्यारोपण में क्या चुनें?',
                aEn: 'When osteoarthritis damages only the inner medial compartment and ligaments (ACL/PCL) remain healthy, Partial Knee Replacement (UKA) preserves native cartilage with a shorter 2–3 day stay. Tricompartmental Grade 4 wear requires TKR.',
                aHi: 'जब घिसाव केवल घुटने के एक हिस्से तक सीमित हो और ACL/PCL लिगामेंट स्वस्थ हों, तब पार्शियल नी रिप्लेसमेंट (UKA) में कम चीरा और 2–3 दिन में छुट्टी होती है। पूरे जोड़ के घिसाव में TKR किया जाता है।',
                href: '/surgeries/partial-knee-replacement',
                ctaEn: 'Compare TKR & UKA',
                ctaHi: 'UKA विवरण पढ़ें',
              },
              {
                qEn: 'Does Dr. Gaurav Sharma accept Ayushman Bharat (PM-JAY) & cashless TPA?',
                qHi: 'क्या सर्जरी हेतु आयुष्मान भारत (PM-JAY) और कैशलेस TPA सुविधा उपलब्ध है?',
                aEn: 'Yes. In-person OPD consultations (₹500) and X-ray/MRI film reviews take place at Satyam Complex, Sector 12, Sikandra. Inpatient surgeries (TKR, THR, ACL, Fracture ORIF) are performed at empanelled Agra hospitals under Ayushman PM-JAY and major TPA panels.',
                aHi: 'जी हां। OPD परामर्श (₹500) व एक्स-रे/MRI जांच सत्यम कॉम्प्लेक्स, सेक्टर 12, सिकंदरा में होती है, जबकि भर्ती होने वाली सर्जरी (TKR, THR, ACL, फ्रैक्चर) आगरा के संबद्ध अस्पतालों में आयुष्मान PM-JAY व TPA पैनल के अंतर्गत की जाती है।',
                href: '/surgeries',
                ctaEn: 'Explore Surgeries & Panels',
                ctaHi: 'सर्जरी सूची देखें',
              },
              {
                qEn: 'Can outstation families (Mathura, Firozabad, Hathras, Aligarh, Bharatpur) finish X-ray review in one day?',
                qHi: 'मथुरा, फिरोजाबाद, हाथरस, अलीगढ़ या भरतपुर के मरीज क्या एक ही दिन में जांच करा सकते हैं?',
                aEn: 'Yes. Located on 100 Feet Road near Guru Ka Taal Flyover (NH-19), outstation patients confirm an OPD slot on WhatsApp (+91 81929 23068) before travelling and complete same-day physical X-ray/MRI film evaluation at our Sikandra clinic.',
                aHi: 'जी हां। NH-19 गुरु का ताल फ्लाईओवर के पास 100 फीट रोड पर स्थित होने के कारण बाहरी मरीज यात्रा से पहले WhatsApp (+91 81929 23068) पर स्लॉट कन्फर्म कर एक ही दिन एक्स-रे/MRI जांच करा सकते हैं।',
                href: '/areas-served/mathura-vrindavan',
                ctaEn: 'View 150 km Travel Guides',
                ctaHi: '150 किमी यात्रा गाइड देखें',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#FAF8F4] border border-[#E2DBD0] p-6 space-y-2.5"
              >
                <h3 className="font-serif text-lg font-bold text-[#0F2744] leading-snug">
                  {locale === 'hi' ? item.qHi : item.qEn}
                </h3>
                <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                  {locale === 'hi' ? item.aHi : item.aEn}
                </p>
                <Link
                  href={localePath(locale, item.href)}
                  className="inline-block text-xs font-semibold text-[#0D7E8A] hover:underline pt-1"
                >
                  {locale === 'hi' ? `${item.ctaHi} →` : `${item.ctaEn} →`}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. FAQ Preview */}
      <FaqSection limit={6} />

      {/* 13. Final Booking CTA */}
      <BookingCTA />
    </>
  );
}
