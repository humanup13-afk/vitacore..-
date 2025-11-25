import { Habit, RoutineActivity, SleepLog } from '@/types/routine';

const STORAGE_KEYS = {
  HABITS: 'wellness_habits',
  MORNING_ROUTINE: 'wellness_morning_routine',
  NIGHT_ROUTINE: 'wellness_night_routine',
  SLEEP_LOGS: 'wellness_sleep_logs',
};

export const routineStorage = {
  getHabits: (): Habit[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.HABITS);
    return stored ? JSON.parse(stored) : [];
  },

  saveHabits: (habits: Habit[]) => {
    localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habits));
  },

  getMorningRoutine: (): RoutineActivity[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.MORNING_ROUTINE);
    return stored ? JSON.parse(stored) : [];
  },

  saveMorningRoutine: (activities: RoutineActivity[]) => {
    localStorage.setItem(STORAGE_KEYS.MORNING_ROUTINE, JSON.stringify(activities));
  },

  getNightRoutine: (): RoutineActivity[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.NIGHT_ROUTINE);
    return stored ? JSON.parse(stored) : [];
  },

  saveNightRoutine: (activities: RoutineActivity[]) => {
    localStorage.setItem(STORAGE_KEYS.NIGHT_ROUTINE, JSON.stringify(activities));
  },

  getSleepLogs: (): SleepLog[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.SLEEP_LOGS);
    return stored ? JSON.parse(stored) : [];
  },

  saveSleepLogs: (logs: SleepLog[]) => {
    localStorage.setItem(STORAGE_KEYS.SLEEP_LOGS, JSON.stringify(logs));
  },

  resetRoutinesDaily: () => {
    const lastReset = localStorage.getItem('last_routine_reset');
    const today = new Date().toDateString();

    if (lastReset !== today) {
      const morning = routineStorage.getMorningRoutine();
      const night = routineStorage.getNightRoutine();

      routineStorage.saveMorningRoutine(
        morning.map(a => ({ ...a, completed: false }))
      );
      routineStorage.saveNightRoutine(
        night.map(a => ({ ...a, completed: false }))
      );

      localStorage.setItem('last_routine_reset', today);
    }
  }
};
