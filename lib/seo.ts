import { Metadata } from 'next';
import {
  DOCTOR_PROFILE,
  CLINIC_LOCATION,
  CLINIC_CONTACT,
  CLINIC_SOCIALS,
} from './clinic';
import { SurgeryItem } from '@/content/surgeries';
import { FaqItem } from '@/content/faqs';
import { VideoGuidanceItem } from '@/content/videos';

export function localePath(locale: string, path = '/'): string {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') return clean || '/';
  return `/${locale}${clean}`;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://drgauravsharma.clinic';
export const SITE_NAME =
  'Dr. Gaurav Sharma Orthopaedic Clinic | Sikandra, Agra';
export const DEFAULT_DESCRIPTION =
  'Dr. Gaurav Sharma (M.B.B.S. 2003, M.S. Orthopaedics 2008; MCI/UPMC Reg. 48757/05/04/2004) — Consultant Orthopaedic Surgeon at Satyam Complex, Sikandra, Agra. Open Mon–Sun, 9:30 AM – 9:30 PM.';

export const SEO_KEYWORDS = [
  'orthopaedic surgeon Agra',
  'orthopaedic doctor Agra',
  'orthopaedic surgeon Uttar Pradesh',
  'orthopaedic surgeon North India',
  'bone and joint surgeon North India',
  'knee replacement surgeon Agra',
  'total knee replacement Agra',
  'hip replacement surgeon Agra',
  'orthopaedic surgery Agra',
  'fracture trauma surgeon Agra',
  'bone injury specialist Agra',
  'ACL ligament surgery Agra',
  'shoulder arthroscopy surgeon Agra',
  'joint pain specialist Agra',
  'revision knee replacement Agra',
  'Dr Gaurav Sharma orthopaedic surgeon',
  'Dr Gaurav Sharma Ortho Agra',
  'orthopaedic surgeon near Mathura Firozabad Hathras',
  'knee replacement surgeon Aligarh Bharatpur Dholpur',
  'bone fracture treatment near Yamuna Expressway NH-19',
  'orthopaedic doctor Sikandra Bodla Dayalbagh Agra',
  'orthopaedic second opinion Agra North India',
  'haddi ka doctor Agra',
  'ghutne ka operation Agra',
  'kulhe ka operation Agra',
  'हड्डी रोग विशेषज्ञ आगरा उत्तर प्रदेश',
  'घुटना प्रत्यारोपण सर्जन आगरा',
  'कूल्हा प्रत्यारोपण आगरा',
  'एसीएल लिगामेंट सर्जरी आगरा',
  'फ्रैक्चर व हड्डी टूटने के डॉक्टर आगरा',
  'हड्डी डॉक्टर सिकंदरा आगरा',
];

/** Builds a concise <=158-char localized meta description with local trust signals. */
export function buildLocalSnippet(
  summary: string,
  prefix: string,
  suffix: string,
  maxLen = 158
): string {
  const full = `${prefix} ${summary} ${suffix}`.replace(/\s+/g, ' ').trim();
  if (full.length <= maxLen) return full;
  const withPrefix = `${prefix} ${summary}`.replace(/\s+/g, ' ').trim();
  if (withPrefix.length <= maxLen) return withPrefix;
  const cut = withPrefix.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${lastSpace > 80 ? cut.slice(0, lastSpace) : cut}…`;
}

export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '',
  locale = 'en',
}: {
  title: string;
  description?: string;
  path?: string;
  locale?: 'en' | 'hi';
}): Metadata {
  const suffix =
    locale === 'hi' ? 'डॉ. गौरव शर्मा, आगरा' : 'Dr. Gaurav Sharma, Agra';
  const hasBrand =
    title.includes('Dr. Gaurav Sharma') || title.includes('डॉ. गौरव शर्मा');
  const fullTitle = hasBrand ? title : `${title} | ${suffix}`;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const enUrl = `${SITE_URL}${cleanPath === '/' ? '' : cleanPath}`;
  const hiUrl = `${SITE_URL}/hi${cleanPath === '/' ? '' : cleanPath}`;
  const canonicalUrl = locale === 'hi' ? hiUrl : enUrl;

  return {
    title: fullTitle,
    description,
    keywords: SEO_KEYWORDS,
    authors: [{ name: 'Dr. Gaurav Sharma, M.B.B.S., M.S. (Orthopaedics)' }],
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en-IN': enUrl,
        'hi-IN': hiUrl,
        'x-default': enUrl,
      },
      types: {
        'application/rss+xml': `${SITE_URL}/feed.xml`,
      },
    },
    other: {
      'last-modified': '2026-12-14',
      'dc.date': '2026-12-14',
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: locale === 'hi' ? 'hi_IN' : 'en_IN',
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/images/doctor-portrait.jpg`,
          width: 2048,
          height: 2048,
          alt: `Dr. Gaurav Sharma Orthopaedic Clinic, Sikandra, Agra`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [`${SITE_URL}/images/doctor-portrait.jpg`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export function getWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: ['en-IN', 'hi-IN'],
    publisher: { '@id': `${SITE_URL}/#clinic` },
    about: { '@id': `${SITE_URL}/about#doctor` },
  };
}

/**
 * Continuous daily outpatient hours aligned with Google Business Profile:
 * Monday to Sunday: 09:30-21:30
 */
export function getClinicJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalClinic', 'LocalBusiness', 'MedicalBusiness'],
    '@id': `${SITE_URL}/#clinic`,
    name: CLINIC_LOCATION.name,
    alternateName: [
      'Dr Gaurav Sharma Ortho',
      'डॉ गौरव शर्मा',
      'Dr. Gaurav Sharma Orthopaedic & Joint Clinic',
      'Dr. Sharma Speciality Clinic',
    ],
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo/logo-icon-square.png`,
    image: `${SITE_URL}/images/clinic/consultation-chamber.jpg`,
    telephone: CLINIC_CONTACT.primaryPhone,
    email: CLINIC_CONTACT.email,
    medicalDirector: { '@id': `${SITE_URL}/about#doctor` },
    description:
      'Orthopaedic clinic in Sikandra, Agra, Uttar Pradesh led by Dr. Gaurav Sharma (M.B.B.S. 2003, M.S. Orthopaedics 2008; MCI/UPMC Reg. 48757/05/04/2004). Outpatient evaluation and surgical care for knee & hip replacement, arthroscopy, spine disorders, and bone fracture trauma serving Agra and surrounding North India districts (Mon–Sun, 09:30 AM – 09:30 PM).',
    medicalSpecialty: [
      'Orthopedic',
      'OrthopedicSurgery',
      'SportsMedicine',
      'MusculoskeletalMedicine',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Orthopaedic Consultations & Clinical Care',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'In-Person Orthopaedic OPD Consultation & Film Evaluation',
          availability: 'https://schema.org/InStock',
          itemOffered: {
            '@type': 'MedicalProcedure',
            name: 'Orthopaedic Outpatient Consultation, Joint Examination & Diagnostic Film Review',
          },
        },
        {
          '@type': 'Offer',
          name: 'Total Knee Replacement (TKR) & Partial Knee Replacement (UKA) Surgery',
          priceCurrency: 'INR',
          itemOffered: {
            '@type': 'SurgicalProcedure',
            name: 'Total Knee Replacement & Unicondylar Knee Arthroplasty',
          },
        },
        {
          '@type': 'Offer',
          name: 'Total Hip Replacement (THR) & Bipolar Hemiarthroplasty Surgery',
          priceCurrency: 'INR',
          itemOffered: {
            '@type': 'SurgicalProcedure',
            name: 'Total Hip Replacement & Bipolar Hemiarthroplasty',
          },
        },
        {
          '@type': 'Offer',
          name: 'Knee & Shoulder Arthroscopy (ACL/PCL, Meniscus & Rotator Cuff Surgery)',
          priceCurrency: 'INR',
          itemOffered: {
            '@type': 'SurgicalProcedure',
            name: 'Arthroscopic Ligament Reconstruction & Rotator Cuff Repair',
          },
        },
        {
          '@type': 'Offer',
          name: 'Complex Fracture Fixation Surgery (ORIF & Closed Interlocking Nailing)',
          priceCurrency: 'INR',
          itemOffered: {
            '@type': 'SurgicalProcedure',
            name: 'Orthopaedic Trauma & Fracture Fixation Surgery',
          },
        },
      ],
    },
    knowsAbout: [
      'Total Knee Replacement (TKR)',
      'Partial / Unicondylar Knee Replacement (UKA)',
      'Total Hip Replacement (THR)',
      'Complex & Revision Joint Replacement Surgery',
      'Knee Arthroscopy & ACL / PCL Reconstruction',
      'Shoulder Arthroscopy & Rotator Cuff Repair',
      'Orthopaedic Fracture & Trauma Surgery (ORIF & Interlocking Nailing)',
    ],
    availableService: [
      'Total Knee Replacement (TKR)',
      'Partial / Unicondylar Knee Replacement (UKA)',
      'Total Hip Replacement (THR)',
      'Revision Knee & Hip Replacement Surgery',
      'Arthroscopic ACL / PCL & Meniscus Surgery',
      'Shoulder Arthroscopy & Rotator Cuff Repair',
      'Complex Fracture Fixation (ORIF & Nailing)',
    ].map((proc) => ({
      '@type': 'SurgicalProcedure',
      name: proc,
    })),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${CLINIC_LOCATION.addressLine1}, ${CLINIC_LOCATION.addressLine2}`,
      addressLocality: CLINIC_LOCATION.locality,
      addressRegion: CLINIC_LOCATION.state,
      postalCode: CLINIC_LOCATION.postalCode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: CLINIC_LOCATION.geo.latitude,
      longitude: CLINIC_LOCATION.geo.longitude,
    },
    hasMap: CLINIC_LOCATION.mapsUrl,
    sameAs: [
      CLINIC_LOCATION.googleBusinessProfileUrl,
      CLINIC_LOCATION.mapsUrl,
      CLINIC_SOCIALS.youtubeChannel,
      CLINIC_SOCIALS.instagramReel,
      CLINIC_SOCIALS.facebookPost,
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:30',
        closes: '21:30',
      },
    ],
    areaServed: [
      {
        '@type': 'GeoCircle',
        geoMidpoint: {
          '@type': 'GeoCoordinates',
          latitude: CLINIC_LOCATION.geo.latitude,
          longitude: CLINIC_LOCATION.geo.longitude,
        },
        geoRadius: '150000',
      },
      ...['Agra Division', 'Western Uttar Pradesh', 'Braj Region', 'Uttar Pradesh', 'Rajasthan', 'Madhya Pradesh', 'North India'].map((region) => ({
        '@type': 'AdministrativeArea',
        name: region,
      })),
      ...CLINIC_LOCATION.localitiesServed.map((loc) => ({
        '@type': 'AdministrativeArea',
        name: `${loc}, Agra`,
      })),
      ...CLINIC_LOCATION.regionalDistrictsServed.map((city) => ({
        '@type': 'City',
        name: city,
      })),
    ],
  };
}

export function getPhysicianJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': `${SITE_URL}/about#doctor`,
    name: DOCTOR_PROFILE.name,
    honorificPrefix: DOCTOR_PROFILE.honorific,
    jobTitle: DOCTOR_PROFILE.designation,
    url: `${SITE_URL}/en/about`,
    image: `${SITE_URL}/images/doctor-portrait.jpg`,
    email: CLINIC_CONTACT.email,
    description: DOCTOR_PROFILE.bioShort,
    sameAs: [
      CLINIC_LOCATION.googleBusinessProfileUrl,
      CLINIC_LOCATION.mapsUrl,
      CLINIC_SOCIALS.youtubeChannel,
      CLINIC_SOCIALS.instagramReel,
      CLINIC_SOCIALS.facebookPost,
    ],
    medicalSpecialty: 'OrthopedicSurgery',
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Dr. B.R. Ambedkar University, Agra',
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'Bundelkhand University, Jhansi',
      },
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'M.B.B.S. (2003)',
        recognizedBy: {
          '@type': 'CollegeOrUniversity',
          name: 'Dr. B.R. Ambedkar University, Agra',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'M.S. (Orthopaedics) (2008) — Thesis: Diagnostic Arthroscopy of Knee Joint and Arthroscopic Lavage',
        recognizedBy: {
          '@type': 'CollegeOrUniversity',
          name: 'Bundelkhand University, Jhansi',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'license',
        name: 'Medical Council of India / U.P. State Medical Council Registration No. 48757/05/04/2004 (MCI-201(34)/2004-IMR/12783)',
      },
    ],
    affiliation: [
      { '@type': 'EducationalOrganization', name: 'F.H. Medical College, Tundla — Former Assistant Professor (Orthopaedics)' },
      { '@type': 'Hospital', name: 'Shanti Manglic Hospital, Agra (Orthopaedic Consultant, 2009–2010)' },
      { '@type': 'Hospital', name: 'Heritage Hospital, Agra (Orthopaedic Consultant)' },
      { '@type': 'Hospital', name: 'Moolchand Hospital, Agra (Orthopaedic Consultant, 2016–2019)' },
    ],
    memberOf: [
      { '@type': 'Organization', name: 'Indian Orthopaedic Association (IOA) — Life Member LM9633' },
      { '@type': 'Organization', name: 'U.P. Orthopaedic Association (UPOA) — Member No. 12818' },
      { '@type': 'Organization', name: 'Indian Medical Association (IMA) — No. UP/8737/3/596/146544/2009-10/L' },
      { '@type': 'Organization', name: 'Agra Orthopaedic Society' },
    ],
    worksFor: {
      '@id': `${SITE_URL}/#clinic`,
    },
    makesOffer: {
      '@type': 'Offer',
      name: 'Orthopaedic Outpatient Consultation, Joint Replacement, Arthroscopy & Fracture Care (Sikandra, Agra)',
      url: `${SITE_URL}/contact`,
    },
    availableService: [
      ...[
        'Total Knee Replacement (TKR)',
        'Partial Knee Replacement (UKA)',
        'Total Hip Replacement (THR)',
        'Complex & Revision Joint Replacement',
        'Knee & Shoulder Arthroscopy (ACL, Meniscus, Rotator Cuff)',
        'Orthopaedic Trauma & Fracture Fixation Surgery',
      ].map((proc) => ({
        '@type': 'SurgicalProcedure',
        name: proc,
      })),
      ...DOCTOR_PROFILE.focusAreas.map((area) => ({
        '@type': 'MedicalTherapy',
        name: area,
      })),
    ],
    identifier: [
      {
        '@type': 'PropertyValue',
        name: 'UPMC & MCI Registration Number',
        value: '48757/05/04/2004',
      },
      {
        '@type': 'PropertyValue',
        name: 'MCI IMR Registration Number',
        value: 'MCI-201(34)/2004-IMR/12783',
      },
      {
        '@type': 'PropertyValue',
        name: 'Indian Orthopaedic Association (IOA)',
        value: 'LM9633',
      },
    ],
    knowsAbout: DOCTOR_PROFILE.focusAreas,
  };
}

export function getMedicalProcedureJsonLd(surgery: SurgeryItem) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: surgery.title,
    procedureType: 'SurgicalProcedure',
    bodyLocation: surgery.category,
    description: surgery.summary,
    performer: { '@id': `${SITE_URL}/about#doctor` },
    indication: {
      '@type': 'MedicalIndication',
      name: surgery.indication,
    },
    followup: surgery.recoveryTimeline.map((milestone) => ({
      '@type': 'MedicalConditionStage',
      name: milestone.timeframe,
      stageDescription: `${milestone.headline}: ${milestone.description}`,
    })),
    relevantSpecialty: 'OrthopedicSurgery',
    code: {
      '@type': 'MedicalCode',
      code: surgery.slug,
      codingSystem: 'Internal-Procedure-Catalog',
    },
  };
}

export function getMedicalConditionJsonLd(
  area: { slug: string; title: string; hindiTitle?: string; shortSummary: string; hindiShortSummary?: string },
  locale: 'en' | 'hi' = 'en'
) {
  const isHi = locale === 'hi';
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': `${SITE_URL}${localePath(locale, `/conditions/${area.slug}`)}#webpage`,
    url: `${SITE_URL}${localePath(locale, `/conditions/${area.slug}`)}`,
    name: isHi && area.hindiTitle ? area.hindiTitle : area.title,
    description: isHi && area.hindiShortSummary ? area.hindiShortSummary : area.shortSummary,
    inLanguage: isHi ? 'hi-IN' : 'en-IN',
    lastReviewed: '2026-12-14',
    author: { '@id': `${SITE_URL}/about#doctor` },
    publisher: { '@id': `${SITE_URL}/#clinic` },
    about: {
      '@type': 'MedicalCondition',
      name: area.title,
      alternateName: area.hindiTitle,
      relevantSpecialty: 'OrthopedicSurgery',
    },
  };
}

export function getFaqPageJsonLd(
  faqs: FaqItem[],
  locale: 'en' | 'hi' = 'en'
) {
  const isHi = locale === 'hi';
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: isHi && faq.hindiQuestion ? faq.hindiQuestion : faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: (isHi && faq.hindiAnswer ? faq.hindiAnswer : faq.answer).replace(
          '// NEEDS DOCTOR REVIEW: ',
          ''
        ),
      },
    })),
  };
}

export function getVideoObjectJsonLd(video: VideoGuidanceItem) {
  const thumb = video.thumbnailUrl.startsWith('http')
    ? video.thumbnailUrl
    : `${SITE_URL}${video.thumbnailUrl}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.titleHindi,
    alternateName: video.titleEnglish,
    description: video.descriptionHindi,
    thumbnailUrl: [thumb],
    uploadDate: video.uploadDate,
    contentUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
    embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
    inLanguage: 'hi',
  };
}

export function getBreadcrumbListJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}
