import type { MoodEntry, Achievement, AcademicEvent } from './types';
import { Flame, BookOpen, Star, Sun, BrainCircuit, CalendarDays, BarChart4 } from 'lucide-react';
import { subDays, formatISO } from 'date-fns';

export const mockMoodEntries: MoodEntry[] = [
  {
    id: '1',
    date: formatISO(subDays(new Date(), 1)),
    mood: 'happy',
    rating: 8,
    tags: ['#project_deadline', '#team_success'],
    journal: 'Finished the big project today! The team did an amazing job, and I feel a huge sense of relief and accomplishment. Rewarded myself with a nice dinner.',
  },
  {
    id: '2',
    date: formatISO(subDays(new Date(), 2)),
    mood: 'anxious',
    rating: 4,
    tags: ['#exam_prep', '#study_session'],
    journal: 'Midterm exam is tomorrow and I\'m feeling the pressure. Spent the whole day studying, but I\'m still not sure if I\'m ready. Trying to stay calm.',
  },
  {
    id: '3',
    date: formatISO(subDays(new Date(), 3)),
    mood: 'neutral',
    rating: 6,
    tags: ['#routine', '#chores'],
    journal: 'Just a regular day. Attended lectures, did some grocery shopping. Nothing particularly exciting or stressful happened.',
  },
  {
    id: '4',
    date: formatISO(subDays(new Date(), 4)),
    mood: 'sad',
    rating: 3,
    tags: ['#social_conflict'],
    journal: 'Had a disagreement with a friend. Feeling pretty down about it. Hope we can talk it out soon.',
  },
  {
    id: '5',
    date: formatISO(subDays(new Date(), 5)),
    mood: 'calm',
    rating: 7,
    tags: ['#mindfulness', '#nature'],
    journal: 'Took a long walk in the park after work. The weather was perfect. Felt very peaceful and centered afterwards.',
  },
   {
    id: '6',
    date: formatISO(subDays(new Date(), 6)),
    mood: 'happy',
    rating: 9,
    tags: ['#weekend', '#friends'],
    journal: 'Great day out with friends. We tried a new restaurant and just had a lot of fun. Feeling recharged.',
  },
  {
    id: '7',
    date: formatISO(subDays(new Date(), 7)),
    mood: 'anxious',
    rating: 5,
    tags: ['#meeting_with_manager', '#workload'],
    journal: 'Big presentation tomorrow. Feeling a bit anxious about it but I think I\'m prepared. Manager also added a few more tasks to my plate.',
  },
];

export const mockAchievements: Achievement[] = [
  {
    id: 'streak_7',
    title: '7-Day Streak',
    description: 'You\'ve logged your mood for 7 days in a row!',
    icon: Flame,
    unlocked: true,
  },
  {
    id: 'journal_master',
    title: 'Journaling Master',
    description: 'You\'ve written your first journal entry.',
    icon: BookOpen,
    unlocked: true,
  },
  {
    id: 'first_insight',
    title: 'First Insight',
    description: 'You\'ve received your first AI insight.',
    icon: BrainCircuit,
    unlocked: true,
  },
  {
    id: 'streak_30',
    title: '30-Day Streak',
    description: 'Log your mood for 30 consecutive days.',
    icon: Flame,
    unlocked: false,
  },
  {
    id: 'positive_week',
    title: 'Positive Week',
    description: 'Log a "happy" mood for 7 days straight.',
    icon: Sun,
    unlocked: false,
  },
  {
    id: 'mindful_month',
    title: 'Mindful Month',
    description: 'Write 10 journal entries in a month.',
    icon: CalendarDays,
    unlocked: false,
  },
  {
    id: 'tag_expert',
    title: 'Tag Expert',
    description: 'Use 20 unique tags in your entries.',
    icon: BarChart4,
    unlocked: false,
  },
  {
    id: 'perfect_10',
    title: 'Perfect 10',
    description: 'Rate your mood as a 10.',
    icon: Star,
    unlocked: false,
  },
];

export const mockAcademicEvents: AcademicEvent[] = [
    {
        id: '1',
        date: subDays(new Date(), 2),
        title: 'Midterm Exam',
        type: 'exam',
    },
    {
        id: '2',
        date: subDays(new Date(), 1),
        title: 'Project Proposal Due',
        type: 'due-date',
    },
    {
        id: '3',
        date: subDays(new Date(), 5),
        title: 'Group Study Session',
        type: 'study-session',
    }
];
