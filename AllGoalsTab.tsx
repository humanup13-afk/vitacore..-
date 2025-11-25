import { useState } from 'react';
import { Calendar, Edit2, Trash2 } from 'lucide-react';
import { Goal, GoalCategory } from '@/types/goals';

interface AllGoalsTabProps {
  goals: Goal[];
  onEditGoal: (goal: Goal) => void;
  onDeleteGoal: (goalId: string) => void;
  onToggleMilestone: (goalId: string, milestoneId: string) => void;
}

const CATEGORY_CONFIG = {
  career: { emoji: '💼', label: 'Carreira', gradient: 'from-blue-500 to-blue-600', border: 'border-blue-500' },
  health: { emoji: '🏥', label: 'Saúde', gradient: 'from-green-500 to-green-600', border: 'border-green-500' },
  finance: { emoji: '💰', label: 'Finanças', gradient: 'from-yellow-500 to-yellow-600', border: 'border-yellow-500' },
  relationships: { emoji: '❤️', label: 'Relacionamentos', gradient: 'from-pink-500 to-pink-600', border: 'border-pink-500' },
  personal: { emoji: '📚', label: 'Pessoal', gradient: 'from-purple-500 to-purple-600', border: 'border-purple-500' },
};

const STATUS_BADGE = {
  in_progress: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  paused: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
};

const STATUS_LABEL = {
  in_progress: 'Em andamento',
  completed: 'Concluída',
  paused: 'Pausada',
};

export default function AllGoalsTab({ goals, onEditGoal, onDeleteGoal, onToggleMilestone }: AllGoalsTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<GoalCategory | 'all'>('all');

  const filteredGoals = selectedCategory === 'all'
    ? goals
    : goals.filter(g => g.category === selectedCategory);

  const getDaysUntilDeadline = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diff = Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
            selectedCategory === 'all'
              ? 'bg-violet-600 text-white'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
          }`}
        >
          Todas
        </button>
        {Object.entries(CATEGORY_CONFIG).map(([key, config]) => (
          <button
            key={key}
            onClick={() => setSelectedCategory(key as GoalCategory)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all flex items-center gap-2 ${
              selectedCategory === key
                ? 'bg-violet-600 text-white'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <span>{config.emoji}</span>
            {config.label}
          </button>
        ))}
      </div>

      {filteredGoals.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-xl">
          <div className="text-6xl mb-4">🎯</div>
          <p className="text-xl text-slate-400 mb-2">Nenhuma meta ainda</p>
          <p className="text-sm text-slate-500">Crie sua primeira meta para começar</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredGoals.map(goal => {
            const config = CATEGORY_CONFIG[goal.category];
            const daysUntil = getDaysUntilDeadline(goal.deadline);
            const isUrgent = daysUntil < 7 && daysUntil >= 0;

            return (
              <div
                key={goal.id}
                className={`bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border-t-4 ${config.border} hover:scale-105 transition-transform`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`rounded-full w-12 h-12 bg-gradient-to-br ${config.gradient} flex items-center justify-center text-2xl`}>
                    {config.emoji}
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_BADGE[goal.status]}`}>
                    {STATUS_LABEL[goal.status]}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">
                  {goal.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                  {goal.description}
                </p>

                <div className="flex items-center gap-3 mb-3">
                  <div className="h-4 flex-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-600 to-purple-600 transition-all duration-500"
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                  <span className="text-3xl font-bold text-violet-600">
                    {goal.progress}%
                  </span>
                </div>

                <div className={`flex items-center gap-2 text-sm mb-4 ${isUrgent ? 'text-red-500 font-semibold' : 'text-slate-600 dark:text-slate-400'}`}>
                  <Calendar size={16} />
                  {new Date(goal.deadline).toLocaleDateString('pt-BR')}
                  {isUrgent && ` (${daysUntil} dias)`}
                </div>

                {goal.milestones.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm font-semibold mb-2">Marcos</p>
                    <div className="space-y-1">
                      {goal.milestones.slice(0, 3).map(milestone => (
                        <div key={milestone.id} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={milestone.completed}
                            onChange={() => onToggleMilestone(goal.id, milestone.id)}
                            className="w-4 h-4 accent-violet-600 cursor-pointer"
                          />
                          <span className={`text-sm ${milestone.completed ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-300'}`}>
                            {milestone.title}
                          </span>
                        </div>
                      ))}
                      {goal.milestones.length > 3 && (
                        <p className="text-xs text-slate-500 ml-6">
                          +{goal.milestones.length - 3} mais
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                  <button className="text-violet-600 text-sm font-medium hover:underline">
                    Ver detalhes
                  </button>
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEditGoal(goal)}
                      className="p-2 hover:bg-violet-50 dark:hover:bg-violet-900/30 rounded transition-colors"
                    >
                      <Edit2 size={16} className="text-violet-600" />
                    </button>
                    <button
                      onClick={() => onDeleteGoal(goal.id)}
                      className="p-2 hover:bg-red-50 dark:hover:bg-red-900/30 rounded transition-colors"
                    >
                      <Trash2 size={16} className="text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
