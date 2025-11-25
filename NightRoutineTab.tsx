import { useState } from 'react';
import { Play, Pause, Square, MoreVertical, Plus, Check, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { RoutineActivity } from '@/types/routine';

interface NightRoutineTabProps {
  activities: RoutineActivity[];
  onAddActivity: (activity: Omit<RoutineActivity, 'id' | 'completed'>) => void;
  onToggleActivity: (activityId: string) => void;
  onDeleteActivity: (activityId: string) => void;
}

export default function NightRoutineTab({
  activities,
  onAddActivity,
  onToggleActivity,
  onDeleteActivity
}: NightRoutineTabProps) {
  const [showNewActivityModal, setShowNewActivityModal] = useState(false);
  const [showTimerModal, setShowTimerModal] = useState(false);
  const [activeTimer, setActiveTimer] = useState<string | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [timerInterval, setTimerInterval] = useState<NodeJS.Timeout | null>(null);
  const [newActivity, setNewActivity] = useState({
    name: '',
    icon: '🌙',
    duration: 5,
    order: activities.length
  });

  const completedCount = activities.filter(a => a.completed).length;
  const progressPercentage = activities.length > 0 ? (completedCount / activities.length) * 100 : 0;

  const startTimer = (activityId: string, duration: number) => {
    setActiveTimer(activityId);
    setTimeRemaining(duration * 60);
    setShowTimerModal(true);

    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          stopTimer();
          onToggleActivity(activityId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    setTimerInterval(interval);
  };

  const stopTimer = () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      setTimerInterval(null);
    }
    setActiveTimer(null);
    setShowTimerModal(false);
    setTimeRemaining(0);
  };

  const pauseTimer = () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      setTimerInterval(null);
    }
  };

  const resumeTimer = () => {
    if (activeTimer && !timerInterval) {
      const interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            stopTimer();
            if (activeTimer) onToggleActivity(activeTimer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      setTimerInterval(interval);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleAddActivity = () => {
    if (newActivity.name.trim()) {
      onAddActivity(newActivity);
      setNewActivity({
        name: '',
        icon: '🌙',
        duration: 5,
        order: activities.length + 1
      });
      setShowNewActivityModal(false);
    }
  };

  const activeActivity = activities.find(a => a.id === activeTimer);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-900 to-purple-900 p-8 rounded-2xl relative overflow-hidden">
        <Moon className="absolute top-4 right-4 text-white opacity-20" size={64} />

        <div className="relative z-10">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-white/80">
                {completedCount} de {activities.length} completos
              </span>
              <span className="text-sm font-medium text-white">
                {Math.round(progressPercentage)}%
              </span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          <div className="space-y-3">
            {activities.map(activity => (
              <div
                key={activity.id}
                className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-lg p-4 border-l-4 border-purple-400 group transition-all hover:bg-white/20"
              >
                <button
                  onClick={() => onToggleActivity(activity.id)}
                  className={`w-6 h-6 rounded-full border-2 border-purple-300 cursor-pointer flex items-center justify-center transition-all ${
                    activity.completed ? 'bg-purple-300' : 'bg-transparent'
                  }`}
                >
                  {activity.completed && <Check size={16} className="text-indigo-900" />}
                </button>

                <span className="text-2xl">{activity.icon}</span>

                <span
                  className={`text-lg flex-1 text-white ${
                    activity.completed ? 'line-through opacity-60' : ''
                  }`}
                >
                  {activity.name}
                </span>

                <span className="text-sm text-white/70">
                  {activity.duration} min
                </span>

                {!activity.completed && (
                  <button
                    onClick={() => startTimer(activity.id, activity.duration)}
                    className="text-purple-300 hover:bg-white/10 p-2 rounded transition-colors"
                  >
                    <Play size={18} />
                  </button>
                )}

                <button
                  onClick={() => onDeleteActivity(activity.id)}
                  className="opacity-0 group-hover:opacity-100 text-white/60 hover:text-red-400 transition-all"
                >
                  <MoreVertical size={18} />
                </button>
              </div>
            ))}
          </div>

          <Button
            onClick={() => setShowNewActivityModal(true)}
            variant="outline"
            className="w-full mt-4 border-2 border-dashed border-purple-300 bg-transparent text-white hover:bg-white/10"
          >
            <Plus className="mr-2" size={16} />
            Nova Atividade
          </Button>
        </div>
      </div>

      <Dialog open={showNewActivityModal} onOpenChange={setShowNewActivityModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nova Atividade Noturna</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Nome</label>
              <Input
                value={newActivity.name}
                onChange={(e) => setNewActivity({ ...newActivity, name: e.target.value })}
                placeholder="Ex: Ler livro"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Ícone/Emoji</label>
              <Input
                value={newActivity.icon}
                onChange={(e) => setNewActivity({ ...newActivity, icon: e.target.value })}
                maxLength={2}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Duração (minutos)</label>
              <Input
                type="number"
                value={newActivity.duration}
                onChange={(e) => setNewActivity({ ...newActivity, duration: parseInt(e.target.value) || 0 })}
                min="1"
                max="120"
              />
            </div>

            <Button onClick={handleAddActivity} className="w-full">
              Adicionar
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showTimerModal} onOpenChange={(open) => !open && stopTimer()}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{activeActivity?.name}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center py-8">
            <div className="relative w-48 h-48 mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-slate-200 dark:text-slate-700"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 88}`}
                  strokeDashoffset={`${
                    2 * Math.PI * 88 * (1 - timeRemaining / ((activeActivity?.duration || 1) * 60))
                  }`}
                  className="text-purple-500 transition-all duration-1000"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold">{formatTime(timeRemaining)}</span>
              </div>
            </div>

            <div className="flex gap-4">
              {timerInterval ? (
                <Button onClick={pauseTimer} variant="outline" size="lg">
                  <Pause className="mr-2" size={18} />
                  Pausar
                </Button>
              ) : (
                <Button onClick={resumeTimer} size="lg">
                  <Play className="mr-2" size={18} />
                  Retomar
                </Button>
              )}
              <Button onClick={stopTimer} variant="destructive" size="lg">
                <Square className="mr-2" size={18} />
                Parar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
