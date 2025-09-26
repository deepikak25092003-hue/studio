export interface MoodEntry {
  id: string;
  date: string; // ISO string
  mood: 'happy' | 'calm' | 'neutral' | 'anxious' | 'sad';
  rating: number; // 1-10
  tags: string[];
  journal?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  unlocked: boolean;
}

export interface AcademicEvent {
  id: string;
  date: Date;
  title: string;
  type: 'exam' | 'due-date' | 'study-session';
}
