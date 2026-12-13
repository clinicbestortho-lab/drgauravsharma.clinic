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
        ? 'सिकंदरा, आगरा में डॉ. गौरव शर्मा (M.B.B.S. 2003, M.S. ऑर्थोपेडिक्स 2008, पंजी. 48757) से हड्डी व जोड़ परामर्श। सोमवार–रविवार, सुबह 09:30 – रात 09:30। कॉल: +91 97602 30687।'
        : 'Consult Dr. Gaurav Sharma (M.B.B.S. 2003, M.S. Orthopaedics 2008; Reg. 48757) at Satyam Complex, Sikandra, Agra. Open Mon–Sun, 9:30 AM–9:30 PM. Call +91 97602 30687.',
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

      {/* 11b. AEO/GEO Direct Clinical Answers (Agra & Surrounding Districts) */}
      <section className="py-12 bg-white border-b border-[#EAE4D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0D7E8A] mb-2">
              {locale === 'hi' ? 'त्वरित क्लिनिकल मार्गदर्शन • आगरा एवं आसपास के जिले' : 'Clinical Quick Reference • Agra & Surrounding Districts'}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2744]">
              {locale === 'hi'
                ? 'परामर्श, जांच और ऑर्थोपेडिक देखभाल के प्रमुख उत्तर'
                : 'Direct Answers on Orthopaedic Consultations & Care'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                qEn: 'How is recovery planned after Total Knee Replacement (TKR)?',
                qHi: 'टोटल नी रिप्लेसमेंट (TKR) के बाद रिकवरी योजना कैसे तय की जाती है?',
                aEn: 'Following detailed physical joint examination and weight-bearing X-ray correlation, Dr. Sharma outlines a structured physiotherapy and walker-assisted mobilization plan tailored to the patient’s general health and bone alignment.',
                aHi: 'प्रत्यक्ष शारीरिक परीक्षण और एक्स-रे समीक्षा के बाद, मरीज के स्वास्थ्य व हड्डी की स्थिति के अनुसार चरणबद्ध फिजियोथेरेपी और सुरक्षित वॉकर अभ्यास की योजना समझाई जाती है।',
                href: '/surgeries/total-knee-replacement',
                ctaEn: 'Read TKR Guide',
                ctaHi: 'TKR मार्गदर्शन पढ़ें',
              },
              {
                qEn: 'Total vs Partial Knee Replacement (UKA): How is candidacy decided?',
                qHi: 'पूर्ण (TKR) और आंशिक (पार्शियल UKA) घुटना प्रत्यारोपण का निर्णय कैसे होता है?',
                aEn: 'Suitability depends strictly on in-person clinical examination and imaging findings—such as whether wear is limited to a single compartment with intact ligaments (UKA) or involves multiple compartments (TKR).',
                aHi: 'उपयुक्त विकल्प का निर्णय केवल प्रत्यक्ष जांच व एक्स-रे/MRI के आधार पर किया जाता है—कि घिसाव एक हिस्से तक सीमित है (UKA) या पूरे जोड़ में फैला है (TKR)।',
                href: '/surgeries/partial-knee-replacement',
                ctaEn: 'Compare TKR & UKA',
                ctaHi: 'UKA विवरण पढ़ें',
              },
              {
                qEn: 'What are the OPD hours and location in Sikandra, Agra?',
                qHi: 'सिकंदरा, आगरा क्लिनिक का पता और ओपीडी समय क्या है?',
                aEn: 'Dr. Gaurav Sharma Orthopaedic Clinic at Satyam Complex, Sector 12, 100 Feet Road (Opposite Hotel Bhawna Clarks Inn), Sikandra, Agra is open Monday through Sunday from 09:30 AM to 09:30 PM. Call +91 97602 30687 to schedule.',
                aHi: 'डॉ. गौरव शर्मा ऑर्थोपेडिक क्लिनिक (सत्यम कॉम्प्लेक्स, सेक्टर 12, 100 फीट रोड, होटल भावना क्लार्क्स इन के सामने, सिकंदरा, आगरा) सोमवार से रविवार सुबह 09:30 से रात 09:30 बजे तक खुला रहता है। अपॉइंटमेंट हेतु +91 97602 30687 पर कॉल करें।',
                href: '/contact',
                ctaEn: 'Book OPD Slot',
                ctaHi: 'ओपीडी स्लॉट बुक करें',
              },
              {
                qEn: 'Can outstation patients confirm an OPD slot before travelling to Agra?',
                qHi: 'क्या बाहर के मरीज आगरा आने से पहले अपना ओपीडी समय कन्फर्म कर सकते हैं?',
                aEn: 'Yes. Located on 100 Feet Road near Guru Ka Taal Flyover (NH-19), outstation patients can call or message +91 97602 30687 before travelling and bring existing X-ray or MRI films for in-person clinical evaluation.',
                aHi: 'जी हां। NH-19 गुरु का ताल फ्लाईओवर के पास 100 फीट रोड पर स्थित होने के कारण बाहर से आने वाले मरीज यात्रा से पहले +91 97602 30687 पर समय कन्फर्म कर सकते हैं और अपनी एक्स-रे/MRI रिपोर्ट साथ ला सकते हैं।',
                href: '/areas-served/mathura-vrindavan',
                ctaEn: 'View Travel Directions',
                ctaHi: 'यात्रा मार्ग देखें',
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
