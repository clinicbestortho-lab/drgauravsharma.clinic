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
  experienceYears: 20,
  experienceDisplay: '20+ Years Clinical & Surgical Experience',
  hindiExperienceDisplay: '20+ वर्षों का समर्पित चिकित्सकीय व सर्जिकल अनुभव',
  designation: 'Consultant Orthopaedic & Joint Replacement Surgeon',
  hindiDesignation: 'कंसल्टेंट ऑर्थोपेडिक एवं जॉइंट रिप्लेसमेंट सर्जन',
  formerDesignation: 'Former Assistant Professor (Orthopaedics), F.H. Medical College, Tundla',
  hindiFormerDesignation: 'पूर्व असिस्टेंट प्रोफेसर (ऑर्थोपेडिक्स), एफ.एच. मेडिकल कॉलेज, टूंडला',
  registrationNumber: '48757',
  registrationCouncil: 'U.P. Medical Council (UPMC) & MCI Reg. 48757/05/04/2004',
  hindiRegistrationCouncil: 'उत्तर प्रदेश मेडिकल काउंसिल (UPMC) व MCI पंजी. 48757/05/04/2004',
  bioShort:
    'Senior orthopaedic, joint replacement, arthroscopy, and trauma surgeon in Sikandra, Agra with 20+ years of surgical experience specializing in Total Knee Replacement (TKR), Partial Knee Replacement (UKA), Total Hip Replacement (THR), Revision Arthroplasty, and Complex Fracture Surgery.',
  hindiBioShort:
    'सिकंदरा, आगरा में 20+ वर्षों के सर्जिकल अनुभव वाले वरिष्ठ हड्डी, जोड़ प्रत्यारोपण (TKR व THR), आर्थ्रोस्कोपी एवं ट्रॉमा सर्जन—टोटल नी रिप्लेसमेंट, टोटल हिप रिप्लेसमेंट, रिवीजन जॉइंट सर्जरी व फ्रैक्चर उपचार में विशेषज्ञ।',
  bioDetailed: [
    'Dr. Gaurav Sharma is an established consultant orthopaedic, trauma, and joint replacement surgeon practising in Sikandra, Agra. With more than 20 years of clinical and surgical experience, he earned his M.B.B.S. from Dr. B.R. Ambedkar University / Sarojini Naidu Medical College (SNMC), Agra (2003) and completed his M.S. (Orthopaedics) from Bundelkhand University / Maharani Laxmi Bai (MLB) Medical College, Jhansi (2008).',
    'He previously served as Assistant Professor (Orthopaedics) at F.H. Medical College, Tundla and as Orthopaedic Consultant at Shanti Manglic Hospital (2009–2010), Heritage Hospital, and Moolchand Hospital (2016–2019) in Agra. His surgical practice centres on tissue-sparing Total Knee Replacement (TKR), Partial Knee Replacement (UKA), Total Hip Replacement (THR), Revision Joint Reconstruction, Knee & Shoulder Arthroscopy (ACL/PCL, Meniscus, Rotator Cuff), and Complex Fracture Fixation (ORIF & Interlocking Nailing).',
    'Practising at Satyam Complex, Sikandra, he serves patients from across Agra, Sikandra, Bodla, Dayalbagh, Runakta, and neighbouring Western Uttar Pradesh districts.',
  ],
  hindiBioDetailed: [
    'डॉ. गौरव शर्मा सिकंदरा, आगरा में एक प्रतिष्ठित कंसल्टेंट ऑर्थोपेडिक, ट्रॉमा व जोड़ प्रत्यारोपण सर्जन हैं। 20 वर्षों से अधिक के सर्जिकल अनुभव के साथ, उन्होंने एम.बी.बी.एस. डॉ. बी.आर. अंबेडकर विश्वविद्यालय / सरोजिनी नायडू मेडिकल कॉलेज (SNMC), आगरा (2003) तथा एम.एस. (हड्डी रोग) की उपाधि बुंदेलखंड विश्वविद्यालय / महारानी लक्ष्मीबाई (MLB) मेडिकल कॉलेज, झांसी (2008) से प्राप्त की।',
    'वे पूर्व में एफ.एच. मेडिकल कॉलेज, टूंडला में असिस्टेंट प्रोफेसर (ऑर्थोपेडिक्स) तथा आगरा के शांति मांगलिक अस्पताल (2009–2010), हेरिटेज अस्पताल एवं मूलचंद अस्पताल (2016–2019) में ऑर्थोपेडिक कंसल्टेंट के रूप में सेवाएं दे चुके हैं। उनकी विशेषज्ञता में टोटल नी रिप्लेसमेंट (TKR), पार्शियल नी रिप्लेसमेंट (UKA), टोटल हिप रिप्लेसमेंट (THR), रिवीजन जॉइंट सर्जरी, दूरबीन आर्थ्रोस्कोपी (ACL व कंधा) और जटिल फ्रैक्चर फिक्सेशन (ORIF/नेलिंग) शामिल हैं।',
    'सत्यम कॉम्प्लेक्स, सिकंदरा में स्थित क्लिनिक के माध्यम से वे आगरा, सिकंदरा, बोदला, दयालबाग, रुनकता तथा आसपास के पश्चिमी उत्तर प्रदेश के मरीजों को विश्वसनीय सेवाएं दे रहे हैं।',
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
    label: 'Morning & Afternoon Outpatient Session',
    hindiLabel: 'सुबह व दोपहर ओपीडी परामर्श',
    days: 'Monday to Saturday',
    hindiDays: 'सोमवार से शनिवार',
    time: '09:30 AM – 04:00 PM',
    hindiTime: 'सुबह 09:30 – दोपहर 04:00',
  },
  {
    label: 'Doctor Break & Elective Procedures',
    hindiLabel: 'डॉक्टर ब्रेक एवं प्रक्रियाएं',
    days: 'Monday to Saturday',
    hindiDays: 'सोमवार से शनिवार',
    time: '04:00 PM – 06:00 PM',
    hindiTime: 'दोपहर 04:00 – शाम 06:00',
    note: 'In-patient rounds & procedure window. No routine walk-in OPD.',
    hindiNote: 'अस्पताल राउंड व प्रक्रिया का समय। नियमित वॉक-इन ओपीडी नहीं।',
  },
  {
    label: 'Evening Outpatient Session',
    hindiLabel: 'शाम ओपीडी परामर्श',
    days: 'Monday to Saturday',
    hindiDays: 'सोमवार से शनिवार',
    time: '06:00 PM – 09:30 PM',
    hindiTime: 'शाम 06:00 – रात 09:30',
  },
  {
    label: 'Sunday Clinical Evaluation',
    hindiLabel: 'रविवार विशेष परामर्श',
    days: 'Sunday',
    hindiDays: 'रविवार',
    time: '10:00 AM – 02:00 PM',
    hindiTime: 'सुबह 10:00 – दोपहर 02:00',
    note: 'By prior scheduled appointment only.',
    hindiNote: 'केवल पूर्व निर्धारित अपॉइंटमेंट द्वारा।',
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
    'Emergency & Acute Trauma Care: Dr. Gaurav Sharma provides rapid evaluation, urgent plaster immobilization/splinting, and 24/7 surgical admission facilitation at empanelled hospital partners in Agra for acute bone fractures, joint dislocations, and post-fall injuries. For life-threatening multi-organ collapse or severe head injury with unconsciousness, immediate transfer to a tertiary multi-specialty trauma ICU is advised alongside orthopaedic coordination.',
  hindiEmergencyDepartmentNotice:
    'आपातकालीन फ्रैक्चर एवं तीव्र ट्रॉमा सेवा: डॉ. गौरव शर्मा अचानक हड्डी टूटने (फ्रैक्चर), जोड़ उतरने (डिसलोकेशन) एवं गिरने से आई चोटों में त्वरित क्लिनिकल परीक्षण, तात्कालिक प्लास्टर/स्प्लिंट स्थिरीकरण तथा आगरा के संबद्ध 24 घंटे खुले अस्पतालों में आपातकालीन ऑपरेशन व भर्ती की त्वरित सुविधा प्रदान करते हैं। सिर की गंभीर चोट या बेहोशी जैसी जीवन-रक्षक स्थितियों में मल्टी-स्पेशलिटी ट्रॉमा आईसीयू में भी तुरंत संपर्क करने की सलाह दी जाती है।',
};

export const CLINIC_SOCIALS: ClinicSocials = {
  youtubeChannel: 'https://youtu.be/LXH2a25uaQg',
  featuredYoutubeVideo: 'https://youtu.be/LXH2a25uaQg',
  instagramReel: 'https://www.instagram.com/reel/DemOt09vxGa/',
  facebookPost: 'https://www.facebook.com/share/v/1GigbxkjAP/',
};

export const CLINIC_INSURANCE_NOTE =
  'In-person OPD consultations (₹500), in-clinic X-ray evaluations, and plaster splinting are handled at the Sikandra clinic desk. For inpatient joint replacement & trauma surgeries, cashless treatment under Ayushman Bharat (PM-JAY) and all major TPA health insurance panels is facilitated at empanelled partner hospitals.';

export const COMPLIANCE_NOTICE =
  'NMC & Ethical Practice Notice: This digital platform serves exclusively for patient education, clinic scheduling transparency, and public orientation. In compliance with the National Medical Commission (NMC) professional conduct regulations, information presented here does not constitute a guaranteed clinical prognosis or commercial solicitation. Operative intervention is advised solely following in-person physical clinical examination, diagnostic film correlation (X-rays/MRI), and exhausting conservative avenues.';

export const HINDI_COMPLIANCE_NOTICE =
  'एनएमसी एवं नैतिक चिकित्सा आचार संहिता सूचना: यह डिजिटल प्लेटफॉर्म केवल मरीज शिक्षा, क्लिनिक समय-सारिणी में पारदर्शिता और जन-जागरूकता के उद्देश्य से संचालित है। राष्ट्रीय चिकित्सा आयोग (NMC) के व्यावसायिक आचरण नियमों के अनुसार, यहां दी गई जानकारी किसी गारंटीकृत क्लिनिकल परिणाम या व्यावसायिक प्रचार का हिस्सा नहीं है। किसी भी सर्जिकल प्रक्रिया की सलाह केवल क्लिनिक में प्रत्यक्ष शारीरिक जांच, डिजिटल एक्स-रे व एमआरआई फिल्म समीक्षा और बिना सर्जरी सुरक्षित विकल्पों के समाप्त होने के पश्चात ही दी जाती है।';
