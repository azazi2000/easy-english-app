
import { AppLevel, Lesson } from './types';

export const DEVELOPER_INFO = {
  name: "Mohammed Alazzazi",
  whatsapp: "+905342681223",
  email: "mohammedalazazi22@gmail.com",
};

export const THEME_COLORS = {
  primary: '#4A90E2',
  accent: '#50E3C2',
  bgLight: '#F5F5F5',
  bgDark: '#1C1C2E',
  accentDark: '#3B7D6B',
};

export const LESSONS: Lesson[] = [
  {
    id: 'b1',
    level: AppLevel.BEGINNER,
    title: 'Daily Greetings',
    arabicTitle: 'التحيات اليومية',
    description: 'Learn how to say hello and introduce yourself.',
    arabicDescription: 'تعلم كيفية إلقاء التحية وتقديم نفسك.',
    category: 'Conversation',
    duration: '5 min',
    content: {
      words: [
        { en: 'Hello', ar: 'مرحباً', example: 'Hello, how are you?' },
        { en: 'Good morning', ar: 'صباح الخير', example: 'Good morning, teacher!' },
        { en: 'My name is...', ar: 'اسمي هو...', example: 'My name is Mohammed.' }
      ],
      rules: [
        { title: 'Verb To Be', explanation: 'I am, You are, He/She/It is.' }
      ]
    }
  },
  {
    id: 'i1',
    level: AppLevel.INTERMEDIATE,
    title: 'Travel & Tourism',
    arabicTitle: 'السفر والسياحة',
    description: 'Practical English for your next trip abroad.',
    arabicDescription: 'لغة إنجليزية عملية لرحلتك القادمة في الخارج.',
    category: 'Vocabulary',
    duration: '8 min',
    content: {
      words: [
        { en: 'Reservation', ar: 'حجز', example: 'I have a hotel reservation.' },
        { en: 'Boarding pass', ar: 'تذكرة الصعود', example: 'Please show your boarding pass.' }
      ],
      rules: [
        { title: 'Past Continuous', explanation: 'Used for actions happening in the past.' }
      ]
    }
  },
  {
    id: 'a1',
    level: AppLevel.ADVANCED,
    title: 'Business Idioms',
    arabicTitle: 'مصطلحات الأعمال',
    description: 'Master professional expressions used in boardrooms.',
    arabicDescription: 'أتقن التعبيرات المهنية المستخدمة في قاعات الاجتماعات.',
    category: 'Vocabulary',
    duration: '10 min',
    content: {
      words: [
        { en: 'Ballpark figure', ar: 'رقم تقريبي', example: 'Give me a ballpark figure for the budget.' },
        { en: 'Get the ball rolling', ar: 'ابدأ بالعمل', example: 'Let\'s get the ball rolling on this project.' }
      ],
      rules: [
        { title: 'Conditional Type 3', explanation: 'If I had known, I would have acted differently.' }
      ]
    }
  }
];

export const TRANSLATIONS = {
  ar: {
    dashboard: 'لوحة التحكم',
    lessons: 'الدروس',
    games: 'الألعاب',
    profile: 'الملف الشخصي',
    chooseLevel: 'اختر مستواك',
    startLearning: 'ابدأ التعلم',
    dailyWord: 'كلمة اليوم',
    progress: 'تقدمك',
    logout: 'تسجيل الخروج',
    developer: 'المطور',
    beginner: 'مبتدئ',
    intermediate: 'متوسط',
    advanced: 'متقدم',
    wordChallenge: 'تحدي الكلمات',
    sentenceMaker: 'صانع الجمل',
  },
  en: {
    dashboard: 'Dashboard',
    lessons: 'Lessons',
    games: 'Games',
    profile: 'Profile',
    chooseLevel: 'Choose Level',
    startLearning: 'Start Learning',
    dailyWord: 'Daily Word',
    progress: 'Your Progress',
    logout: 'Logout',
    developer: 'Developer',
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    wordChallenge: 'Word Challenge',
    sentenceMaker: 'Sentence Maker',
  }
};
