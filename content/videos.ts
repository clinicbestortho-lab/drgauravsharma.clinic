export interface VideoGuidanceItem {
  id: string;
  youtubeId: string;
  titleHindi: string;
  titleEnglish: string;
  descriptionHindi: string;
  descriptionEnglish: string;
  keyPoints: string[];
  durationDisplay: string;
  uploadDate: string;
  language: 'Hindi' | 'English';
  thumbnailUrl: string;
}

export const CLINIC_VIDEOS: VideoGuidanceItem[] = [
  {
    id: 'video-tkr-timeline',
    youtubeId: 'LXH2a25uaQg',
    titleHindi:
      'नी-रिप्लेसमेंट सर्जरी के बाद 3 दिन, 3 सप्ताह और 3 महीने तक क्या रखें सावधानी? जानिए विशेषज्ञ की सलाह',
    titleEnglish:
      'Knee Replacement Recovery Timeline: Essential Precautions for 3 Days, 3 Weeks & 3 Months',
    descriptionHindi:
      'डॉ. गौरव शर्मा द्वारा समझाई गई टोटल नी-रिप्लेसमेंट के बाद की महत्वपूर्ण सावधानियाँ। जानिए शुरुआती 3 दिनों में वॉकर से चलना, 3 सप्ताह में फिजियोथेरेपी व घर की देखभाल, और 3 महीनों में सीढ़ियों व पूर्ण स्वतंत्रता की बहाली कैसे होती है।',
    descriptionEnglish:
      'Dr. Gaurav Sharma explains the critical recovery roadmap following total knee replacement. Practical guidance for early hospital mobilization (first 3 days), structured home care and physical therapy (first 3 weeks), and achieving unassisted stair climbing and active daily living (first 3 months).',
    keyPoints: [
      'पहला चरण (3 दिन): अस्पताल में वॉकर के सहारे कदम उठाना और सूजन नियंत्रण',
      'दूसरा चरण (3 सप्ताह): घर पर फिजियोथेरेपी, सही मुद्रा और घाव की स्वच्छता',
      'तीसरा चरण (3 महीने): स्वतंत्र रूप से सीढ़ियाँ चढ़ना और बिना सहारे सामान्य जीवन',
    ],
    durationDisplay: '8:45',
    uploadDate: '2024-09-15T10:00:00+05:30',
    language: 'Hindi',
    thumbnailUrl: '/images/videos/knee-replacement-precautions.jpg',
  },
];
