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
        ? 'जोड़ प्रत्यारोपण व ऑर्थोपेडिक सर्जरी आगरा | डॉ. गौरव शर्मा'
        : 'Knee, Hip & Arthroscopy Surgeries in Agra | Dr. Gaurav Sharma',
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
              href: `${locale === 'en' ? '' : `/${locale}`}/surgeries`,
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

          {/* AI-Extractable Surgical Procedures Comparison Table */}
          <div className="pt-4 overflow-x-auto">
            <h3 className="text-sm sm:text-base font-bold text-[#0F2744] mb-3">
              {isHi
                ? 'प्रमुख ऑर्थोपेडिक सर्जरी तुलना तालिका (अस्पताल में समय व रिकवरी)'
                : 'Quick Comparison: Orthopaedic Surgical Procedures in Agra'}
            </h3>
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#E2DBD0] bg-[#FAF8F4] text-[#0F2744]">
                  <th className="py-2.5 px-3 font-semibold">{isHi ? 'सर्जरी प्रक्रिया' : 'Procedure'}</th>
                  <th className="py-2.5 px-3 font-semibold">{isHi ? 'मुख्य स्थिति' : 'Primary Indication'}</th>
                  <th className="py-2.5 px-3 font-semibold">{isHi ? 'अस्पताल प्रवास' : 'Hospital Stay'}</th>
                  <th className="py-2.5 px-3 font-semibold">{isHi ? 'चलना / रिकवरी' : 'Mobilization'}</th>
                  <th className="py-2.5 px-3 font-semibold">{isHi ? 'बीमा / आयुष्मान' : 'Insurance'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EBE1] text-[#334155]">
                <tr>
                  <td className="py-2.5 px-3 font-medium text-[#0F2744]">{isHi ? 'टोटल नी रिप्लेसमेंट (TKR)' : 'Total Knee Replacement (TKR)'}</td>
                  <td className="py-2.5 px-3">{isHi ? 'ग्रेड 4 गठिया / घुटना घिसाव' : 'Grade 4 tricompartmental osteoarthritis'}</td>
                  <td className="py-2.5 px-3">{isHi ? '3–4 दिन' : '3–4 days'}</td>
                  <td className="py-2.5 px-3">{isHi ? '24–48 घंटे में वॉकर से' : 'Day 1–2 with walker'}</td>
                  <td className="py-2.5 px-3">{isHi ? 'आयुष्मान PM-JAY व TPA' : 'Ayushman PM-JAY & TPA'}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-medium text-[#0F2744]">{isHi ? 'पार्शियल नी रिप्लेसमेंट (UKA)' : 'Partial Knee Replacement (UKA)'}</td>
                  <td className="py-2.5 px-3">{isHi ? 'केवल एक हिस्से का घिसाव' : 'Isolated single-compartment wear'}</td>
                  <td className="py-2.5 px-3">{isHi ? '2–3 दिन' : '2–3 days'}</td>
                  <td className="py-2.5 px-3">{isHi ? '24 घंटे में तेज रिकवरी' : 'Day 1 rapid walking'}</td>
                  <td className="py-2.5 px-3">{isHi ? 'आयुष्मान PM-JAY व TPA' : 'Ayushman PM-JAY & TPA'}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-medium text-[#0F2744]">{isHi ? 'टोटल हिप रिप्लेसमेंट (THR)' : 'Total Hip Replacement (THR)'}</td>
                  <td className="py-2.5 px-3">{isHi ? 'हिप AVN / गंभीर गठिया' : 'Hip AVN (Stage 3/4) & arthritis'}</td>
                  <td className="py-2.5 px-3">{isHi ? '3–4 दिन' : '3–4 days'}</td>
                  <td className="py-2.5 px-3">{isHi ? '24–48 घंटे में खड़ा होना' : 'Day 1–2 assisted standing'}</td>
                  <td className="py-2.5 px-3">{isHi ? 'आयुष्मान PM-JAY व TPA' : 'Ayushman PM-JAY & TPA'}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-medium text-[#0F2744]">{isHi ? 'ACL / कंधा आर्थ्रोस्कोपी' : 'ACL & Shoulder Arthroscopy'}</td>
                  <td className="py-2.5 px-3">{isHi ? 'लिगामेंट व रोटेटर कफ टियर' : 'ACL/PCL, meniscus & rotator cuff tear'}</td>
                  <td className="py-2.5 px-3">{isHi ? '1–2 दिन' : '1–2 days'}</td>
                  <td className="py-2.5 px-3">{isHi ? 'उसी/अगले दिन हल्की चाल' : 'Same/next day mobilization'}</td>
                  <td className="py-2.5 px-3">{isHi ? 'आयुष्मान PM-JAY व TPA' : 'Ayushman PM-JAY & TPA'}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-medium text-[#0F2744]">{isHi ? 'फ्रैक्चर फिक्सेशन (ORIF / नेलिंग)' : 'Fracture Fixation (ORIF / Nailing)'}</td>
                  <td className="py-2.5 px-3">{isHi ? 'आपातकालीन व जटिल फ्रैक्चर' : 'Acute & intra-articular fractures'}</td>
                  <td className="py-2.5 px-3">{isHi ? '2–4 दिन' : '2–4 days'}</td>
                  <td className="py-2.5 px-3">{isHi ? '24/7 आपातकालीन सर्जरी' : '24/7 emergency fixation'}</td>
                  <td className="py-2.5 px-3">{isHi ? 'आयुष्मान PM-JAY व TPA' : 'Ayushman PM-JAY & TPA'}</td>
                </tr>
              </tbody>
            </table>
          </div>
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
