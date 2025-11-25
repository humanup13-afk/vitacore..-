import { Goal, Quarter } from '@/types/goals';
import { Target, TrendingUp, CheckCircle2, Percent } from 'lucide-react';

interface QuarterlyViewTabProps {
  goals: Goal[];
}

const QUARTER_INFO = {
  Q1: { emoji: '🌱', label: 'Q1', period: 'Jan - Mar' },
  Q2: { emoji: '☀️', label: 'Q2', period: 'Abr - Jun' },
  Q3: { emoji: '🍂', label: 'Q3', period: 'Jul - Set' },
  Q4: { emoji: '❄️', label: 'Q4', period: 'Out - Dez' },
};

export default function QuarterlyViewTab({ goals }: QuarterlyViewTabProps) {
  const totalGoals = goals.length;
  const inProgress = goals.filter(g => g.status === 'in_progress').length;
  const completed = goals.filter(g => g.status === 'completed').length;
  const successRate = totalGoals > 0 ? Math.round((completed / totalGoals) * 100) : 0;

  const getGoalsByQuarter = (quarter: Quarter) => {
    return goals.filter(g => g.quarter === quarter);
  };

  const getGoalsByStatus = (quarterGoals: Goal[], status: string) => {
    if (status === 'todo') return quarterGoals.filter(g => g.progress === 0);
    if (status === 'in_progress') return quarterGoals.filter(g => g.progress > 0 && g.progress < 100);
    if (status === 'completed') return quarterGoals.filter(g => g.progress === 100);
    return [];
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 text-center">
          <Target className="mx-auto mb-2 text-slate-600" size={24} />
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{totalGoals}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Total de Metas</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 text-center">
          <TrendingUp className="mx-auto mb-2 text-blue-600" size={24} />
          <p className="text-3xl font-bold text-blue-600">{inProgress}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Em Andamento</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 text-center">
          <CheckCircle2 className="mx-auto mb-2 text-green-600" size={24} />
          <p className="text-3xl font-bold text-green-600">{completed}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Concluídas</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 text-center">
          <Percent className="mx-auto mb-2 text-violet-600" size={24} />
          <p className="text-3xl font-bold text-violet-600">{successRate}%</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Taxa de Sucesso</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {(['Q1', 'Q2', 'Q3', 'Q4'] as Quarter[]).map(quarter => {
          const info = QUARTER_INFO[quarter];
          const quarterGoals = getGoalsByQuarter(quarter);
          const currentYear = new Date().getFullYear();

          return (
            <div key={quarter} className="bg-slate-50 dark:bg-slate-700 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{info.emoji}</span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {info.label} {currentYear}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{info.period}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold mb-2 text-slate-600 dark:text-slate-400">
                    A Fazer ({getGoalsByStatus(quarterGoals, 'todo').length})
                  </p>
                  <div className="space-y-2">
                    {getGoalsByStatus(quarterGoals, 'todo').map(goal => (
                      <div
                        key={goal.id}
                        className="bg-white dark:bg-slate-800 rounded p-2 cursor-grab hover:shadow-md transition-shadow"
                      >
                        <p className="text-sm font-medium truncate text-slate-900 dark:text-white">
                          {goal.title}
                        </p>
                        <div className="h-1 bg-slate-200 dark:bg-slate-700 rounded-full mt-1">
                          <div
                            className="h-full bg-gradient-to-r from-violet-600 to-purple-600 rounded-full"
                            style={{ width: `${goal.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold mb-2 text-blue-600">
                    Em Progresso ({getGoalsByStatus(quarterGoals, 'in_progress').length})
                  </p>
                  <div className="space-y-2">
                    {getGoalsByStatus(quarterGoals, 'in_progress').map(goal => (
                      <div
                        key={goal.id}
                        className="bg-white dark:bg-slate-800 rounded p-2 cursor-grab hover:shadow-md transition-shadow border-l-2 border-blue-500"
                      >
                        <p className="text-sm font-medium truncate text-slate-900 dark:text-white">
                          {goal.title}
                        </p>
                        <div className="h-1 bg-slate-200 dark:bg-slate-700 rounded-full mt-1">
                          <div
                            className="h-full bg-gradient-to-r from-violet-600 to-purple-600 rounded-full"
                            style={{ width: `${goal.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold mb-2 text-green-600">
                    Concluído ({getGoalsByStatus(quarterGoals, 'completed').length})
                  </p>
                  <div className="space-y-2">
                    {getGoalsByStatus(quarterGoals, 'completed').map(goal => (
                      <div
                        key={goal.id}
                        className="bg-white dark:bg-slate-800 rounded p-2 cursor-grab hover:shadow-md transition-shadow border-l-2 border-green-500"
                      >
                        <p className="text-sm font-medium truncate text-slate-900 dark:text-white">
                          {goal.title}
                        </p>
                        <div className="h-1 bg-slate-200 dark:bg-slate-700 rounded-full mt-1">
                          <div className="h-full bg-green-500 rounded-full" style={{ width: '100%' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
