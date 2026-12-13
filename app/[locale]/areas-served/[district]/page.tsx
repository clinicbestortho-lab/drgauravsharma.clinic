import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { REGIONAL_CORRIDORS } from '@/content/regional';
import { SURGERIES } from '@/content/surgeries';
import { CLINIC_CONTACT, CLINIC_LOCATION } from '@/lib/clinic';
import {
  buildLocalSnippet,
  buildMetadata,
  getClinicJsonLd,
  getFaqPageJsonLd,
  localePath,
} from '@/lib/seo';
import { routing } from '@/i18n/routing';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { QuickCallbackForm } from '@/components/booking/QuickCallbackForm';
import {
  MapPin,
  Clock,
  Navigation,
  Phone,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export function generateStaticParams() {
  const params: { locale: string; district: string }[] = [];
  routing.locales.forEach((locale) => {
    REGIONAL_CORRIDORS.forEach((corridor) => {
      params.push({ locale, district: corridor.slug });
    });
  });
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; district: string }>;
}): Promise<Metadata> {
  const { locale, district } = await params;
  const corridor = REGIONAL_CORRIDORS.find((c) => c.slug === district);
  if (!corridor) return {};

  const isHi = locale === 'hi';
  const cityName = isHi ? corridor.hindiName : corridor.name;
  const desc = buildLocalSnippet(
    isHi ? corridor.hindiOutstationSummary : corridor.outstationSummary,
    isHi
      ? `${cityName} के मरीजों के लिए आगरा में डॉ. गौरव शर्मा (MS ऑर्थो) द्वारा जोड़ व हड्डी सर्जरी।`
      : `Orthopaedic & Joint Replacement Surgery in Agra for ${cityName} patients by Dr. Gaurav Sharma.`,
    isHi ? 'OPD ₹500 • आयुष्मान PM-JAY व TPA।' : 'OPD ₹500 • Ayushman PM-JAY & TPA.'
  );

  const meta = buildMetadata({
    title: isHi
      ? `${cityName} के पास हड्डी व घुटना सर्जन | डॉ. गौरव शर्मा`
      : `Knee & Bone Surgeon Near ${cityName} | Dr. Gaurav Sharma`,
    description: desc,
    path: `/areas-served/${corridor.slug}`,
    locale: locale as 'en' | 'hi',
  });

  return {
    ...meta,
    keywords: [...(Array.isArray(meta.keywords) ? meta.keywords : []), ...corridor.keywords],
  };
}

export default async function RegionalCorridorPage({
  params,
}: {
  params: Promise<{ locale: string; district: string }>;
}) {
  const { locale, district } = await params;
  const isHi = locale === 'hi';
  const corridor = REGIONAL_CORRIDORS.find((c) => c.slug === district);
  if (!corridor) notFound();

  const cityName = isHi ? corridor.hindiName : corridor.name;
  const featuredSurgeries = SURGERIES.filter((s) =>
    [
      'total-knee-replacement',
      'partial-knee-replacement',
      'total-hip-replacement',
      'acl-pcl-reconstruction',
      'orif-locking-plates',
      'bipolar-hemiarthroplasty',
    ].includes(s.slug)
  );

  const regionalFaqs = [
    {
      id: `faq-${corridor.slug}-travel`,
      category: 'General' as const,
      question: `How can patients from ${corridor.name} reach Dr. Gaurav Sharma Orthopaedic Clinic in Agra?`,
      hindiQuestion: `${corridor.hindiName} से डॉ. गौरव शर्मा ऑर्थोपेडिक क्लिनिक, आगरा कैसे पहुंचें?`,
      answer: `${corridor.highwayRoute} Travel time is ${corridor.travelTime} (${corridor.distanceKm}). Satyam Complex, Sector 12, 100 Feet Road, Sikandra (Plus Code: ${CLINIC_LOCATION.plusCode}) is opposite Hotel Bhawna Clarks Inn, adjacent to Paras Pearls Mall.`,
      hindiAnswer: `${corridor.hindiHighwayRoute} यात्रा समय: ${corridor.hindiTravelTime} (${corridor.distanceKm})। सत्यम कॉम्प्लेक्स, सेक्टर 12, 100 फीट रोड, सिकंदरा (Plus Code: ${CLINIC_LOCATION.plusCode}) होटल भावना क्लार्क्स इन के सामने स्थित है।`,
      doctorReviewFlag: false,
    },
    {
      id: `faq-${corridor.slug}-sameday`,
      category: 'General' as const,
      question: `Can patients from ${corridor.name} get same-day X-ray review and Ayushman / TPA surgery in Agra?`,
      hindiQuestion: `क्या ${corridor.hindiName} के मरीजों को उसी दिन एक्स-रे जांच और आयुष्मान / TPA सर्जरी की सुविधा मिलती है?`,
      answer: `Yes. Confirm your OPD slot on WhatsApp (+91 81929 23068) before travelling from ${corridor.name}. OPD fee is ₹500 including physical X-ray/MRI film evaluation, and inpatient surgeries (TKR, THR, ACL, Fracture ORIF) are performed at empanelled Agra hospitals with Ayushman Bharat PM-JAY & cashless TPA support.`,
      hindiAnswer: `जी हां। ${corridor.hindiName} से चलने से पहले व्हाट्सएप (+91 81929 23068) पर स्लॉट कन्फर्म करें। ओपीडी शुल्क ₹500 में प्रत्यक्ष एक्स-रे/MRI जांच शामिल है, और आयुष्मान भारत PM-JAY व कैशलेस TPA के साथ आगरा के संबद्ध अस्पतालों में सर्जरी की जाती है।`,
      doctorReviewFlag: false,
    },
  ];

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getClinicJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFaqPageJsonLd(regionalFaqs, locale as 'en' | 'hi')),
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            {
              label: isHi ? 'सर्जरी व उपचार' : 'Surgeries',
              href: localePath(locale, '/surgeries'),
            },
            {
              label: cityName,
              href: localePath(locale, `/areas-served/${corridor.slug}`),
              active: true,
            },
          ]}
        />
      </div>

      <header className="py-12 md:py-16 bg-white border-b border-[#EAE4D9]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="teal" size="sm">
              {corridor.distanceKm} • {isHi ? corridor.hindiTravelTime : corridor.travelTime}
            </Badge>
            <Badge variant="outline" size="sm">
              {isHi ? 'उसी दिन एक्स-रे जांच • आयुष्मान PM-JAY व TPA' : 'Same-Day X-Ray Review • Ayushman PM-JAY & TPA'}
            </Badge>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F2744] leading-tight">
            {isHi
              ? `${cityName} के मरीजों के लिए आगरा में हड्डी व जोड़ प्रत्यारोपण सर्जरी`
              : `Orthopaedic & Joint Replacement Surgery in Agra for ${cityName} Patients`}
          </h1>

          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            {isHi ? corridor.hindiOutstationSummary : corridor.outstationSummary}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button
              href={`https://wa.me/${CLINIC_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                isHi
                  ? `नमस्ते, मैं ${corridor.hindiName} से परामर्श व सर्जरी जानकारी के लिए संपर्क कर रहा/रही हूँ।`
                  : `Hello, I am travelling from ${corridor.name} for an orthopaedic / surgical consultation.`
              )}`}
              isExternal
              variant="primary"
              size="lg"
              className="font-semibold"
            >
              <MessageSquare className="w-4 h-4 mr-1.5" />
              {isHi ? 'यात्रा से पहले WhatsApp स्लॉट कन्फर्म करें' : 'Confirm OPD Slot on WhatsApp'}
            </Button>
            <Button
              href={`tel:${CLINIC_CONTACT.primaryPhone}`}
              isExternal
              variant="secondary"
              size="lg"
              className="font-semibold"
            >
              <Phone className="w-4 h-4 mr-1.5" />
              {CLINIC_CONTACT.displayPhone}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Travel & Route Box */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-[#E2DBD0] p-6 shadow-xs space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#0F2744] flex items-center gap-2">
              <Navigation className="w-5 h-5 text-[#0D7E8A]" />
              {isHi ? `${cityName} से आने का मार्ग` : `Travelling from ${cityName}`}
            </h2>
            <p className="text-sm text-[#334155] leading-relaxed">
              {isHi ? corridor.hindiHighwayRoute : corridor.highwayRoute}
            </p>
            <p className="text-xs text-[#475569]">
              <strong className="text-[#0F2744]">
                {isHi ? 'प्रमुख क्षेत्र:' : 'Areas Covered:'}
              </strong>{' '}
              {isHi ? corridor.hindiLandmarksCovered : corridor.landmarksCovered}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={CLINIC_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D7E8A] hover:underline"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {isHi
                    ? `गूगल मैप्स (Plus Code: ${CLINIC_LOCATION.plusCode})`
                    : `Open Dr Gaurav Sharma Ortho on Google Maps (${CLINIC_LOCATION.plusCode})`}
                </span>
              </a>
              <a
                href={CLINIC_LOCATION.appleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2744] hover:text-[#0D7E8A] hover:underline"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{isHi ? 'Apple मैप्स (iPhone)' : 'Apple Maps (iPhone)'}</span>
              </a>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#E2DBD0] p-6 shadow-xs space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#0F2744] flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#0D7E8A]" />
              {isHi ? 'ओपीडी समय व शुल्क' : 'OPD Schedule & Fee'}
            </h2>
            <ul className="text-sm text-[#334155] space-y-1.5">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D7E8A] mt-0.5 shrink-0" />
                <span>
                  {isHi
                    ? 'सोमवार से रविवार: सुबह 09:30 – रात 09:30 (प्रतिदिन खुला)'
                    : 'Mon–Sun: 09:30 AM – 09:30 PM (Open All 7 Days)'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D7E8A] mt-0.5 shrink-0" />
                <span>
                  {isHi
                    ? 'रविवार को भी पूरे दिन सुबह 09:30 से रात 09:30 तक परामर्श उपलब्ध'
                    : 'Full-day Sunday consultations available (09:30 AM – 09:30 PM)'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0D7E8A] mt-0.5 shrink-0" />
                <span>
                  {isHi
                    ? 'OPD शुल्क ₹500 (प्रत्यक्ष एक्स-रे/MRI जांच सहित) • सर्जरी हेतु आयुष्मान भारत व TPA पैनल'
                    : 'OPD ₹500 (includes physical X-ray/MRI film review) • Ayushman PM-JAY & TPA surgical panels'}
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Surgical Procedures Available */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#0F2744]">
            {isHi
              ? 'आगरा में उपलब्ध प्रमुख ऑर्थोपेडिक सर्जरी'
              : 'Key Orthopaedic Surgeries Performed by Dr. Gaurav Sharma'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredSurgeries.map((surg) => (
              <Link
                key={surg.slug}
                href={localePath(locale, `/surgeries/${surg.slug}`)}
                className="group bg-white rounded-2xl border border-[#E2DBD0] hover:border-[#0D7E8A] p-5 shadow-2xs transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <h3 className="font-serif font-bold text-[#0F2744] group-hover:text-[#0D7E8A] transition-colors">
                    {isHi && surg.hindiShortTitle ? surg.hindiShortTitle : surg.shortTitle}
                  </h3>
                  <p className="text-xs text-[#475569] mt-1.5 line-clamp-2">
                    {isHi && surg.hindiSummary ? surg.hindiSummary : surg.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D7E8A]">
                  {isHi ? 'प्रक्रिया व रिकवरी देखें' : 'View Procedure & Recovery'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Inline Surgical Callback Lead Capture */}
        <QuickCallbackForm
          concern={`${corridor.name} Surgical Inquiry`}
          hindiConcern={`${corridor.hindiName} सर्जरी परामर्श`}
          locale={locale as 'en' | 'hi'}
        />
      </main>
    </div>
  );
}
