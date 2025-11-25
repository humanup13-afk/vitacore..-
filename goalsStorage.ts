import { Goal, WeeklyReview } from '@/types/goals';

const STORAGE_KEYS = {
  GOALS: 'wellness_goals',
  REVIEWS: 'wellness_reviews',
};

export const goalsStorage = {
  getGoals: (): Goal[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.GOALS);
    return stored ? JSON.parse(stored) : [];
  },

  saveGoals: (goals: Goal[]) => {
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
  },

  getReviews: (): WeeklyReview[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    return stored ? JSON.parse(stored) : [];
  },

  saveReviews: (reviews: WeeklyReview[]) => {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  },

  calculateProgress: (goal: Goal): number => {
    if (goal.milestones.length === 0) return goal.progress;
    const completed = goal.milestones.filter(m => m.completed).length;
    return Math.round((completed / goal.milestones.length) * 100);
  },

  updateGoalStatuses: (goals: Goal[]): Goal[] => {
    const now = new Date();
    return goals.map(goal => {
      const lastUpdated = goal.lastUpdated ? new Date(goal.lastUpdated) : new Date(goal.createdAt);
      const daysSinceUpdate = Math.floor((now.getTime() - lastUpdated.getTime()) / (1000 * 60 * 60 * 24));

      if (goal.status === 'in_progress' && daysSinceUpdate > 30) {
        return { ...goal, status: 'paused' as const };
      }

      if (goal.progress === 100 && goal.status !== 'completed') {
        return { ...goal, status: 'completed' as const };
      }

      return goal;
    });
  },

  getQuarter: (date: Date): 'Q1' | 'Q2' | 'Q3' | 'Q4' => {
    const month = date.getMonth();
    if (month < 3) return 'Q1';
    if (month < 6) return 'Q2';
    if (month < 9) return 'Q3';
    return 'Q4';
  },
};
