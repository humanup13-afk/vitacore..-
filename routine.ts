export interface Habit {
  id: string;
  name: string;
  emoji: string;
  frequency: 'daily' | 'weekly';
  weekDays: number[];
  color: string;
  completedDates: string[];
  createdAt: string;
}

export interface RoutineActivity {
  id: string;
  name: string;
  icon: string;
  duration: number;
  order: number;
  completed: boolean;
}

export interface SleepLog {
  date: string;
  bedTime: string;
  wakeTime: string;
  quality: 1 | 2 | 3 | 4 | 5;
  hours: number;
  notes: string;
}

export interface HabitStats {
  currentStreak: number;
  longestStreak: number;
  completionRate: number;
}
