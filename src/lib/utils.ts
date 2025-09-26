import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { MoodEntry } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getMoodEmoji = (mood: MoodEntry['mood']) => {
  const moodMap = {
    happy: '😊',
    calm: '😌',
    neutral: '😐',
    anxious: '😟',
    sad: '😢',
  };
  return moodMap[mood];
};
