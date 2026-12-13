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
    id: 'faq-opd-consultation-fee',
    category: 'Clinic',
    question: 'What is the OPD consultation fee for Dr. Gaurav Sharma in Sikandra, Agra?',
    hindiQuestion: 'सिकंदरा, आगरा में डॉ. गौरव शर्मा की ओपीडी परामर्श फीस (Consultation Fee) कितनी है?',
    answer:
      'The in-person OPD consultation fee at Dr. Gaurav Sharma Orthopaedic Clinic, Sikandra, Agra is ₹500 (payable at the clinic desk). It includes a physical orthopaedic examination and direct review of your X-ray or MRI films on the clinic viewbox. Note that older ₹200 listings on external third-party directories are outdated. Inpatient surgeries also support Ayushman Bharat (PM-JAY) and cashless TPA insurance panels at empanelled partner hospitals.',
    hindiAnswer:
      'सिकंदरा, आगरा स्थित डॉ. गौरव शर्मा ऑर्थोपेडिक क्लिनिक में प्रत्यक्ष ओपीडी परामर्श शुल्क ₹500 है। इसमें विस्तृत शारीरिक हड्डी व जोड़ जांच और व्यूबॉक्स पर आपके एक्स-रे/एमआरआई की प्रत्यक्ष समीक्षा शामिल है (कुछ बाहरी वेबसाइटों पर दिखने वाला ₹200 शुल्क पुराना व अमान्य है)। भर्ती व सर्जरी हेतु संबद्ध अस्पतालों में आयुष्मान भारत (PM-JAY) व कैशलेस टीपीए बीमा सुविधा भी उपलब्ध है।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-clinic-location-landmark',
    category: 'Clinic',
    question: 'Where is the clinic located and what is the landmark in Sikandra?',
    hindiQuestion: 'क्लिनिक कहाँ स्थित है और सिकंदरा में लैंडमार्क क्या है?',
    answer:
      'The clinic is situated at Satyam Complex, Sector 12, 100 Feet Road, Avas Vikas Colony, Sikandra, Agra (PIN 282007, just south of Guru Ka Taal Flyover / NH-19; Plus Code: 6X4C+7P Agra). Key landmarks include Hotel Bhawna Clarks Inn (directly opposite) and Paras Pearls Mall (adjacent).',
    hindiAnswer:
      'क्लिनिक सत्यम कॉम्प्लेक्स, सेक्टर 12, 100 फीट रोड, आवास विकास कॉलोनी, सिकंदरा, आगरा (पिन 282007, गुरु का ताल फ्लाईओवर / NH-19 के पास; Plus Code: 6X4C+7P Agra) में स्थित है। यह होटल भावना क्लार्क्स इन के ठीक सामने और पारस पर्ल्स मॉल के ठीक बगल में स्थित है।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-clinic-break-hours',
    category: 'Clinic',
    question: 'What are the daily OPD consultation hours at the Sikandra clinic?',
    hindiQuestion: 'सिकंदरा क्लिनिक में दैनिक ओपीडी परामर्श का समय क्या है?',
    answer:
      'The clinic is open Monday through Sunday (all 7 days) from 09:30 AM to 09:30 PM for outpatient consultations, physical X-ray/MRI film reviews, and plaster care. For acute fractures and trauma admissions, 24/7 emergency coordination is available on +91 97602 30687.',
    hindiAnswer:
      'क्लिनिक सोमवार से रविवार (सप्ताह के सभी 7 दिन) सुबह 09:30 बजे से रात 09:30 बजे तक ओपीडी परामर्श, एक्स-रे/एमआरआई जांच और प्लास्टर उपचार के लिए खुला रहता है। अचानक फ्रैक्चर व ट्रॉमा भर्ती के लिए +91 97602 30687 पर 24/7 आपातकालीन सहायता भी उपलब्ध है।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-cashless-insurance',
    category: 'Clinic',
    question: 'Does the clinic accept health insurance or cashless Mediclaim?',
    hindiQuestion: 'क्या क्लिनिक में कैशलेस मेडिक्लेम या बीमा सुविधा है?',
    answer:
      'Outpatient (OPD) consultations are settled directly at the clinic desk. For surgical admissions and daycare operative interventions, cashless Mediclaim and TPA pre-authorisation assistance is provided through our affiliated hospital partner desks.',
    hindiAnswer:
      'ओपीडी परामर्श व प्लास्टर का भुगतान क्लिनिक काउंटर पर सीधे देय है। जिन सर्जिकल प्रक्रियाओं में अस्पताल में भर्ती होने की आवश्यकता होती है, उनके लिए सूचीबद्ध अस्पतालों के माध्यम से टीपीए व मेडिक्लेम कैशलेस सुविधा उपलब्ध कराई जाती है।',
    doctorReviewFlag: false,
  },

  // General
  {
    id: 'faq-surgical-and-opd-scope',
    category: 'General',
    question: 'Does Dr. Gaurav Sharma perform joint replacement and trauma surgeries, or only non-surgical OPD consultations?',
    hindiQuestion: 'क्या डॉ. गौरव शर्मा केवल बिना सर्जरी वाला ओपीडी परामर्श देते हैं या प्रमुख ऑर्थोपेडिक सर्जरी भी करते हैं?',
    answer:
      'Dr. Gaurav Sharma (M.B.B.S., M.S. Orthopaedics) is an active Consultant Orthopaedic, Joint Replacement, Arthroscopy, and Trauma Surgeon—not limited to non-surgical consultations. While outpatient OPD visits, X-ray viewbox evaluations, and plaster procedures take place at his Sikandra clinic, Dr. Sharma personally performs Total Knee Replacement (TKR), Partial Knee Replacement (UKA), Total Hip Replacement (THR), Revision Arthroplasty, ACL/PCL & Shoulder Arthroscopy, and Complex Fracture Fixation (ORIF & Interlocking Nailing) at empanelled surgical hospitals in Agra.',
    hindiAnswer:
      'डॉ. गौरव शर्मा (M.B.B.S., M.S. Orthopaedics) एक अनुभवी जोड़ प्रत्यारोपण, आर्थ्रोस्कोपी और ट्रॉमा सर्जन हैं—उनकी सेवाएं केवल गैर-सर्जिकल ओपीडी तक सीमित नहीं हैं। सिकंदरा क्लिनिक में ओपीडी जांच, एक्स-रे समीक्षा और प्लास्टर उपचार के साथ-साथ डॉ. शर्मा आगरा के संबद्ध सर्जिकल अस्पतालों में स्वयं टोटल नी रिप्लेसमेंट (TKR), पार्शियल नी रिप्लेसमेंट (UKA), टोटल हिप रिप्लेसमेंट (THR), रिवीजन सर्जरी, एसीएल/शोल्डर आर्थ्रोस्कोपी और जटिल फ्रैक्चर ऑपरेशन (ORIF व नेलिंग) करते हैं।',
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
      'For acute orthopaedic trauma—including sudden bone fractures, joint dislocations, severe falls, sports tears, or locked joints—patients can immediately contact our 24/7 emergency helpline (+91 97602 30687) or send X-rays on WhatsApp. Dr. Gaurav Sharma provides rapid clinical evaluation, urgent plaster immobilization/splinting, and seamless emergency admission at empanelled 24-hour surgical partner hospitals in Agra for priority surgical fixation (ORIF, interlocking nailing, or joint reduction). For multi-organ trauma or severe head injury, immediate tertiary trauma ICU stabilization is advised alongside orthopaedic care.',
    hindiAnswer:
      'अचानक हड्डी टूटने (फ्रैक्चर), जोड़ उतरने (डिसलोकेशन), गिरने से आई चोट या गंभीर लिगामेंट टियर की स्थिति में आप सीधे हमारी 24/7 आपातकालीन हेल्पलाइन (+91 97602 30687) पर कॉल कर सकते हैं या व्हाट्सएप पर एक्स-रे भेज सकते हैं। डॉ. गौरव शर्मा तत्काल क्लिनिकल परीक्षण, तात्कालिक प्लास्टर/स्प्लिंट स्थिरीकरण एवं आगरा के संबद्ध 24 घंटे खुले सर्जिकल अस्पतालों में तत्काल ऑपरेशन व भर्ती की त्वरित सुविधा प्रदान करते हैं। सिर की गंभीर चोट जैसी गैर-हड्डी जीवन-रक्षक स्थितियों में मल्टी-स्पेशलिटी ट्रॉमा आईसीयू में भी तुरंत संपर्क करने की सलाह दी जाती है।',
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
      'Under modern multimodal pain management and nerve blocks, patients typically stand and take their first steps with a walker within 24 to 48 hours of surgery. Independent stair negotiation is usually achieved by week 3–4, and unassisted walking by week 6–8.',
    hindiAnswer:
      'मरीज सर्जरी के अगले ही दिन (24–48 घंटे में) वॉकर के सहारे खड़े होकर चलने लगते हैं। 3–4 सप्ताह में छड़ी से और 6–8 सप्ताह में पूरी तरह बिना किसी सहारे के सामान्य दैनिक कार्य करने में सक्षम हो जाते हैं।',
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
      '// NEEDS DOCTOR REVIEW: Prolonged bed rest in seniors quickly leads to severe systemic complications such as hypostatic pneumonia, painful pressure sores, deep vein thrombosis, and cognitive decline. Bipolar hemiarthroplasty replaces the broken bone so the patient can stand upright and walk with a frame within 24–48 hours.',
    hindiAnswer:
      'बुजुर्गों में कूल्हे का फ्रैक्चर होने पर जल्द से जल्द (बाईपोलर हेमीआर्थ्रोप्लास्टी या फिक्सेशन) सर्जरी की जाती है ताकि मरीज बिस्तर पर न रहे और अगले ही दिन बैठकर चलना शुरू कर सके।',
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
      'Dr. Gaurav Sharma Orthopaedic Clinic (listed on Google Business Profile as Dr Gaurav Sharma Ortho) is located at Satyam Complex, Sector 12, 100 Feet Road, Avas Vikas Colony, Sikandra, Agra 282007 (just south of Guru Ka Taal Flyover / NH-19, opposite Hotel Bhawna Clarks Inn, adjacent to Paras Pearls Mall; Google Maps Plus Code: 6X4C+7P Agra). OPD fee is ₹500 (includes physical X-ray/MRI film review). Hours: Monday to Sunday, 09:30 AM – 09:30 PM (Open all 7 days). Call +91 97602 30687.',
    hindiAnswer:
      'डॉ. गौरव शर्मा ऑर्थोपेडिक क्लिनिक (गूगल बिजनेस प्रोफाइल पर Dr Gaurav Sharma Ortho) सत्यम कॉम्प्लेक्स, सेक्टर 12, 100 फीट रोड, आवास विकास कॉलोनी, सिकंदरा, आगरा 282007 में स्थित है (गुरु का ताल फ्लाईओवर / NH-19 के पास, होटल भावना क्लार्क्स इन के सामने, पारस पर्ल्स मॉल के बगल में; Plus Code: 6X4C+7P Agra)। ओपीडी परामर्श शुल्क ₹500 है। समय: सोमवार से रविवार, सुबह 09:30 से रात 09:30 बजे तक (सप्ताह के सभी 7 दिन खुला)। कॉल: +91 97602 30687।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-ayushman-tpa-surgeries',
    category: 'General',
    question: 'Which orthopaedic surgeries are performed under Ayushman Bharat (PM-JAY) and cashless TPA in Agra?',
    hindiQuestion: 'आगरा में आयुष्मान भारत (PM-JAY) और कैशलेस TPA के तहत कौन-कौन सी हड्डी व जोड़ सर्जरी की जाती हैं?',
    answer:
      'At empanelled surgical hospitals in Agra, Dr. Gaurav Sharma (M.B.B.S., M.S. Orthopaedics, UPMC 48757) performs Total Knee Replacement (TKR), Partial Knee Replacement (UKA), Total Hip Replacement (THR), Bipolar Hemiarthroplasty, Revision Joint Replacement, Knee & Shoulder Arthroscopy (ACL/PCL, Meniscus, Rotator Cuff), and Trauma Fracture Fixation (ORIF & Interlocking Nailing), with cashless Ayushman Bharat (PM-JAY) and major TPA pre-authorization support.',
    hindiAnswer:
      'आगरा के संबद्ध सर्जिकल अस्पतालों में डॉ. गौरव शर्मा (M.B.B.S., M.S. Orthopaedics, UPMC 48757) द्वारा टोटल नी रिप्लेसमेंट (TKR), पार्शियल नी रिप्लेसमेंट (UKA), टोटल हिप रिप्लेसमेंट (THR), बाइपोलर हेमीआर्थ्रोप्लास्टी, रिवीजन जॉइंट सर्जरी, घुटने व कंधे की दूरबीन आर्थ्रोस्कोपी (ACL, मेनिस्कस, रोटेटर कफ) और फ्रैक्चर सर्जरी (ORIF व नेलिंग) आयुष्मान भारत (PM-JAY) व प्रमुख कैशलेस TPA पैनल के अंतर्गत की जाती हैं।',
    doctorReviewFlag: false,
  },
  {
    id: 'faq-outstation-corridor',
    category: 'General',
    question: 'Can patients from Mathura, Firozabad, Hathras, Aligarh, Bharatpur, or Dholpur get same-day X-ray review?',
    hindiQuestion: 'क्या मथुरा, फिरोजाबाद, हाथरस, अलीगढ़, भरतपुर या धौलपुर से आने वाले मरीजों को उसी दिन एक्स-रे जांच मिल जाती है?',
    answer:
      'Yes. Because Satyam Complex sits right off NH-19 near Guru Ka Taal Flyover and ISBT Agra, outstation patients within the 150 km corridor (Mathura, Vrindavan, Firozabad, Shikohabad, Hathras, Aligarh, Etah, Kasganj, Mainpuri, Bharatpur, Dholpur, and Morena) can confirm an OPD slot on WhatsApp (+91 81929 23068) before travelling and receive a same-day physical X-ray/MRI film evaluation.',
    hindiAnswer:
      'जी हां। NH-19 गुरु का ताल फ्लाईओवर व ISBT आगरा के पास होने के कारण 150 किमी क्षेत्र (मथुरा, वृंदावन, फिरोजाबाद, शिकोहाबाद, हाथरस, अलीगढ़, एटा, कासगंज, मैनपुरी, भरतपुर, धौलपुर व मुरैना) से आने वाले मरीज यात्रा से पहले व्हाट्सएप (+91 81929 23068) पर स्लॉट कन्फर्म कर उसी दिन एक्स-रे/एमआरआई जांच करा सकते हैं।',
    doctorReviewFlag: false,
  },
];
