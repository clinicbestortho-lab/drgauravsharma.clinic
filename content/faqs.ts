export type FaqCategory =
  | 'All'
  | 'General'
  | 'Before Consultation'
  | 'Appointments'
  | 'Clinic'
  | 'Treatment Information'
  | 'Recovery';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  hindiCategory?: string;
  question: string;
  hindiQuestion?: string;
  answer: string;
  hindiAnswer?: string;
  doctorReviewFlag: boolean;
}

export const FAQS: FaqItem[] = [
  // Appointments
  {
    id: 'faq-how-to-book',
    category: 'Appointments',
    question: 'How do I book an outpatient consultation with Dr. Gaurav Sharma?',
    hindiQuestion: 'डॉ. गौरव शर्मा के साथ ओपीडी परामर्श कैसे बुक करें?',
    answer:
      'You can schedule a consultation by calling our clinic reception directly at +91 97602 30687, sending a WhatsApp message, or using the online consultation request form on this website. Our reception desk will verify doctor availability and confirm your appointment slot and session timing.',
    hindiAnswer:
      'आप हमारे क्लिनिक रिसेप्शन पर +91 97602 30687 पर सीधे कॉल करके, व्हाट्सएप संदेश भेजकर, या इस वेबसाइट पर उपलब्ध ऑनलाइन परामर्श फॉर्म भरकर अपॉइंटमेंट ले सकते हैं। हमारा रिसेप्शन स्टाफ डॉक्टर की उपलब्धता की पुष्टि कर आपको समय स्लॉट आवंटित करेगा।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-same-day-walkin',
    category: 'Appointments',
    question: 'Are same-day walk-in consultations accommodated?',
    hindiQuestion: 'क्या उसी दिन बिना पूर्व समय के परामर्श संभव है?',
    answer:
      '// NEEDS DOCTOR REVIEW: Walk-in patients are accommodated during regular OPD hours when clinical scheduling permits; however, scheduled appointments receive priority to ensure adequate examination time and minimize patient waiting.',
    hindiAnswer:
      'नियमित ओपीडी समय के दौरान बिना अपॉइंटमेंट आने वाले मरीजों को भी देखा जाता है; हालांकि, पहले से निर्धारित अपॉइंटमेंट वाले मरीजों को प्राथमिकता दी जाती है ताकि सभी को पर्याप्त जांच समय मिले और अनावश्यक प्रतीक्षा न करनी पड़े।',
    doctorReviewFlag: true,
  },
  {
    id: 'faq-sunday-consultations',
    category: 'Appointments',
    question: 'Are consultations available on Sundays?',
    hindiQuestion: 'क्या रविवार को परामर्श उपलब्ध है?',
    answer:
      'Yes, Dr. Gaurav Sharma Orthopaedic Clinic is open on Sundays from 09:30 AM to 09:30 PM, matching our full-day Monday-to-Saturday OPD schedule.',
    hindiAnswer:
      'हां, डॉ. गौरव शर्मा ऑर्थोपेडिक क्लिनिक रविवार को भी सुबह 09:30 बजे से रात 09:30 बजे तक पूरे दिन नियमित ओपीडी परामर्श के लिए खुला रहता है।',
    doctorReviewFlag: false,
  },

  // Before Consultation
  {
    id: 'faq-what-to-bring',
    category: 'Before Consultation',
    question: 'What should I bring to my first orthopaedic consultation?',
    hindiQuestion: 'पहले परामर्श में मुझे क्या साथ लाना चाहिए?',
    answer:
      'Please bring all existing physical medical records, including previous X-ray films, MRI plates, CT scans, blood test reports, and a complete list of current daily medications. Wearing loose, comfortable clothing (such as trousers that easily roll up past the knee or a loose shirt for shoulder examination) facilitates thorough joint inspection.',
    hindiAnswer:
      'कृपया अपने सभी पुराने मेडिकल रिकॉर्ड्स साथ लाएं—जैसे पिछले एक्स-रे, एमआरआई, सीटी स्कैन, रक्त जांच रिपोर्ट और वर्तमान में चल रही दवाओं की पर्ची। ढीले व आरामदायक कपड़े पहनें ताकि जोड़ों की शारीरिक जांच आसानी से हो सके।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-external-films',
    category: 'Before Consultation',
    question: 'Can I bring X-rays or MRI films done at another diagnostic centre?',
    hindiQuestion: 'क्या मैं किसी अन्य सेंटर के एक्स-रे या एमआरआई ला सकता हूँ?',
    answer:
      'Yes, absolutely. Dr. Sharma routinely reviews diagnostic films and reports conducted at accredited external radiology laboratories. Fresh imaging is only advised if your previous films are outdated (more than 3–6 months old) or if specialized weight-bearing mechanical alignment views are required.',
    hindiAnswer:
      'हां, किसी भी मान्यता प्राप्त डायग्नोस्टिक सेंटर या अस्पताल से कराए गए वैध एक्स-रे और एमआरआई फिल्मों की जांच की जाती है। यदि जांच हाल ही की और स्पष्ट है, तो दोबारा जांच कराने की आवश्यकता नहीं होती।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-first-visit-process',
    category: 'Before Consultation',
    question: 'What happens during the initial consultation?',
    hindiQuestion: 'पहली मुलाकात के दौरान क्या प्रक्रिया होती है?',
    answer:
      'The consultation begins with a detailed clinical discussion of your symptoms, onset, and daily functional limitations, followed by physical joint palpation, range-of-motion measurement, and ligament stability testing. Dr. Sharma then examines your physical X-rays on a viewbox with you, explaining the anatomical findings and discussing conservative or surgical pathways in clear, non-technical language.',
    hindiAnswer:
      'प्रथम परामर्श में विस्तृत शारीरिक परीक्षण, जोड़ों की गति की जांच, पुरानी फिल्मों का अध्ययन और दर्द के सटीक कारणों पर चर्चा शामिल होती है। इसके आधार पर व्यक्तिगत उपचार योजना समझाई जाती है।',
    doctorReviewFlag: false,
  },

  // Clinic
  {
    id: 'faq-opd-consultation-process',
    category: 'Clinic',
    question: 'What happens during an OPD consultation with Dr. Gaurav Sharma in Sikandra, Agra?',
    hindiQuestion: 'सिकंदरा, आगरा में डॉ. गौरव शर्मा के ओपीडी परामर्श में क्या-क्या जांच की जाती है?',
    answer:
      'An in-person consultation at Dr. Gaurav Sharma Orthopaedic Clinic, Sikandra, Agra includes a detailed physical orthopaedic examination and direct review of your X-ray or MRI films on the clinic viewbox. For fee details or appointment scheduling, please contact the clinic desk at +91 97602 30687.',
    hindiAnswer:
      'सिकंदरा, आगरा स्थित डॉ. गौरव शर्मा ऑर्थोपेडिक क्लिनिक में प्रत्यक्ष ओपीडी परामर्श के दौरान विस्तृत शारीरिक हड्डी व जोड़ जांच और व्यूबॉक्स पर आपके एक्स-रे/एमआरआई की प्रत्यक्ष समीक्षा की जाती है। परामर्श शुल्क व अपॉइंटमेंट की जानकारी के लिए +91 97602 30687 पर संपर्क करें।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-clinic-location-landmark',
    category: 'Clinic',
    question: 'Where is the clinic located and what is the landmark in Sikandra?',
    hindiQuestion: 'क्लिनिक कहाँ स्थित है और सिकंदरा में लैंडमार्क क्या है?',
    answer:
      'The clinic is situated at Satyam Complex, Sector 12, 100 Feet Road, Avas Vikas Colony, Sikandra, Agra (PIN 282007, opposite Hotel Bhawna Clarks Inn; Plus Code: 6X4C+7P Agra).',
    hindiAnswer:
      'क्लिनिक सत्यम कॉम्प्लेक्स, सेक्टर 12, 100 फीट रोड, आवास विकास कॉलोनी, सिकंदरा, आगरा (पिन 282007, होटल भावना क्लार्क्स इन के सामने; Plus Code: 6X4C+7P Agra) में स्थित है।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-clinic-break-hours',
    category: 'Clinic',
    question: 'What are the daily OPD consultation hours at the Sikandra clinic?',
    hindiQuestion: 'सिकंदरा क्लिनिक में दैनिक ओपीडी परामर्श का समय क्या है?',
    answer:
      'The clinic is open Monday through Sunday (all 7 days) from 09:30 AM to 09:30 PM for outpatient consultations, physical X-ray/MRI film reviews, and plaster care. For appointment inquiries or urgent fracture guidance, call +91 97602 30687.',
    hindiAnswer:
      'क्लिनिक सोमवार से रविवार (सप्ताह के सभी 7 दिन) सुबह 09:30 बजे से रात 09:30 बजे तक ओपीडी परामर्श, एक्स-रे/एमआरआई जांच और प्लास्टर उपचार के लिए खुला रहता है। अपॉइंटमेंट या फ्रैक्चर परामर्श के लिए +91 97602 30687 पर कॉल करें।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-hospital-surgical-guidance',
    category: 'Clinic',
    question: 'How are hospital admissions and surgical logistics coordinated after OPD evaluation?',
    hindiQuestion: 'ओपीडी जांच के बाद अस्पताल में भर्ती एवं सर्जरी की प्रक्रिया कैसे तय होती है?',
    answer:
      'Outpatient evaluations and X-ray/MRI film reviews are conducted at our Sikandra clinic. When surgery is clinically indicated, Dr. Gaurav Sharma explains the surgical plan, implant options, and inpatient hospital admission process during your consultation.',
    hindiAnswer:
      'ओपीडी जांच एवं एक्स-रे/एमआरआई समीक्षा सिकंदरा क्लिनिक में की जाती है। यदि सर्जरी आवश्यक होती है, तो परामर्श के समय ही डॉ. गौरव शर्मा द्वारा सर्जिकल प्रक्रिया और अस्पताल में भर्ती की जानकारी दी जाती है।',
    doctorReviewFlag: false,
  },

  // General
  {
    id: 'faq-surgical-and-opd-scope',
    category: 'General',
    question: 'Does Dr. Gaurav Sharma perform joint replacement and trauma surgeries, or only non-surgical OPD consultations?',
    hindiQuestion: 'क्या डॉ. गौरव शर्मा केवल बिना सर्जरी वाला ओपीडी परामर्श देते हैं या प्रमुख ऑर्थोपेडिक सर्जरी भी करते हैं?',
    answer:
      'Dr. Gaurav Sharma (M.B.B.S., M.S. Orthopaedics) is an active Consultant Orthopaedic, Joint Replacement, Arthroscopy, and Trauma Surgeon—not limited to non-surgical consultations. Alongside outpatient OPD visits, X-ray viewbox evaluations, and plaster care at his Sikandra clinic, he performs Total Knee Replacement (TKR), Partial Knee Replacement (UKA), Total Hip Replacement (THR), Revision Arthroplasty, ACL/PCL & Shoulder Arthroscopy, and Complex Fracture Fixation (ORIF & Interlocking Nailing).',
    hindiAnswer:
      'डॉ. गौरव शर्मा (M.B.B.S., M.S. Orthopaedics) एक जोड़ प्रत्यारोपण, आर्थ्रोस्कोपी और ट्रॉमा सर्जन हैं—उनकी सेवाएं केवल गैर-सर्जिकल ओपीडी तक सीमित नहीं हैं। सिकंदरा क्लिनिक में ओपीडी जांच, एक्स-रे समीक्षा और प्लास्टर उपचार के साथ-साथ डॉ. शर्मा टोटल नी रिप्लेसमेंट (TKR), पार्शियल नी रिप्लेसमेंट (UKA), टोटल हिप रिप्लेसमेंट (THR), रिवीजन सर्जरी, एसीएल/शोल्डर आर्थ्रोस्कोपी और फ्रैक्चर ऑपरेशन (ORIF व नेलिंग) करते हैं।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-second-opinion',
    category: 'General',
    question: 'Can I consult Dr. Gaurav Sharma for a second opinion on surgery?',
    hindiQuestion: 'क्या मैं सर्जरी के दूसरे सुझाव (सेकंड ओपिनियन) के लिए आ सकता हूँ?',
    answer:
      'Yes. Many patients consult Dr. Sharma specifically to review recommendations for knee replacement, spine surgery, or ligament repair received elsewhere. Dr. Sharma performs an unbiased clinical examination to determine whether conservative joint preservation remains viable or surgery is truly mandatory.',
    hindiAnswer:
      'हां, यदि आपको किसी अन्य अस्पताल में सर्जरी की सलाह दी गई है, तो आप निष्पक्ष द्वितीय परामर्श (Second Opinion) के लिए अपनी पूर्व रिपोर्टों के साथ परामर्श ले सकते हैं। हम गैर-सर्जिकल संभावनाओं का भी ईमानदारी से मूल्यांकन करते हैं।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-emergency-care',
    category: 'General',
    question: 'How does Dr. Gaurav Sharma manage acute emergency fractures and sudden trauma?',
    hindiQuestion: 'अचानक हड्डी टूटने (फ्रैक्चर) या गंभीर चोट लगने पर आपातकालीन उपचार कैसे प्राप्त करें?',
    answer:
      'For acute orthopaedic trauma—including sudden bone fractures, joint dislocations, severe falls, or locked joints—patients can contact our clinic helpline (+91 97602 30687) during OPD hours (9:30 AM – 9:30 PM) or share X-rays on WhatsApp. Dr. Gaurav Sharma provides clinical evaluation, plaster immobilization/splinting, and surgical fixation guidance (ORIF, interlocking nailing, or joint reduction). For severe multi-organ trauma or head injury, immediate hospital emergency ICU care is advised.',
    hindiAnswer:
      'अचानक हड्डी टूटने (फ्रैक्चर), जोड़ उतरने (डिसलोकेशन), गिरने से आई चोट या गंभीर लिगामेंट टियर की स्थिति में आप हमारे क्लिनिक हेल्पलाइन (+91 97602 30687) पर संपर्क कर सकते हैं या व्हाट्सएप पर एक्स-रे भेज सकते हैं। डॉ. गौरव शर्मा द्वारा क्लिनिकल परीक्षण, प्लास्टर/स्प्लिंट स्थिरीकरण एवं आवश्यकतानुसार सर्जिकल उपचार का मार्गदर्शन दिया जाता है। सिर की गंभीर चोट जैसी जीवन-रक्षक स्थितियों में तुरंत अस्पताल के आपातकालीन आईसीयू में संपर्क करने की सलाह दी जाती है।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-elderly-patient-care',
    category: 'General',
    question: 'Can family members accompany and assist elderly patients?',
    hindiQuestion: 'क्या बुजुर्ग मरीजों के साथ परिजन आ सकते हैं?',
    answer:
      '// NEEDS DOCTOR REVIEW: Yes, we strongly encourage family members or primary caregivers to attend consultations so that treatment plans, home exercises, and medication routines can be discussed and coordinated clearly together.',
    hindiAnswer:
      'वरिष्ठ नागरिकों की विशेष देखभाल की जाती है। क्लिनिक में सुगम प्रवेश, व्हीलचेयर सहायता तथा रक्तचाप, मधुमेह व हड्डियों के घनत्व (ऑस्टियोपोरोसिस) को ध्यान में रखकर सुरक्षित उपचार योजना बनाई जाती है।',
    doctorReviewFlag: true,
  },

  // Treatment Information
  {
    id: 'faq-conservative-first',
    category: 'Treatment Information',
    question: 'Will surgery be recommended on the very first visit?',
    hindiQuestion: 'क्या पहली ही मुलाकात में सर्जरी की सलाह दी जाती है?',
    answer:
      '// NEEDS DOCTOR REVIEW: Every patient receives an objective evaluation of physical symptoms and X-ray/MRI films. Early-stage cases are guided with structured physiotherapy or injections, while Grade 4 osteoarthritis, Hip AVN, displaced fractures, or complete ligament tears are offered Total Knee Replacement (TKR), Total Hip Replacement (THR), Arthroscopy, or Fracture Fixation based strictly on clinical indication.',
    hindiAnswer:
      'प्रत्येक मरीज की एक्स-रे व शारीरिक जांच के आधार पर सही उपचार तय किया जाता है। शुरुआती अवस्था में दवाएं व फिजियोथेरेपी अपनाई जाती है, जबकि गंभीर घिसाव (Grade 4 आर्थराइटिस), हिप AVN, टूटे लिगामेंट या फ्रैक्चर में सटीक टोटल नी रिप्लेसमेंट (TKR), टोटल हिप रिप्लेसमेंट (THR), आर्थ्रोस्कोपी व फ्रैक्चर सर्जरी की जाती है।',
    doctorReviewFlag: true,
  },
  {
    id: 'faq-tkr-vs-uka',
    category: 'Treatment Information',
    question: 'What is the difference between Total and Partial Knee Replacement?',
    hindiQuestion: 'टोटल और आंशिक (पार्शियल) नी रिप्लेसमेंट में क्या अंतर है?',
    answer:
      'Partial (Unicondylar) Knee Replacement resurfaces only the damaged medial or lateral compartment of the joint, leaving your natural cruciate ligaments (ACL/PCL) and healthy cartilage intact. Total Knee Replacement replaces all three articulating surfaces and is indicated when wear involves multiple compartments of the knee.',
    hindiAnswer:
      'यदि घुटने का केवल अंदरूनी भाग घिसा है और लिगामेंट स्वस्थ हैं, तो आंशिक घुटना प्रत्यारोपण (UKA) संभव है जिसमें कम चीरा और तेज रिकवरी होती है। यदि पूरा जोड़ घिस चुका है, तो पूर्ण घुटना प्रत्यारोपण (TKR) आवश्यक होता है।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-implant-longevity',
    category: 'Treatment Information',
    question: 'How long do modern joint replacement implants last?',
    hindiQuestion: 'आधुनिक जॉइंट रिप्लेसमेंट इंप्लांट कितने साल चलते हैं?',
    answer:
      '// NEEDS DOCTOR REVIEW: Contemporary high-grade cobalt-chromium, titanium alloys, and highly cross-linked polyethylene or ceramic bearings routinely demonstrate survival rates of 20 to 25+ years under normal daily living and low-impact activity.',
    hindiAnswer:
      'आधुनिक बायो-कंपैटिबल इम्प्लांट्स और सटीक सर्जिकल तकनीक के साथ जोड़ प्रत्यारोपण 20 से 25 वर्षों तक सफलतापूर्वक कार्य करते हैं, जिससे मरीज लंबे समय तक दर्दमुक्त सक्रिय जीवन जी सकते हैं।',
    doctorReviewFlag: true,
  },
  {
    id: 'faq-acl-return-to-sports',
    category: 'Treatment Information',
    question: 'How long after an ACL reconstruction can I return to sports?',
    hindiQuestion: 'एसीएल सर्जरी के कितने समय बाद खेल में वापसी संभव है?',
    answer:
      'Return to sports is strictly criteria-based rather than time-based. Straight-line running typically begins at 3–4 months, with cutting drills and non-contact training at 6 months. Clearance for full contact sports usually occurs between 9 to 12 months following rigorous functional limb symmetry testing.',
    hindiAnswer:
      'आर्थ्रोस्कोपिक एसीएल पुनर्निर्माण के बाद मरीज 2–3 सप्ताह में सामान्य चलने लगते हैं। खेलकूद या भारी गतिविधियों में वापसी चरणबद्ध पुनर्वास के पश्चात 6 से 9 महीनों में सुरक्षित मानी जाती है।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-shoulder-cuff-pain',
    category: 'Treatment Information',
    question: 'Why does shoulder rotator cuff pain worsen at night?',
    hindiQuestion: 'रोटेटर कफ का दर्द रात में क्यों बढ़ जाता है?',
    answer:
      '// NEEDS DOCTOR REVIEW: Lying flat eliminates gravitational downward pull on the arm, causing the humeral head to sit higher against the subacromial space. This increases impingement pressure on the inflamed or torn tendon and disrupts restorative sleep.',
    hindiAnswer:
      'कंधे के दर्द के अधिकांश मामलों में शुरुआती अवस्था में फिजियोथेरेपी और दवाएं प्रभावी होती हैं। यदि रोटेटर कफ का टेंडन पूरी तरह फट गया हो या हाथ उठाने में असमर्थता हो, तो दूरबीन (आर्थ्रोस्कोपी) सर्जरी की आवश्यकता होती है।',
    doctorReviewFlag: true,
  },

  // Recovery
  {
    id: 'faq-tkr-recovery',
    category: 'Recovery',
    question: 'How soon can a patient walk after Total Knee Replacement?',
    hindiQuestion: 'नी रिप्लेसमेंट के बाद मरीज कब चलना शुरू करता है?',
    answer:
      'Following modern pain management and physiotherapy protocols, assisted standing and walker ambulation are initiated once medically cleared by the surgical team. Gradual transition toward stick walking and independent mobility is monitored through structured follow-up.',
    hindiAnswer:
      'आधुनिक दर्द प्रबंधन और फिजियोथेरेपी प्रोटोकॉल के तहत चिकित्सकीय अनुमति मिलने पर मरीज वॉकर के सहारे खड़े होकर चलना शुरू करते हैं। नियमित फॉलो-अप के साथ धीरे-धीरे सामान्य गतिशीलता की ओर प्रगति की जाती है।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-daycare-surgery',
    category: 'Recovery',
    question: 'Can I go home on the same day after a daycare procedure?',
    hindiQuestion: 'क्या डेकेयर सर्जरी के बाद उसी दिन घर जा सकते हैं?',
    answer:
      'Yes. Procedures like Carpal Tunnel Release, Trigger Finger Release, and certain diagnostic keyhole arthroscopies are completed under local or regional anesthesia, allowing patients to safely return home within 2 to 4 hours after a post-operative observation period.',
    hindiAnswer:
      'कार्पल टनल रिलीज और ट्रिगर फिंगर जैसी छोटी प्रक्रियाएं लोकल एनेस्थीसिया में की जाती हैं। मरीज को उसी दिन 2–3 घंटे में घर भेज दिया जाता है और अस्पताल में रात बिताने की आवश्यकता नहीं होती।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-fracture-healing',
    category: 'Recovery',
    question: 'How long does a long-bone fracture take to heal after nailing?',
    hindiQuestion: 'इंटरलॉकिंग नेलिंग के बाद फ्रैक्चर जुड़ने में कितना समय लगता है?',
    answer:
      '// NEEDS DOCTOR REVIEW: Closed interlocking intramedullary nailing preserves biological fracture hematoma and periosteum. Initial bridging callus is typically visible on digital radiographs at 4–6 weeks, with consolidated cortical union occurring around 10–12 weeks depending on age, smoking status, and nutritional state.',
    hindiAnswer:
      'साधारण फ्रैक्चर 6 से 8 सप्ताह में जुड़ जाते हैं, जबकि जटिल हड्डियों में 12 से 16 सप्ताह तक का समय लग सकता है। नियमित एक्स-रे जांच द्वारा हड्डी के जुड़ने की प्रगति की निगरानी की जाती है।',
    doctorReviewFlag: true,
  },
  {
    id: 'faq-elderly-fractures',
    category: 'Recovery',
    question: 'Why is quick surgery essential for elderly hip fractures?',
    hindiQuestion: 'बुजुर्गों के हिप फ्रैक्चर में तुरंत सर्जरी क्यों जरूरी है?',
    answer:
      '// NEEDS DOCTOR REVIEW: Prolonged bed rest in seniors increases risks such as pneumonia, pressure sores, and deep vein thrombosis. Bipolar hemiarthroplasty replaces the fractured femoral head so early physiotherapist-guided mobilization can begin once medically stable.',
    hindiAnswer:
      'बुजुर्गों में कूल्हे का फ्रैक्चर होने पर लंबे समय तक बिस्तर पर पड़े रहने के जोखिम से बचने के लिए समय पर (बाईपोलर हेमीआर्थ्रोप्लास्टी या फिक्सेशन) सर्जिकल परामर्श और सुरक्षित मोबिलाइजेशन की सलाह दी जाती है।',
    doctorReviewFlag: true,
  },
  {
    id: 'faq-sciatica-disc',
    category: 'Recovery',
    question: 'Does a lumbar slip disc heal on its own without surgery?',
    hindiQuestion: 'क्या स्लिप डिस्क बिना सर्जरी के खुद ठीक हो सकती है?',
    answer:
      '// NEEDS DOCTOR REVIEW: Yes, over 90% of acute lumbar disc herniations improve with conservative treatment within 6 to 12 weeks through biological resorption of the herniated nucleus, anti-inflammatory medication, and targeted spine rehabilitation.',
    hindiAnswer:
      'स्लिप डिस्क और साइटिका के 90% से अधिक मामलों में सर्जरी की आवश्यकता नहीं होती। सही आराम, विशिष्ट नर्व दवाएं, पोस्चर सुधार और फिजियोथेरेपी से नस का दबाव और पैरों का दर्द पूरी तरह ठीक हो जाता है।',
    doctorReviewFlag: true,
  },
  {
    id: 'faq-gbp-identity-directions',
    category: 'General',
    question: 'What is Dr. Gaurav Sharma Ortho’s exact Google Maps location, OPD hours, and consultation fee?',
    hindiQuestion: 'डॉ. गौरव शर्मा ऑर्थो क्लिनिक (Dr Gaurav Sharma Ortho) का सही पता, गूगल मैप्स लोकेशन, ओपीडी समय और फीस क्या है?',
    answer:
      'Dr. Gaurav Sharma Orthopaedic Clinic (listed on Google Business Profile as Dr Gaurav Sharma Ortho) is located at Satyam Complex, Sector 12, 100 Feet Road, Avas Vikas Colony, Sikandra, Agra 282007 (opposite Hotel Bhawna Clarks Inn; Google Maps Plus Code: 6X4C+7P Agra). Hours: Monday to Sunday, 09:30 AM – 09:30 PM (Open all 7 days). Call +91 97602 30687.',
    hindiAnswer:
      'डॉ. गौरव शर्मा ऑर्थोपेडिक क्लिनिक (गूगल बिजनेस प्रोफाइल पर Dr Gaurav Sharma Ortho) सत्यम कॉम्प्लेक्स, सेक्टर 12, 100 फीट रोड, आवास विकास कॉलोनी, सिकंदरा, आगरा 282007 में स्थित है (होटल भावना क्लार्क्स इन के सामने; Plus Code: 6X4C+7P Agra)। समय: सोमवार से रविवार, सुबह 09:30 से रात 09:30 बजे तक (सप्ताह के सभी 7 दिन खुला)। कॉल: +91 97602 30687।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-orthopaedic-surgical-procedures',
    category: 'General',
    question: 'Which orthopaedic procedures and surgeries does Dr. Gaurav Sharma evaluate and perform?',
    hindiQuestion: 'डॉ. गौरव शर्मा द्वारा किन हड्डी व जोड़ सर्जरी प्रक्रियाओं का परामर्श एवं उपचार किया जाता है?',
    answer:
      'Dr. Gaurav Sharma (M.B.B.S., M.S. Orthopaedics, UPMC Reg. 48757/05/04/2004) evaluates and performs Total Knee Replacement (TKR), Partial Knee Replacement (UKA), Total Hip Replacement (THR), Bipolar Hemiarthroplasty, Revision Joint Replacement, Knee & Shoulder Arthroscopy (ACL/PCL, Meniscus, Rotator Cuff), and Trauma Fracture Fixation (ORIF & Interlocking Nailing).',
    hindiAnswer:
      'डॉ. गौरव शर्मा (M.B.B.S., M.S. ऑर्थोपेडिक्स, UPMC पंजी. 48757/05/04/2004) द्वारा टोटल नी रिप्लेसमेंट (TKR), पार्शियल नी रिप्लेसमेंट (UKA), टोटल हिप रिप्लेसमेंट (THR), बाइपोलर हेमीआर्थ्रोप्लास्टी, रिवीजन जॉइंट सर्जरी, घुटने व कंधे की दूरबीन आर्थ्रोस्कोपी (ACL, मेनिस्कस, रोटेटर कफ) और फ्रैक्चर सर्जरी (ORIF व नेलिंग) का परामर्श एवं उपचार किया जाता है।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-outstation-corridor',
    category: 'General',
    question: 'Can outstation patients from Mathura, Firozabad, Hathras, Aligarh, Bharatpur, or Dholpur book a slot before travelling?',
    hindiQuestion: 'क्या मथुरा, फिरोजाबाद, हाथरस, अलीगढ़, भरतपुर या धौलपुर से आने वाले मरीज पहले से स्लॉट बुक कर सकते हैं?',
    answer:
      'Yes. Situated off NH-19 near Sikandra, Agra, patients from surrounding districts (Mathura, Vrindavan, Firozabad, Shikohabad, Hathras, Aligarh, Etah, Kasganj, Mainpuri, Bharatpur, Dholpur, and Morena) can confirm an OPD consultation slot on +91 97602 30687 (call or WhatsApp) before travelling and bring their X-ray or MRI films for in-person evaluation.',
    hindiAnswer:
      'जी हां। NH-19 सिकंदरा, आगरा के निकट होने के कारण आसपास के जिलों (मथुरा, वृंदावन, फिरोजाबाद, शिकोहाबाद, हाथरस, अलीगढ़, एटा, कासगंज, मैनपुरी, भरतपुर, धौलपुर व मुरैना) से आने वाले मरीज यात्रा से पहले +91 97602 30687 (कॉल या व्हाट्सएप) पर स्लॉट कन्फर्म कर अपने एक्स-रे/एमआरआई जांच पत्रों के साथ परामर्श ले सकते हैं।',
    doctorReviewFlag: false,
  },
];
