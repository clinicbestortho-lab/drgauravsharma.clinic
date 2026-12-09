import React from 'react';
import type { Metadata } from 'next';
import { DOCTOR_PROFILE } from '@/lib/clinic';
import { buildMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';
import { BookingCTA } from '@/components/layout/BookingCTA';
import {
  ShieldCheck,
  Award,
  GraduationCap,
  Building2,
  FileCheck2,
} from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title:
      locale === 'hi'
        ? 'प्रमाणित डिग्रियाँ एवं चिकित्सा पंजीकरण | डॉ. गौरव शर्मा'
        : 'Doctor Credentials & Medical Registration Verification | Dr. Gaurav Sharma',
    description:
      locale === 'hi'
        ? 'डॉ. गौरव शर्मा के आधिकारिक चिकित्सा प्रमाण पत्र एवं डिग्रियां: यूपी मेडिकल काउंसिल पंजीकरण 48757/05/04/2004, MCI-201(34)/2004-IMR/12783, एम.बी.बी.एस. (2003, डॉ. बी.आर. अंबेडकर वि.वि./SNMC आगरा), एम.एस. हड्डी रोग (2008, बुंदेलखंड वि.वि./MLB झांसी), पूर्व असिस्टेंट प्रोफेसर (एफ.एच. मेडिकल कॉलेज, टूंडला)।'
        : 'Official credentials, medical registrations, and qualifications of Dr. Gaurav Sharma: UPMC/MCI Reg. 48757/05/04/2004, MBBS (2003, Dr. B.R. Ambedkar Univ. / SNMC Agra), MS Orthopaedics (2008, Bundelkhand Univ. / MLB Medical College Jhansi), Ex-Assistant Professor (F.H. Medical College, Tundla).',
    path: '/credentials',
    locale: locale as 'en' | 'hi',
  });
}

export default async function CredentialsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isHi = locale === 'hi';

  const credentials = isHi
    ? [
        {
          title: 'राज्य व राष्ट्रीय चिकित्सा परिषद पंजीकरण',
          authority: 'उत्तर प्रदेश मेडिकल काउंसिल (UPMC) एवं भारतीय चिकित्सा परिषद (MCI / NMC)',
          registrationNumber: `पंजीकरण: 48757/05/04/2004 • MCI-201(34)/2004-IMR/12783`,
          year: 'सक्रिय एवं सत्यापित (05/04/2004)',
          icon: ShieldCheck,
          details:
            'उत्तर प्रदेश मेडिकल काउंसिल (48757/05/04/2004) एवं मेडिकल काउंसिल ऑफ इंडिया (MCI-201(34)/2004-IMR/12783) के अंतर्गत पंजीकृत। राष्ट्रीय चिकित्सा आयोग (NMC) के मानकों के अनुसार पूरे भारत में ऑर्थोपेडिक एवं जॉइंट रिप्लेसमेंट सर्जन के रूप में अधिकृत।',
        },
        {
          title: 'मास्टर ऑफ सर्जरी — एम.एस. (ऑर्थोपेडिक्स)',
          authority: 'बुंदेलखंड विश्वविद्यालय / महारानी लक्ष्मीबाई (MLB) मेडिकल कॉलेज, झांसी',
          registrationNumber: 'शोध विषय: घुटने की डायग्नोस्टिक आर्थ्रोस्कोपी एवं लैवेज',
          year: 'स्नातकोत्तर (2008)',
          icon: Award,
          details:
            'बुंदेलखंड विश्वविद्यालय (MLB मेडिकल कॉलेज, झांसी) से 2008 में एम.एस. (ऑर्थोपेडिक्स) पूर्ण किया। प्रमुख स्नातकोत्तर शोध: "Diagnostic Arthroscopy of Knee Joint and Arthroscopic Lavage"। जोड़ प्रत्यारोपण (TKR/THR), आर्थ्रोस्कोपी एवं जटिल फ्रैक्चर फिक्सेशन में गहन सर्जिकल प्रशिक्षण।',
        },
        {
          title: 'बैचलर ऑफ मेडिसिन एंड बैचलर ऑफ सर्जरी (M.B.B.S.)',
          authority: 'डॉ. बी.आर. अंबेडकर विश्वविद्यालय / सरोजिनी नायडू मेडिकल कॉलेज (SNMC), आगरा',
          registrationNumber: 'प्राथमिक चिकित्सा उपाधि',
          year: 'स्नातक उपाधि (2003)',
          icon: GraduationCap,
          details:
            'डॉ. भीमराव अंबेडकर विश्वविद्यालय (SNMC, आगरा) से 2003 में एम.बी.बी.एस. पूर्ण किया, जिसमें आपातकालीन चिकित्सा, सामान्य सर्जरी व मस्कुलोस्केलेटल एनाटॉमी का व्यापक क्लिनिकल प्रशिक्षण सम्मिलित है।',
        },
        {
          title: 'शैक्षणिक एवं अस्पताल कंसल्टेंट अनुभव',
          authority: 'एफ.एच. मेडिकल कॉलेज, टूंडला एवं आगरा के प्रमुख अस्पताल',
          registrationNumber: 'पूर्व असिस्टेंट प्रोफेसर एवं कंसल्टेंट ऑर्थोपेडिक सर्जन',
          year: '2009 से निरंतर',
          icon: Building2,
          details:
            'एफ.एच. मेडिकल कॉलेज, टूंडला में असिस्टेंट प्रोफेसर (ऑर्थोपेडिक्स) के रूप में शैक्षणिक सेवाएं दीं। साथ ही आगरा में शांति मांगलिक अस्पताल (2009–2010), हेरिटेज अस्पताल एवं मूलचंद अस्पताल (2016–2019) में ऑर्थोपेडिक कंसल्टेंट के रूप में कार्य किया।',
        },
        {
          title: 'चिकित्सा संघ सदस्यता एवं विशेष सर्जिकल कार्यशालाएं',
          authority: 'IOA (LM9633) • UPOA (12818) • IMA • आगरा ऑर्थोपेडिक सोसाइटी',
          registrationNumber: 'IMA: UP/8737/3/596/146544/2009-10/L',
          year: 'आजीवन सदस्य एवं कार्यशालाएं',
          icon: FileCheck2,
          details:
            'इंडियन ऑर्थोपेडिक एसोसिएशन (LM9633), यू.पी. ऑर्थोपेडिक एसोसिएशन (12818), आईएमए व आगरा ऑर्थोपेडिक सोसाइटी के सदस्य। प्रमुख कार्यशालाएं: कैडेवरिक आर्थ्रोस्कोपी (कोलकाता 2006), फ्रैक्चर नेक फीमर (ग्वालियर 2006), स्पाइनल इंस्ट्रूमेंटेशन (AMU अलीगढ़ 2008), यूपी पीजी इंस्ट्रक्शनल कोर्स (झांसी 2007) एवं AAOS (2011)।',
        },
      ]
    : [
        {
          title: 'State & National Medical Council Registration',
          authority: 'U.P. Medical Council (UPMC) & Medical Council of India (MCI / NMC)',
          registrationNumber: 'Reg. 48757/05/04/2004 • MCI-201(34)/2004-IMR/12783',
          year: 'Active & Verified (05/04/2004)',
          icon: ShieldCheck,
          details:
            'Registered with the Uttar Pradesh Medical Council (48757/05/04/2004) and Medical Council of India (MCI-201(34)/2004-IMR/12783), entitled to practice as a Consultant Orthopaedic & Joint Replacement Surgeon across India under NMC regulations.',
        },
        {
          title: 'Master of Surgery (M.S. Orthopaedics)',
          authority: 'Bundelkhand University / Maharani Laxmi Bai (MLB) Medical College, Jhansi',
          registrationNumber: 'Thesis: Diagnostic Arthroscopy of Knee Joint and Arthroscopic Lavage',
          year: 'Postgraduate (2008)',
          icon: Award,
          details:
            'Completed M.S. in Orthopaedics from Bundelkhand University (M.L.B. Medical College, Jhansi) in 2008 with thesis research on Diagnostic Arthroscopy of Knee Joint and Arthroscopic Lavage, alongside intensive residency training in joint replacement, fracture fixation, and reconstructive surgery.',
        },
        {
          title: 'Bachelor of Medicine & Bachelor of Surgery (M.B.B.S.)',
          authority: 'Dr. B.R. Ambedkar University / Sarojini Naidu Medical College (SNMC), Agra',
          registrationNumber: 'Primary Medical Qualification',
          year: 'Graduation (2003)',
          icon: GraduationCap,
          details:
            'Completed undergraduate medical graduation (M.B.B.S.) from Dr. B.R. Ambedkar University (SNMC), Agra in 2003 across general surgery, emergency medicine, and musculoskeletal clinical rotations.',
        },
        {
          title: 'Academic Faculty & Hospital Consultant Tenures',
          authority: 'F.H. Medical College, Tundla & Major Agra Hospitals',
          registrationNumber: 'Ex-Assistant Professor & Consultant Orthopaedic Surgeon',
          year: '2009 – Present',
          icon: Building2,
          details:
            'Served as Assistant Professor (Orthopaedics) at F.H. Medical College, Tundla. Previously worked as Orthopaedic Consultant at Shanti Manglic Hospital, Agra (2009–2010), Heritage Hospital, Agra, and Moolchand Hospital, Agra (2016–2019).',
        },
        {
          title: 'Medical Society Memberships & Surgical Workshops',
          authority: 'IOA (LM9633) • UPOA (12818) • IMA • Agra Orthopaedic Society',
          registrationNumber: 'IMA No. UP/8737/3/596/146544/2009-10/L',
          year: 'Life Member & CME Training',
          icon: FileCheck2,
          details:
            'Life Member of Indian Orthopaedic Association (LM9633), U.P. Orthopaedic Association (12818), Indian Medical Association, and Agra Orthopaedic Society. Completed Cadaveric Arthroscopy Workshop (Kolkata, Oct 2006), Fracture Neck Femur Workshop (Gwalior, Oct 2006), U.P. PG Instructional Course (MLB Jhansi, Nov 2007), Spinal Instrumentation Workshop (J.N. Medical College, AMU Aligarh, Feb 2008), and AAOS Trans-Educating Progressing (2011).',
        },
      ];

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            {
              label: isHi ? 'प्रमाणित चिकित्सा योग्यता' : 'Doctor Credentials',
              href: `${locale === 'en' ? '' : `/${locale}`}/credentials`,
              active: true,
            },
          ]}
        />
      </div>

      {/* Hero Header */}
      <header className="py-12 md:py-16 bg-white border-b border-[#EAE4D9]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge variant="teal" size="sm" className="mb-3">
            {isHi ? 'मेडिकल काउंसिल पारदर्शिता' : 'Medical Council Transparency'}
          </Badge>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F2744] tracking-tight leading-tight">
            {isHi ? 'प्रमाणित योग्यता एवं चिकित्सा पंजीकरण' : 'Verified Credentials & Academic Qualifications'}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed max-w-3xl">
            {isHi
              ? 'चिकित्सा पद्धति में पारदर्शिता ही मरीज के विश्वास का मुख्य आधार है। नीचे डॉ. गौरव शर्मा के वैधानिक पंजीकरण, स्नातकोत्तर सर्जिकल डिग्री एवं शैक्षणिक अनुभव का विवरण दिया गया है।'
              : 'In medical practice, transparency is the cornerstone of patient trust. Below are the verified statutory registrations, postgraduate qualifications, and academic teaching tenures of Dr. Gaurav Sharma.'}
          </p>
        </div>
      </header>

      {/* Main Credentials Stack */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-8">
        <div className="space-y-6">
          {credentials.map((cred, idx) => {
            const Icon = cred.icon;

            return (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-[#E2DBD0] p-6 sm:p-8 shadow-xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#0F2744]/8 text-[#0F2744] flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-[#0D7E8A]" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0D7E8A]">
                        {cred.authority}
                      </span>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2744] mt-0.5">
                        {cred.title}
                      </h2>
                      <span className="text-xs font-mono font-bold text-[#C28E38] block mt-1">
                        {cred.registrationNumber}
                      </span>
                    </div>
                  </div>

                  <Badge variant="green" size="sm" className="self-start">
                    {isHi ? 'सत्यापित' : 'Verified'}
                  </Badge>
                </div>

                <p className="text-sm text-[#475569] leading-relaxed pt-2 border-t border-[#F0EBE1]">
                  {cred.details}
                </p>
              </div>
            );
          })}
        </div>

        {/* NMC Ethics Notice */}
        <div className="p-6 rounded-3xl bg-[#FAF8F4] border border-[#E2DBD0] text-xs text-[#566474] leading-relaxed space-y-2">
          <h3 className="font-bold text-sm text-[#0F2744] flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-[#0D7E8A]" />
            {isHi ? 'वैधानिक अनुपालन घोषणा' : 'Statutory Compliance Declaration'}
          </h3>
          <p>
            {isHi
              ? 'यह सत्यापन पृष्ठ राष्ट्रीय चिकित्सा आयोग (NMC) के नियमों के अनुसार मरीजों और नियामक प्राधिकरणों के लिए तथ्यात्मक, गैर-व्यावसायिक योग्यता प्रकटीकरण प्रदान करने हेतु प्रकाशित किया गया है। किसी भी प्रकार के अतिशयोक्तिपूर्ण दावे अथवा अवास्तविक प्रचार का पूर्णतः निषेध है।'
              : 'This verification page is published to provide factual, non-promotional professional qualification disclosures for patients and regulatory authorities, in accordance with the National Medical Commission (NMC) regulations. No superlative claims, commercial awards, or unverified institutional claims are made.'}
          </p>
        </div>
      </div>

      <BookingCTA />
    </div>
  );
}
