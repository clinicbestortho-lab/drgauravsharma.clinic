/**
 * Single source of truth for Dr. Gaurav Sharma Orthopaedic Clinic
 * Follows strict medical ethics, regulatory compliance, and factual clinic data.
 */

export interface ClinicTimingSession {
  label: string;
  hindiLabel?: string;
  days: string;
  hindiDays?: string;
  time: string;
  hindiTime?: string;
  note?: string;
  hindiNote?: string;
}

export interface DoctorProfile {
  name: string;
  hindiName?: string;
  honorific: string;
  hindiHonorific?: string;
  degrees: string[];
  accolades: string[];
  hindiAccolades?: string[];
  experienceYears: number;
  experienceDisplay: string;
  hindiExperienceDisplay?: string;
  designation: string;
  hindiDesignation?: string;
  formerDesignation: string;
  hindiFormerDesignation?: string;
  registrationNumber: string;
  registrationCouncil: string;
  hindiRegistrationCouncil?: string;
  bioShort: string;
  hindiBioShort?: string;
  bioDetailed: string[];
  hindiBioDetailed?: string[];
  focusAreas: string[];
  hindiFocusAreas?: string[];
}

export interface ClinicLocation {
  name: string;
  hindiName?: string;
  parentFacilityNote?: string;
  hindiParentFacilityNote?: string;
  addressLine1: string;
  hindiAddressLine1?: string;
  addressLine2: string;
  hindiAddressLine2?: string;
  locality: string;
  hindiLocality?: string;
  city: string;
  hindiCity?: string;
  state: string;
  hindiState?: string;
  postalCode: string;
  country: string;
  hindiCountry?: string;
  landmark: string;
  hindiLandmark?: string;
  plusCode: string;
  geo: {
    latitude: number;
    longitude: number;
  };
  mapsUrl: string;
  appleMapsUrl: string;
  googleBusinessProfileUrl: string;
  localitiesServed: string[];
  hindiLocalitiesServed?: string[];
  regionalDistrictsServed: string[];
  hindiRegionalDistrictsServed?: string[];
}

export interface ClinicContact {
  primaryPhone: string;
  displayPhone: string;
  emergencyPhone: string;
  displayEmergencyPhone: string;
  whatsappNumber: string;
  email: string;
  whatsappPrefill: string;
  emergencyWhatsappPrefill: string;
  hindiEmergencyWhatsappPrefill: string;
  emergencyDepartmentNotice: string;
  hindiEmergencyDepartmentNotice: string;
}

export interface ClinicSocials {
  youtubeChannel: string;
  featuredYoutubeVideo: string;
  instagramReel: string;
  facebookPost: string;
}

export const DOCTOR_PROFILE: DoctorProfile = {
  name: 'Dr. Gaurav Sharma',
  hindiName: 'डॉ. गौरव शर्मा',
  honorific: 'Dr.',
  hindiHonorific: 'डॉ.',
  degrees: ['M.B.B.S.', 'M.S. (Orthopaedics)'],
  accolades: ['Consultant Joint Replacement & Trauma Surgeon'],
  hindiAccolades: ['कंसल्टेंट जोड़ प्रत्यारोपण एवं ट्रॉमा सर्जन'],
  experienceYears: 18,
  experienceDisplay: 'M.S. Orthopaedics (2008) • Clinical Practice Since 2008',
  hindiExperienceDisplay: 'एम.एस. ऑर्थोपेडिक्स (2008) • 2008 से चिकित्सीय सेवा',
  designation: 'Consultant Orthopaedic Surgeon',
  hindiDesignation: 'कंसल्टेंट ऑर्थोपेडिक सर्जन',
  formerDesignation: 'Former Assistant Professor (Orthopaedics), F.H. Medical College, Tundla',
  hindiFormerDesignation: 'पूर्व असिस्टेंट प्रोफेसर (ऑर्थोपेडिक्स), एफ.एच. मेडिकल कॉलेज, टूंडला',
  registrationNumber: '48757',
  registrationCouncil: 'U.P. Medical Council (UPMC) & MCI Reg. 48757/05/04/2004',
  hindiRegistrationCouncil: 'उत्तर प्रदेश मेडिकल काउंसिल (UPMC) व MCI पंजी. 48757/05/04/2004',
  bioShort:
    'Consultant orthopaedic surgeon in Sikandra, Agra (M.B.B.S. 2003, Dr. B.R. Ambedkar University, Agra; M.S. Orthopaedics 2008, Bundelkhand University, Jhansi; MCI/UPMC Reg. 48757/05/04/2004) providing musculoskeletal, joint, arthroscopy, and fracture evaluations.',
  hindiBioShort:
    'सिकंदरा, आगरा में कंसल्टेंट ऑर्थोपेडिक सर्जन (M.B.B.S. 2003, डॉ. बी.आर. अंबेडकर विश्वविद्यालय, आगरा; M.S. ऑर्थोपेडिक्स 2008, बुंदेलखंड विश्वविद्यालय, झांसी; पंजी. 48757/05/04/2004)—हड्डी, जोड़, आर्थ्रोस्कोपी व फ्रैक्चर परामर्श।',
  bioDetailed: [
    'Dr. Gaurav Sharma is a consultant orthopaedic surgeon practising in Sikandra, Agra. He earned his M.B.B.S. from Dr. B.R. Ambedkar University, Agra in 2003 and completed his Master of Surgery (M.S. Orthopaedics) from Bundelkhand University, Jhansi in 2008 (thesis: "Diagnostic Arthroscopy of Knee Joint and Arthroscopic Lavage").',
    'He previously served as Assistant Professor (Orthopaedics) at F.H. Medical College, Tundla and worked as an Orthopaedic Consultant at Shanti Manglic Hospital, Agra (2009–2010), Heritage Hospital, Agra, and Moolchand Hospital, Agra (2016–2019).',
    'Practising at Satyam Complex, Sikandra, Agra (Mon–Sun, 09:30 AM – 09:30 PM), he evaluates patients for knee and hip osteoarthritis, ligament/meniscal injuries, shoulder stiffness, spinal pain, and bone fractures.',
  ],
  hindiBioDetailed: [
    'डॉ. गौरव शर्मा सिकंदरा, आगरा में कंसल्टेंट ऑर्थोपेडिक सर्जन हैं। उन्होंने एम.बी.बी.एस. डॉ. बी.आर. अंबेडकर विश्वविद्यालय, आगरा (2003) तथा एम.एस. (ऑर्थोपेडिक्स) की उपाधि बुंदेलखंड विश्वविद्यालय, झांसी (2008) से प्राप्त की (शोध विषय: "Diagnostic Arthroscopy of Knee Joint and Arthroscopic Lavage")।',
    'वे पूर्व में एफ.एच. मेडिकल कॉलेज, टूंडला में असिस्टेंट प्रोफेसर (ऑर्थोपेडिक्स) तथा आगरा के शांति मांगलिक अस्पताल (2009–2010), हेरिटेज अस्पताल एवं मूलचंद अस्पताल (2016–2019) में ऑर्थोपेडिक कंसल्टेंट के रूप में कार्य कर चुके हैं।',
    'सत्यम कॉम्प्लेक्स, सिकंदरा, आगरा (सोमवार से रविवार, सुबह 09:30 – रात 09:30) में वे घुटने, कूल्हे, कंधे, रीढ़ और फ्रैक्चर संबंधी समस्याओं के लिए परामर्श प्रदान करते हैं।',
  ],
  focusAreas: [
    'Primary & Partial Knee Replacement (TKR & UKA)',
    'Total Hip Replacement (THR) & Bipolar Arthroplasty',
    'Complex Knee & Revision Joint Reconstruction',
    'Minimally Invasive Knee & Shoulder Arthroscopy (ACL / Meniscus / Rotator Cuff)',
    'Complex Fracture Fixation (ORIF Locking Plates & Interlocking Nailing)',
    'Back Pain, Spine & Lumbar Stiffness Evaluation',
    'Sports Injury Assessment & Biological Joint Preservation (PRP / Viscosupplementation)',
    'Daycare Hand & Peripheral Nerve Surgeries (Carpal Tunnel & Trigger Finger)',
  ],
  hindiFocusAreas: [
    'पूर्ण एवं आंशिक घुटना प्रत्यारोपण (TKR व UKA)',
    'कूल्हा प्रत्यारोपण (THR) एवं बाईपोलर हेमीआर्थ्रोप्लास्टी',
    'जटिल घुटना पुनर्निर्माण एवं रिवीजन सर्जरी',
    'दूरबीन विधि से घुटना व कंधा आर्थ्रोस्कोपी (ACL / मेनिस्कस / रोटेटर कफ)',
    'जटिल फ्रैक्चर उपचार (लॉकिंग प्लेट्स एवं इंटरलॉकिंग नेलिंग)',
    'कमर दर्द, साइटिका एवं स्पाइन विकारों का परीक्षण',
    'खेलकूद की चोटें एवं बायोलॉजिकल जोड़ संरक्षण (PRP थेरेपी)',
    'डे-केयर सर्जरी (कार्पल टनल एवं ट्रिगर फिंगर रिलीज)',
  ],
};

export const CLINIC_LOCATION: ClinicLocation = {
  name: 'Dr. Gaurav Sharma Orthopaedic Clinic',
  hindiName: 'डॉ. गौरव शर्मा ऑर्थोपेडिक क्लिनिक',
  parentFacilityNote:
    'Dr. Sharma Orthopaedic Clinic (co-located within Dr. Sharma Speciality Clinic premises)',
  hindiParentFacilityNote: 'डॉ. शर्मा ऑर्थोपेडिक क्लिनिक (डॉ. शर्मा स्पेशलिटी क्लिनिक परिसर)',
  addressLine1: 'Satyam Complex, Sector 12',
  hindiAddressLine1: 'सत्यम कॉम्प्लेक्स, सेक्टर 12',
  addressLine2: '100 Feet Road, Avas Vikas Colony (near Guru Ka Taal Flyover)',
  hindiAddressLine2: '100 फीट रोड, आवास विकास कॉलोनी (गुरु का ताल फ्लाईओवर के पास)',
  locality: 'Sikandra',
  hindiLocality: 'सिकंदरा',
  city: 'Agra',
  hindiCity: 'आगरा',
  state: 'Uttar Pradesh',
  hindiState: 'उत्तर प्रदेश',
  postalCode: '282007',
  country: 'India',
  hindiCountry: 'भारत',
  landmark: 'Opposite Hotel Bhawna Clarks Inn, adjacent to Paras Pearls Mall',
  hindiLandmark: 'होटल भावना क्लार्क्स इन के सामने, पारस पर्ल्स मॉल के पास',
  plusCode: '6X4C+7P Agra',
  geo: {
    latitude: 27.205801278106684,
    longitude: 77.97192222746713,
  },
  mapsUrl:
    'https://www.google.com/maps/place/Dr+Gaurav+Sharma+Ortho/@27.2055564,77.9710311,18.53z/data=!4m14!1m7!3m6!1s0x39747782d0fd08f5:0xd25ff90421477b22!2sDr+Gaurav+Sharma+Ortho!8m2!3d27.2057247!4d77.9717928!16s%2Fg%2F11cnc0vhf8!3m5!1s0x39747782d0fd08f5:0xd25ff90421477b22!8m2!3d27.2057247!4d77.9717928!16s%2Fg%2F11cnc0vhf8?entry=ttu',
  appleMapsUrl:
    'https://maps.apple.com/?q=Dr.+Gaurav+Sharma+Orthopaedic+Clinic&ll=27.205801278106684,77.97192222746713',
  googleBusinessProfileUrl: 'https://share.google/ggZ6xfMlJq1ZPwulT',
  localitiesServed: [
    'Sikandra',
    'Bodla',
    'Dayalbagh',
    'Avas Vikas Colony',
    'Kamla Nagar',
    'Khandari',
    'Sanjay Place',
    'Shahganj',
    'Tajganj',
    'Fatehabad Road',
    'Agra Cantt',
    'Runakta',
  ],
  hindiLocalitiesServed: [
    'सिकंदरा',
    'बोदला',
    'दयालबाग',
    'आवास विकास कॉलोनी',
    'कमला नगर',
    'खंदारी',
    'संजय प्लेस',
    'शाहगंज',
    'ताजगंज',
    'फतेहाबाद रोड',
    'आगरा कैंट',
    'रुनकता',
  ],
  regionalDistrictsServed: [
    'Mathura & Vrindavan',
    'Firozabad & Shikohabad',
    'Hathras',
    'Aligarh',
    'Etah & Kasganj',
    'Mainpuri',
    'Tundla',
    'Bharatpur (RJ)',
    'Dholpur (RJ)',
    'Morena (MP)',
  ],
  hindiRegionalDistrictsServed: [
    'मथुरा व वृंदावन',
    'फिरोजाबाद व शिकोहाबाद',
    'हाथरस',
    'अलीगढ़',
    'एटा व कासगंज',
    'मैनपुरी',
    'टूंडला',
    'भरतपुर (राज.)',
    'धौलपुर (राज.)',
    'मुरैना (म.प्र.)',
  ],
};

export const CLINIC_TIMINGS: ClinicTimingSession[] = [
  {
    label: 'Daily Outpatient Clinic (OPD)',
    hindiLabel: 'दैनिक ओपीडी परामर्श',
    days: 'Monday to Sunday (All 7 Days)',
    hindiDays: 'सोमवार से रविवार (सप्ताह के सभी 7 दिन)',
    time: '09:30 AM – 09:30 PM',
    hindiTime: 'सुबह 09:30 – रात 09:30',
    note: 'Walk-in & scheduled consultations available daily (Mon–Sun, 09:30 AM – 09:30 PM).',
    hindiNote: 'प्रतिदिन वॉक-इन व पूर्व अपॉइंटमेंट परामर्श उपलब्ध (सोमवार से रविवार, सुबह 09:30 – रात 09:30)।',
  },
];

export const CLINIC_CONTACT: ClinicContact = {
  primaryPhone: '+919760230687',
  displayPhone: '+91 97602 30687',
  emergencyPhone: '+919760230687',
  displayEmergencyPhone: '+91 97602 30687',
  whatsappNumber: '+919760230687',
  email: 'drgauravsharmaortho@gmail.com',
  whatsappPrefill:
    'Hello Dr. Gaurav Sharma Clinic, I would like to enquire about an orthopaedic consultation.',
  emergencyWhatsappPrefill:
    'Emergency Trauma / Fracture Enquiry: Hello Dr. Gaurav Sharma Clinic, I need urgent assistance regarding an acute injury/fracture.',
  hindiEmergencyWhatsappPrefill:
    'आपातकालीन फ्रैक्चर / चोट: नमस्ते डॉ. गौरव शर्मा क्लिनिक, मुझे अचानक चोट/फ्रैक्चर के आपातकालीन परामर्श हेतु त्वरित सहायता चाहिए।',
  emergencyDepartmentNotice:
    'Acute Fracture & Trauma Evaluation: For acute bone fractures, joint dislocations, and post-fall injuries, contact +91 97602 30687 for prompt clinical guidance during clinic hours (Mon–Sun, 09:30 AM – 09:30 PM). For life-threatening multi-organ trauma or severe head injury with unconsciousness, proceed immediately to the nearest emergency hospital casualty.',
  hindiEmergencyDepartmentNotice:
    'तीव्र फ्रैक्चर एवं चोट परामर्श: अचानक हड्डी टूटने (फ्रैक्चर), जोड़ उतरने या गिरने की चोट में क्लिनिक समय (सोमवार–रविवार, सुबह 09:30 – रात 09:30) में शीघ्र परामर्श हेतु +91 97602 30687 पर संपर्क करें। सिर की गंभीर चोट या बेहोशी जैसी आपात स्थितियों में तुरंत नजदीकी अस्पताल इमरजेंसी में जाएं।',
};

export const CLINIC_SOCIALS: ClinicSocials = {
  youtubeChannel: 'https://www.youtube.com/@drgauravsharmaclinic',
  featuredYoutubeVideo: 'https://youtu.be/LXH2a25uaQg',
  instagramReel: 'https://www.instagram.com/drgauravsharmaclinic/',
  facebookPost: 'https://www.facebook.com/profile.php?id=61597713501967',
};

export const CLINIC_INSURANCE_NOTE =
  'Appointment & Film Review Policy: In-person outpatient consultations and existing X-ray/MRI film reviews are handled at the Satyam Complex, Sikandra clinic desk (Mon–Sun, 09:30 AM – 09:30 PM). For appointment confirmation and billing queries, call +91 97602 30687.';

export const COMPLIANCE_NOTICE =
  'NMC & Ethical Practice Notice: This digital platform serves exclusively for patient education, clinic scheduling transparency, and public orientation. In compliance with the National Medical Commission (NMC) professional conduct regulations, information presented here does not constitute a guaranteed clinical prognosis or commercial solicitation. Operative intervention is advised solely following in-person physical clinical examination, diagnostic film correlation (X-rays/MRI), and exhausting conservative avenues.';

export const HINDI_COMPLIANCE_NOTICE =
  'एनएमसी एवं नैतिक चिकित्सा आचार संहिता सूचना: यह डिजिटल प्लेटफॉर्म केवल मरीज शिक्षा, क्लिनिक समय-सारिणी में पारदर्शिता और जन-जागरूकता के उद्देश्य से संचालित है। राष्ट्रीय चिकित्सा आयोग (NMC) के व्यावसायिक आचरण नियमों के अनुसार, यहां दी गई जानकारी किसी गारंटीकृत क्लिनिकल परिणाम या व्यावसायिक प्रचार का हिस्सा नहीं है। किसी भी सर्जिकल प्रक्रिया की सलाह केवल क्लिनिक में प्रत्यक्ष शारीरिक जांच, डिजिटल एक्स-रे व एमआरआई फिल्म समीक्षा और बिना सर्जरी सुरक्षित विकल्पों के समाप्त होने के पश्चात ही दी जाती है।';
