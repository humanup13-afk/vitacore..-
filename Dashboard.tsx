import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '@/store/useStore';

export default function Dashboard() {
  const navigate = useNavigate();
  const user = useStore((state) => state.user);
  const [userName, setUserName] = useState('Usuário');
  const [greeting, setGreeting] = useState('');
  const [stats, setStats] = useState({
    avgMood: 0,
    workouts: 0,
    completedTasks: 0,
    habitStreak: 0
  });

  useEffect(() => {
    loadUserData();
    generateGreeting();
    loadStats();
  }, [user]);

  const loadUserData = () => {
    if (!user) return;

    const storedProfile = localStorage.getItem('wellness-profile');
    let name = user.email?.split('@')[0] || 'Usuário';

    if (storedProfile) {
      const profile = JSON.parse(storedProfile);
      name = profile.name || name;
    }

    setUserName(name);
  };

  const generateGreeting = () => {
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite');
  };

  const loadStats = () => {
    if (!user) return;

    const storedMood = localStorage.getItem('wellness-mood-entries');
    let avgMood = 0;
    if (storedMood) {
      const moodEntries = JSON.parse(storedMood);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);

      const recentMoods = moodEntries.filter((entry: any) =>
        new Date(entry.date) >= weekAgo
      );

      if (recentMoods.length > 0) {
        avgMood = Number((recentMoods.reduce((sum: number, entry: any) =>
          sum + entry.mood, 0) / recentMoods.length).toFixed(1));
      }
    }

    const storedTasks = localStorage.getItem('wellness_tasks');
    let completedTasks = 0;
    if (storedTasks) {
      const tasks = JSON.parse(storedTasks);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);

      completedTasks = tasks.filter((task: any) =>
        task.completed && new Date(task.completedAt || task.createdAt) >= weekAgo
      ).length;
    }

    const storedStats = localStorage.getItem('wellness-stats');
    let habitStreak = 0;
    let workouts = 0;
    if (storedStats) {
      const stats = JSON.parse(storedStats);
      habitStreak = stats.streak || 0;
      workouts = stats.workouts || 0;
    }

    setStats({
      avgMood,
      workouts,
      completedTasks,
      habitStreak
    });
  };

  const statCards = useMemo(() => [
    { emoji: '😊', value: `${stats.avgMood}/5`, label: 'Humor Médio', color: 'purple' },
    { emoji: '💪', value: stats.workouts, label: 'Treinos', color: 'green' },
    { emoji: '✅', value: stats.completedTasks, label: 'Tarefas Feitas', color: 'blue' },
    { emoji: '🔥', value: `${stats.habitStreak} dias`, label: 'Streak', color: 'orange' }
  ], [stats]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-6 rounded-2xl text-white mb-6">
        <h1 className="text-2xl font-bold mb-1">
          {greeting}, {userName}! 👋
        </h1>
        <p className="opacity-90">Continue transformando sua vida</p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-3 mb-6 scrollbar-hide">
        {statCards.map((stat, i) => (
          <div
            key={i}
            className="min-w-[150px] bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm hover:shadow-md transition flex-shrink-0"
          >
            <div className="text-4xl mb-2">{stat.emoji}</div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
            <p className="text-sm text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-bold mb-4">Atividade Recente</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <span className="text-2xl">💪</span>
              <div className="flex-1">
                <p className="font-semibold text-sm">Treino Completo</p>
                <p className="text-xs text-slate-500">Há 2 horas</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <span className="text-2xl">✅</span>
              <div className="flex-1">
                <p className="font-semibold text-sm">5 Tarefas Concluídas</p>
                <p className="text-xs text-slate-500">Hoje</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-bold mb-4">Sugestões para Hoje</h3>
          <div className="space-y-2">
            <button
              onClick={() => navigate('/mental-health')}
              className="w-full text-left p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition"
            >
              <p className="font-semibold text-sm">🧘 Meditação (10min)</p>
            </button>
            <button
              onClick={() => navigate('/fitness')}
              className="w-full text-left p-3 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition"
            >
              <p className="font-semibold text-sm">💧 Beber 2L de água</p>
            </button>
            <button
              onClick={() => navigate('/routine')}
              className="w-full text-left p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-900/30 transition"
            >
              <p className="font-semibold text-sm">🔥 Manter streak de hábitos</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
