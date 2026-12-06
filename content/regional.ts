export interface RegionalCorridor {
  slug: string;
  name: string;
  hindiName: string;
  state: string;
  hindiState: string;
  distanceKm: string;
  travelTime: string;
  hindiTravelTime: string;
  highwayRoute: string;
  hindiHighwayRoute: string;
  landmarksCovered: string;
  hindiLandmarksCovered: string;
  outstationSummary: string;
  hindiOutstationSummary: string;
  keywords: string[];
}

export const REGIONAL_CORRIDORS: RegionalCorridor[] = [
  {
    slug: 'mathura-vrindavan',
    name: 'Mathura & Vrindavan',
    hindiName: 'मथुरा व वृंदावन',
    state: 'Uttar Pradesh',
    hindiState: 'उत्तर प्रदेश',
    distanceKm: '~55 km',
    travelTime: '55–65 mins via NH-19',
    hindiTravelTime: 'NH-19 से 55–65 मिनट',
    highwayRoute: 'Direct via NH-19 (Delhi–Agra Highway) to Guru Ka Taal Flyover / Sikandra, then 100 Feet Road.',
    hindiHighwayRoute: 'NH-19 (दिल्ली-आगरा हाईवे) से सीधे गुरु का ताल फ्लाईओवर / सिकंदरा, फिर 100 फीट रोड।',
    landmarksCovered: 'Mathura Junction, Vrindavan, Govardhan, Chhata, Kosikalan & Raya',
    hindiLandmarksCovered: 'मथुरा जंक्शन, वृंदावन, गोवर्धन, छाता, कोसीकलां व राया',
    outstationSummary:
      'Patients from Mathura and Vrindavan can reach Satyam Complex, Sector 12, Sikandra in under an hour via NH-19 without entering congested central Agra traffic. Same-day X-ray/MRI film reviews and Ayushman Bharat (PM-JAY) / TPA surgical admissions are coordinated directly.',
    hindiOutstationSummary:
      'मथुरा और वृंदावन के मरीज बिना शहर के भारी ट्रैफिक में फंसे NH-19 से सीधे 1 घंटे के भीतर सत्यम कॉम्प्लेक्स, सेक्टर 12, सिकंदरा पहुंच सकते हैं। उसी दिन एक्स-रे/एमआरआई जांच तथा आयुष्मान भारत व TPA कैशलेस सर्जरी की सुविधा उपलब्ध है।',
    keywords: [
      'knee replacement surgeon near Mathura',
      'orthopaedic doctor Mathura Vrindavan',
      'hip replacement near Mathura',
      'मथुरा में हड्डी रोग विशेषज्ञ',
      'मथुरा घुटना प्रत्यारोपण सर्जरी',
    ],
  },
  {
    slug: 'firozabad-shikohabad',
    name: 'Firozabad & Shikohabad',
    hindiName: 'फिरोजाबाद व शिकोहाबाद',
    state: 'Uttar Pradesh',
    hindiState: 'उत्तर प्रदेश',
    distanceKm: '~45–65 km',
    travelTime: '50–75 mins via NH-19 / Tundla',
    hindiTravelTime: 'NH-19 / टूंडला मार्ग से 50–75 मिनट',
    highwayRoute: 'Via NH-19 through Tundla, Rambagh, and Sikandra Guru Ka Taal Flyover onto 100 Feet Road.',
    hindiHighwayRoute: 'NH-19 से टूंडला, रामबाग और गुरु का ताल फ्लाईओवर होते हुए सीधे 100 फीट रोड, सिकंदरा।',
    landmarksCovered: 'Firozabad, Shikohabad, Tundla, Sirsaganj & Jasrana',
    hindiLandmarksCovered: 'फिरोजाबाद, शिकोहाबाद, टूंडला, सिरसागंज व जसराना',
    outstationSummary:
      'For Firozabad, Shikohabad, and Tundla families seeking Total Knee Replacement (TKR), Total Hip Replacement (THR), ACL reconstruction, or complex fracture fixation, Dr. Gaurav Sharma (ex-Assistant Professor, F.H. Medical College, Tundla) offers same-day OPD assessment and empanelled hospital surgery in Agra.',
    hindiOutstationSummary:
      'फिरोजाबाद, शिकोहाबाद और टूंडला के मरीजों के लिए डॉ. गौरव शर्मा (पूर्व असिस्टेंट प्रोफेसर, एफ.एच. मेडिकल कॉलेज, टूंडला) सिकंदरा, आगरा में उसी दिन एक्स-रे जांच तथा टोटल नी रिप्लेसमेंट, हिप रिप्लेसमेंट, ACL व फ्रैक्चर सर्जरी की सुविधा प्रदान करते हैं।',
    keywords: [
      'orthopaedic surgeon near Firozabad',
      'knee replacement Shikohabad Tundla',
      'fracture doctor near Firozabad',
      'फिरोजाबाद हड्डी के डॉक्टर',
      'टूंडला घुटना ऑपरेशन',
    ],
  },
  {
    slug: 'hathras',
    name: 'Hathras & Sadabad',
    hindiName: 'हाथरस व सादाबाद',
    state: 'Uttar Pradesh',
    hindiState: 'उत्तर प्रदेश',
    distanceKm: '~52 km',
    travelTime: '60–70 mins via Sadabad–Khandari',
    hindiTravelTime: 'सादाबाद–खंदारी मार्ग से 60–70 मिनट',
    highwayRoute: 'Via NH-509 / Sadabad–Khandari Crossing onto NH-19 toward Sikandra & 100 Feet Road.',
    hindiHighwayRoute: 'NH-509 / सादाबाद–खंदारी चौराहे से NH-19 होते हुए सिकंदरा व 100 फीट रोड।',
    landmarksCovered: 'Hathras City, Sadabad, Sasni, Sikandra Rao & Mursan',
    hindiLandmarksCovered: 'हाथरस शहर, सादाबाद, सासनी, सिकंदराराऊ व मुरसान',
    outstationSummary:
      'Families travelling from Hathras and Sadabad reach the Sikandra clinic in ~65 minutes via Khandari bypass. Pre-travel WhatsApp confirmation ensures zero wasted trips for elderly knee/hip arthritis and fracture patients.',
    hindiOutstationSummary:
      'हाथरस और सादाबाद से आने वाले मरीज खंदारी बाईपास के रास्ते लगभग 65 मिनट में सिकंदरा क्लिनिक पहुंच सकते हैं। यात्रा से पहले व्हाट्सएप द्वारा स्लॉट पुष्टि से बुजुर्ग मरीजों को अनावश्यक प्रतीक्षा नहीं करनी पड़ती।',
    keywords: [
      'orthopaedic doctor near Hathras',
      'knee replacement surgeon Hathras Sadabad',
      'हड्डी रोग विशेषज्ञ हाथरस',
    ],
  },
  {
    slug: 'aligarh',
    name: 'Aligarh & Khair',
    hindiName: 'अलीगढ़ व खैर',
    state: 'Uttar Pradesh',
    hindiState: 'उत्तर प्रदेश',
    distanceKm: '~85 km',
    travelTime: '85–100 mins via NH-509 / Yamuna Expressway',
    hindiTravelTime: 'NH-509 / यमुना एक्सप्रेसवे से 85–100 मिनट',
    highwayRoute: 'Via Yamuna Expressway / NH-509 to Agra Khandari or Sikandra gateway onto 100 Feet Road.',
    hindiHighwayRoute: 'यमुना एक्सप्रेसवे या NH-509 से खंदारी / सिकंदरा मार्ग द्वारा 100 फीट रोड।',
    landmarksCovered: 'Aligarh, Atrauli, Khair, Iglas & Gabhana',
    hindiLandmarksCovered: 'अलीगढ़, अतरौली, खैर, इगलास व गभाना',
    outstationSummary:
      'Patients from Aligarh regularly consult Dr. Gaurav Sharma for unbiased second opinions on revision knee/hip replacement, Grade 4 arthritis, and sports ligament injuries—avoiding expensive Delhi-NCR travel while receiving Day-1 mobilization surgical care in Agra.',
    hindiOutstationSummary:
      'अलीगढ़ से मरीज दिल्ली-एनसीआर की लंबी यात्रा के बिना आगरा में रिवीजन जॉइंट सर्जरी, ग्रेड 4 आर्थराइटिस और ACL खेल चोटों के लिए दूसरी निष्पक्ष राय (Second Opinion) व सर्जरी हेतु आते हैं।',
    keywords: [
      'knee replacement surgeon near Aligarh',
      'revision knee replacement Aligarh Agra',
      'orthopaedic second opinion Aligarh',
      'अलीगढ़ घुटना प्रत्यारोपण डॉक्टर',
    ],
  },
  {
    slug: 'bharatpur',
    name: 'Bharatpur (Rajasthan)',
    hindiName: 'भरतपुर (राजस्थान)',
    state: 'Rajasthan',
    hindiState: 'राजस्थान',
    distanceKm: '~58 km',
    travelTime: '70–80 mins via NH-21',
    hindiTravelTime: 'NH-21 (भरतपुर-आगरा रोड) से 70–80 मिनट',
    highwayRoute: 'Via NH-21 (Bharatpur–Fatehpur Sikri–Agra) connecting via Bodla / Avas Vikas to 100 Feet Road, Sector 12.',
    hindiHighwayRoute: 'NH-21 (भरतपुर-फतेहपुर सीकरी रोड) से बोदला / आवास विकास होते हुए सेक्टर 12, 100 फीट रोड।',
    landmarksCovered: 'Bharatpur, Kumher, Deeg, Nadbai & Bayana',
    hindiLandmarksCovered: 'भरतपुर, कुम्हेर, डीग, नदबई व बयाना',
    outstationSummary:
      'Located just ~75 minutes east along NH-21 via Bodla and Avas Vikas Colony, Bharatpur patients can complete same-day X-ray/MRI film reviews and plan Ayushman Bharat PM-JAY or TPA cashless knee, hip, or shoulder surgery in Agra.',
    hindiOutstationSummary:
      'NH-21 से बोदला व आवास विकास होते हुए मात्र 75 मिनट में भरतपुर के मरीज सिकंदरा क्लिनिक पहुंचकर उसी दिन एक्स-रे जांच व आयुष्मान भारत / TPA कैशलेस सर्जरी की योजना बना सकते हैं।',
    keywords: [
      'knee replacement surgeon near Bharatpur',
      'orthopaedic doctor near Bharatpur Rajasthan',
      'hip replacement Bharatpur Agra',
      'भरतपुर हड्डी व जोड़ सर्जन',
    ],
  },
  {
    slug: 'dholpur',
    name: 'Dholpur (Rajasthan)',
    hindiName: 'धौलपुर (राजस्थान)',
    state: 'Rajasthan',
    hindiState: 'राजस्थान',
    distanceKm: '~56 km',
    travelTime: '70–80 mins via NH-44',
    hindiTravelTime: 'NH-44 से 70–80 मिनट',
    highwayRoute: 'Via NH-44 (Agra–Gwalior Highway) onto Agra Inner Ring / Southern Bypass toward Sikandra Sector 12.',
    hindiHighwayRoute: 'NH-44 (आगरा-ग्वालियर हाईवे) से बाईपास होते हुए सिकंदरा सेक्टर 12, 100 फीट रोड।',
    landmarksCovered: 'Dholpur, Bari, Rajakhera, Mania & Baseri',
    hindiLandmarksCovered: 'धौलपुर, बाड़ी, राजाखेड़ा, मनियां व बसेड़ी',
    outstationSummary:
      'Patients from Dholpur, Bari, and Rajakhera travel ~75 minutes via NH-44 for Total Knee Replacement, Bipolar Hemiarthroplasty for elderly hip fractures, and 24/7 emergency trauma fixation with cashless TPA and Ayushman PM-JAY panels.',
    hindiOutstationSummary:
      'धौलपुर, बाड़ी व राजाखेड़ा के मरीज NH-44 से लगभग 75 मिनट में टोटल नी रिप्लेसमेंट, बुजुर्गों के हिप फ्रैक्चर (बाइपोलर हेमीआर्थ्रोप्लास्टी) और 24/7 ट्रॉमा सर्जरी के लिए आगरा आते हैं।',
    keywords: [
      'orthopaedic surgeon near Dholpur',
      'knee replacement Dholpur Agra',
      'hip fracture surgery Dholpur',
      'धौलपुर हड्डी के डॉक्टर आगरा',
    ],
  },
  {
    slug: 'etah-kasganj',
    name: 'Etah & Kasganj',
    hindiName: 'एटा व कासगंज',
    state: 'Uttar Pradesh',
    hindiState: 'उत्तर प्रदेश',
    distanceKm: '~105–130 km',
    travelTime: '2–2.5 hrs via Tundla / NH-34',
    hindiTravelTime: 'टूंडला / NH-34 से 2–2.5 घंटे',
    highwayRoute: 'Via Etah–Tundla–NH-19 directly to Guru Ka Taal Flyover, Sikandra, Agra.',
    hindiHighwayRoute: 'एटा–टूंडला–NH-19 मार्ग से सीधे गुरु का ताल फ्लाईओवर, सिकंदरा, आगरा।',
    landmarksCovered: 'Etah, Kasganj, Awagarh, Jalesar & Aliganj',
    hindiLandmarksCovered: 'एटा, कासगंज, अवागढ़, जलेसर व अलीगंज',
    outstationSummary:
      'For Etah, Kasganj, and Jalesar families, Dr. Gaurav Sharma coordinates pre-travel WhatsApp report triage so outstation patients finish OPD review, pre-anesthetic clearance guidance, and surgical scheduling in a single planned trip to Agra.',
    hindiOutstationSummary:
      'एटा, कासगंज व जलेसर के मरीजों के लिए यात्रा से पहले व्हाट्सएप पर एक्स-रे/रिपोर्ट समीक्षा द्वारा एक ही दिन में परामर्श व सर्जरी योजना की सुविधा उपलब्ध है।',
    keywords: [
      'knee replacement surgeon near Etah Kasganj',
      'orthopaedic specialist near Etah',
      'एटा कासगंज हड्डी रोग विशेषज्ञ',
    ],
  },
  {
    slug: 'mainpuri-morena',
    name: 'Mainpuri & Morena (MP)',
    hindiName: 'मैनपुरी व मुरैना (म.प्र.)',
    state: 'UP & Madhya Pradesh',
    hindiState: 'उ.प्र. व मध्य प्रदेश',
    distanceKm: '~90–120 km',
    travelTime: '1.5–2 hrs via NH-19 / NH-44',
    hindiTravelTime: 'NH-19 / NH-44 से 1.5–2 घंटे',
    highwayRoute: 'Mainpuri via Shikohabad–NH-19; Morena via Dholpur–NH-44 directly to Sikandra, Agra.',
    hindiHighwayRoute: 'मैनपुरी से शिकोहाबाद-NH-19 द्वारा एवं मुरैना से धौलपुर-NH-44 द्वारा सीधे सिकंदरा, आगरा।',
    landmarksCovered: 'Mainpuri, Karhal, Bhongaon, Morena, Ambah & Joura',
    hindiLandmarksCovered: 'मैनपुरी, करहल, भोगांव, मुरैना, अंबाह व जौरा',
    outstationSummary:
      'Serving Mainpuri and Morena (MP) with tertiary-grade Joint Replacement (TKR, THR, UKA), Revision Arthroplasty, Arthroscopic ACL/Shoulder repair, and 24/7 trauma fixation in Agra under Ayushman PM-JAY and major TPA panels.',
    hindiOutstationSummary:
      'मैनपुरी और मुरैना (म.प्र.) के मरीजों के लिए आगरा में टोटल नी/हिप रिप्लेसमेंट, रिवीजन सर्जरी, दूरबीन आर्थ्रोस्कोपी और 24/7 ट्रॉमा सर्जरी (आयुष्मान PM-JAY व TPA पैनल सहित) उपलब्ध है।',
    keywords: [
      'knee replacement surgeon near Morena MP',
      'orthopaedic doctor near Mainpuri',
      'मुरैना मैनपुरी घुटना प्रत्यारोपण सर्जरी',
    ],
  },
];
