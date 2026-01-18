
export enum AppLevel {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced'
}

export enum AppLanguage {
  AR = 'Arabic',
  EN = 'English'
}

export interface UserProfile {
  name: string;
  avatar: string;
  bio: string;
  level: AppLevel;
  progress: number; // 0-100
  streak: number;
  points: number;
}

export interface Lesson {
  id: string;
  title: string;
  arabicTitle: string;
  description: string;
  arabicDescription: string;
  category: 'Grammar' | 'Vocabulary' | 'Conversation';
  duration: string;
  level: AppLevel;
  content: {
    words: { en: string; ar: string; example: string }[];
    rules: { title: string; explanation: string }[];
  };
}

export interface ProgressData {
  day: string;
  score: number;
}
