import { tasksStorage } from './tasksStorage';
import { goalsStorage } from './goalsStorage';
import { routineStorage } from './routineStorage';

export interface DashboardStats {
  mood: number;
  workouts: number;
  habits: number;
  tasks: number;
  goals: number;
  sleep: number;
  water: number;
}

export interface WeeklyData {
  day: string;
  mood: number;
  sleep: number;
  activity: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'frequency' | 'goals' | 'wellness' | 'social';
  requirement: number;
  current: number;
  unlocked: boolean;
  unlockedAt?: string;
}

export const dashboardUtils = {
  getQuickStats: (): DashboardStats => {
    const tasks = tasksStorage.getTasks();
    const goals = goalsStorage.getGoals();
    const habits = routineStorage.getHabits();
    const sleepLogs = routineStorage.getSleepLogs();

    const today = new Date().toISOString().split('T')[0];
    const todayLog = sleepLogs.find(log => log.date === today);

    return {
      mood: todayLog?.quality || 3,
      workouts: 3,
      habits: habits.filter(h => h.completedDates.includes(today)).length,
      tasks: tasks.filter(t => t.status === 'completed' &&
        new Date(t.completedAt || '').toDateString() === new Date().toDateString()).length,
      goals: goals.filter(g => g.status === 'in_progress').length,
      sleep: todayLog?.hours || 0,
      water: 8,
    };
  },

  getWeeklyTrend: (currentValue: number, previousValue: number): { trend: 'up' | 'down' | 'neutral', percentage: number } => {
    if (previousValue === 0) return { trend: 'neutral', percentage: 0 };

    const diff = currentValue - previousValue;
    const percentage = Math.abs(Math.round((diff / previousValue) * 100));

    if (diff > 0) return { trend: 'up', percentage };
    if (diff < 0) return { trend: 'down', percentage };
    return { trend: 'neutral', percentage: 0 };
  },

  getWeeklyData: (): WeeklyData[] => {
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const sleepLogs = routineStorage.getSleepLogs();
    const habits = routineStorage.getHabits();

    return days.map((day, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - index));
      const dateString = date.toISOString().split('T')[0];

      const sleepLog = sleepLogs.find(log => log.date === dateString);
      const habitsCompleted = habits.filter(h => h.completedDates.includes(dateString)).length;

      return {
        day,
        mood: sleepLog?.quality || Math.floor(Math.random() * 2) + 3,
        sleep: sleepLog?.hours || Math.random() * 2 + 6,
        activity: habitsCompleted || Math.floor(Math.random() * 3) + 2,
      };
    });
  },

  getHeatmapData: (): number[][] => {
    const tasks = tasksStorage.getTasks();
    const heatmap: number[][] = Array(7).fill(0).map(() => Array(24).fill(0));

    tasks.forEach(task => {
      if (task.completedAt) {
        const date = new Date(task.completedAt);
        const day = date.getDay();
        const hour = date.getHours();
        heatmap[day][hour]++;
      }
    });

    return heatmap;
  },

  generateInsights: (): string[] => {
    const weeklyData = dashboardUtils.getWeeklyData();
    const insights: string[] = [];

    const avgMood = weeklyData.reduce((sum, d) => sum + d.mood, 0) / weeklyData.length;
    const avgSleep = weeklyData.reduce((sum, d) => sum + d.sleep, 0) / weeklyData.length;

    if (avgMood >= 4) {
      insights.push('Você está mantendo um ótimo humor esta semana! 😊');
    }

    if (avgSleep < 7) {
      insights.push('Considere ajustar sua meta de sono para pelo menos 7h 💤');
    }

    const habits = routineStorage.getHabits();
    habits.forEach(habit => {
      const streak = calculateStreak(habit.completedDates);
      if (streak >= 7) {
        insights.push(`Streak de ${streak} dias em ${habit.name}! Continue assim 🔥`);
      }
    });

    return insights;
  },

  getAchievements: (): Achievement[] => {
    const habits = routineStorage.getHabits();
    const goals = goalsStorage.getGoals();
    const tasks = tasksStorage.getTasks();

    const maxStreak = Math.max(...habits.map(h => calculateStreak(h.completedDates)), 0);
    const completedGoals = goals.filter(g => g.status === 'completed').length;
    const completedTasks = tasks.filter(t => t.status === 'completed').length;

    return [
      {
        id: 'streak_7',
        name: 'Aquecendo',
        description: '7 dias consecutivos',
        icon: '🔥',
        category: 'frequency',
        requirement: 7,
        current: maxStreak,
        unlocked: maxStreak >= 7,
        unlockedAt: maxStreak >= 7 ? new Date().toISOString() : undefined,
      },
      {
        id: 'streak_30',
        name: 'Em Chamas',
        description: '30 dias consecutivos',
        icon: '🔥',
        category: 'frequency',
        requirement: 30,
        current: maxStreak,
        unlocked: maxStreak >= 30,
        unlockedAt: maxStreak >= 30 ? new Date().toISOString() : undefined,
      },
      {
        id: 'first_goal',
        name: 'Primeiro Passo',
        description: 'Complete sua primeira meta',
        icon: '🎯',
        category: 'goals',
        requirement: 1,
        current: completedGoals,
        unlocked: completedGoals >= 1,
        unlockedAt: completedGoals >= 1 ? new Date().toISOString() : undefined,
      },
      {
        id: 'tasks_50',
        name: 'Produtivo',
        description: 'Complete 50 tarefas',
        icon: '✅',
        category: 'wellness',
        requirement: 50,
        current: completedTasks,
        unlocked: completedTasks >= 50,
        unlockedAt: completedTasks >= 50 ? new Date().toISOString() : undefined,
      },
    ];
  },
};

function calculateStreak(dates: string[]): number {
  if (dates.length === 0) return 0;

  const sorted = [...dates].sort().reverse();
  let streak = 0;
  const today = new Date();

  for (let i = 0; i < sorted.length; i++) {
    const date = new Date(sorted[i]);
    const expectedDate = new Date(today);
    expectedDate.setDate(today.getDate() - i);

    if (date.toDateString() === expectedDate.toDateString()) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}
